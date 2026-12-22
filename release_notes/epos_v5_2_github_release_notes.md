# Enterprise Process Ontology Studio (EPOS) `v5.2` — Release Notes

**Release Tag:** `v5.2`  
**Release Artifact:** `enterprise_process_ontology_studio_v5_2.html`  
**Baseline:** `v5.1.1` (`enterprise_process_ontology_studio_v5_1_open_fixed.html`)  
**Frozen From:** `v5.2-working10` (`working1` → `working10`)  
**License:** `GPL-3.0-or-later`

---

## Executive Summary

**EPOS `v5.2`** promotes the studio from a single-diagram semantic workbench to a **multi-process, globally reusable enterprise modeling and ontology studio**. Building on the `v5.0` EPOS OWL 2 foundation, `v5.1` `calledElement` fix, and `v5.1.1` Open Project deduplication, `v5.2` introduces:

1. **Cross-Process Global Element Reuse & SPARQL-Ready Multi-Process Hubs** (`iriScope: "global"` → `epos:Global_<Key>`).
2. **Restored v4.4-Style IRI Scope Inspector** (`Process Specific` vs. `Ontology Global`, `LOCAL`/`GLOBAL` badge, and live **Computed OWL/RDF IRI** readout).
3. **Reliable Multi-Process Modeling Autosave** (explicit pre-switch XML flush + debounced autosave).
4. **Native OS File Persistence** via the **File System Access API** (`showSaveFilePicker` / `showOpenFilePicker`) with clean `<project>.proj.json` filenames and full **File** menu keyboard shortcuts.
5. **Embedded Branding & Light-Theme Default** (`EPOS_eka-bpmn-logo.png` embedded as offline base64 PNG; light theme on initial launch).

---

## Highlights & New Features in `v5.2`

### 1. IRI Scope Restoration & Global Element Reuse (`working1`, `working2`, `working3`, `working5`)
- **Element & Semantics Inspector:** Restored the **IRI Scope** segmented toggle (**Process Specific** / **Ontology Global**), `LOCAL` / `GLOBAL` status indicator, and live **Computed OWL/RDF IRI** preview (`<base>Global_<Key>` vs. `<base><Process>_<Label>_<ElementId>`).
- **Ontology Global Registry (`state.globalElements`):** Elements marked **Ontology Global** (such as a shared `Customer` or `Guarantor` participant) are persisted in the project-wide `globalElements` registry and surfaced in the **Global Elements (All Processes)** section at the top of the **Ontology Model Tree**.
- **Reuse Controls:** Global elements can be reused across any process in the project via the **Reuse Global Element** selector + **Reuse** button in the inspector or directly from the **Ontology Model Tree**.

### 2. Cross-Process Reuse Counting, Graph Hubs & SPARQL-Ready RDF (`working6`)
- **Cross-Process Usage Scanner (`computeGlobalUsageMap()`):** Scans the active `bpmn-js` canvas **plus** the stored BPMN XML of inactive processes so reuse counts remain accurate before switching processes.
- **Model Tree Reuse Badge:** Displays **`(N)`** next to global elements (e.g., `Customer (2)`) with a hover tooltip listing every referencing process.
- **Ontology Knowledge Graph Hub Nodes:** Emits a dedicated green global hub node (`Customer (2)`) in the SVG knowledge graph and connects **every** referencing process via `epos:referencesGlobalElement` edges so all enterprise routes are visible simultaneously.
- **Multi-Process Turtle (`.ttl`) & RDF/XML (`.rdf`) Triples:** Emits `epos:Global_<Key>` individuals carrying `epos:iriScope "global"`, `epos:reuseCount`, `epos:usedInProcess`, and `epos:hasParticipantReference`, plus inverse-direction `epos:<processId> epos:referencesGlobalElement epos:Global_<Key>` triples for SPARQL traversal.

### 3. Pre-Switch XML Flush & Debounced Modeling Autosave (`working4`)
- **Explicit Pre-Switch Flush (`saveCurrentProcessXml()`):** Awaits `modeler.saveXML({ format: true })` and writes the XML back to `proc.xml` before `selectHierarchyProcess()` loads another process—eliminating lost edits when switching tabs.
- **Debounced Autosave (`scheduleProcessAutosave()`):** Continuously persists modeling changes to `proc.xml` during editing and flushes before **Save Project** and **Export BPMN XML**.

