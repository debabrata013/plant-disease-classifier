---
name: Leaf Pathology Ledger
description: Botanical Herbarium Specimen Ledger for daylight plant leaf disease diagnosis across Healthy, Powdery_Mildew, and Rust_Disease.
colors:
  accent-brand: "#1E5631"
  accent-brand-hover: "#153F23"
  accent-tint: "#E4EFE7"
  bg-ground: "#F5F2EB"
  bg-surface: "#FFFFFF"
  bg-plate: "#F8F6F1"
  bg-well: "#E8EDE6"
  border-subtle: "#D7D2C6"
  border-frame: "#C8C2B4"
  border-rule: "#16231C"
  ink-primary: "#16231C"
  ink-secondary: "#425247"
  track-bg: "#E8E4DA"
  quiet-hover: "#ECE8DE"
  selection-bg: "#CEE3D4"
  status-checking: "#6B7280"
  state-healthy: "#1E5631"
  state-healthy-bg: "#ECFDF5"
  state-healthy-border: "#86EFAC"
  state-warning: "#B45309"
  state-warning-bg: "#FFFBEB"
  state-warning-border: "#FCD34D"
  state-warning-ink: "#78350F"
  state-alert: "#B91C1C"
  state-alert-bg: "#FEF2F2"
  state-alert-border: "#FCA5A5"
typography:
  display:
    fontFamily: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "\"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "3px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent-brand}"
    textColor: "{colors.bg-surface}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-brand-hover}"
  button-secondary:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.accent-brand}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.accent-tint}"
  button-quiet:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.quiet-hover}"
  button-quiet-active:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.bg-surface}"
  sample-chip:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "4px 12px 4px 6px"
    height: "44px"
  sample-chip-active:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.ink-primary}"
  status-pill:
    backgroundColor: "{colors.state-healthy-bg}"
    textColor: "{colors.state-healthy}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  card-ledger:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  specimen-frame:
    backgroundColor: "{colors.bg-plate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "24px"
  uncertainty-callout:
    backgroundColor: "{colors.state-warning-bg}"
    textColor: "{colors.state-warning-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  progress-track:
    backgroundColor: "{colors.track-bg}"
    rounded: "{rounded.sm}"
    height: "9px"
  topbar:
    backgroundColor: "{colors.bg-ground}"
    textColor: "{colors.ink-primary}"
    padding: "12px 32px"
---

# Design System: Leaf Pathology Ledger

## Overview

**Creative North Star: "Botanical Herbarium Specimen Ledger"**

Leaf Pathology Ledger is built as an outdoor-legible botanical field workbench rather than a dark cybernetic scanner or generic machine-learning demo. Its visual discipline comes from pressed-specimen herbarium plates paired with structured agricultural grading sheets: warm unmodulated cotton-rag paper holds flat daylight contrast without glare, while bright white archival plates frame real leaf photography beside calibrated three-class probability readouts (`Healthy`, `Powdery_Mildew`, `Rust_Disease`).

Density stays calm, purposeful, and tool-first. Controls avoid decorative hero chrome, gradients, glassmorphism, and rounded card stacks; instead, sharp `0px` plate edges, crisp hairline ink rules, corner registration brackets, and tabular numeric columns let growers and students evaluate true leaf color, verify the exact `224×224` RGB model crop, and read care guidance under open-sky daylight or classroom lighting.

**Key Characteristics:**
- Daylight-first unmodulated cotton-rag surfaces (`#F5F2EB`) with flat white specimen plates (`#FFFFFF`) so fungal discoloration on leaf photos stays color-accurate.
- Single deep botanical green action voice (`#1E5631`) paired with strict semantic diagnosis tints (`#1E5631` Healthy, `#B45309` Powdery Mildew, `#B91C1C` Rust Disease).
- Archival framing via `0px` outer plate corners, hairline rules (`1px` and `2px`), and `15px` L-bracket registration ticks around the specimen viewport.
- Self-hosted `Source Sans 3` (`400–700`) with `tabular-nums` alignment across percentages, latencies, dimensions, and session logs.
- Complete browser-surface integration (`color-scheme: light`, custom sage selection `#CEE3D4`, themed scrollbar, `2.5px` high-contrast focus outlines, and >= `44px` touch targets).

