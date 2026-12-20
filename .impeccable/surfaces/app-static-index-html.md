---
version: 1
slug: "app-static-index-html"
primary_target: "app/static/index.html"
related_targets: []
---

# Surface Brief: Plant Leaf Diagnostic (`app/static/index.html`)

## Mode & Audience

- **Mode**: Operate
- **Audience**: Field growers, gardeners, students, and agricultural learners on desktop or mobile phone.
- **Job**: Capture or upload a plant leaf photograph, inspect the `224x224` model input framing, read calibrated probabilities for `Healthy`, `Powdery_Mildew`, and `Rust_Disease`, and review actionable field care steps.
- **Primary Action**: Upload Leaf Image / Capture Photo.
- **Constraints**: Light daylight-first legibility; no fabricated benchmark claims or testimonials; strict parity with `plant_disease_mobilenetv2.keras` (`0 = Healthy`, `1 = Powdery_Mildew`, `2 = Rust_Disease`).

## Direction contract

THESIS: A Botanical Herbarium Specimen Ledger built as an outdoor-legible field tool rather than a generic SaaS AI demo or dark cybernetic scanner.
OWN-WORLD: Warm cotton-rag ground (`#F5F2EB`), crisp white specimen plates (`#FFFFFF`), structural ink rules (`#D7D2C6`, `#C8C2B4`, `#16231C`), deep botanical green primary actions (`#1E5631`), semantic state tints strictly for classification status (`#1E5631` Healthy, `#B45309` Powdery Mildew, `#B91C1C` Rust Disease), set in `Source Sans 3` with tabular numerals.
STORY: The visitor immediately sees the specimen plate and diagnostic ledger, uploads or snaps a leaf photo (or loads a bundled real leaf sample), sees the exact `224x224` RGB input alongside ranked softmax confidence bars and field care notes, and trusts the reading.
FIRST VIEWPORT: Compact top utility bar (`Leaf Pathology Ledger`, model spec `MobileNetV2 · 224×224`, API status); asymmetric two-column desktop workspace (single stacked column on mobile) with left Specimen Plate (corner registration ticks, drag/drop/camera intake, `224×224` model-input preview toggle, sample leaf chips) and right Diagnostic Ledger (primary verdict header, 3-class native `<progress>` probability table, practical observation & care checklist).
FORM: Botanical Herbarium Specimen Ledger (candidate 1 of 7, selected by user via `model-pick` card; `seed:62951969b7dbe339`). Signature interaction: live specimen plate with corner registration ticks and a client-side `224×224` model-input frame preview toggle, paired with instant ranked probability updates and keyboard-accessible session scan history below the fold.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