### 4. File Menu Overhaul, Keyboard Shortcuts & Native OS Save/Open (`working8`, `working9`, `working10`)
- **Standardized File Menu & Shortcuts:**
  - **New Project** (`Ctrl/Cmd + N`)
  - **Open Project...** (`Ctrl/Cmd + O`)
  - **Load Sample (Call Center)**
  - **Save Project** (`Ctrl/Cmd + S`)
  - **Save As...** (`Ctrl/Cmd + Shift + S`)
  - **Export BPMN XML (`.bpmn`)**
  - **Export Turtle (`.ttl`)**
  - **Export RDF/XML (`.rdf`)**
- **Native OS File System Access API:**
  - **Save As...** invokes `window.showSaveFilePicker()` in secure contexts and binds the returned `FileSystemFileHandle`.
  - **Save** overwrites the bound file in place (requesting `readwrite` permission when needed) instead of generating `(1)`, `(2)` duplicate downloads.
  - **Open Project...** invokes `window.showOpenFilePicker()` and retains the file handle for subsequent direct saves.
  - Graceful fallback to standard browser download / `<input type="file">` where the API is unavailable.
- **Clean Default Filename (`working10`):** Suggested save filename simplified from `<project>.v5.1.proj.json` to **`<project>.proj.json`** (e.g., `CallCenter_Support.proj.json`), while broadening the regex cleanup to strip legacy `.v5.1` / `.vX.Y` tags on open/save.

### 5. Branding & UI Polish (`working1`, `working3`, `working7`)
- **Offline Embedded Logo:** Replaced the top-left `E` badge with the official **EKA BPMN** logo embedded as a base64 PNG data URI.
- **Light Theme Default:** Initializes in light mode on first load so dark-mode flags do not override fresh launches.

---

## Development Journey Summary (`working1` → `working10`)

| Milestone | Summary |
| :--- | :--- |
| `working1`–`working3` | Logo embedding, v4.4-style IRI Scope inspector restoration, light theme default, and `globalElements` cross-process reuse foundation on the `v5.1.1` baseline. |
| `working4` | Fixed lost diagram edits on process switching via `saveCurrentProcessXml()` and debounced `scheduleProcessAutosave()`. |
| `working5` | Restored IRI Scope controls in the right inspector alongside `reuseGlobalElementOnCanvas()`. |
| `working6` | Added `computeGlobalUsageMap()`, `(N)` reuse count badges, multi-process knowledge graph hub nodes, and SPARQL-ready `epos:Global_<Key>` triples. |
| `working7` | Finalized embedded base64 `EKA BPMN` header logo. |
| `working8`–`working10` | Standardized File menu and shortcuts, migrated to native OS File System Access API (`showSaveFilePicker` / `showOpenFilePicker`) with in-place Save overwrites, and simplified filenames to `<project>.proj.json`. |

---

## Formal `v5.2` Freeze Edits (from `v5.2-working10`)
- Updated `<title>` to `Enterprise Process Ontology Studio (by Yasen) - v5.2`.
- Updated header comment to `<!-- TOP HEADER (v5.2 Release) -->`, header badge to `v5.2`, and Ontology view badge to `OWL 2 / RDF (v5.2)`.
- Updated `const STUDIO_VERSION = '5.2';`.
- Verified zero `console.*`, `alert()`, `TODO`, or `FIXME` debug remnants.

---

## Upgrade & Compatibility Notes
- **Backward Compatibility:** `.proj.json` files from `v5.0`, `v5.1`, and `v5.1.1` (including legacy `.v5.1.proj.json` filenames and `diagrams`/`groups`/`ontologyGroups` schemas) open cleanly in `v5.2`.
- **New Persisted Field:** Projects saved in `v5.2` include a top-level `globalElements` object alongside `mappings`, `processes`, `processGroups`, and `domainClasses`.
- **Browser Note:** In-place **Save** overwrites and native OS **Save As...** dialogs require a Chromium-based browser in a secure context (`https://` or `http://localhost`). Other browsers automatically use the download fallback.

---

Last updated at 2026-12-22