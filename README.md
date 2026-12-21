# Enterprise Process Ontology Studio -- EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

[![Version](https://img.shields.io/badge/version-v4.8-5a728ae)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v4_8)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-f59e0b.svg)](https://www.omg.org/spec/BPMN/2.0/)
![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg?label=SourceForge%20Downloads&color=blue)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

![epos-cover](img/EPOS-cover.jpeg)

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio (by Yasen) `v4.8` (`v4_8`)** is a single-file, zero-backend web application and semantic architecture workbench for designing, inspecting, mapping, visualizing, and exporting **OMG BPMN 2.0** process diagrams alongside a live **OWL / RDF Ontology Knowledge Graph**. Built on [`bpmn-js v17.11.1`](https://github.com/bpmn-io/bpmn-js), it connects visual process modeling with **Executable Knowledge Architecture ($EKA$)**, the **Semantic Knowledge Development Lifecycle (SKDL)**, **DMN** decision logic, and **RDF / OWL** semantic standards.

Building on the **`v4.4`** open-source license compliance (`GPL-3.0-or-later`), explicit user-output freedom, third-party attributions, and ~61% smaller production `bpmn-js` runtime bundle, **`v4.5`–`v4.6.1`** delivered cross-project Ontology Model Tree workflows, hard real-time IRI uniqueness validation, `TextAnnotation` semantic parity, and patch-level stabilization; **`v4.7`** added full **BPMN 2.0 Compensation** modeling and semantic mapping, a clean color-free **Travel Booking & Cancellation** default sample, a complete VS Code–style categorized **Append Element** menu, and **Duplicate IRI** peer highlighting; and **`v4.8` (Frozen `v4_8`)** adds **default flow handling**, an interactive **graph visual experience to explore the graph**, **improved canvas control buttons**, and expanded **`v4.8` context** in semantic mapping.

---

## 🌐 Quick Access & Downloads

| Channel | Description | Link |
| :--- | :--- | :--- |
| **Latest Release (`v4.8`)** | Enterprise Process Ontology Studio frozen `v4_8` single-file HTML build with default flow handling, graph visual exploration, improved canvas control buttons, and all `v4.7` compensation features | [**GitHub Releases**](https://github.com/EA-PlayGround/process_modeling/releases) |
| **Offline Download** | Self-contained HTML builds and release files on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **User Guide & Semantic Spec** | Workspace overview, keyboard shortcuts, and normative BPMN 2.0 → OWL/RDF mapping rules | [**`USER_GUIDE_v4.8_CONTEXT.md`**](USER_GUIDE_v4.8_CONTEXT.md) · [**`SEMANTIC_MAPPING.md`**](SEMANTIC_MAPPING.md) · [**`RELEASE_NOTES_v4.8.md`**](RELEASE_NOTES_v4.8.md) · [**`epos_v4_8_working_log.md`**](epos_v4_8_working_log.md) |
| **License & Third-Party Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) |
| **Archived Versions** | Historical builds in the repository `archive` subfolder and SourceForge file downloads | [**Archive Subfolder (`./archive/`)**](./archive/) · [**GitHub Archive Folder**](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive) · [**SourceForge Files (`v4.7`, `v4.6.1`, `v4.4`, `v4.3`, `v4.2`, `v4.1`, `v4.0`, `v3.0`, `v2.0`, `v1.x`)**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |

[![Download Enterprise Process Ontology Studio -EPOS](https://a.fsdn.com/con/app/sf-download-button)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

---

## ✨ What's New in `v4.8`, `v4.7`, `v4.6` / `v4.6.1` & Core Capabilities

### 0. Default Flow Handling, Graph Visual Exploration & Improved Canvas Controls (`v4.8` / `v4_8`)
- **Default Flow Handling:** Explicit default sequence flow handling ensures predictable fallback routing when no conditional branch matches, surfaced in both BPMN diagrams and semantic mapping (`ex:hasDefaultFlow` / `ex:isDefaultFlow`).
- **Graph Visual & Interactive Exploration:** Added a dedicated **graph visual** experience allowing users to visually explore nodes, trace dependencies, inspect semantic IRIs, and navigate complex process/ontology relationships.
- **Improved Canvas Control Buttons:** Refined viewport and navigation control buttons for clearer iconography and smoother interaction across both the BPMN canvas and ontology graph.
- **Six-Iteration Freeze (`working1`–`working6` → `v4_8`):** Completed full scope alignment, edge-case handling, technical verification, and editorial polish before freezing `v4_8`.

### 1. BPMN 2.0 Compensation, Categorized Append Menu & Duplicate IRI Peer Highlighting (`v4.7`)
- **Compensation Modeling & Semantics:** Support for compensation handler tasks (`isForCompensation="true"` → `ex:CompensationTask`), compensation boundary events (`ex:CompensationBoundaryEvent`), compensation intermediate throw events (`ex:CompensationThrowEvent`), and compensation end events (`ex:CompensationEndEvent`), paired with `ex:hasCompensationHandler`, `ex:compensatesActivity`, `ex:triggersCompensation`, and `ex:isForCompensation` in Turtle exports.
- **Color-Free Travel Booking Sample:** Default **Travel Booking & Cancellation** process with stripped `bioc:*` and `color:*` attributes for clean black-and-white BPMN rendering.
- **Complete Categorized Append Element Menu:** VS Code BPMN editor–style searchable popover grouped by **Tasks**, **Sub-processes**, **Gateways**, **Events**, **Boundary Events** (including *Error boundary event*), **End Events** (including *Error end event*), and **Data & Artifacts**.
- **Duplicate IRI Peer Highlighting:** Locating a conflicting element from the **Duplicate IRIs** popup (or selecting an element with a shared IRI) highlights all sibling elements sharing that IRI with `iri-conflict-peer` in both the **Model Tree** and on the **BPMN canvas**.

### 2. Hard IRI Uniqueness Validation (`v4.6+`)
- **Real-Time Duplicate Blocking:** `findIriConflict` continuously validates IRIs across active diagrams and global-scoped cross-diagram elements.
- **Conflict Modal & Automatic Reversion:** Duplicate IRIs are blocked in real time via `#iri-conflict-modal`, automatically reverting invalid edits to preserve graph integrity.

### 3. `TextAnnotation` Semantic Parity (`v4.6+`)
- **Consistent Label & IRI Derivation:** Maps `<bpmn:text>` content to **Label & `rdfs:label`** everywhere while always deriving `ex:TextAnnotation` IRIs from their generated BPMN IDs, modeled under `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`.

### 4. `v4.6.1` Release Hardening & Polish
- **Incremental Patch Release:** Advances the `v4.6.x` line with patch-level stabilization and metadata alignment.

### 5. Ontology Groups, Hierarchy & Cross-Project Model Tree (`v4.5+`)
- **Ontology Groups & Standalone Processes:** Organize processes under unique-IRI `ex:Group` containers or manage standalone isolated processes.
- **Cross-Project Drag-and-Drop:** Drag and reuse elements from the **Ontology Model Tree** across processes with automatic scope awareness.

### 6. Open-Source License Compliance & Third-Party Attributions (`v4.4+`)
- **SPDX & Attribution Header Block:** Declares `SPDX-License-Identifier: GPL-3.0-or-later`, copyright ownership, and explicit attribution notices for direct and transitive runtime dependencies (`bpmn-js`, `diagram-js`, `bpmn-moddle`, `bpmn-font`, and Tailwind CSS).
- **Dedicated `THIRD-PARTY-LICENSES.md`:** Provides complete license texts at the repository root for the **bpmn.io License**, **MIT License**, and **SIL Open Font License 1.1**, along with a copyright isolation notice for Camunda Academy educational reference materials in `BPMN/Camunda_BPMN_*`.
- **In-App License & Attribution Viewer (`Help → Open Source Licenses & Attributions`):** Lets users running the standalone single-file HTML offline review GPL-3.0 terms, user-output freedoms, and all third-party attributions directly inside the UI.

### 7. Explicit User Output & Ontology Data Clarification (`v4.4+`)
- **Copyleft-Free User Artifacts:** Documented in the HTML header, `.proj.json` project exports, `THIRD-PARTY-LICENSES.md`, and the in-app license dialog that user-created BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts not bound by GPL-3.0 copyleft restrictions.

### 8. Production `bpmn-js` Bundle Optimization (`v4.4+`)
- **~61% Smaller Runtime Payload:** Upgraded `bpmn-js@17.11.1` from `bpmn-modeler.development.js` (`~1.71 MB`) to `bpmn-modeler.production.min.js` (`~665 KB`), improving cold-start load speed while keeping the `bpmn.io` canvas attribution watermark intact.

---

## 🧭 Full Development Journey: From `v1.0` to `v4.8`

Reaching **`v4.8` (`v4_8`)** followed a deliberate progression from a lightweight visual diagrammer to a compliant, full-lifecycle semantic process ontology studio under a "Diagramming / Architecture as Code" philosophy:

1. **`v1.0` — Zero-Install Visual Canvas:** Started with a single-file browser workbench powered by `bpmn-js` so process modelers could draw BPMN 2.0 diagrams and export `.bpmn`, `.svg`, and `.png` artifacts without local desktop installation.
2. **`v1.1` — Modeling Ergonomics & Themes:** Added faster flow construction through the searchable **`•••` / `A` Quick-Append** workflow and introduced **Light / Dark** canvas styling for workshops and extended modeling sessions.
3. **`v1.2` — Two-Way XML & Canvas Visibility:** Introduced **`Diagram` / `Split` / `XML`** workspace views with live synchronization and `Ctrl/Cmd+Enter` XML-to-canvas updates so modelers could inspect and edit underlying BPMN 2.0 XML directly.
4. **`v2.0` — Semantic Model Tree & Metadata Inspector:** Lifted visual shapes into typed model entries with a collapsible left-hand semantic tree, right-hand metadata/properties inspector, and overwrite safeguards.
5. **`v3.0` — Project Layer, Multi-Process Tabs & Enterprise Ontology Backbone:** Introduced a top-level **Project** scope, JSON `.proj` project serialization, multi-process management, and an explicit **Enterprise Ontology** anchor linking diagrams to shared domain concepts.
6. **`v4.0` — RDF/OWL Export, Full Ontology Model & Instance Mapping:** Formally renamed the tool to **Enterprise Process Ontology Studio**, added **RDF / OWL** export and inspection, built out the full **Ontology Model Tree** and **Domain Ontology Classes** structure, added the **Edit** menu with full undo/redo/clipboard workflows, and implemented **instance-to-ontology mapping** with **Process vs. Global** IRI scope transitions and cross-process reuse highlighting.
7. **`v4.1` — Pools & Lanes Organizational Semantics & OWL/RDF Refinement:** Added full BPMN **Pool (`bpmn:Participant`)** and **Lane (`bpmn:Lane`)** modeling with automatic organizational containment and assignment mapping (`ex:includesLane`, `ex:isAssignedTo`), enhanced **RDF/XML (`.rdf`)** and **Turtle (`.ttl`)** serialization fidelity, and refined multi-diagram workspace stability and inspector synchronization.
8. **`v4.2` — Hierarchical Subprocesses & Call Activity Process Linking:** Added in-place `+` / `−` **SubProcess** expansion/collapse with context-scoped SubProcess IRIs (`ex:SubProcess`), plus **Call Activity** (`ex:CallActivity`) with a Camunda-inspired **🔗 Link** workflow that binds `calledElement` and emits `ex:callsProcess` to link reusable processes across diagrams.
9. **`v4.3` — Interactive Ontology Knowledge Graph, Split Diagram+XML Mode, Process Rename/Delete Cascade & `Save Project As...`:** Added the interactive visualized **OWL/RDF Knowledge Graph** (`Ontology` mode), restored side-by-side **Diagram + BPMN 2.0 XML** editing (`Split` mode), introduced **Process Rename (`✎`) & Delete (`🗑`)** with automatic IRI/ontology synchronization, and added native **`File → Save Project As...`** support.
10. **`v4.4` — Open-Source License Compliance, Third-Party Attributions & Production Bundle Optimization:** Added `GPL-3.0-or-later` SPDX headers and attribution blocks in the HTML release, `THIRD-PARTY-LICENSES.md`, the **Help → Open Source Licenses & Attributions** in-app viewer, explicit clarification that user-created diagrams/projects/ontologies are not bound by GPL-3.0 copyleft, and a ~61% smaller `bpmn-js@17.11.1` production bundle (`~665 KB`).
11. **`v4.5` — Dedicated Governance & Cross-Project Model Tree Workflows:** Consolidated single-file BPMN 2.0 modeling, `Ontology Group` IRIs, cross-project drag-and-drop **Ontology Model Tree** workflows, compliance documentation, and user guides.
12. **`v4.6` — Semantic Integrity & Hard IRI Enforcement:** Added real-time hard IRI uniqueness validation (`findIriConflict` + `#iri-conflict-modal` blocking and reversion) and `bpmn:TextAnnotation` semantic mapping parity (`<bpmn:text>` → `rdfs:label` with ID-based IRIs and `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`).
13. **`v4.6.1` — Patch Release:** Advanced the `v4.6.x` line with patch-level stabilization and metadata alignment.
14. **`v4.7` — BPMN 2.0 Compensation & UX Parity:** Added full BPMN 2.0 compensation modeling and OWL/RDF mapping (`ex:CompensationTask`, `ex:CompensationBoundaryEvent`, `ex:CompensationThrowEvent`, `ex:CompensationEndEvent`), replaced the default sample with a color-free **Travel Booking & Cancellation** process, expanded the **Append Element** catalog by category, and added **Duplicate IRI** peer highlighting.
15. **`v4.8` (`v4_8`) — Current Frozen Release (Default Flow Handling, Graph Visual & Improved Controls):** Completed six iterative passes (`working1`–`working6`) adding **default flow handling** (`ex:hasDefaultFlow` / `ex:isDefaultFlow`), an interactive **graph visual experience to explore the graph**, **improved canvas control buttons**, and expanded **`v4.8` context** in semantic mapping.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`A`** | Canvas / Global | Open **Append Element** categorized popover |
| **`Ctrl + S` / `Cmd + S`** | Global | Save Project (writes directly to active file handle or downloads `.proj.json`) |
| **`Ctrl + Shift + S` / `Cmd + Shift + S`** | Global | **Save Project As...** (choose folder & custom `.proj.json` filename) |
| **`Ctrl + Enter` / `Cmd + Enter`** | Split XML Editor | Apply manual BPMN 2.0 XML edits to the visual canvas |
| **`Ctrl + Z` / `Cmd + Z`** | Canvas / Global | Undo last diagram, process, or annotation edit |
| **`Ctrl + Y` / `Cmd + Shift + Z`** | Canvas / Global | Redo edit |
| **`Ctrl + C` / `Cmd + C`** | BPMN Canvas | Copy selected element |
| **`Ctrl + X` / `Cmd + X`** | BPMN Canvas | Cut selected element |
| **`Ctrl + V` / `Cmd + V`** | BPMN Canvas | Paste copied element |
| **`Delete` / `Backspace`** | BPMN Canvas | Delete selected element |

---

## Documentation and Reference

- [`RELEASE_NOTES_v4.8.md`](RELEASE_NOTES_v4.8.md) — `v4.8` GitHub release notes and changelog.
- [`USER_GUIDE_v4.8_CONTEXT.md`](USER_GUIDE_v4.8_CONTEXT.md) — User guide, `v4.8` context & graph exploration, Travel Booking compensation walkthrough, and `v4.6.1` fixes.
- [`SEMANTIC_MAPPING.md`](SEMANTIC_MAPPING.md) — Normative BPMN 2.0 to OWL/RDF mapping (including `v4.8` default flow & context layer, `v4.7` compensation events/tasks) and IRI rules.
- [`epos_v4_8_working_log.md`](epos_v4_8_working_log.md) — Iteration log from `working1` through `working6` to frozen `v4_8`.
- [`LICENSE`](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) & [`THIRD-PARTY-LICENSES.md`](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) — GPL-3.0-or-later terms and third-party attributions.
- [Archived Versions](./archive/)

---

## License

The studio application is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. User-created models, project files, and exported ontologies belong to their authors and are not bound by GPL-3.0 copyleft restrictions. BPMN 2.0 rendering is powered by `bpmn-js` under its respective open-source license.

---

Last updated at 2026-12-20