## Colors

The palette anchors leaf photography against warm neutral paper and dark botanical ink while reserving saturated chromatic hues strictly for primary actions and three-class clinical status indicators.

### Primary
- **Deep Botanical Green** (#1E5631): Primary action fill (`Select Image`, `Capture Leaf Frame`), secondary outline stroke (`Use Camera`), registration tick accents, active chip borders, focus outlines, and `Healthy` class indicator.
- **Deep Forest Hover** (#153F23): Hover fill for primary buttons, maintaining strong contrast with crisp white button labels.
- **Chlorophyll Wash** (#E4EFE7): Subtle daylight green tint for drag-active drop states, secondary button hover, and selected sample specimen chips.

### Neutral
- **Cotton Rag Ground** (#F5F2EB): Base page canvas, header, and footer background so white plates sit cleanly without harsh screen brightness. Also reused at 84% opacity (`rgba(245, 242, 235, 0.84)`) for the inference scrim.
- **Specimen Plate White** (#FFFFFF): Primary content surface for the specimen intake plate, diagnostic ledger, session log panel, model notes panel, and camera/specimen image backing.
- **Recessed Rag Plate** (#F8F6F1): Inset background for the specimen drop frame, quiet buttons, table column headers, inline `<code>` tags, and default status surfaces.
- **Pressed Leaf Well** (#E8EDE6): Soft green-tinted container fill for the empty-state botanical leaf placeholder well.
- **Subtle Rag Rule** (#D7D2C6): Hairline `1px` dividers separating header/footer bars, sample strips, telemetry cells, table rows, and expanded architecture notes.
- **Ledger Frame Rule** (#C8C2B4): Outer `1px` perimeter rule on workspace plates, panels, quiet buttons, API pills, and specimen frame borders.
- **Structural Ink Rule** (#16231C): Heavy `2px` underline beneath the primary diagnosis header and `1px` frame border around active camera and inference modal cards.
- **Botanical Ink** (#16231C): Primary body copy, headings, active toggle fill, camera viewfinder backing, and skip-link background (`14.55:1` on Cotton Rag Ground, `16.26:1` on Specimen Plate White).
- **Moss Slate Ink** (#425247): Secondary descriptions, metadata labels, telemetry headings, care checklists, and footer attributions (`7.43:1` on ground, `8.30:1` on white).
- **Progress Track Rag** (#E8E4DA): Unfilled track channel behind all native `<progress>` probability bars.
- **Quiet Control Hover** (#ECE8DE): Tactile hover darkening on quiet neutral controls (`.btn-quiet`).
- **Sage Selection Wash** (#CEE3D4): Custom text selection highlight paired with Botanical Ink foreground.
- **Checking Neutral Dot** (#6B7280): Initial neutral status indicator dot before `/api/health` resolves.

### Semantic States
- **Healthy Foliage Green** (#1E5631): Healthy diagnosis title, top percentage readout, progress fill, online API pill text/dot, and `Healthy Foliage` table tag.
- **Healthy Status Wash** (#ECFDF5): Tinted background fill for online API pills and `Healthy` status tags.
- **Healthy Status Rule** (#86EFAC): Crisp border stroke around online API pills and `Healthy` status tags.
- **Powdery Mildew Amber** (#B45309): `Powdery_Mildew` verdict heading, percentage readout, progress fill, and `Powdery Mildew` tag (`5.02:1` on white).
- **Warning Status Wash** (#FFFBEB): Tinted background fill for the low-confidence advisory banner and `Powdery Mildew` status tags.
- **Warning Status Rule** (#FCD34D): Border stroke around the low-confidence advisory banner and `Powdery Mildew` status tags.
- **Warning Callout Ink** (#78350F): High-contrast dark amber ink inside `.uncertainty-note` (`8.75:1` contrast on Warning Status Wash).
- **Rust Disease Crimson** (#B91C1C): `Rust_Disease` verdict heading, percentage readout, progress fill, offline API indicator, inline error banner text, and `Rust Disease` tag (`6.47:1` on white).
- **Alert Status Wash** (#FEF2F2): Tinted background fill for inline error banners, offline API pills, and `Rust Disease` status tags.
- **Alert Status Rule** (#FCA5A5): Border stroke around inline error banners, offline API pills, `Rust Disease` tags, and the inline dismiss button.

### Named Rules
**The Daylight Fidelity Rule.** Specimen backgrounds, frames, and page grounds stay flat and unmodulated without decorative gradients, vignettes, or color casts so leaf lesions and fungal mycelium render true to the photograph.

**The Semantic Restraint Rule.** Amber (`#B45309`) and crimson (`#B91C1C`) appear strictly on diagnostic readouts, probability bars, uncertainty/error callouts, and status tags—never as decorative chrome or general interactive button fills.

## Typography

**Display Font:** Source Sans 3 (with `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif`)
**Body Font:** Source Sans 3 (with `-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `sans-serif`)
**Code/Tensor Inline Font:** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, `monospace` (strictly for model architecture identifiers and normalization equations)

**Character:** Self-hosted `Source Sans 3` (`400–700` variable weights in Latin and Latin-Extended WOFF2) combines open, humanist apertures that remain readable outdoors on mobile screens with tight tabular numeral alignment suited to diagnostic ledgers.

### Hierarchy
- **Display** (`700`, `2rem` / `32px` desktop, `1.5625rem` / `25px` at `<= 640px`, `line-height: 1.12`, `letter-spacing: -0.02em`): Primary workspace `<h1>` heading capped at `24ch`; paired with numeric verdict display (`2.125rem` / `34px` desktop, `1.75rem` / `28px` mobile, `line-height: 1.05`, `tabular-nums`) for the winning probability readout.
- **Headline** (`700`, `1.625rem` / `26px` desktop, `1.4375rem` / `23px` mobile, `line-height: 1.18`, `letter-spacing: -0.02em`): Active disease classification verdict (`<h2>`) above the heavy structural rule; secondary below-fold panel headings (`Session Inspection Log`) step down to `1.3125rem` (`21px`).
- **Title** (`700`, `1rem` / `16px`, `line-height: 1.5`): Subsection checklist headings (`Visual Signs to Confirm`, `Field Care Guidance`), architecture grid headings, and collapsible summary bar; topbar brand wordmark sits slightly larger at `1.125rem` (`18px`, `-0.01em`), and empty-state prompt title at `1.0625rem` (`17px`).
- **Body** (`400`, `1rem` / `16px` base; `0.9375rem` / `15px` panel copy, `line-height: 1.5`): Primary summaries (`max-width: 52ch`), empty dropzone copy (`max-width: 44ch`), observation/care checklists (`max-width: 65ch`), table cells, error banners, and buttons (`600` weight on controls).
- **Label** (`700` or `600`, `0.8125rem` / `13px` to `0.875rem` / `14px`, `line-height: 1.5`): Specimen serial tag (`0.8125rem`, `letter-spacing: 0.04em`), API pill, preview caption, telemetry keys, table headers, status tags, and footer notes (`0.8125rem`); topbar spec metadata, sample chip labels, compact buttons, and uncertainty callouts (`0.875rem`).

### Named Rules
**The Tabular Ledger Rule.** Every numeric readout—topbar metadata, specimen serial IDs, `224×224` captions, verdict confidence percentages, probability bars, telemetry dimensions, latencies, and history tables—must enable `font-variant-numeric: tabular-nums` so columns align vertically during live updates.

**The Technical Inline Rule.** Monospace font stacks are reserved solely for literal code, model identifiers (`1.00_224`), tensor shapes (`224×224×3`), and formulas (`x / 127.5 - 1.0`) inside `<code>`, never as decorative styling for headings or UI labels.

## Layout

The application uses an asymmetric two-column desktop workbench (`minmax(0, 1.2fr) minmax(0, 0.95fr)` with `24px` gap) inside a `max-width: 1380px` shell (`32px` horizontal padding, `24px` top padding, `48px` bottom padding, `28px` vertical stack gap). The left column houses the Specimen Plate (wider to prioritize photography and `224×224` visual inspection); the right column houses the Diagnostic Ledger, stretched to equal height (`align-items: stretch`).

Below the primary fold, `.below-fold` stacks full-width sections at `20px` vertical spacing: the `Session Inspection Log` (`22px 24px` padding) and the collapsible `Model Pipeline & Architecture Notes` (`repeat(3, minmax(0, 1fr))` grid with `20px` gap). Internal plate and ledger stacks maintain `18px` vertical rhythm (`14px` between checklist groups, `10px`–`12px` between sibling controls and telemetry cells, `6px` beneath subsection headings and probability labels).

At `<= 980px`, `.workspace-grid` and `.spec-grid` collapse into a single column (`1fr`). At `<= 640px`, horizontal page padding compresses from `32px` to `16px`, panel padding tightens from `24px` to `16px`, `.plate-frame` `min-height` steps down from `360px` to `230px`, `.plate-controls` arranges the four action buttons into an equal `2×2` (`1fr 1fr`) grid, `.telemetry-strip` stacks into `1fr`, and `.history-table` hides its `<thead>` visually while reflowing each row into a 3-column (`1fr auto auto`) structured card grid separated by `1px` rules.

## Elevation & Depth

Depth is communicated through **tonal paper layering and crisp hairline borders** rather than drop-shadow elevation stacks. Surfaces step lightly from `#F5F2EB` warm cotton-rag ground to `#FFFFFF` white archival plates, then recess inward to `#F8F6F1` inset specimen frames and `#E8EDE6` empty-state wells. No blurred backdrop filters, floating glow shadows, or hover lift elevations are used.

### Shadow Vocabulary
- **Subtle Ledger Lift** (`box-shadow: 0 1px 2px rgba(22, 35, 28, 0.05)`): Applied uniformly at rest to the four primary sheet containers (`.plate`, `.ledger`, `.history-panel`, `.spec-panel`) merely to crisp their `1px` frame edges against the cotton-rag ground.

### Named Rules
**The Paper-Rule Depth Rule.** Hierarchy and containment come from `1px` structural borders (`#C8C2B4` / `#D7D2C6`), `2px` dark divider rules (`#16231C`), and recessed paper tints (`#F8F6F1`), never from layered shadows or hover shadow inflation.

## Shapes

The system contrasts **architectural square sheet edges** against **lightly chamfered interactive controls**:

- **Zero-Radius Plates (`0px`)**: Outer containers (`.plate`, `.ledger`, `.history-panel`, `.spec-panel`) and the exact `224×224` `#tensor-canvas` keep sharp `0px` corners so the diagnostic workbench reads like cut archival paper and the model-input square never clips corner pixels.
- **Chamfered Controls & Frames (`3px`, `--radius-sm`)**: All action buttons, sample chips, API status pills, `.plate-frame`, camera viewport, scan modal card, `<progress>` tracks, alert/uncertainty banners, status tags, and skip links use a restrained `3px` corner radius.
- **Micro-Corners & Indicators (`2px` / `50%`)**: Inline `34×34` specimen thumbnails and inline `<code>` tags use `2px` corners, while only the `8px × 8px` API status dot uses a `50%` circle.
- **Corner Registration Ticks**: Four `15px × 15px` L-brackets (`2px` solid `#1E5631`, inset `12px` from `.plate-frame` edges) anchor the specimen viewing stage.

## Components

### Buttons
Crisp rectangular controls (`min-height: 44px`, `3px` radius, `600` weight, `150ms ease` color transitions and subtle `1px` active downward press) built for gloved or mobile field tapping.
- **Shape:** Lightly chamfered (`3px` radius).
- **Primary:** Deep Botanical Green fill (`#1E5631`) with `#FFFFFF` label, `0 18px` horizontal padding; darkens to `#153F23` on `:hover`.
- **Secondary:** White fill (`#FFFFFF`), `1px` border and label in Deep Botanical Green (`#1E5631`), `0 18px` padding; fills with `#E4EFE7` tint on `:hover`.
- **Quiet & Toggle:** Recessed Rag Plate fill (`#F8F6F1`), `1px` `#C8C2B4` frame border, Botanical Ink label (`#16231C`), shifting to `#ECE8DE` on `:hover`. When toggled active (`aria-pressed="true"`), inverts cleanly to `#16231C` fill with `#FFFFFF` text (`224×224 View`).
- **Compact & Inline:** Compact table/log actions preserve `min-height: 44px` with tighter `0 14px` padding (`0.875rem`); inline alert dismiss button uses `#FFFFFF` fill, `1px` `#FCA5A5` border, `#B91C1C` text, `6px 12px` padding (`min-height: 36px`). Disabled buttons drop to `0.48` opacity with `not-allowed` cursor.

### Chips
Compact tactile selectors and semantic diagnostic badges that combine text labels with visual anchors.
- **Sample Specimen Chips (`.sample-btn`):** `3px` radius, `min-height: 44px`, `4px 12px 4px 6px` padding, `#F8F6F1` background, `1px` `#C8C2B4` border, housing a `34×34` (`2px` radius, `1px` `#D7D2C6` border) thumbnail beside `0.875rem` `600`-weight text. Hover shifts to `#FFFFFF` with `#1E5631` border; `aria-pressed="true"` switches to `#E4EFE7` fill and `#1E5631` border.
- **Classification Status Tags (`.status-tag`) & API Pill (`.api-pill`):** `3px` radius, `1px` tinted border and background matching semantic state (`Healthy` `#ECFDF5`/`#86EFAC`/`#1E5631`; `Powdery Mildew` `#FFFBEB`/`#FCD34D`/`#B45309`; `Rust Disease` `#FEF2F2`/`#FCA5A5`/`#B91C1C`). API pill pairs `4px 10px` padding with an `8px` circular status dot (`#6B7280` checking, `#1E5631` online, `#B91C1C` offline).

### Cards / Containers
Flat archival white sheets (`#FFFFFF`, `0px` radius, `1px` `#C8C2B4` border, `0 1px 2px rgba(22, 35, 28, 0.05)` subtle lift, `24px` desktop / `16px` mobile padding) with specialized internal surfaces.
- **Corner Style:** Sharp `0px` on outer sheets (`.plate`, `.ledger`, `.history-panel`, `.spec-panel`); `3px` on inset `.plate-frame`, `.scan-card`, `.uncertainty-note`, and `.error-banner`.
- **Callout Banners:** Full-border `1px` horizontal containers (`12px 14px` padding, `3px` radius)—`.uncertainty-note` (`#FFFBEB` fill, `#FCD34D` border, `#78350F` ink, warning triangle SVG) and `.error-banner` (`#FEF2F2` fill, `#FCA5A5` border, `#B91C1C` ink with inline dismiss button). Never use a single-sided accent bar.
- **Telemetry Strip (`.telemetry-strip`):** Bordered top and bottom by `1px` `#D7D2C6` rules (`12px 0` padding), arranged in 3 equal columns (`repeat(3, minmax(0, 1fr))`, `12px` gap) displaying `Source Frame`, `Tensor Input`, and `Inference Time`.
- **Collapsible Architecture Panel (`.spec-details`):** Native `<details>` disclosure with `18px 24px` summary bar (`min-height: 48px`) opening a `1px` rule and 3-column note grid (`20px 24px` padding).

### Inputs / Fields
Field intake intentionally avoids free-text fields, relying on file pickers, clipboard paste, drag-and-drop, and live camera capture.
- **Drop Zone & Triggers:** Hidden `<input type="file">` controls triggered by `Select Image` and `Use Camera` (`capture="environment"` fallback), paired with `.plate-frame` drag-and-drop (`background: #E4EFE7`, `border-color: #1E5631` when `.drag-active` over `180ms ease`).
- **Focus:** Global `:focus-visible` renders a `2.5px` solid `#1E5631` outline with `2px` offset across all buttons, sample chips, `<summary>`, and links.

### Navigation
Single-screen utility bar and accessible footer framing the workspace without multi-page marketing navigation chrome.
- **Topbar (`.topbar`):** Full-width `#F5F2EB` strip with `1px` `#D7D2C6` bottom border, `12px 32px` padding (`16px` mobile), left brand lockup (`24×24` custom SVG leaf-reticle mark + `1.125rem` `700`-weight title), and right `tabular-nums` spec summary separated by a `1px × 14px` `#C8C2B4` divider plus live API status pill. Includes `.skip-link` anchored at top-left on keyboard focus (`#16231C` fill, `#FFFFFF` text).
- **Footer (`.site-footer`):** Top `1px` `#D7D2C6` border over `#F5F2EB` ground, `16px 32px` padding (`16px` mobile), `0.8125rem` `#425247` metadata and sample photo attribution.

### Specimen Plate & 224×224 Tensor Inspector
The signature diagnostic pairing uniting live camera/image framing with ranked native `<progress>` classification bars.
- **Specimen Frame (`.plate-frame`):** `min-height: 360px` (`230px` mobile), `#F8F6F1` paper fill, `1px` `#D7D2C6` border, `15px` L-bracket corner ticks (`2px` `#1E5631`), hosting four mutually exclusive visual states (`empty-view` with `84×84` `#E8EDE6` placeholder well, `preview-view` toggling between original photo and exact `224×224` `#tensor-canvas` with `1.5px` `#1E5631` frame, `camera-view` with `#16231C` live video element, and `scan-overlay` scrim with indeterminate progress card).
- **Ranked Probability Rows (`progress.prob-bar`):** Native `<progress>` (`9px` height, `3px` radius, `#E8E4DA` track) dynamically reordered by confidence score with `220ms cubic-bezier(0.2, 0.8, 0.2, 1)` determinate fill transitions and `1.4s` linear indeterminate scan sweeps (`8s` under `prefers-reduced-motion: reduce`), colored strictly via `data-tone` (`healthy`, `warning`, `alert`).

### Session Inspection Log
Responsive chronological ledger (`max 20` session entries) linking past specimen thumbnails back into the active workspace.
- **Desktop Table (`.history-table`):** Full-width collapsed table with `#F8F6F1` column headers (`0.8125rem`), `10px 12px` cell padding, `1px` `#D7D2C6` bottom dividers, `34×34` thumbnails, semantic `.status-tag`, `tabular-nums` confidence/latency, and compact `Inspect` button.
- **Mobile Reflow (`<= 640px`):** Visually hides `<thead>` and transforms each `<tr>` into a 3-row, 3-column (`1fr auto auto`) structured card separated by horizontal `1px` rules.

## Do's and Don'ts

### Do:
- **Do** keep all specimen grounds, frames, and plates flat and daylight-legible (`#F5F2EB`, `#FFFFFF`, `#F8F6F1`) so foliar discoloration remains perceptually accurate.
- **Do** apply `font-variant-numeric: tabular-nums` to every confidence score, inference latency, pixel dimension, serial tag, and log row.
- **Do** display all three classes (`Healthy`, `Powdery_Mildew`, `Rust_Disease`) ranked by confidence with non-color text labels and warning icons alongside semantic color coding.
- **Do** maintain >= `44px` touch targets on primary, secondary, quiet, compact, and sample-chip controls with `2.5px` `#1E5631` `:focus-visible` outlines.
- **Do** preserve `0px` corners on outer plates and the `224×224` model-input canvas, keeping `3px` radius strictly for controls, status chips, callouts, and progress bars.

### Don't:
- **Don't** introduce dark-mode cybernetic backdrops, decorative gradients, glassmorphism blurs, or stacked elevation shadows that obscure outdoor legibility or alter leaf hues.
- **Don't** add eyebrows/kickers above headings, hard offset neobrutalist shadows, one-sided accent bars on rounded callouts, or emoji/glyphs in place of `1.75px`-stroke inline SVGs.
- **Don't** crop or round the `#tensor-canvas` (`224×224`) preview; the full square bilinear frame represents the exact tensor evaluated by MobileNetV2.
- **Don't** invent benchmark accuracy claims, unverified agronomic certifications, or swap the canonical `0 = Healthy`, `1 = Powdery_Mildew`, `2 = Rust_Disease` class order.
- **Don't** use monospace typography as decorative styling outside actual code, model backbone identifiers, or normalization expressions.
