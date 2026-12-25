# Enterprise Process Ontology Studio — EPOS

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio `v5.4`** (`enterprise_process_ontology_studio_v5_4-working3.html`, minor upgrade release over `v5.3`) is a zero-backend, single-file workbench built on [`bpmn-js v18.33.1`](https://github.com/bpmn-io/bpmn-js) that unifies **OMG BPMN 2.0.2** process modeling, **OWL 2 / RDF** serialization (Turtle & RDF/XML), cross-process **Global Element Reuse**, hierarchy-aware semantic inspection, and interactive SVG knowledge-graph exploration.

Building on the frozen `v5.0` semantic foundation, `v5.1`–`v5.2.3` persistence and global-hub milestones, and the **`v5.3`** upgrade to **`bpmn-js v18.33.1`**, **`v5.4`** formalizes the `working3` build with deterministic **natural alphanumeric sorting (`A–Z, 1–9`)** across the left sidebar and state lifecycle, **direct File System Access save/open workflows**, **native BPMN 2.0.2 `calledElement` conformance**, **global element reuse governance**, **swimlane-aware element appending**, and **resizable splitters with multi-select**.

## Quick Access & Downloads

| Channel | Description | Link |
| ----- | ----- | ----- |
| **Release `v5.4` (Latest)** | Formal `working3` single-file workbench with natural `A–Z, 1–9` sorting, File System Access save/open, native `calledElement`, lane parent-pool guard, swimlane-aware append popover, and splitters/multi-select (`enterprise_process_ontology_studio_v5_4-working3.html`) | Local / Release Artifact (`v5.4`) |
| **Release `v5.3`** | Single-file workbench upgraded to `bpmn-js v18.33.1`, light-mode default, and cleaned Ontology Model Tree (`enterprise_process_ontology_studio_v5_3.html`) | Local / Release Artifact (`v5.3`) |
| **Fix Release `v5.2.3`** | Single-file workbench with `v5.2.3` diagram/inspector sync & breadcrumb fixes (`enterprise_process_ontology_studio_v5_2_3.html`) | Local / Release Artifact (`v5.2.3`) |
| **Fix Release `v5.2.2`** | Single-file workbench with `v5.2.2` persistence & global-hub fixes (`enterprise_process_ontology_studio_v5_2_2.html`) | Local / Release Artifact (`v5.2.2`) |
| **Fix Release `v5.2.1`** | Single-file workbench with `v5.2.1` maintenance & mapping fixes (`enterprise_process_ontology_studio_v5_2_1.html`) | Local / Release Artifact (`v5.2.1`) |
| **Release `v5.2`** | Single-file workbench with Global Element Reuse & native OS Save/Open (`enterprise_process_ontology_studio_v5_2.html`) | Local / Release Artifact (`v5.2`) |
| **Quick Fix `v5.1.1`** | Deduplicated **Open Project...** single-file build (`enterprise_process_ontology_studio_v5_1_open_fixed.html`) | Release Artifact (`v5.1.1`) |
| **Release `v5.1`** | Single-file OWL 2 / RDF & BPMN 2.0 studio (`enterprise_process_ontology_studio_v5.1.html`) | [**GitHub Releases (`v5.1`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_1) |
| **Previous Freeze (`v5.0`)** | Frozen baseline single-file workbench (`enterprise_process_ontology_studio_v5.0.html`) | [**GitHub Releases (`v5.0`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_0) |
| **Offline Download** | Self-contained HTML builds and release archives on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **Docs & Release Artifacts** | Release notes, issue logs, dev logs, user guide, and mapping specs | [**`RELEASE_NOTES_v5.4.md`**](RELEASE_NOTES_v5.4.md) · [**`ISSUE-001`–`ISSUE-006`**](issue_logs/) · [**`release_notes/RELEASE_NOTES_v5.3.md`**](release_notes/RELEASE_NOTES_v5.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.3.md`**](release_notes/RELEASE_NOTES_v5.2.3.md) · [**`issue_logs/ISSUE_LOG_v5.2.3.md`**](issue_logs/ISSUE_LOG_v5.2.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.2.md`**](release_notes/RELEASE_NOTES_v5.2.2.md) · [**`issue_logs/ISSUE_LOG_v5.2.2.md`**](issue_logs/ISSUE_LOG_v5.2.2.md) · [**`release_notes/RELEASE_NOTES_v5.2.1.md`**](release_notes/RELEASE_NOTES_v5.2.1.md) · [**`release_notes/RELEASE_NOTES_v5.2.md`**](release_notes/RELEASE_NOTES_v5.2.md) · [**`user_guide/USER_GUIDE_v5.2.md`**](user_guide/USER_GUIDE_v5.2.md) · [**`epos_v5_2_semantic_mapping_specification.md`**](epos_v5_2_semantic_mapping_specification.md) · [**`epos_v5_2_object_data_properties_definition_list.md`**](epos_v5_2_object_data_properties_definition_list.md) · [**`epos_v5_2_excel_ready_mapping_matrix.md`**](epos_v5_2_excel_ready_mapping_matrix.md) · [**`release_notes/RELEASE_NOTES_v5.1.1.md`**](release_notes/RELEASE_NOTES_v5.1.1.md) · [**`release_notes/RELEASE_NOTES_v5.1.md`**](release_notes/RELEASE_NOTES_v5.1.md) · [**`release_notes/RELEASE_NOTES_v5.0.md`**](release_notes/RELEASE_NOTES_v5.0.md) |
| **License & Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](THIRD-PARTY-LICENSES.md) |

## Repository Content Structure

Aligned with [`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio):

```text
enterprise-process-ontology-studio/
├── .github/                                            # GitHub workflows & FUNDING.yml
├── bpmn-semantic-mapping/                              # BPMN-to-OWL semantic mapping docs
├── img/                                                # Diagrams & roadmap images (e.g., EPOS 6.0 roadmap)
├── issue_logs/                                         # Detailed findings & solutions logs (ISSUE-001..006 for v5.4, v5.2.x)
├── readme/                                             # Versioned README snapshots & history
├── ref/                                                # Reference materials & sample processes
├── release_notes/                                      # Versioned release notes (v5.0 → v5.4)
├── tool_file/                                          # Archived / versioned studio HTML builds
├── user_guide/                                         # End-user modeling & persistence guides (v5.2+)
├── enterprise_process_ontology_studio_v5_4-working3.html # Formal v5.4 single-file release build
├── RELEASE_NOTES_v5.4.md                               # Formal v5.4 GitHub release notes
├── epos_v5_2_excel_ready_mapping_matrix.md             # Tabular OP/DP mapping matrix
├── epos_v5_2_object_data_properties_definition_list.md # OP-001..OP-035 & DP-001..DP-028 definitions
├── epos_v5_2_semantic_mapping_specification.md         # BPMN-to-OWL 2 semantic mapping spec
├── README.md                                           # Comprehensive project overview & guide
├── THIRD-PARTY-LICENSES.md                             # Upstream library licenses & notices
└── LICENSE                                             # GPL-3.0-or-later license text
```

## What's New in `v5.4` (Frozen from `working3`)

* **Natural Alphanumeric Sorting (`A–Z, 1–9`) — `ISSUE-001`:**
  * Added centralized sorting helpers (`compareNaturalAZ`, `getElementDisplayLabel`, `sortProcessGroupsAZ`, `sortProcessesAZ`) using `localeCompare(..., { numeric: true, sensitivity: 'base' })`.
  * Automatically sorts **Process Groups**, **Processes inside groups**, **Active Diagram Elements**, and the **Ontology Model Tree** (Global Elements, type groups, and elements within each type group).
  * Enforces sorting automatically when opening projects (`applyOpenedProjectJson`) and creating groups/processes (`addProcessGroup`, `addProcessToGroup`).
* **Direct File System Save / Save As & Shortcuts — `ISSUE-002`:**
  * Integrated `window.showSaveFilePicker` and `window.showOpenFilePicker` with `currentProjectFileHandle` tracking for in-place `.proj.json` saves (with download fallback when unsupported).
  * Added keyboard shortcuts: `Ctrl/Cmd+N` (New), `Ctrl/Cmd+O` (Open), `Ctrl/Cmd+S` (Save), and `Ctrl/Cmd+Shift+S` (Save As).
* **Native BPMN 2.0.2 `calledElement` Support — `ISSUE-003`:**
  * Standardized `CallActivity` resolution and updates on native `businessObject.calledElement` (with backward-compatible fallback to `calledProcessId`).
  * Added Inspector advisories for unlinked `CallActivity` nodes and cross-group orchestration links.
* **Global Element Registry & Lane Parent-Pool Validation — `ISSUE-004`:**
  * Added cross-process reuse counts `(n)` in the Ontology Model Tree and Knowledge Graph.
  * Added parent-pool metadata resolution/backfill and guardrails when reusing global `bpmn:Lane` elements across processes.
* **Searchable Append Element Popover & Swimlane Containment — `ISSUE-005`:**
  * Injected `...` Append Element popover triggers into the palette and context pad with `bpmn-font` icons and Compensation elements.
  * Added automatic swimlane expansion and `flowNodeRef` assignment when appending shapes inside pools/lanes.
* **Resizable Workspace Splitters & Multi-Select — `ISSUE-006`:**
  * Added horizontal and vertical splitters across the sidebars, XML split view, and Ontology Graph/Code view.
  * Added `Shift+Click` multi-selection support in **Active Diagram Elements**.

### Included `v5.4` Issue Logs & Artifacts
* `enterprise_process_ontology_studio_v5_4-working3.html` (formal `v5.4` release build)
* `ISSUE-001_natural_alphanumeric_sorting.md`
* `ISSUE-002_file_system_save_open.md`
* `ISSUE-003_native_called_element.md`
* `ISSUE-004_global_elements_and_lane_guard.md`
* `ISSUE-005_append_popover_and_swimlanes.md`
* `ISSUE-006_splitters_and_multiselect.md`
* `RELEASE_NOTES_v5.4.md`

### Upgrade Notes (`v5.3` → `v5.4`)
* Existing `v5.3` `.proj.json` project files open directly in `v5.4`; groups and processes are automatically sorted `A–Z, 1–9` on load.
* Legacy `calledProcessId` mappings remain readable as fallbacks and are written to native BPMN `calledElement` on update.

## Previous Release Highlights (`v5.3`, `v5.2.3`, `v5.2.2`, `v5.2.1`, `v5.2`, `v5.1.1`, `v5.1`)

* **`v5.3` — `bpmn-js v18.33.1` Upgrade, Light-Theme Default & Model Tree Cleanup:** Upgraded the embedded BPMN 2.0.2 engine from `bpmn-js v17.11.1` to `v18.33.1`, enforced light mode as the default theme, and removed redundant per-item `v5.1` badges from the **Ontology Model Tree**.
* **`v5.2.3` — Active Diagram Elements Sync & Breadcrumb Parity:** Synchronized **Active Diagram Elements** with the active canvas on switch/load and verified breadcrumb & custom Base Ontology IRI continuity.
* **`v5.2.2` — Persistence Hardening, Global-Hub Sync & Repo Documentation:** Recomputed `globalElements` reuse counts deterministically, cleared pending debounced autosave timers before switching processes, and reset file handles cleanly on `New`/`Open`.
* **`v5.2.1` — Maintenance Fix & Mapping Alignment:** Synchronized `OP-001`–`OP-035` and `DP-001`–`DP-028` across the mapping matrix and stabilized multi-process `epos:Global_<Key>` exports.
* **`v5.2` — Cross-Process Global Element Reuse & IRI Scope:** Restored `IRI Scope` (`Process Specific` / `Ontology Global`), live IRI preview, pre-switch XML autosave, native OS Save/Open, and clean `<project>.proj.json` filenames.
* **`v5.1.1` — Open Project Menu & File Import Cleanup:** Deduplicated the **Open Project...** menu entry and file-input handler.
* **`v5.1` — `calledProcessId` & `calledElement` Semantic Fix:** Aligned `CallActivity` references between native BPMN 2.0 XML and OWL 2 / RDF (`epos:calledElementRef`).

## Dual-Architecture Mapping: EKA & SKDL (Expanded for `v5.0` → `v5.4`)

EPOS `v5.4` bridges operational BPMN 2.0.2 models into two complementary enterprise knowledge architectures:

| Architectural Lens | Primary Role | How EPOS `v5.4` Maps to It |
| ----- | ----- | ----- |
| **EKA (Enterprise Knowledge Architecture)** | Organizational semantics, governance umbrellas, shared enterprise participants, domain taxonomies, and cross-system traceability | Maps `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `LaneSet`/`Lane`, and 3-level `L1/L2/L3` OWL classes using `OP-001`–`OP-035` object properties and `DP-001`–`DP-028` data properties. Shared actors promoted to `Ontology Global` materialize as single canonical **`epos:Global_<Key>`** hubs with cross-process reuse counts `(n)` and parent-pool validation (`ISSUE-004`). |
| **SKDL (Semantic Knowledge & Decision / Execution Layer)** | Machine-consumable process contracts, composition boundaries, rollback/compensation semantics, and SPARQL/RAG graph traversal | Preserves strict BPMN 2.0.2 XML round-tripping on **`bpmn-js v18.33.1`**, native `CallActivity` (`businessObject.calledElement` → `epos:calledElementRef` with legacy `calledProcessId` fallback, `ISSUE-003`), swimlane-safe element appending (`ISSUE-005`), boundary/compensation events, and typed individuals guarded against `owl:Thing` collapse. |

## Core Capabilities

* **Zero-Backend Single-File Architecture:** Run locally in any modern browser with zero server setup or external database dependencies.
* **OMG BPMN 2.0.2 Modeling (`bpmn-js v18.33.1`):** Categorized searchable **Append Element** popover with `bpmn-font` icons, swimlane auto-expansion & `flowNodeRef` assignment, pools/lanes, sub-processes, call activities, and compensation events.
* **Deterministic Navigation (`v5.4`):** Natural alphanumeric sorting (`A–Z, 1–9`) across Process Groups, Processes, Active Diagram Elements, and the Ontology Model Tree, plus resizable horizontal/vertical splitters and `Shift+Click` multi-select.
* **Cross-Process Global Element Reuse:** Promote elements to `Ontology Global`, track synchronized reuse counts `(n)`, validate parent-pool membership for global `bpmn:Lane` reuse, and export SPARQL-ready `epos:Global_<Key>` triples.
* **OWL 2 / RDF Serialization & Knowledge Graph:** Real-time **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** generation alongside an interactive SVG Knowledge Graph with filtering, pan, and zoom.
* **Direct OS Project Persistence:** In-place **Save** and native **Save As...** / **Open Project...** via the File System Access API with `<project>.proj.json` naming and graceful download fallback.

## Comprehensive Tool Development History (`v1.0` → `v5.4`)

 1. **`v1.0`–`v4.3` (Workbench Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and initial graph/RDF prototypes.
 2. **`v4.4`–`v4.6.1` (Governance & Compliance):** `GPL-3.0-or-later` licensing, production `bpmn-js@17.11.1` loading, group organization, IRI Scope & uniqueness checks, and `TextAnnotation` parity.
 3. **`v4.7`–`v4.8` (BPMN Depth & Ergonomics):** Compensation modeling, Travel Booking sample workflows, categorized Append Element catalog, default-flow routing, and viewport controls.
 4. **`v4.9` (`working1`–`working14` Freeze):** Consolidated Process Group / Process hierarchy, drag-and-drop reorganization, and hierarchy inspector.
 5. **`v5.0` (`working1`–`working8` → Freeze):** Full EPOS `v5.0` 3-level OWL class registry, `OP-001`–`OP-032` & `DP-001`–`DP-026`, `LaneSet`/`Lane` parity, `owl:Thing` guards, and interactive SVG knowledge graph.
 6. **`v5.1` / `v5.1.1`:** `calledProcessId` / `calledElement` semantic fix and deduplicated **Open Project...** menu/file handler.
 7. **`v5.2`–`v5.2.3`:** Restored IRI Scope, `epos:Global_<Key>` hub reuse, pre-switch XML autosave, native OS File System Access API persistence, deterministic reuse counting, and Active Diagram Elements sync.
 8. **`v5.3`:** Upgraded to **`bpmn-js v18.33.1`**, enforced light-mode default, and cleaned redundant `v5.1` badges from the Ontology Model Tree.
 9. **`v5.4` (Current Release — frozen from `working3`):** Added natural alphanumeric sorting (`A–Z, 1–9`, `ISSUE-001`), direct File System Access save/save-as & shortcuts (`ISSUE-002`), native BPMN 2.0.2 `calledElement` conformance & Inspector advisories (`ISSUE-003`), global element reuse counts & lane parent-pool validation (`ISSUE-004`), searchable Append Element popover with swimlane containment (`ISSUE-005`), and resizable splitters with `Shift+Click` multi-select (`ISSUE-006`).

## Keyboard Shortcuts

| Shortcut | Context | Action |
| ----- | ----- | ----- |
| **`Ctrl/Cmd + N`** | Global | **New Project** (resets bound file handle) |
| **`Ctrl/Cmd + O`** | Global | **Open Project...** (native OS picker when supported) |
| **`Ctrl/Cmd + S`** | Global | **Save Project** (overwrites bound `.proj.json` file in place, or opens Save As) |
| **`Ctrl/Cmd + Shift + S`** | Global | **Save As...** (native OS picker, saves as `<project>.proj.json`) |
| **`Ctrl/Cmd + Enter`** | XML Source Editor | Apply XML changes to the BPMN canvas |
| **`A`** | Canvas / Global | Open **Append Element** categorized popover |
| **`Esc`** | Popovers / Inputs | Dismiss open Append Element popover |

## Source References & Acknowledgments

* **Process Modeling Upstream:** [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling)
* **Ontology & OWL Reference:** [`yasenstar/protege_pizza`](https://github.com/yasenstar/protege_pizza)
* **BPMN 2.0 Rendering Engine:** [`bpmn-io/bpmn-js`](https://github.com/bpmn-io/bpmn-js) (`v18.33.1` in EPOS `v5.3`–`v5.4`)

## License

The studio application is licensed under **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. Models, project snapshots, and exported ontologies belong to their authors.

Last updated at 2026-12-24