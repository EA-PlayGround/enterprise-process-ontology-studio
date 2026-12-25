# Enterprise Process Ontology Studio (EPOS) — Release Notes `v5.4`

**Release Tag:** `v5.4`  
**Frozen Build:** `enterprise_process_ontology_studio_v5_4-working3.html`  
**Baseline:** `v5.3`  
**BPMN Engine:** `bpmn-js v18.33.1`  
**Ontology Standard:** `EPOS v5.1 / OWL 2 / RDF (Turtle & RDF/XML)`

---

## 🚀 Summary
`v5.4` formalizes the `working3` release of Enterprise Process Ontology Studio. It focuses on deterministic **natural alphanumeric sorting (`A–Z, 1–9`)** across the left sidebar and state lifecycle, **direct File System Access save/open workflows**, **native BPMN 2.0.2 `calledElement` conformance**, **global element reuse governance**, and **swimlane-aware element appending**.

---

## ✨ What Changed Since v5.3

### 1. Natural Alphanumeric Sorting (`A–Z, 1–9`) — `ISSUE-001`
- Added centralized sorting helpers (`compareNaturalAZ`, `getElementDisplayLabel`, `sortProcessGroupsAZ`, `sortProcessesAZ`) using `localeCompare(..., { numeric: true, sensitivity: 'base' })`.
- Automatically sorts **Process Groups**, **Processes inside groups**, **Active Diagram Elements**, and the **Ontology Model Tree** (Global Elements, type groups, and elements within each type group).
- Enforces sorting automatically when opening projects (`applyOpenedProjectJson`) and creating groups/processes (`addProcessGroup`, `addProcessToGroup`).

### 2. Direct File System Save / Save As & Shortcuts — `ISSUE-002`
- Integrated `window.showSaveFilePicker` and `window.showOpenFilePicker` with `currentProjectFileHandle` tracking for in-place `.proj.json` saves (with download fallback when unsupported).
- Added keyboard shortcuts: `Ctrl/Cmd+N` (New), `Ctrl/Cmd+O` (Open), `Ctrl/Cmd+S` (Save), and `Ctrl/Cmd+Shift+S` (Save As).

### 3. Native BPMN 2.0.2 `calledElement` Support — `ISSUE-003`
- Standardized `CallActivity` resolution and updates on native `businessObject.calledElement` (with backward-compatible fallback to `calledProcessId`).
- Added Inspector advisories for unlinked `CallActivity` nodes and cross-group orchestration links.

### 4. Global Element Registry & Lane Parent-Pool Validation — `ISSUE-004`
- Added cross-process reuse counts `(n)` in the Ontology Model Tree and Knowledge Graph.
- Added parent-pool metadata resolution/backfill and guardrails when reusing global `bpmn:Lane` elements across processes.

### 5. Searchable Append Element Popover & Swimlane Containment — `ISSUE-005`
- Injected `...` Append Element popover triggers into the palette and context pad with `bpmn-font` icons and Compensation elements.
- Added automatic swimlane expansion and `flowNodeRef` assignment when appending shapes inside pools/lanes.

### 6. Resizable Workspace Splitters & Multi-Select — `ISSUE-006`
- Added horizontal and vertical splitters across the sidebars, XML split view, and Ontology Graph/Code view.
- Added `Shift+Click` multi-selection support in **Active Diagram Elements**.

---

## 📦 Included Artifacts
- `enterprise_process_ontology_studio_v5_4-working3.html` (formal `v5.4` release build)
- `ISSUE-001_natural_alphanumeric_sorting.md`
- `ISSUE-002_file_system_save_open.md`
- `ISSUE-003_native_called_element.md`
- `ISSUE-004_global_elements_and_lane_guard.md`
- `ISSUE-005_append_popover_and_swimlanes.md`
- `ISSUE-006_splitters_and_multiselect.md`
- `RELEASE_NOTES_v5.4.md`

---

## ✅ Upgrade Notes
- Existing `v5.3` `.proj.json` project files open directly in `v5.4`; groups and processes are automatically sorted `A–Z, 1–9` on load.
- Legacy `calledProcessId` mappings remain readable as fallbacks and are written to native BPMN `calledElement` on update.