# Enterprise Process Ontology Studio — EPOS

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio `v5.3`** (`enterprise_process_ontology_studio_v5_3.html`, minor upgrade release over `v5.2.3`) is a zero-backend, single-file workbench built on [`bpmn-js v18.33.1`](https://github.com/bpmn-io/bpmn-js) that unifies **OMG BPMN 2.0.2** process modeling, **OWL 2 / RDF** serialization (Turtle & RDF/XML), cross-process **Global Element Reuse**, hierarchy-aware semantic inspection, and interactive SVG knowledge-graph exploration.

Building on the frozen `v5.0` semantic foundation, the `v5.1` `calledProcessId` / `calledElement` fix, the `v5.1.1` **Open Project...** deduplication, the **`v5.2`** feature release (**IRI Scope (`Process Specific` vs. `Ontology Global`)**, **multi-process `epos:Global_<Key>` hub serialization**, **pre-switch XML autosave**, **native OS File System Access API persistence**, and **clean `<project>.proj.json` filenames**), **`v5.2.1`** mapping alignment, **`v5.2.2`** global-hub reuse & autosave hardening, and **`v5.2.3`** diagram/inspector sync & breadcrumb parity, **`v5.3`** upgrades the core modeling engine to **`bpmn-js v18.33.1`**, enforces **light color scheme as the default theme**, and cleans up the **Ontology Model Tree** by removing redundant per-item `v5.1` version badges.

## Quick Access & Downloads

| Channel | Description | Link | 
| ----- | ----- | ----- | 
| **Release `v5.3` (Latest)** | Single-file workbench upgraded to `bpmn-js v18.33.1`, light-mode default, and cleaned Ontology Model Tree (`enterprise_process_ontology_studio_v5_3.html`) | Local / Release Artifact (`v5.3`) | 
| **Fix Release `v5.2.3`** | Single-file workbench with `v5.2.3` diagram/inspector sync & breadcrumb fixes (`enterprise_process_ontology_studio_v5_2_3.html`) | Local / Release Artifact (`v5.2.3`) | 
| **Fix Release `v5.2.2`** | Single-file workbench with `v5.2.2` persistence & global-hub fixes (`enterprise_process_ontology_studio_v5_2_2.html`) | Local / Release Artifact (`v5.2.2`) | 
| **Fix Release `v5.2.1`** | Single-file workbench with `v5.2.1` maintenance & mapping fixes (`enterprise_process_ontology_studio_v5_2_1.html`) | Local / Release Artifact (`v5.2.1`) | 
| **Release `v5.2`** | Single-file workbench with Global Element Reuse & native OS Save/Open (`enterprise_process_ontology_studio_v5_2.html`) | Local / Release Artifact (`v5.2`) | 
| **Quick Fix `v5.1.1`** | Deduplicated **Open Project...** single-file build (`enterprise_process_ontology_studio_v5_1_open_fixed.html`) | Release Artifact (`v5.1.1`) | 
| **Release `v5.1`** | Single-file OWL 2 / RDF & BPMN 2.0 studio (`enterprise_process_ontology_studio_v5.1.html`) | [**GitHub Releases (`v5.1`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_1) | 
| **Previous Freeze (`v5.0`)** | Frozen baseline single-file workbench (`enterprise_process_ontology_studio_v5.0.html`) | [**GitHub Releases (`v5.0`)**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_0) | 
| **Offline Download** | Self-contained HTML builds and release archives on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) | 
| **Docs & Release Artifacts** | Release notes, issue logs, dev logs, user guide, and mapping specs | [**`release_notes/RELEASE_NOTES_v5.3.md`**](release_notes/RELEASE_NOTES_v5.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.3.md`**](release_notes/RELEASE_NOTES_v5.2.3.md) · [**`issue_logs/ISSUE_LOG_v5.2.3.md`**](issue_logs/ISSUE_LOG_v5.2.3.md) · [**`release_notes/RELEASE_NOTES_v5.2.2.md`**](release_notes/RELEASE_NOTES_v5.2.2.md) · [**`issue_logs/ISSUE_LOG_v5.2.2.md`**](issue_logs/ISSUE_LOG_v5.2.2.md) · [**`release_notes/RELEASE_NOTES_v5.2.1.md`**](release_notes/RELEASE_NOTES_v5.2.1.md) · [**`release_notes/RELEASE_NOTES_v5.2.md`**](release_notes/RELEASE_NOTES_v5.2.md) · [**`user_guide/USER_GUIDE_v5.2.md`**](user_guide/USER_GUIDE_v5.2.md) · [**`epos_v5_2_semantic_mapping_specification.md`**](epos_v5_2_semantic_mapping_specification.md) · [**`epos_v5_2_object_data_properties_definition_list.md`**](epos_v5_2_object_data_properties_definition_list.md) · [**`epos_v5_2_excel_ready_mapping_matrix.md`**](epos_v5_2_excel_ready_mapping_matrix.md) · [**`release_notes/RELEASE_NOTES_v5.1.1.md`**](release_notes/RELEASE_NOTES_v5.1.1.md) · [**`release_notes/RELEASE_NOTES_v5.1.md`**](release_notes/RELEASE_NOTES_v5.1.md) · [**`release_notes/RELEASE_NOTES_v5.0.md`**](release_notes/RELEASE_NOTES_v5.0.md) | 
| **License & Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](THIRD-PARTY-LICENSES.md) | 

## Repository Content Structure

Aligned with [`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio):

```text
enterprise-process-ontology-studio/
├── .github/                                            # GitHub workflows & FUNDING.yml
├── bpmn-semantic-mapping/                              # BPMN-to-OWL semantic mapping docs
├── img/                                                # Diagrams & roadmap images (e.g., EPOS 6.0 roadmap)
├── issue_logs/                                         # Detailed findings & solutions logs (e.g., ISSUE_LOG_v5.2.3.md)
├── readme/                                             # Versioned README snapshots & history
├── ref/                                                # Reference materials & sample processes
├── release_notes/                                      # Versioned release notes (v5.0 → v5.3)
├── tool_file/                                          # Archived / versioned studio HTML builds
├── user_guide/                                         # End-user modeling & persistence guides (v5.2+)
├── enterprise_process_ontology_studio.html             # Latest single-file EPOS workbench (v5.3)
├── epos_v5_2_excel_ready_mapping_matrix.md             # Tabular OP/DP mapping matrix
├── epos_v5_2_object_data_properties_definition_list.md # OP-001..OP-035 & DP-001..DP-028 definitions
├── epos_v5_2_semantic_mapping_specification.md         # BPMN-to-OWL 2 semantic mapping spec
├── README.md                                           # Comprehensive project overview & guide
├── THIRD-PARTY-LICENSES.md                             # Upstream library licenses & notices
└── LICENSE                                             # GPL-3.0-or-later license text
```

## What's New in `v5.3`, `v5.2.3`, `v5.2.2`, `v5.2.1` & `v5.2` (plus `v5.1.1` & `v5.1`)

* **`v5.3` — `bpmn-js v18.33.1` Upgrade, Light-Theme Default & Model Tree Cleanup:**

  * Upgraded the embedded BPMN 2.0.2 modeling engine and stylesheets from `bpmn-js v17.11.1` to **`bpmn-js v18.33.1`** (with `unpkg` → `jsDelivr` CDN fallback).

  * Confirmed and enforced **light color scheme** as the default theme on first launch (`<html>` without `dark` class, `localStorage` key `eka-studio-theme` defaulting to `light`).

  * Removed the redundant per-item **`v5.1`** badge from the **Ontology Model Tree** (`renderOntologyModelTree()`) for a cleaner, higher-density sidebar.

  * Updated the application title, header badge, and Ontology view badge to **`v5.3`**.

* **`v5.2.3` — Active Diagram Elements Sync & Breadcrumb Parity:**

  * Synchronized the **Active Diagram Elements** inspector list and count with the active `bpmn-js` canvas on process switch and project load (`EPOS-523-01`).

  * Verified breadcrumb parity (`ProcessGroup / Process`) and custom **Base Ontology IRI (`epos:`)** continuity across multi-process enterprise projects (e.g., `VFS_Global_Retail_Operating_Standards`).

  * Updated the in-app header badge to `v5.2.3` and added [`issue_logs/ISSUE_LOG_v5.2.3.md`](issue_logs/ISSUE_LOG_v5.2.3.md) and [`release_notes/RELEASE_NOTES_v5.2.3.md`](release_notes/RELEASE_NOTES_v5.2.3.md).

* **`v5.2.2` — Persistence Hardening, Global-Hub Sync & Repo Documentation:**

  * Recomputed `globalElements` reuse counts `(N)` and `epos:referencesGlobalElement` / `epos:usedInProcess` triples deterministically across active and inactive processes to prevent stale counts after deletions or switches (`EPOS-522-01`).

  * Cleared pending debounced `scheduleProcessAutosave()` timers before `activeProcessId` changes to prevent cross-process XML buffer races (`EPOS-522-02`).

  * Reset native File System Access API handles reliably on **New Project** (`Ctrl/Cmd+N`) and fallback file-input **Open Project...** flows (`EPOS-522-03`).

  * Added the **Repository Content Structure** (including the dedicated `issue_logs/` folder) and **Source References & Acknowledgments** to `README.md`, plus a dedicated [`issue_logs/ISSUE_LOG_v5.2.2.md`](issue_logs/ISSUE_LOG_v5.2.2.md) (`EPOS-522-04`).

* **`v5.2.1` — Maintenance Fix & Mapping Alignment:** Synchronized `OP-001`–`OP-035` and `DP-001`–`DP-028` across the mapping matrix, hardened `saveCurrentProcessXml()` and native OS file handle state across process switches, and improved multi-process `epos:Global_<Key>` export stability.

* **`v5.2` — Cross-Process Global Element Reuse & IRI Scope:** Restored the `v4.4`-style **IRI Scope** toggle (`Process Specific` / `Ontology Global`), `LOCAL` / `GLOBAL` badge, and live **Computed OWL/RDF IRI** preview. Global elements appear in **Global Elements (All Processes)** with a **`(N)`** reuse count, render as shared green hub nodes in the SVG Knowledge Graph, and serialize to SPARQL-ready `epos:Global_<Key>` triples.

* **`v5.2` — Pre-Switch XML Autosave:** Added explicit `saveCurrentProcessXml()` flushing before process switches and debounced `scheduleProcessAutosave()` during modeling so edits are never lost when navigating between processes.

* **`v5.2` — Native OS Save / Open & File Menu Shortcuts:** Standardized **File** menu with `Ctrl/Cmd+N`, `Ctrl/Cmd+O`, `Ctrl/Cmd+S`, and `Ctrl/Cmd+Shift+S`, integrated **File System Access API** (`showSaveFilePicker` / `showOpenFilePicker`) for direct in-place overwrites, and simplified filenames to `<project>.proj.json`.

* **`v5.2` — Branding & Light-Theme Default:** Embedded the `EKA BPMN` logo offline as a base64 PNG data URI and defaulted initial launch to light mode.

* **`v5.1.1` — Open Project Menu & File Import Cleanup:** Deduplicated the **Open Project...** entry in the **File** menu, consolidated `<input id="open-project-file-input">`, and removed duplicate `handleOpenProjectFile(event)` wiring.

* **`v5.1` — `calledProcessId` & `calledElement` Semantic Fix:** Resolved `CallActivity` reference alignment between native BPMN 2.0 XML (`calledElement`) and OWL 2 / RDF (`epos:calledElementRef`).

## Dual-Architecture Mapping: EKA & SKDL (Expanded for `v5.0` → `v5.3`)

EPOS `v5.3` bridges operational BPMN 2.0.2 models into two complementary enterprise knowledge architectures. Since `v5.0`, semantic mapping has expanded from single-diagram class tagging into **multi-process identity scoping, cross-process graph hubs, and native BPMN-to-OWL property contracts**:

| Architectural Lens | Primary Role | How EPOS `v5.3` Maps to It | 
| ----- | ----- | ----- | 
| **EKA (Enterprise Knowledge Architecture)** | Organizational semantics, governance umbrellas, shared enterprise participants, domain taxonomies, and cross-system traceability | Maps `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `LaneSet`/`Lane`, and 3-level `L1/L2/L3` OWL classes using `OP-001`–`OP-035` object properties and `DP-001`–`DP-028` data properties. **Enhanced in `v5.2`–`v5.3`:** shared enterprise actors (e.g., `Customer`, `Guarantor`) promoted to `Ontology Global` materialize as single canonical **`epos:Global_<Key>`** hub individuals connected to every process via `epos:referencesGlobalElement` / `epos:usedInProcess`, enabling enterprise-wide governance queries with synchronized reuse counts. | 
| **SKDL (Semantic Knowledge & Decision / Execution Layer)** | Machine-consumable process contracts, composition boundaries, rollback/compensation semantics, and SPARQL/RAG graph traversal | Preserves strict BPMN 2.0.2 XML round-tripping on **`bpmn-js v18.33.1`**, native `CallActivity` (`calledElement` → `epos:calledElementRef` with legacy `calledProcessId` fallback), sub-process nesting, boundary/compensation events, typed individuals (guarded against `owl:Thing` collapse), and **enhanced in `v5.2`–`v5.3`:** `epos:iriScope`, `epos:reuseCount`, and `epos:hasParticipantReference` so downstream reasoners and agents can traverse every process route converging on a shared entity. | 

### How EKA & SKDL Mapping Evolved (`v5.0` → `v5.3`)

1. **`v5.0` (Taxonomy & Structural Baseline):** Introduced the 3-level EPOS `L1/L2/L3` class registry, `OP-001`–`OP-032`, `DP-001`–`DP-026`, `LaneSet`/`Lane` parity, and `owl:Thing` collapse guards.

2. **`v5.1` (Composition Semantics):** Aligned `CallActivity` native BPMN `calledElement` with `epos:calledElementRef` (`OP-026`) and legacy `calledProcessId` fallback, adding cross-group orchestration advisories.

3. **`v5.2` (Identity Scoping & Enterprise Hub Reuse):** Separated **process-local identity** (`<base><Process>_<Label>_<ElementId>`) from **enterprise-global identity** (`<base>Global_<Key>`), adding `OP-033`–`OP-035` and `DP-027`–`DP-028` to link multiple processes to one reusable semantic hub for SPARQL graph traversal.

4. **`v5.2.1` (Patch & Spec Alignment):** Hardened global-hub reuse synchronization, pre-switch autosave, and full documentation alignment with the Excel-ready mapping matrix.

5. **`v5.2.2` (Hardening & Documentation Release):** Eliminated stale `epos:Global_<Key>` counts and autosave race conditions, reset native OS file handles across `New`/`Open`, and formalized the repo structure and upstream references.

6. **`v5.2.3` (Sync & Continuity Release):** Synchronized **Active Diagram Elements** inspection with active canvas switches, verified breadcrumb & custom `Base Ontology IRI (epos:)` continuity, and confirmed full stability across all `v5.2` semantic mapping specs.

7. **`v5.3` (Current Release):** Upgraded the underlying BPMN modeling engine to **`bpmn-js v18.33.1`**, enforced default light-mode theming, and removed legacy `v5.1` badges from the **Ontology Model Tree**.

### How the Two Arcs Work Together

1. **Authoring Arc (BPMN → EKA):** Engineers model collaborations, pools, lanes, and governance groups; EPOS assigns `L3` OWL classes, promotes shared participants to `Ontology Global`, and exports compliant OWL 2 graphs.

2. **Operationalization Arc (SKDL → Execution & Graph Reasoning):** Downstream consumers query the exported `.ttl`/`.rdf` and `<project>.proj.json` artifacts to resolve cross-process dependencies, audit compensation paths, count global participant reuse across processes, and link processes to executable services.

## Core Capabilities

* **Zero-Backend Single-File Architecture:** Run locally in any modern browser with zero server setup or external database dependencies.

* **OMG BPMN 2.0.2 Modeling (`bpmn-js v18.33.1`):** Full `bpmn-js v18.33.1` editor with categorized **Append Element** catalog, pools/lanes, sub-processes, call activities, compensation events, default-flow routing, and `TextAnnotation` parity.

* **Cross-Process Global Element Reuse (`v5.2`+):** Promote any element to `Ontology Global`, track synchronized reuse counts `(N)` across active and inactive processes, and reuse via the inspector or **Ontology Model Tree**.

* **OWL 2 / RDF Serialization:** Real-time generation of **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** using the 3-level EPOS class registry (`L1/L2/L3`), `OP-001`–`OP-035`, and `DP-001`–`DP-028` with strict `owl:Thing` collapse guards.

* **Interactive SVG Knowledge Graph:** Explore nodes, `epos:calledElementRef` links, and multi-process `epos:referencesGlobalElement` hubs with filtering, pan, zoom, and Shift+Click multi-select.

* **Split & Full-Width XML Source View:** Direct BPMN 2.0 XML editing with resizable splitters and instant round-trip synchronization to the canvas.

* **Native OS Project Persistence (`v5.2`+):** Direct in-place **Save** and native **Save As...** / **Open Project...** via the File System Access API (with download/file-input fallback), clean `<project>.proj.json` naming, and race-free pre-switch XML autosave.

## Comprehensive Tool Development History (`v1.0` → `v5.3`)

 1. **`v1.0`–`v4.3` (Workbench Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and initial graph/RDF prototypes.

 2. **`v4.4`–`v4.6.1` (Governance & Compliance):** `GPL-3.0-or-later` licensing, production `bpmn-js@17.11.1` loading, group organization, IRI Scope & uniqueness checks, and `TextAnnotation` parity.

 3. **`v4.7`–`v4.8` (BPMN Depth & Ergonomics):** Compensation modeling, Travel Booking sample workflows, categorized Append Element catalog, default-flow routing, and viewport controls.

 4. **`v4.9` (`working1`–`working14` Freeze):** Consolidated Process Group / Process hierarchy, drag-and-drop reorganization, hierarchy inspector, and explicit freeze boundary while deferring ontology overhaul.

 5. **`v5.0` (`working1`–`working8` → Freeze):** Full EPOS `v5.0` 3-level OWL class registry, `OP-001`–`OP-032` & `DP-001`–`DP-026` serialization, `LaneSet`/`Lane` parity, `owl:Thing` guards, interactive SVG knowledge graph with filters/pan/zoom, resizable splitters, Shift+Click multi-select, full-width XML Source view, and formal `v5.0` freeze.

 6. **`v5.1` (Semantic Link Release):** Targeted fix for the `calledProcessId` and `calledElement` semantic issue.

 7. **`v5.1.1` (Quick Fix):** Deduplicated the **Open Project...** File menu item, `<input id="open-project-file-input">`, and `handleOpenProjectFile(event)` handler.

 8. **`v5.2` (`working1`–`working10` Release):** Restored `v4.4` **IRI Scope** controls, introduced `globalElements` cross-process reuse with `(N)` counters and SPARQL-ready `epos:Global_<Key>` hub nodes/triples, fixed process-switch data loss with pre-switch XML autosave, embedded the `EKA BPMN` logo offline, defaulted to light mode, added native OS **Save / Save As / Open** with File System Access API, and simplified filenames to `<project>.proj.json`.

 9. **`v5.2.1` (Patch Release):** Aligned mapping matrix documentation (`OP-001`–`OP-035`, `DP-001`–`DP-028`), hardened pre-switch autosave and file handle state, and stabilized multi-process `epos:Global_<Key>` Turtle / RDF/XML exports.

10. **`v5.2.2` (Hardening Release):** Hardened deterministic `epos:Global_<Key>` reuse counting, eliminated debounced XML autosave race conditions on rapid process switching, ensured native OS file handles reset cleanly on `New`/`Open`, and added the repository structure and upstream source references.

11. **`v5.2.3` (Sync & Continuity Release):** Synchronized **Active Diagram Elements** inspection with active canvas switches, verified breadcrumb & custom `Base Ontology IRI (epos:)` continuity, and confirmed full compatibility with the `v5.2` semantic mapping specs.

12. **`v5.3` (Current Release):** Upgraded modeling engine and CSS assets to **`bpmn-js v18.33.1`**, enforced light color scheme as the default theme, removed redundant `v5.1` badges from the **Ontology Model Tree**, and updated in-app `v5.3` branding.

## Keyboard Shortcuts

| Shortcut | Context | Action | 
| ----- | ----- | ----- | 
| **`Ctrl/Cmd + N`** | Global | **New Project** (resets bound file handle) | 
| **`Ctrl/Cmd + O`** | Global | **Open Project...** (native OS picker when supported) | 
| **`Ctrl/Cmd + S`** | Global | **Save Project** (overwrites bound file in place, or opens Save As) | 
| **`Ctrl/Cmd + Shift + S`** | Global | **Save As...** (native OS picker, saves as `<project>.proj.json`) | 
| **`Ctrl/Cmd + Enter`** | XML Source Editor | Apply XML changes to the BPMN canvas | 
| **`A`** | Canvas / Global | Open **Append Element** categorized popover | 
| **`Esc`** | Popovers / Inputs | Dismiss open Append Element popover | 

## Source References & Acknowledgments

EPOS builds on open-source tooling and reference repositories in the BPMN and Semantic Web communities:

* **Process Modeling Upstream:** [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling) — foundational BPMN 2.0 modeling workbench, licensing baseline (`GPL-3.0-or-later`), and zero-backend single-file architecture lineage.

* **Ontology & OWL Reference:** [`yasenstar/protege_pizza`](https://github.com/yasenstar/protege_pizza) — reference OWL/Protégé ontology modeling patterns used to inform semantic class/property structuring and ontology interoperability.

* **BPMN 2.0 Rendering Engine:** [`bpmn-io/bpmn-js`](https://github.com/bpmn-io/bpmn-js) (`v18.33.1` in EPOS `v5.3`; previously `v17.11.1` through `v5.2.3`) — OMG BPMN 2.0.2 diagramming toolkit and XML serializer.

## License

The studio application is licensed under **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. Models, project snapshots, and exported ontologies belong to their authors.

Last updated at 2026-12-24