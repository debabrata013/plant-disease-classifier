# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS frontend + FastAPI backend with ONNX Runtime (numerically verified 1:1 against `plant_disease_mobilenetv2.keras`), containerized with Docker and served behind Nginx at `https://plant.dehi.me`.

## Users

Field growers, gardeners, students, and agricultural learners inspecting plant leaves via desktop upload or mobile camera on site.

## Product Purpose

Provide an accessible, fast browser tool that takes a leaf photograph, classifies it with the trained MobileNetV2 model into `Healthy`, `Powdery_Mildew`, or `Rust_Disease`, displays confidence scores across all three classes, and offers actionable plant care guidance.

## Positioning

Purpose-built around the user's custom-trained MobileNetV2 leaf classifier (`224x224` RGB, `[-1, 1]` internal scaling, softmax over three classes) running server-side with lightweight ONNX inference suited for constrained server RAM (~1.6 GB available) and instant mobile-browser capture.

## Operating Context

- Used both on mobile devices outdoors (camera capture or photo library upload) and on desktop browsers (drag-and-drop or file picker).
- Deployed on `devserver` (`82.112.236.170`) alongside existing Docker, Jenkins, Kind, and monitoring workloads under ~1.6 GB available RAM and 0 B swap, behind Cloudflare DNS and Nginx TLS.

## Capabilities and Constraints

- **Model artifact**: `plant_disease_mobilenetv2.keras` (MobileNetV2 `1.00_224` backbone + GlobalAveragePooling2D + Dropout 0.2 + Dense 3 softmax; 2,269,515 total parameters).
- **Input contract**: `224x224` RGB image (`float32` pixel range `[0, 255]`, normalized internally to `[-1, 1]` via `x / 127.5 - 1.0`).
- **Class mapping**: `0 = Healthy`, `1 = Powdery_Mildew`, `2 = Rust_Disease` (alphabetical Keras default, confirmed by user).
- **Inference parity**: Server ONNX artifact must match `plant_disease_mobilenetv2.keras` (`training=False`) within floating-point tolerance (`< 1e-5` max absolute probability difference).
- **Language**: English UI with plain, clear diagnostic explanations and practical care notes.
- **No fabricated claims**: Do not invent benchmark accuracy metrics, farm customer testimonials, or agronomic certification claims not present in the source model.

## Evidence on Hand

- Trained model file: `plant_disease_mobilenetv2.keras` in the workspace root.
- Verified layer graph from `config.json` and Keras model summary (`2,269,515` params; `[-1, 1]` rescaling; 3-class softmax).
- Verified DNS `A` record for `plant.dehi.me -> 82.112.236.170` via Cloudflare.
- Verified live sample photos will need real leaf test shots or user-supplied images; any demo sample images included must be genuine leaf photos or clearly marked.

## Product Principles

1. **Immediate diagnosis**: Put leaf upload/camera capture and clear prediction output front and center without landing-page fluff.
2. **Honest confidence**: Always show probabilities for all three classes (`Healthy`, `Powdery_Mildew`, `Rust_Disease`) and flag low-confidence or uncertain reads clearly rather than overstating certainty.
3. **Field-ready ergonomics**: Support drag-and-drop, file selection, and mobile camera capture (`capture="environment"` / `getUserMedia` fallback) with >= 44px touch targets and fast uploads.
4. **Actionable care context**: Translate class predictions into practical next-step observations and care guidance for healthy leaves, powdery mildew, and rust disease.

## Accessibility & Inclusion

- High contrast readable outdoors on mobile screens and indoors on desktop.
- Full keyboard navigation, visible focus rings, screen-reader live announcements (`aria-live="polite"`) for diagnosis states, and non-color indicators alongside state colors.
