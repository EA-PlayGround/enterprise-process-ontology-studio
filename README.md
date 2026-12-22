# Enterprise Process Ontology Studio — EPOS

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio `v5.1.1`** (`enterprise_process_ontology_studio_v5_1_open_fixed.html`, building on the `v5.1` baseline `enterprise_process_ontology_studio_v5.1.html`) is a zero-backend, single-file workbench built on [`bpmn-js v17.11.1`](https://github.com/bpmn-io/bpmn-js) that unifies **OMG BPMN 2.0** process modeling, **OWL 2 / RDF** serialization (Turtle & RDF/XML), hierarchy-aware semantic inspection, and interactive SVG knowledge-graph exploration.

Building on the frozen `v5.0` semantic foundation and the `v5.1` `calledProcessId` / `calledElement` fix, **`v5.1.1`** is a quick-fix maintenance release that cleans up duplicate **Open Project...** menu, input, and handler wiring while preserving the `v5.1` semantic and JSON import workflow.

## Quick Access & Downloads

| Channel | Description | Link |
| :--- | :--- | :--- |
| **Quick Fix `v5.1.1` (Latest)** | Deduplicated **Open Project...** single-file build (`enterprise_process_ontology_studio_v5_1_open_fixed.html`) | Local / Release Artifact (`v5.1.1`) |
| **Release `v5.1` (Baseline)** | Single-file OWL 2 / RDF & BPMN 2.0 studio (`enterprise_process_ontology_studio_v5.1.html`) | [**GitHub Releases (`v5.1`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_1) |
| **Previous Freeze (`v5.0`)** | Frozen baseline single-file workbench (`enterprise_process_ontology_studio_v5.0.html`) | [**GitHub Releases (`v5.0`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_0) |
| **Offline Download** | Self-contained HTML builds and release archives on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **Docs & Release Artifacts** | Release notes, dev log, audit, and user guide | [**`RELEASE_NOTES_v5.1.1.md`**](RELEASE_NOTES_v5.1.1.md) · [**`RELEASE_NOTES_v5.1.md`**](RELEASE_NOTES_v5.1.md) · [**`RELEASE_NOTES_v5.0.md`**](RELEASE_NOTES_v5.0.md) · [**`epos_v5_0_development_log.md`**](epos_v5_0_development_log.md) · [**`epos_v5_0_release_audit.md`**](epos_v5_0_release_audit.md) · [**`USER_GUIDE_v5.0.md`**](USER_GUIDE_v5.0.md) |
| **License & Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) |

## What's New in `v5.1.1` & `v5.1`

* **`v5.1.1` — Open Project Menu & File Import Cleanup:** Deduplicated the **Open Project...** entry in the **File** menu, consolidated `<input id="open-project-file-input">` to a single element, and removed the duplicate `handleOpenProjectFile(event)` handler while keeping the `bpmn-js@17.11.1` baseline and `openProjectJson()` / `handleOpenProjectFile(ev)` JSON import workflow intact.
* **`v5.1` — `calledProcessId` & `calledElement` Semantic Fix:** Resolves the semantic issue involving `calledProcessId` and `calledElement` references for `CallActivity` elements, ensuring accurate alignment between BPMN 2.0 XML and the exported OWL 2 / RDF representation.

## Dual-Architecture Mapping: EKA & SKDL

EPOS `v5.1` / `v5.1.1` is designed to bridge operational process models into two complementary enterprise knowledge architectures:

| Architectural Lens | Primary Role | How EPOS `v5.1` / `v5.1.1` Maps to It |
| :--- | :--- | :--- |
| **EKA (Enterprise Knowledge Architecture)** | Organizational semantics, governance umbrellas, domain taxonomies, and cross-system traceability | Maps `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `LaneSet`/`Lane`, and 3-level `L1/L2/L3` OWL classes with `OP-001`–`OP-032` object properties and `DP-001`–`DP-026` data properties into Turtle/RDF/XML graphs. |
| **SKDL (Semantic Knowledge & Decision / Execution Layer)** | Machine-consumable process contracts, composition boundaries, rollback/compensation semantics, and graph querying | Preserves BPMN 2.0 XML round-tripping, fixed `CallActivity` (`calledProcessId` / `calledElement` / `epos:calledElementRef`) semantics, sub-process nesting, boundary/compensation events, and typed individuals (guarded against `owl:Thing` collapse) for downstream reasoning, RAG/KG grounding, and orchestration. |

### How the Two Arcs Work Together

1. **Authoring Arc (BPMN → EKA):** Engineers model collaborations, pools, lanes, and governance groups; EPOS assigns `L3` OWL classes and exports compliant OWL 2 graphs.
2. **Operationalization Arc (SKDL → Execution & Graph Reasoning):** Downstream consumers query the exported `.ttl`/`.rdf` and `.v5.1.proj.json` / `.v5.proj.json` artifacts to resolve dependencies, audit compensation paths, and link processes to executable services.

## Core Capabilities

* **Zero-Backend Single-File Architecture:** Run locally in any modern browser with zero server setup or external database dependencies.
* **OMG BPMN 2.0 Modeling:** Full `bpmn-js v17.11.1` editor with categorized Append Element catalog, pools/lanes, sub-processes, call activities, compensation events, default-flow routing, and `TextAnnotation` parity.
* **OWL 2 / RDF Serialization:** Real-time generation of **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** using the 3-level EPOS class registry (`L1/L2/L3`), `OP-001`–`OP-032`, and `DP-001`–`DP-026` with strict `owl:Thing` collapse guards.
* **Interactive SVG Knowledge Graph:** Explore nodes and semantic relationships directly in the browser with filtering, pan, zoom, and Shift+Click multi-select.
* **Split & Full-Width XML Source View:** Direct BPMN 2.0 XML editing with resizable splitters and instant round-trip synchronization to the canvas.
* **Project Persistence & Import:** Save snapshots and import `.json` / `.proj.json` files (including legacy `diagrams` / `groups` / `ontologyGroups` shapes and `v5.1` `processes` / `processGroups` structures) via the deduplicated **Open Project...** flow.

## Comprehensive Tool Development History (`v1.0` → `v5.1.1`)

1. **`v1.0`–`v4.3` (Workbench Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and initial graph/RDF prototypes.
2. **`v4.4`–`v4.6.1` (Governance & Compliance):** `GPL-3.0-or-later` licensing, production `bpmn-js@17.11.1` loading, group organization, IRI uniqueness checks, and `TextAnnotation` parity.
3. **`v4.7`–`v4.8` (BPMN Depth & Ergonomics):** Compensation modeling, Travel Booking sample workflows, categorized Append Element catalog, default-flow routing, and viewport controls.
4. **`v4.9` (`working1`–`working14` Freeze):** Consolidated Process Group / Process hierarchy, drag-and-drop reorganization, hierarchy inspector, and explicit freeze boundary while deferring ontology overhaul.
5. **`v5.0` (`working1`–`working8` → Freeze):** Full EPOS `v5.0` 3-level OWL class registry, `OP-001`–`OP-032` & `DP-001`–`DP-026` serialization, `LaneSet`/`Lane` parity, `owl:Thing` guards, interactive SVG knowledge graph with filters/pan/zoom, resizable splitters, Shift+Click multi-select, full-width XML Source view, and formal `v5.0` freeze.
6. **`v5.1` (Semantic Link Release):** Targeted fix for the `calledProcessId` and `calledElement` semantic issue.
7. **`v5.1.1` (Current Quick Fix):** Deduplicated the **Open Project...** File menu item, `<input id="open-project-file-input">`, and `handleOpenProjectFile(event)` handler while keeping the `v5.1` JSON import workflow intact.

## Keyboard Shortcuts & Project Import Notes

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`A`** | Canvas / Global | Open **Append Element** categorized popover |
| **`Ctrl/Cmd + S`** | Global | Save project snapshot (`.v5.1.proj.json`) |
| **`Ctrl/Cmd + Enter`** | XML Source Editor | Apply XML changes to the BPMN canvas |
| **`Esc`** | Popovers / Inputs | Dismiss open Append Element popover |

> **Note on Project Loading:** JSON / `.proj.json` project loading is wired through the single deduplicated **File → Open Project...** action (`openProjectJson()` / `handleOpenProjectFile(ev)`), supporting both `v5.1` and legacy project schemas. Broader keyboard shortcut customization remains deferred to a future release.

## License

The studio application is licensed under **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. Models, project snapshots, and exported ontologies belong to their authors.

Last updated at 2026-12-22