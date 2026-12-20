(() => {
  "use strict";

  const apiStatus = document.getElementById("api-status");
  const apiStatusText = document.getElementById("api-status-text");
  const dropZone = document.getElementById("drop-zone");
  const emptyView = document.getElementById("empty-view");
  const previewView = document.getElementById("preview-view");
  const previewStage = document.getElementById("preview-stage");
  const tensorCanvas = document.getElementById("tensor-canvas");
  const previewCaption = document.getElementById("preview-caption");
  const cameraView = document.getElementById("camera-view");
  const cameraVideo = document.getElementById("camera-video");
  const scanOverlay = document.getElementById("scan-overlay");
  const errorBanner = document.getElementById("error-banner");
  const errorText = document.getElementById("error-text");
  const dismissErrorBtn = document.getElementById("dismiss-error-btn");

  const fileInput = document.getElementById("file-input");
  const cameraFileInput = document.getElementById("camera-file-input");
  const uploadBtn = document.getElementById("upload-btn");
  const cameraBtn = document.getElementById("camera-btn");
  const captureBtn = document.getElementById("capture-btn");
  const cancelCameraBtn = document.getElementById("cancel-camera-btn");
  const tensorToggleBtn = document.getElementById("tensor-toggle-btn");
  const clearBtn = document.getElementById("clear-btn");
  const specimenTag = document.getElementById("specimen-tag");

  const verdictHeader = document.getElementById("verdict-header");
  const verdictHeading = document.getElementById("verdict-heading");
  const verdictSummary = document.getElementById("verdict-summary");
  const verdictScore = document.getElementById("verdict-score");
  const uncertaintyNote = document.getElementById("uncertainty-note");
  const probabilityList = document.getElementById("probability-list");
  const metaSource = document.getElementById("meta-source");
  const metaTensor = document.getElementById("meta-tensor");
  const metaLatency = document.getElementById("meta-latency");
  const visualChecksList = document.getElementById("visual-checks-list");
  const careActionsList = document.getElementById("care-actions-list");

  const historyEmpty = document.getElementById("history-empty");
  const historyTableWrap = document.getElementById("history-table-wrap");
  const historyBody = document.getElementById("history-body");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  const CLASS_DEFAULTS = ["Healthy", "Powdery_Mildew", "Rust_Disease"];
  const MAX_BYTES = 15 * 1024 * 1024;
  let activeStream = null;
  let activeObjectUrl = null;
  let previewImg = null;
  let showTensorView = false;
  let activeSourceCaption = "Original Specimen Frame";
  let dragDepth = 0;
  let sessionCount = 0;
  const historyItems = [];
  const sampleButtons = Array.from(document.querySelectorAll(".sample-btn"));

  function setError(message) {
    if (!message) {
      errorBanner.hidden = true;
      errorText.textContent = "";
      return;
    }
    errorText.textContent = message;
    errorBanner.hidden = false;
  }

  function stopCamera() {
    if (activeStream) {
      activeStream.getTracks().forEach((track) => track.stop());
      activeStream = null;
    }
    cameraVideo.srcObject = null;
    cameraView.hidden = true;
  }

  function showMode(mode) {
    dropZone.dataset.mode = mode;
    emptyView.hidden = mode !== "empty";
    previewView.hidden = mode !== "preview";
    cameraView.hidden = mode !== "camera";
  }

  function drawTensorPreview(imageEl) {
    const ctx = tensorCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 224, 224);
    ctx.drawImage(imageEl, 0, 0, 224, 224);
  }

  function setActiveSampleButton(sampleUrl) {
    sampleButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Boolean(sampleUrl && btn.dataset.sample === sampleUrl)));
    });
  }

  function updatePreviewToggle() {
    tensorToggleBtn.setAttribute("aria-pressed", String(showTensorView));
    previewStage.hidden = showTensorView;
    tensorCanvas.hidden = !showTensorView;
    previewCaption.textContent = showTensorView
      ? "Model Input Frame · 224×224 RGB normalized to [-1, 1]"
      : activeSourceCaption;
  }

  function resetLedger() {
    verdictHeader.dataset.state = "empty";
    verdictHeading.textContent = "Awaiting Leaf Specimen";
    verdictSummary.textContent =
      "Choose a leaf image or test specimen on the left to run three-class classification.";
    verdictScore.textContent = "";
    verdictScore.hidden = true;
    uncertaintyNote.hidden = true;
    metaSource.textContent = "—";
    metaTensor.textContent = "224×224×3 [-1, 1]";
    metaLatency.textContent = "—";

    CLASS_DEFAULTS.forEach((cls) => {
      const row = probabilityList.querySelector(`[data-class="${cls}"]`);
      const prog = document.getElementById(`prog-${cls}`);
      const val = document.getElementById(`val-${cls}`);
      if (prog) prog.value = 0;
      if (val) val.textContent = "—";
      if (row) probabilityList.appendChild(row);
    });

    replaceListItems(visualChecksList, [
      "Frame one leaf clearly in focus so veins, spots, or powdery patches fill most of the square crop.",
      "Avoid harsh midday glare or deep shadows that mimic fungal discoloration.",
    ]);
    replaceListItems(careActionsList, [
      "Upload a fresh image or capture from your phone camera to generate tailored diagnosis actions.",
    ]);
  }

  function replaceListItems(ul, items) {
    ul.replaceChildren();
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  function clearSpecimen() {
    stopCamera();
    setError("");
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
    previewStage.replaceChildren();
    previewImg = null;
    showTensorView = false;
    activeSourceCaption = "Original Specimen Frame";
    setActiveSampleButton(null);
    updatePreviewToggle();
    tensorToggleBtn.disabled = true;
    clearBtn.disabled = true;
    specimenTag.textContent = "READY";
    fileInput.value = "";
    cameraFileInput.value = "";
    showMode("empty");
    resetLedger();
  }

  function severityToState(severity) {
    if (severity === "normal") return "healthy";
    if (severity === "warning") return "warning";
    return "alert";
  }

  function renderPrediction(data, label, previewUrl, sourceCaption, sampleUrl, recordHistory = true) {
    verdictHeader.dataset.state = severityToState(data.severity);
    verdictHeading.textContent = data.display_name;
    verdictSummary.textContent = data.guidance.summary;
    verdictScore.hidden = false;
    verdictScore.textContent = `${data.confidence_percent.toFixed(1)}%`;
    uncertaintyNote.hidden = !data.uncertain;

    data.scores.forEach((item) => {
      const row = probabilityList.querySelector(`[data-class="${item.class_name}"]`);
      const prog = document.getElementById(`prog-${item.class_name}`);
      const val = document.getElementById(`val-${item.class_name}`);
      if (prog) prog.value = item.percent;
      if (val) val.textContent = `${item.percent.toFixed(1)}%`;
      if (row) probabilityList.appendChild(row);
    });

    const m = data.input_meta;
    metaSource.textContent = `${m.original_width}×${m.original_height} ${m.format}`;
    metaTensor.textContent = `${m.model_input.join("×")} ${m.pixel_range}`;
    metaLatency.textContent = `${data.inference_ms.toFixed(1)} ms`;

    replaceListItems(visualChecksList, data.guidance.visual_checks);
    replaceListItems(careActionsList, data.guidance.care_actions);

    if (recordHistory) {
      sessionCount += 1;
      const entry = {
        id: `#${String(sessionCount).padStart(3, "0")}`,
        label,
        previewUrl,
        sourceCaption,
        sampleUrl,
        data,
      };
      historyItems.unshift(entry);
      if (historyItems.length > 20) historyItems.pop();
      renderHistory();
    }
  }

  function renderHistory() {
    if (historyItems.length === 0) {
      historyEmpty.hidden = false;
      historyTableWrap.hidden = true;
      clearHistoryBtn.disabled = true;
      historyBody.replaceChildren();
      return;
    }

    historyEmpty.hidden = true;
    historyTableWrap.hidden = false;
    clearHistoryBtn.disabled = false;
    historyBody.replaceChildren();

    historyItems.forEach((entry) => {
      const tr = document.createElement("tr");

      const idTd = document.createElement("td");
      idTd.textContent = entry.id;

      const nameTd = document.createElement("td");
      const nameWrap = document.createElement("div");
      nameWrap.className = "specimen-cell";
      const thumb = document.createElement("img");
      thumb.className = "specimen-thumb";
      thumb.src = entry.previewUrl;
      thumb.alt = "";
      thumb.width = 34;
      thumb.height = 34;
      const nameSpan = document.createElement("span");
      nameSpan.textContent = entry.label;
      nameWrap.append(thumb, nameSpan);
      nameTd.appendChild(nameWrap);

      const classTd = document.createElement("td");
      const tag = document.createElement("span");
      tag.className = "status-tag";
      tag.dataset.tone = entry.data.severity;
      tag.textContent = entry.data.display_name;
      classTd.appendChild(tag);

      const confTd = document.createElement("td");
      confTd.textContent = `${entry.data.confidence_percent.toFixed(1)}%`;

      const msTd = document.createElement("td");
      msTd.textContent = `${entry.data.inference_ms.toFixed(1)} ms`;

      const actionTd = document.createElement("td");
      const reloadBtn = document.createElement("button");
      reloadBtn.type = "button";
      reloadBtn.className = "btn btn-quiet btn-compact";
      reloadBtn.textContent = "Inspect";
      reloadBtn.addEventListener("click", () => {
        activeSourceCaption = entry.sourceCaption;
        setActiveSampleButton(entry.sampleUrl);
        loadPreviewFromUrl(entry.previewUrl, entry.label);
        renderPrediction(entry.data, entry.label, entry.previewUrl, entry.sourceCaption, entry.sampleUrl, false);
        specimenTag.textContent = `SCAN ${entry.id}`;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("main-workspace")?.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      });
      actionTd.appendChild(reloadBtn);

      tr.append(idTd, nameTd, classTd, confTd, msTd, actionTd);
      historyBody.appendChild(tr);
    });
  }

  function loadPreviewFromUrl(url, label) {
    stopCamera();
    showMode("preview");
    const img = document.createElement("img");
    img.id = "preview-img";
    img.alt = `Leaf specimen preview: ${label}`;
    img.onload = () => {
      drawTensorPreview(img);
      updatePreviewToggle();
    };
    img.src = url;
    previewImg = img;
    previewStage.replaceChildren(img);
    specimenTag.textContent = label;
    tensorToggleBtn.disabled = false;
    clearBtn.disabled = false;
  }

  async function inspectBlob(blob, label, sourceCaption = "Uploaded Leaf Frame", persistentUrl = null, sampleUrl = null) {
    setError("");
    if (blob.size > MAX_BYTES) {
      setError("This image exceeds 15 MB. Resize or compress the leaf photo before analyzing.");
      return;
    }

    activeSourceCaption = sourceCaption;
    setActiveSampleButton(sampleUrl);

    let displayUrl = persistentUrl;
    if (!displayUrl) {
      if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = URL.createObjectURL(blob);
      displayUrl = activeObjectUrl;
    }

    let durableUrl = persistentUrl || displayUrl;
    if (!persistentUrl) {
      try {
        durableUrl = await createDurableDataUrl(blob);
      } catch {
        durableUrl = displayUrl;
      }
    }

    loadPreviewFromUrl(displayUrl, label);
    scanOverlay.hidden = false;

    try {
      const form = new FormData();
      form.append("file", blob, label || "leaf.jpg");
      const response = await fetch("/api/predict", {
        method: "POST",
        body: form,
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.detail || `Server returned HTTP ${response.status}.`);
      }

      renderPrediction(payload, label, durableUrl, sourceCaption, sampleUrl, true);
      specimenTag.textContent = `SCAN #${String(sessionCount).padStart(3, "0")}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Prediction failed. Check your connection and retry.");
    } finally {
      scanOverlay.hidden = true;
    }
  }

  function createDurableDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Decode failed"));
      };
      img.src = url;
    });
  }

  function handleFile(file, sourceCaption = "Uploaded Leaf Frame") {
    if (!file) return;
    if (file.type && !file.type.startsWith("image/")) {
      setError(`Unsupported file "${file.name}". Please choose a JPG, PNG, or WebP leaf photograph.`);
      return;
    }
    inspectBlob(file, file.name || "leaf-photo.jpg", sourceCaption);
  }

  async function startCamera() {
    setError("");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraFileInput.click();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      activeStream = stream;
      cameraVideo.srcObject = stream;
      showMode("camera");
      specimenTag.textContent = "CAMERA LIVE";
      clearBtn.disabled = false;
    } catch {
      cameraFileInput.click();
    }
  }

  function captureCameraFrame() {
    if (!cameraVideo.videoWidth || !cameraVideo.videoHeight) {
      setError("Camera frame is not ready yet. Wait a moment and capture again.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = cameraVideo.videoWidth;
    canvas.height = cameraVideo.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(cameraVideo, 0, 0);
    canvas.toBlob(
      (blob) => {
        stopCamera();
        if (!blob) {
          setError("Could not encode captured camera frame.");
          return;
        }
        inspectBlob(blob, "camera-leaf.jpg", "Camera Leaf Capture");
      },
      "image/jpeg",
      0.92
    );
  }

  async function checkApiHealth() {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) throw new Error("Health check failed");
      const data = await res.json();
      apiStatus.dataset.status = "online";
      apiStatusText.textContent = `Model Ready · ${data.runtime || "ONNX"}`;
    } catch {
      apiStatus.dataset.status = "offline";
      apiStatusText.textContent = "API Offline";
    }
  }

  uploadBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  });

  cameraBtn.addEventListener("click", startCamera);
  cameraFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file, "Camera Leaf Capture");
  });
  captureBtn.addEventListener("click", captureCameraFrame);
  cancelCameraBtn.addEventListener("click", () => {
    stopCamera();
    if (previewImg && previewImg.getAttribute("src")) {
      showMode("preview");
    } else {
      showMode("empty");
      clearBtn.disabled = true;
      specimenTag.textContent = "READY";
    }
  });

  tensorToggleBtn.addEventListener("click", () => {
    showTensorView = !showTensorView;
    updatePreviewToggle();
  });

  clearBtn.addEventListener("click", clearSpecimen);
  dismissErrorBtn.addEventListener("click", () => setError(""));

  clearHistoryBtn.addEventListener("click", () => {
    historyItems.length = 0;
    renderHistory();
  });

  sampleButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const sampleUrl = btn.dataset.sample;
      const sampleName = btn.dataset.name || "sample-leaf.jpg";
      if (!sampleUrl) return;
      try {
        const res = await fetch(sampleUrl);
        if (!res.ok) throw new Error("Sample photo could not be loaded.");
        const blob = await res.blob();
        inspectBlob(blob, sampleName, `Sample Specimen · ${sampleName}`, sampleUrl, sampleUrl);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load sample leaf.");
      }
    });
  });

  dropZone.addEventListener("dragenter", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth += 1;
    dropZone.classList.add("drag-active");
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  dropZone.addEventListener("dragleave", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      dropZone.classList.remove("drag-active");
    }
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepth = 0;
    dropZone.classList.remove("drag-active");
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file, "Dropped Leaf Frame");
  });

  window.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          handleFile(file, "Clipboard Leaf Paste");
          break;
        }
      }
    }
  });

  checkApiHealth();
})();
