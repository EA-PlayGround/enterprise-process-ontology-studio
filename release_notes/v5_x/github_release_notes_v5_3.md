# Enterprise Process Ontology Studio (EPOS) — Release Notes `v5.3`

**Release Tag:** `v5.3`  
**Release Date:** 2026-12-24  
**Asset:** `enterprise_process_ontology_studio_v5_3.html`  
**Baseline:** `v5.2.3` (`enterprise_process_ontology_studio_v5_2_3.html`)  
**Dependency Upgrade:** `bpmn-js` `17.11.1` → **`18.33.1`**

---

## Special Thanks

A special thank you to the [**`bpmn-js` team (`bpmn-io/bpmn-js`)**](https://github.com/bpmn-io/bpmn-js) for their ongoing dedication and continuous evolution of the OMG BPMN 2.0.2 modeling toolkit. Upgrading EPOS `v5.3` to **`bpmn-js v18.33.1`** directly builds on their steady improvements, reliability, and open-source stewardship.

---

## Highlights

This release upgrades the embedded **bpmn-io / bpmn-js** modeling engine from `v17.11.1` to the latest **`v18.33.1`**, ensuring up-to-date BPMN 2.0.2 rendering, bug fixes, and icon font support across the single-file workbench. It also enforces the **light color scheme** as the default theme and cleans up the **Ontology Model Tree** by removing redundant per-item `v5.1` version badges.

---

## Changes

### Engine & Dependencies
* Upgraded **`bpmn-js`** CDN assets (`unpkg.com` with `cdn.jsdelivr.net` fallback) from `17.11.1` to **`18.33.1`**:
  * `dist/assets/diagram-js.css`
  * `dist/assets/bpmn-js.css`
  * `dist/assets/bpmn-font/css/bpmn.css`
  * `dist/bpmn-modeler.production.min.js`

### UI & Theme Refinements
* **Default Light Color Scheme:** Confirmed and enforced the **light color scheme** as the default theme on first launch (`<html>` without `dark` class, `localStorage` key `eka-studio-theme` defaulting to `'light'`).
  * *Note for existing users:* If your browser still opens in dark mode from a prior session, toggle the theme button once or clear `eka-studio-theme` in `localStorage`.
* **Ontology Model Tree Cleanup:** Removed the redundant per-item **`v5.1`** badge inside `renderOntologyModelTree()` for a cleaner, more compact sidebar.

### Studio Metadata & Documentation
* Updated page `<title>`, top header version badge, Ontology view badge, and exported `.proj.json` project schema `version` to **`5.3`**.
* Updated `README.md` (`README_v5_3.md`) to reflect `v5.3` as the latest download and `bpmn-js v18.33.1` as the active diagramming engine, while preserving the complete `v1.0`–`v5.2.3` project history.

---

## Validation Summary (`v5.2.3` → `v5.3`)

Validated the existing `v5.2.3` integration against `bpmn-js@18.33.1`:
* **Core Services:** `eventBus`, `elementRegistry`, `elementFactory`, `bpmnFactory`, `modeling`, `canvas`, `selection`, `commandStack`, `importXML`, and `saveXML` remain fully compatible.
* **UI Hooks:** Custom **Append Element (`...`)** buttons injected into `.djs-palette-entries` and `.djs-context-pad` via `MutationObserver` continue to function as expected.
* **No Breaking Changes:** Existing `.proj.json` project files, `.bpmn` XML diagrams, `OP-001`–`OP-035` / `DP-001`–`DP-028` mappings, `epos:Global_<Key>` cross-process reuse hubs, and native `bpmn:calledElement` / `epos:calledElementRef` serialization from `v5.1`–`v5.2.3` open seamlessly in `v5.3`.

---

## Full Changelog
* Upgrade `bpmn-js` from `17.11.1` to `18.33.1`
* Enforce default light color scheme on first launch (`eka-studio-theme`)
* Remove redundant `v5.1` badges from the **Ontology Model Tree**
* Bump studio version to `5.3` (title, header badge, Ontology badge, and `.proj.json` schema)
* Add special thanks to the `bpmn-js` team for their continuous evolution of the toolkit
* Update `README.md` and add `release_notes/RELEASE_NOTES_v5.3.md`