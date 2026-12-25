# Enterprise Process Ontology Studio — EPOS

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio `v5.5`** (`enterprise_process_ontology_studio_v5_5.html`, frozen single-file release over `v5.4`) is a zero-backend workbench built on [`bpmn-js v18.33.1`](https://github.com/bpmn-io/bpmn-js) that unifies **OMG BPMN 2.0.2** process modeling, **OWL 2 / RDF** serialization (Turtle & RDF/XML), cross-process **Global Element Reuse**, hierarchy-aware semantic inspection, and interactive SVG knowledge-graph exploration.

Building on the `v5.4` (`working3`) foundation, **`v5.5`** freezes the release metadata (`v5.5`), cleans the **EPOS OWL Classes** inspector header (`ISS-001` / `ISS-002`), and documents all 12 resolved issue-log items (`ISS-001`–`ISS-012`) tracking [`V5.5-` issues on GitHub](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/issues?q=is%3Aissue+AND+V5.5-).

## Quick Access & Downloads

| Channel | Description | Link |
| ----- | ----- | ----- |
| **Release `v5.5` (Frozen Latest)** | Frozen single-file workbench with clean **EPOS OWL Classes** header, `v5.5` metadata freeze, and all 12 `ISS-001`–`ISS-012` workflows (`enterprise_process_ontology_studio_v5_5.html`) | Local / Release Artifact (`v5.5`) |
| **Release `v5.4`** | Formal `working3` single-file workbench with natural `A–Z, 1–9` sorting, File System Access save/open, native `calledElement`, lane parent-pool guard, swimlane-aware append popover, and splitters/multi-select (`enterprise_process_ontology_studio_v5_4-working3.html`) | Local / Release Artifact (`v5.4`) |
| **Release `v5.3`** | Single-file workbench upgraded to `bpmn-js v18.33.1`, light-mode default, and cleaned Ontology Model Tree (`enterprise_process_ontology_studio_v5_3.html`) | Local / Release Artifact (`v5.3`) |
| **Fix Release `v5.2.3`** | Single-file workbench with `v5.2.3` diagram/inspector sync & breadcrumb fixes (`enterprise_process_ontology_studio_v5_2_3.html`) | Local / Release Artifact (`v5.2.3`) |
| **Fix Release `v5.2.2`** | Single-file workbench with `v5.2.2` persistence & global-hub fixes (`enterprise_process_ontology_studio_v5_2_2.html`) | Local / Release Artifact (`v5.2.2`) |
| **Fix Release `v5.2.1`** | Single-file workbench with `v5.2.1` maintenance & mapping fixes (`enterprise_process_ontology_studio_v5_2_1.html`) | Local / Release Artifact (`v5.2.1`) |
| **Release `v5.2`** | Single-file workbench with Global Element Reuse & native OS Save/Open (`enterprise_process_ontology_studio_v5_2.html`) | Local / Release Artifact (`v5.2`) |
| **Quick Fix `v5.1.1`** | Deduplicated **Open Project...** single-file build (`enterprise_process_ontology_studio_v5_1_open_fixed.html`) | Release Artifact (`v5.1.1`) |
| **Release `v5.1`** | Single-file OWL 2 / RDF & BPMN 2.0 studio (`enterprise_process_ontology_studio_v5.1.html`) | [**GitHub Releases (`v5.1`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_1) |
| **Previous Freeze (`v5.0`)** | Frozen baseline single-file workbench (`enterprise_process_ontology_studio_v5.0.html`) | [**GitHub Releases (`v5.0`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_0) |
| **Offline Download** | Self-contained HTML builds and release archives on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **Docs & Release Artifacts** | Release notes, issue logs, dev logs, user guide, and mapping specs | [**`RELEASE_NOTES_v5.5.md`**](RELEASE_NOTES_v5.5.md) · [**`epos_studio_v5_5_issue_log.md`**](epos_studio_v5_5_issue_log.md) · [**`epos_v5_5_semantic_mapping_specification_reference_complete.md`**](epos_v5_5_semantic_mapping_specification_reference_complete.md) · [**`RELEASE_NOTES_v5.4.md`**](RELEASE_NOTES_v5.4.md) · [**`ISSUE-001`–`ISSUE-006`**](issue_logs/) · [**`release_notes/RELEASE_NOTES_v5.3.md`**](release_notes/RELEASE_NOTES_v5.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.3.md`**](release_notes/RELEASE_NOTES_v5.2.3.md) · [**`issue_logs/ISSUE_LOG_v5.2.3.md`**](issue_logs/ISSUE_LOG_v5.2.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.2.md`**](release_notes/RELEASE_NOTES_v5.2.2.md) · [**`issue_logs/ISSUE_LOG_v5.2.2.md`**](issue_logs/ISSUE_LOG_v5.2.2.md) · [**`release_notes/RELEASE_NOTES_v5.2.1.md`**](release_notes/RELEASE_NOTES_v5.2.1.md) · [**`release_notes/RELEASE_NOTES_v5.2.md`**](release_notes/RELEASE_NOTES_v5.2.md) · [**`user_guide/USER_GUIDE_v5.2.md`**](user_guide/USER_GUIDE_v5.2.md) · [**`epos_v5_2_semantic_mapping_specification.md`**](epos_v5_2_semantic_mapping_specification.md) · [**`epos_v5_2_object_data_properties_definition_list.md`**](epos_v5_2_object_data_properties_definition_list.md) · [**`epos_v5_2_excel_ready_mapping_matrix.md`**](epos_v5_2_excel_ready_mapping_matrix.md) · [**`release_notes/RELEASE_NOTES_v5.1.1.md`**](release_notes/RELEASE_NOTES_v5.1.1.md) · [**`release_notes/RELEASE_NOTES_v5.1.md`**](release_notes/RELEASE_NOTES_v5.1.md) · [**`release_notes/RELEASE_NOTES_v5.0.md`**](release_notes/RELEASE_NOTES_v5.0.md) |
| **License & Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](THIRD-PARTY-LICENSES.md) |

## Repository Content Structure

Aligned with [`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio):

```text
enterprise-process-ontology-studio/
├── .github/                                            # GitHub workflows & FUNDING.yml
├── bpmn-semantic-mapping/                              # BPMN-to-OWL semantic mapping docs
├── img/                                                # Diagrams & roadmap images (e.g., EPOS 6.0 roadmap)
├── issue_logs/                                         # Detailed findings & solutions logs (ISS-001..012 for v5.5, v5.4, v5.2.x)
├── readme/                                             # Versioned README snapshots & history
├── ref/                                                # Reference materials & sample processes
├── release_notes/                                      # Versioned release notes (v5.0 → v5.5)
├── tool_file/                                          # Archived / versioned studio HTML builds
├── user_guide/                                         # End-user modeling & persistence guides (v5.2+)
├── enterprise_process_ontology_studio_v5_5.html        # Frozen v5.5 single-file release build
├── enterprise_process_ontology_studio_v5_4-working3.html # Formal v5.4 single-file release build
├── RELEASE_NOTES_v5.5.md                               # Formal v5.5 GitHub release notes
├── epos_studio_v5_5_issue_log.md                       # Consolidated v5.5 issue & resolution log (ISS-001..012)
├── epos_v5_5_semantic_mapping_specification_reference_complete.md # Reconciled v5.5 semantic mapping reference
├── RELEASE_NOTES_v5.4.md                               # Formal v5.4 GitHub release notes
├── epos_v5_2_excel_ready_mapping_matrix.md             # Tabular OP/DP mapping matrix
├── epos_v5_2_object_data_properties_definition_list.md # OP-001..OP-035 & DP-001..DP-028 definitions
├── epos_v5_2_semantic_mapping_specification.md         # BPMN-to-OWL 2 semantic mapping spec
├── README.md                                           # Comprehensive project overview & guide
├── THIRD-PARTY-LICENSES.md                             # Upstream library licenses & notices
└── LICENSE                                             # GPL-3.0-or-later license text
```

## What's New in `v5.5` (Frozen Release)

* **Clean EPOS OWL Classes Title — `ISS-001`:** Removed the legacy `v5.1` label from the Right Inspector's **EPOS OWL Classes** panel heading and HTML comment so it renders strictly as **EPOS OWL CLASSES**.
* **Version Freeze (`v5.5`) — `ISS-002`:** Froze `<title>`, the top header badge, and `STUDIO_VERSION = '5.5'` in `enterprise_process_ontology_studio_v5_5.html`.
* **Consolidated Issue Log (`ISS-001`–`ISS-012`):** Tracks all 12 verified workflows under [`V5.5-` issues](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/issues?q=is%3Aissue+AND+V5.5-), covering native `bpmn:calledElement` (`ISS-003`), IRI scope & reuse governance (`ISS-004`), global lane parent-pool validation (`ISS-005`), searchable `...` append popover (`ISS-006`), swimlane auto-expansion & `flowNodeRef` (`ISS-007`), resizable splitters (`ISS-008`), live OWL 2 / RDF export (`ISS-009`), interactive SVG Knowledge Graph (`ISS-010`), File System Access save/open (`ISS-011`), and drag-and-drop / multi-select hierarchy (`ISS-012`).

### Included `v5.5` Artifacts
* `enterprise_process_ontology_studio_v5_5.html` (frozen `v5.5` single-file release build)
* `RELEASE_NOTES_v5.5.md` (detailed GitHub release notes)
* `epos_studio_v5_5_issue_log.md` (issue & resolution log `ISS-001`–`ISS-012`)
* `epos_v5_5_semantic_mapping_specification_reference_complete.md` (reconciled `v5.5` semantic mapping reference)

### Upgrade Notes (`v5.4` → `v5.5`)
* Existing `v5.4` `.proj.json` project files open directly in `v5.5`; saving updates `studioVersion` to `"5.5"`.
* Core OWL 2 `OP-001`–`OP-035` and `DP-001`–`DP-028` semantics remain unchanged from `v5.4`.

## Previous Release Highlights (`v5.4`, `v5.3`, `v5.2.3`, `v5.2.2`, `v5.2.1`, `v5.2`, `v5.1.1`, `v5.1`)

* **`v5.4` (`working3` Freeze):** Added natural alphanumeric sorting (`A–Z, 1–9`), direct File System Access save/save-as & shortcuts, native BPMN 2.0.2 `calledElement` conformance & Inspector advisories, global element reuse counts & lane parent-pool validation, searchable Append Element popover with swimlane containment, and resizable splitters with `Shift+Click` multi-select.
* **`v5.3` — `bpmn-js v18.33.1` Upgrade, Light-Theme Default & Model Tree Cleanup:** Upgraded the embedded BPMN 2.0.2 engine from `bpmn-js v17.11.1` to `v18.33.1`, enforced light mode as the default theme, and removed redundant per-item `v5.1` badges from the **Ontology Model Tree**.
* **`v5.2.3` — Active Diagram Elements Sync & Breadcrumb Parity:** Synchronized **Active Diagram Elements** with the active canvas on switch/load and verified breadcrumb & custom Base Ontology IRI continuity.
* **`v5.2.2` — Persistence Hardening, Global-Hub Sync & Repo Documentation:** Recomputed `globalElements` reuse counts deterministically, cleared pending debounced autosave timers before switching processes, and reset file handles cleanly on `New`/`Open`.
* **`v5.2.1` — Maintenance Fix & Mapping Alignment:** Synchronized `OP-001`–`OP-035` and `DP-001`–`DP-028` across the mapping matrix and stabilized multi-process `epos:Global_<Key>` exports.
* **`v5.2` — Cross-Process Global Element Reuse & IRI Scope:** Restored `IRI Scope` (`Process Specific` / `Ontology Global`), live IRI preview, pre-switch XML autosave, native OS Save/Open, and clean `<project>.proj.json` filenames.
* **`v5.1.1` — Open Project Menu & File Import Cleanup:** Deduplicated the **Open Project...** menu entry and file-input handler.
* **`v5.1` — `calledProcessId` & `calledElement` Semantic Fix:** Aligned `CallActivity` references between native BPMN 2.0 XML and OWL 2 / RDF (`epos:calledElementRef`).

## Dual-Architecture Mapping: EKA & SKDL (Expanded for `v5.0` → `v5.5`)

EPOS `v5.5` bridges operational BPMN 2.0.2 models into two complementary enterprise knowledge architectures:

| Architectural Lens | Primary Role | How EPOS `v5.5` Maps to It |
| ----- | ----- | ----- |
| **EKA (Enterprise Knowledge Architecture)** | Organizational semantics, governance umbrellas, shared enterprise participants, domain taxonomies, and cross-system traceability | Maps `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `LaneSet`/`Lane`, and 3-level `L1/L2/L3` OWL classes using `OP-001`–`OP-035` object properties and `DP-001`–`DP-028` data properties. Shared actors promoted to `Ontology Global` materialize as single canonical **`epos:Global_<Key>`** hubs with cross-process reuse counts `(n)` and parent-pool validation (`ISS-004`, `ISS-005`). |
| **SKDL (Semantic Knowledge & Decision / Execution Layer)** | Machine-consumable process contracts, composition boundaries, rollback/compensation semantics, and SPARQL/RAG graph traversal | Preserves strict BPMN 2.0.2 XML round-tripping on **`bpmn-js v18.33.1`**, native `CallActivity` (`businessObject.calledElement` → `epos:calledElementRef` with legacy `calledProcessId` fallback, `ISS-003`), swimlane-safe element appending (`ISS-007`), boundary/compensation events, and typed individuals guarded against `owl:Thing` collapse (`ISS-009`). |

## Core Capabilities

* **Zero-Backend Single-File Architecture:** Run locally in any modern browser with zero server setup or external database dependencies.
* **OMG BPMN 2.0.2 Modeling (`bpmn-js v18.33.1`):** Categorized searchable **Append Element** popover with `bpmn-font` icons, swimlane auto-expansion & `flowNodeRef` assignment, pools/lanes, sub-processes, call activities, and compensation events.
* **Deterministic Navigation (`v5.4`–`v5.5`):** Natural alphanumeric sorting (`A–Z, 1–9`) across Process Groups, Processes, Active Diagram Elements, and the Ontology Model Tree, plus resizable horizontal/vertical splitters and `Shift+Click` multi-select.
* **Cross-Process Global Element Reuse:** Promote elements to `Ontology Global`, track synchronized reuse counts `(n)`, validate parent-pool membership for global `bpmn:Lane` reuse, and export SPARQL-ready `epos:Global_<Key>` triples.
* **OWL 2 / RDF Serialization & Knowledge Graph:** Real-time **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** generation alongside an interactive SVG Knowledge Graph with filtering, pan, and zoom.
* **Direct OS Project Persistence:** In-place **Save** and native **Save As...** / **Open Project...** via the File System Access API with `<project>.proj.json` naming and graceful download fallback.

## Comprehensive Tool Development History (`v1.0` → `v5.5`)

 1. **`v1.0`–`v4.3` (Workbench Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and initial graph/RDF prototypes.
 2. **`v4.4`–`v4.6.1` (Governance & Compliance):** `GPL-3.0-or-later` licensing, production `bpmn-js@17.11.1` loading, group organization, IRI Scope & uniqueness checks, and `TextAnnotation` parity.
 3. **`v4.7`–`v4.8` (BPMN Depth & Ergonomics):** Compensation modeling, Travel Booking sample workflows, categorized Append Element catalog, default-flow routing, and viewport controls.
 4. **`v4.9` (`working1`–`working14` Freeze):** Consolidated Process Group / Process hierarchy, drag-and-drop reorganization, and hierarchy inspector.
 5. **`v5.0` (`working1`–`working8` → Freeze):** Full EPOS `v5.0` 3-level OWL class registry, `OP-001`–`OP-032` & `DP-001`–`DP-026`, `LaneSet`/`Lane` parity, `owl:Thing` guards, and interactive SVG knowledge graph.
 6. **`v5.1` / `v5.1.1`:** `calledProcessId` / `calledElement` semantic fix and deduplicated **Open Project...** menu/file handler.
 7. **`v5.2`–`v5.2.3`:** Restored IRI Scope, `epos:Global_<Key>` hub reuse, pre-switch XML autosave, native OS File System Access API persistence, deterministic reuse counting, and Active Diagram Elements sync.
 8. **`v5.3`:** Upgraded to **`bpmn-js v18.33.1`**, enforced light-mode default, and cleaned redundant `v5.1` badges from the Ontology Model Tree.
 9. **`v5.4` (Frozen from `working3`):** Added natural alphanumeric sorting (`A–Z, 1–9`), direct File System Access save/save-as & shortcuts, native BPMN 2.0.2 `calledElement` conformance & Inspector advisories, global element reuse counts & lane parent-pool validation, searchable Append Element popover with swimlane containment, and resizable splitters with `Shift+Click` multi-select.
 10. **`v5.5` (Current Frozen Release):** Removed the legacy `v5.1` label from the **EPOS OWL Classes** panel header (`ISS-001`), froze release metadata to `v5.5` (`ISS-002`), and consolidated all 12 `ISS-001`–`ISS-012` workflows.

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
* **BPMN 2.0 Rendering Engine:** [`bpmn-io/bpmn-js`](https://github.com/bpmn-io/bpmn-js) (`v18.33.1` in EPOS `v5.3`–`v5.5`)

## License

The studio application is licensed under **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. Models, project snapshots, and exported ontologies belong to their authors.

Last updated at 2026-12-25