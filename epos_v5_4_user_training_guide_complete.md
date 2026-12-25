# Enterprise Process Ontology Studio (EPOS) `v5.4` — Complete User & Training Guide

**Audience:** Enterprise Architects, Process Engineers, Ontology Modelers, BPMN Developers, and Technical Trainers  
**Format:** Self-contained single-file web application (`enterprise_process_ontology_studio_v5_4_2.html` / `enterprise_process_ontology_studio_v5_4-working3.html`)  
**BPMN 2.0.2 Engine:** `bpmn-js v18.33.1` (default light theme)  
**License:** `GNU General Public License v3.0 or later (GPL-3.0-or-later)`  
**Prerequisites:** Chromium-based browser (recommended for File System Access API in-place saving) or Firefox/Safari (download fallback).

---

## 1. Full Historical Lineage (`v1.0` → `v5.4`)

EPOS is a zero-backend workbench that evolved across thirteen major and minor milestones:

1. **`v1.0`–`v4.3` (Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and early RDF/graph prototypes.
2. **`v4.4`–`v4.6.1` (Governance):** `GPL-3.0-or-later` licensing, `bpmn-js@17.11.1`, group organization, IRI Scope checks, and `TextAnnotation` parity.
3. **`v4.7`–`v4.8` (BPMN Depth):** Compensation modeling, Travel Booking samples, categorized Append Element catalog, default-flow routing, and viewport controls.
4. **`v4.9` Freeze:** Consolidated `ProcessGroup` / `BpmnProcess` hierarchy, drag-and-drop reorganization, and hierarchy inspector.
5. **`v5.0` Freeze:** 3-level OWL class registry (`L1/L2/L3`), `OP-001`–`OP-032`, `DP-001`–`DP-026`, `LaneSet`/`Lane` parity, `owl:Thing` guards, interactive SVG knowledge graph, splitters, and `Shift+Click` multi-select.
6. **`v5.1` & `v5.1.1`:** `CallActivity` `calledElement` alignment and deduplicated **Open Project...** menu/file-input wiring.
7. **`v5.2`–`v5.2.3`:** Restored `IRI Scope`, `epos:Global_<Key>` hub reuse, pre-switch XML autosave, native OS File System Access API persistence, `<project>.proj.json` naming, deterministic reuse counting, and Active Diagram Elements sync.
8. **`v5.3`:** Upgraded to `bpmn-js v18.33.1`, enforced default light theme, and removed redundant `v5.1` badges from the Ontology Model Tree.
9. **`v5.4` (`working3` Freeze):** Deterministic natural alphanumeric sorting (`A–Z, 1–9`, `ISSUE-001`), direct File System Access save/save-as & shortcuts (`ISSUE-002`), native `calledElement` conformance & Inspector advisories (`ISSUE-003`), global element reuse counts & lane parent-pool guard (`ISSUE-004`), searchable Append Element popover with swimlane auto-expansion & `flowNodeRef` (`ISSUE-005`), and resizable splitters with `Shift+Click` multi-select (`ISSUE-006`).

---

## 2. Workbench Orientation

1. **Top Header & Menus:** File (`Ctrl+N`, `Ctrl+O`, `Ctrl+S`, `Ctrl+Shift+S`, Sample Loader, `.bpmn`/`.ttl`/`.rdf` exports), Edit/Insert/View (**Diagram**, **XML Source**, **Split Diagram/XML**, **Ontology**), and light/dark theme toggle.
2. **Left Sidebar (Sorted `A–Z, 1–9`):**
   - **Project Umbrella:** Project name and Base Ontology IRI (`epos:`).
   - **Process Hierarchy:** Manage `ProcessGroup` and `BpmnProcess`; drag to re-parent or onto the canvas to create a `CallActivity`.
   - **Active Diagram Elements:** Click to select; **Shift+Click** to toggle multi-selection (`selected/total`).
   - **Ontology Model Tree:** **Global Elements (All Processes)** with `(n)` reuse counts, followed by type-grouped elements.
3. **Center Workspace:** `bpmn-js v18.33.1` canvas, searchable `...` **Append Element** popover, XML editor (`Ctrl/Cmd+Enter`), split view, and interactive SVG Knowledge Graph + Turtle/RDF panes.
4. **Right Inspector & Class Registry:** `dp:bpmnId`, `dp:bpmnName`, **IRI Scope** (`Process Specific` / `Ontology Global`), **Computed OWL/RDF IRI**, **Reuse Global Element**, **Called Element (`bpmn:calledElement`)** with cross-group advisories, `L3` OWL Class selector, and `+ Class`.

---

## 3. Detailed Daily Usage Workflows

- **Deterministic Naming & Sorting:** Use natural numbering (`Process 2`, `Process 10`); `v5.4` sorts groups, processes, active elements, and tree nodes via `localeCompare(..., { numeric: true, sensitivity: 'base' })`.
- **Swimlane-Aware Appending:** Open the `...` popover (or press `A`) to append elements inside pools/lanes; `v5.4` auto-expands swimlanes and maintains `flowNodeRef` containment.
- **Cross-Process Orchestration:** Drag a process onto the canvas to bind a `CallActivity` to native `calledElement`. Review Inspector advisories when linking across different `ProcessGroup` containers.
- **Global Reuse & Lane Guard:** Promote shared pools to **Ontology Global** (`epos:Global_<Key>`). When reusing a global `bpmn:Lane`, verify its parent pool is resolvable/global so `epos:parentParticipantPool` remains valid.
- **In-Place Persistence:** Use `Ctrl/Cmd+Shift+S` (**Save As...**) to bind a `.proj.json` file, then `Ctrl/Cmd+S` to overwrite it in place.

---

## 4. Hands-On Training Labs (75–90 Minutes)

1. **Lab 1 — Hierarchy, Natural Sorting & Splitters (15 min):** Create `Process 2` and `Process 10`, confirm ordering across all sidebar trees, and resize horizontal/vertical splitters across sidebars, XML split view, and Ontology Graph/Code panes.
2. **Lab 2 — Searchable Append Popover, Swimlanes & Compensation (15 min):** Append a Compensation Boundary Event and Compensation Handler Task inside a lane, verify auto-expansion and `flowNodeRef`, and switch processes to verify pre-switch XML autosave.
3. **Lab 3 — Native `CallActivity` & Cross-Group Advisory (15 min):** Drag a process from another `ProcessGroup` onto the canvas, verify `calledElement` in XML Source, and inspect the cross-group advisory.
4. **Lab 4 — Global Pool Reuse, Lane Guard & Knowledge Graph (20 min):** Promote a `Participant` to **Ontology Global**, reuse it in a second process, confirm `(2)` and the green hub node in the SVG Knowledge Graph, and test global `bpmn:Lane` parent-pool validation.
5. **Lab 5 — Multi-Select, Native Save/Save As & RDF Export (15 min):** Use **Shift+Click** in **Active Diagram Elements**, save as `<project>.proj.json`, overwrite in place with `Ctrl/Cmd+S`, and export `.bpmn`, `.ttl`, and `.rdf`.

---

## 5. Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| `Ctrl/Cmd + N` | Global | New Project (resets bound file handle) |
| `Ctrl/Cmd + O` | Global | Open Project... |
| `Ctrl/Cmd + S` | Global | Save Project (overwrites bound file in place, or Save As) |
| `Ctrl/Cmd + Shift + S` | Global | Save As... (`<project>.proj.json`) |
| `Ctrl/Cmd + Enter` | XML Source | Apply XML changes to canvas |
| `A` | Canvas / Global | Open **Append Element** popover |
| `Esc` | Popovers / Inputs | Dismiss open popover |

---

## 6. Trainer Checklist, Migration & Troubleshooting

- **In-place save falls back to download:** Use `https://` or `http://localhost` on a Chromium browser; `file://` or unsupported browsers fall back to downloads.
- **Legacy `.proj.json` files:** Open via `Ctrl/Cmd+O`; legacy suffixes are stripped and groups/processes sort `A–Z, 1–9` automatically.
- **Legacy `calledProcessId`:** Read as fallback on load and written to native `bpmn:CallActivity/@calledElement` on update.
- **Global lane reuse blocked:** Ensure the lane's parent pool is present and resolvable/global (`ISSUE-004`).

---

## 7. Source References & Acknowledgments

- **Upstream Workbench:** [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling)
- **OWL Reference:** [`yasenstar/protege_pizza`](https://github.com/yasenstar/protege_pizza)
- **BPMN Engine:** [`bpmn-io/bpmn-js`](https://github.com/bpmn-io/bpmn-js) (`v18.33.1`)