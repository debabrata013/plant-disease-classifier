from __future__ import annotations

import io
import os
import time
from pathlib import Path
from typing import Any

import numpy as np
import onnxruntime as ort
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from PIL import Image, ImageOps, UnidentifiedImageError

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = Path(os.environ.get("MODEL_PATH", str(BASE_DIR / "plant_disease_mobilenetv2.onnx")))
STATIC_DIR = Path(__file__).resolve().parent / "static"
MAX_UPLOAD_BYTES = 15 * 1024 * 1024
INPUT_SIZE = (224, 224)

CLASS_ORDER = ["Healthy", "Powdery_Mildew", "Rust_Disease"]

CLASS_DETAILS: dict[str, dict[str, Any]] = {
    "Healthy": {
        "display_name": "Healthy Foliage",
        "severity": "normal",
        "summary": "No powdery fungal coating or rust pustules detected across the leaf lamina.",
        "visual_checks": [
            "Even chlorophyll tone across upper and lower leaf blade without dusty white patches.",
            "Smooth surface without raised orange, rust-brown, or yellow spore pustules.",
        ],
        "care_actions": [
            "Continue morning root-zone watering so leaves stay dry overnight.",
            "Inspect lower canopy leaves weekly for early spots during humid weather.",
            "Keep spacing open between plants to sustain natural airflow.",
        ],
    },
    "Powdery_Mildew": {
        "display_name": "Powdery Mildew",
        "severity": "warning",
        "summary": "Surface pattern matches white, talcum-like fungal mycelium typical of powdery mildew.",
        "visual_checks": [
            "Look for dusty white or pale-gray circular patches on upper leaf surfaces and young shoots.",
            "Check whether older lesions cause mild curling or yellowing along the leaf margin.",
        ],
        "care_actions": [
            "Prune heavily coated leaves cleanly and dispose of them away from healthy beds.",
            "Improve sunlight exposure and spacing; powdery mildew thrives in stagnant, shaded canopies.",
            "Avoid excess nitrogen feeding and consider sulfur, potassium bicarbonate, or neem-based sprays per label directions.",
        ],
    },
    "Rust_Disease": {
        "display_name": "Rust Disease",
        "severity": "alert",
        "summary": "Foliage shows spotted discoloration or pustule patterns associated with fungal leaf rust.",
        "visual_checks": [
            "Turn the leaf over to inspect for raised orange, cinnamon-brown, or golden spore pustules.",
            "Check for faint yellow halos surrounding brownish-red spots on the upper surface.",
        ],
        "care_actions": [
            "Remove affected leaves promptly before spores spread by wind or water splash.",
            "Switch strictly to base/drip watering and avoid wetting foliage late in the day.",
            "Sanitize pruning shears between plants and evaluate copper or targeted fungicide options if spread continues.",
        ],
    },
}


def load_ort_session() -> ort.InferenceSession:
    if not MODEL_PATH.exists():
        raise RuntimeError(f"ONNX model not found at {MODEL_PATH}")
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = int(os.environ.get("ORT_INTRA_THREADS", "2"))
    opts.inter_op_num_threads = 1
    return ort.InferenceSession(
        str(MODEL_PATH),
        sess_options=opts,
        providers=["CPUExecutionProvider"],
    )


session = load_ort_session()
INPUT_NAME = session.get_inputs()[0].name
OUTPUT_NAME = session.get_outputs()[0].name

app = FastAPI(
    title="Leaf Pathology Ledger API",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url=None,
)


def preprocess_leaf_image(raw_bytes: bytes) -> tuple[np.ndarray, dict[str, Any]]:
    """Decode uploaded image, respect EXIF orientation, and resize to 224x224 RGB."""
    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            img_format = (img.format or "IMAGE").upper()
            transposed = ImageOps.exif_transpose(img)
            orig_w, orig_h = transposed.size
            rgb = transposed.convert("RGB")
            resized = rgb.resize(INPUT_SIZE, Image.Resampling.BILINEAR)
            arr = np.asarray(resized, dtype=np.float32)
    except UnidentifiedImageError as exc:
        raise HTTPException(
            status_code=415,
            detail="Could not decode this file as an image. Upload a valid JPG, PNG, or WebP leaf photo.",
        ) from exc
    except OSError as exc:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image appears truncated or corrupted. Try saving or capturing the photo again.",
        ) from exc

    batch = np.expand_dims(arr, axis=0)
    meta = {
        "original_width": orig_w,
        "original_height": orig_h,
        "format": img_format,
        "model_input": [224, 224, 3],
        "pixel_range": "[-1.0, 1.0]",
    }
    return batch, meta


def format_prediction(probs: np.ndarray, meta: dict[str, Any], inference_ms: float) -> dict[str, Any]:
    """Build ranked class score payload and diagnostic care guidance."""
    scores = []
    for idx, class_name in enumerate(CLASS_ORDER):
        prob = float(probs[idx])
        info = CLASS_DETAILS[class_name]
        scores.append(
            {
                "index": idx,
                "class_name": class_name,
                "display_name": info["display_name"],
                "severity": info["severity"],
                "probability": round(prob, 6),
                "percent": round(prob * 100.0, 1),
            }
        )

    ranked = sorted(scores, key=lambda item: item["probability"], reverse=True)
    top = ranked[0]
    runner_up = ranked[1]
    margin = top["probability"] - runner_up["probability"]
    uncertain = top["probability"] < 0.60 or margin < 0.12

    details = CLASS_DETAILS[top["class_name"]]
    return {
        "predicted_class": top["class_name"],
        "display_name": top["display_name"],
        "severity": details["severity"],
        "confidence": top["probability"],
        "confidence_percent": top["percent"],
        "uncertain": uncertain,
        "margin": round(margin, 4),
        "scores": ranked,
        "guidance": {
            "summary": details["summary"],
            "visual_checks": details["visual_checks"],
            "care_actions": details["care_actions"],
        },
        "input_meta": meta,
        "inference_ms": round(inference_ms, 2),
    }


@app.get("/api/health")
def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "model": "MobileNetV2",
        "model_file": MODEL_PATH.name,
        "input_shape": [224, 224, 3],
        "scaling": "[-1.0, 1.0]",
        "classes": CLASS_ORDER,
        "runtime": "onnxruntime",
    }


@app.post("/api/predict")
async def predict(file: UploadFile = File(...)) -> dict[str, Any]:
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=415,
            detail=f"Unsupported file type '{file.content_type}'. Upload a JPG, PNG, or WebP leaf photograph.",
        )

    raw_bytes = await file.read(MAX_UPLOAD_BYTES + 1)
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty. Select a leaf photo and try again.")
    if len(raw_bytes) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Image exceeds the 15 MB upload limit. Resize or compress the photo before uploading.",
        )

    batch, meta = preprocess_leaf_image(raw_bytes)
    t0 = time.perf_counter()
    outputs = session.run([OUTPUT_NAME], {INPUT_NAME: batch})
    elapsed_ms = (time.perf_counter() - t0) * 1000.0
    probs = outputs[0][0]
    return format_prediction(probs, meta, elapsed_ms)


@app.get("/")
def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


app.mount("/", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")
