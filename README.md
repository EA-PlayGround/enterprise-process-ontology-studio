# Enterprise Process Ontology Studio -- EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

[![Version](https://img.shields.io/badge/version-v4.7-5a728ae)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/EPOS_v4.7)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-f59e0b.svg)](https://www.omg.org/spec/BPMN/2.0/)
![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg?label=SourceForge%20Downloads&color=blue)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

![epos-cover](img/EPOS-cover.jpeg)

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio (by Yasen) `v4.7`** is a single-file, zero-backend web application and semantic architecture workbench for designing, inspecting, mapping, visualizing, and exporting **OMG BPMN 2.0** process diagrams alongside a live **OWL / RDF Ontology Knowledge Graph**. Built on [`bpmn-js v17.11.1`](https://github.com/bpmn-io/bpmn-js), it connects visual process modeling with **Executable Knowledge Architecture ($EKA$)**, the **Semantic Knowledge Development Lifecycle (SKDL)**, **DMN** decision logic, and **RDF / OWL** semantic standards.

Building on the **`v4.4`** open-source license compliance (`GPL-3.0-or-later`), explicit user-output freedom, third-party attributions, and ~61% smaller production `bpmn-js` runtime bundle, **`v4.5`–`v4.6.1`** delivered cross-project Ontology Model Tree workflows, hard real-time IRI uniqueness validation, `TextAnnotation` semantic parity, and patch-level stabilization—and **`v4.7`** adds full **BPMN 2.0 Compensation** modeling and semantic mapping, a clean color-free **Travel Booking & Cancellation** default sample, a complete VS Code–style categorized **Append Element** menu, and **Duplicate IRI** peer highlighting.

---

## 🌐 Quick Access & Downloads

| Channel | Description | Link |
| :--- | :--- | :--- |
| **Latest Release (`v4.7`)** | Enterprise Process Ontology Studio single-file HTML build with BPMN 2.0 compensation, color-free Travel Booking sample, categorized Append Element menu, and Duplicate IRI peer highlighting | [**GitHub Releases**](https://github.com/EA-PlayGround/process_modeling/releases) |
| **Offline Download** | Self-contained HTML builds and release files on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **User Guide & Semantic Spec** | Workspace overview, keyboard shortcuts, and normative BPMN 2.0 → OWL/RDF mapping rules | [**`USER_GUIDE_v4.7.md`**](USER_GUIDE_v4.7.md) · [**`SEMANTIC_MAPPING_v4.7.md`**](SEMANTIC_MAPPING_v4.7.md) · [**`RELEASE_NOTES_v4.7.md`**](RELEASE_NOTES_v4.7.md) |
| **License & Third-Party Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) |
| **Archived Versions** | Historical builds in the repository `archive` subfolder and SourceForge file downloads | [**Archive Subfolder (`./archive/`)**](./archive/) · [**GitHub Archive Folder**](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive) · [**SourceForge Files (`v4.6.1`, `v4.4`, `v4.3`, `v4.2`, `v4.1`, `v4.0`, `v3.0`, `v2.0`, `v1.x`)**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |

[![Download Enterprise Process Ontology Studio -EPOS](https://a.fsdn.com/con/app/sf-download-button)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

---

## ✨ What's New in `v4.7`, `v4.6` / `v4.6.1` & Core Capabilities

### 0. BPMN 2.0 Compensation, Categorized Append Menu & Duplicate IRI Peer Highlighting (`v4.7`)
- **Compensation Modeling & Semantics:** Support for compensation handler tasks (`isForCompensation="true"` → `ex:CompensationTask`), compensation boundary events (`ex:CompensationBoundaryEvent`), compensation intermediate throw events (`ex:CompensationThrowEvent`), and compensation end events (`ex:CompensationEndEvent`), paired with `ex:hasCompensationHandler`, `ex:compensatesActivity`, `ex:triggersCompensation`, and `ex:isForCompensation` in Turtle exports.
- **Color-Free Travel Booking Sample:** Default **Travel Booking & Cancellation** process with stripped `bioc:*` and `color:*` attributes for clean black-and-white BPMN rendering.
- **Complete Categorized Append Element Menu:** VS Code BPMN editor–style searchable popover grouped by **Tasks**, **Sub-processes**, **Gateways**, **Events**, **Boundary Events** (including *Error boundary event*), **End Events** (including *Error end event*), and **Data & Artifacts**.
- **Duplicate IRI Peer Highlighting:** Locating a conflicting element from the **Duplicate IRIs** popup (or selecting an element with a shared IRI) highlights all sibling elements sharing that IRI with `iri-conflict-peer` in both the **Model Tree** and on the **BPMN canvas**.

### 1. Hard IRI Uniqueness Validation (`v4.6+`)
- **Real-Time Duplicate Blocking:** `findIriConflict` continuously validates IRIs across active diagrams and global-scoped cross-diagram elements.
- **Conflict Modal & Automatic Reversion:** Duplicate IRIs are blocked in real time via `#iri-conflict-modal`, automatically reverting invalid edits to preserve graph integrity.

### 2. `TextAnnotation` Semantic Parity (`v4.6+`)
- **Consistent Label & IRI Derivation:** Maps `<bpmn:text>` content to **Label & `rdfs:label`** everywhere while always deriving `ex:TextAnnotation` IRIs from their generated BPMN IDs, modeled under `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`.

### 3. `v4.6.1` Release Hardening & Polish
- **Incremental Patch Release:** Advances the `v4.6.x` line with patch-level stabilization and metadata alignment (verify exact patch-level commit/issue fixes against the `v4.6.1` release tag before publishing).

### 4. Ontology Groups, Hierarchy & Cross-Project Model Tree (`v4.5+`)
- **Ontology Groups & Standalone Processes:** Organize processes under unique-IRI `ex:Group` containers or manage standalone isolated processes.
- **Cross-Project Drag-and-Drop:** Drag and reuse elements from the **Ontology Model Tree** across processes with automatic scope awareness.

### 5. Open-Source License Compliance & Third-Party Attributions (`v4.4+`)
- **SPDX & Attribution Header Block:** Declares `SPDX-License-Identifier: GPL-3.0-or-later`, copyright ownership, and explicit attribution notices for direct and transitive runtime dependencies (`bpmn-js`, `diagram-js`, `bpmn-moddle`, `bpmn-font`, and Tailwind CSS).
- **Dedicated `THIRD-PARTY-LICENSES.md`:** Provides complete license texts at the repository root for the **bpmn.io License**, **MIT License**, and **SIL Open Font License 1.1**, along with a copyright isolation notice for Camunda Academy educational reference materials in `BPMN/Camunda_BPMN_*`.
- **In-App License & Attribution Viewer (`Help → Open Source Licenses & Attributions`):** Lets users running the standalone single-file HTML offline review GPL-3.0 terms, user-output freedoms, and all third-party attributions directly inside the UI.

### 6. Explicit User Output & Ontology Data Clarification (`v4.4+`)
- **Copyleft-Free User Artifacts:** Documented in the HTML header, `.proj.json` project exports, `THIRD-PARTY-LICENSES.md`, and the in-app license dialog that user-created BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts not bound by GPL-3.0 copyleft restrictions.

### 7. Production `bpmn-js` Bundle Optimization (`v4.4+`)
- **~61% Smaller Runtime Payload:** Upgraded `bpmn-js@17.11.1` from `bpmn-modeler.development.js` (`~1.71 MB`) to `bpmn-modeler.production.min.js` (`~665 KB`), improving cold-start load speed while keeping the `bpmn.io` canvas attribution watermark intact.

### 8. Interactive Ontology Knowledge Graph (`Ontology` Mode)
- **Live Semantic Graph Canvas:** Switching to **Ontology** renders a live, color-coded SVG Knowledge Graph of the entire project or active process, visualizing `ex:Project` (`ex:hasProcess`), `ex:Process` (`ex:hasElement`), `ex:Group`, `ex:SubProcess`, `ex:CallActivity` (directed amber `ex:callsProcess` edges), Activities, Events, Gateways, `ex:TextAnnotation`, and `Domain Ontology Classes` (dashed `rdf:type` edges).
- **Interactive Exploration & Inspector Sync:** Pan and zoom across large multi-process graphs, drag nodes to organize clusters, hover any node to inspect its full OWL IRI tooltip, filter by scope/class/subprocess/sequence flow or search query, and click any node to edit its semantics in the right-hand **Element & Semantics Inspector**.

### 9. Classic `Diagram | Split (Diagram + XML) | Ontology` Modes
- **`Diagram`:** Full-width visual BPMN 2.0 modeling canvas with context-aware **Append Element (...)** quick-insert menu and in-place **`+` / `−`** SubProcess toggles.
- **`Split`:** Side-by-side **BPMN 2.0 Canvas + Live BPMN 2.0 XML Editor** separated by a draggable splitter bar—supporting XML pretty-printing (**Format XML**) and direct code-to-canvas rendering (**Apply to Canvas** / `Ctrl+Enter`).
- **`Ontology`:** Interactive **OWL / RDF Knowledge Graph** viewport alongside live Turtle/RDF-XML output.

### 10. Process Rename & Delete with Full IRI/Ontology Synchronization
- **Rename Process (`✎`):** Previews the updated OWL IRI in real time and automatically cascades changes across `<bpmn:process name="...">`, all process-scoped element IRIs, and any `bpmn:CallActivity` (`ex:callsProcess`) referencing that process.
- **Delete Process (`🗑`):** Safely deletes a process diagram and purges all owned process-scoped ontology individuals and annotations while unlinking any referencing Call Activities across the project.

### 11. Native `Save Project As...` & Crisp Inline Brand Mark
- **Save Project As... (`Ctrl+Shift+S`):** Uses the browser **File System Access API (`showSaveFilePicker`)** to browse to a target directory and choose a custom `.proj.json` filename (with a clean modal download fallback in sandboxed environments). Subsequent `Save Project` (`Ctrl+S`) saves directly to the active file handle.
- **Crisp Inline SVG EKA BPMN Mark:** Embeds a high-DPI vector brain-and-knowledge-graph emblem directly in the top-left header for reliable offline and single-file rendering.

### 12. Hierarchical Subprocesses, Call Activities & RDF / OWL Export
- **In-Place SubProcess Expand / Collapse (`+` / `−`):** Toggle `bpmn:SubProcess` shapes between collapsed (`140×90`) and expanded (`380×220`) states directly on the canvas overlay or in the **Element & Semantics** inspector with context-scoped IRIs (`<baseIri><Scope>_SubProcess_<LocalName>`) under `ex:SubProcess ⊑ ex:Activity`.
- **Call Activity (`bpmn:CallActivity`) & Cross-Process Linking (`🔗 Link`):** Connect Call Activities to any process in the project via a Camunda-inspired **🔗 Link** workflow that binds `calledElement`, emits `ex:callsProcess`, highlights target processes in **Process Hierarchy**, and enables one-click **Open Target** navigation.
- **RDF / Turtle & OWL Export:** Generates OWL/RDF/XML (`.rdf`) and Turtle (`.ttl`) graphs—including `ex:SubProcess`, `ex:CallActivity`, `ex:callsProcess`, `ex:includesLane`, `ex:isAssignedTo`, and `ex:TextAnnotation`—complete with an in-app **OWL / RDF** modal, one-click copy, and file download.

---

## 🧭 Full Development Journey: From `v1.0` to `v4.7`

Reaching **`v4.7`** followed a deliberate progression from a lightweight visual diagrammer to a compliant, full-lifecycle semantic process ontology studio under a "Diagramming / Architecture as Code" philosophy:

1. **`v1.0` — Zero-Install Visual Canvas:** Started with a single-file browser workbench powered by `bpmn-js` so process modelers could draw BPMN 2.0 diagrams and export `.bpmn`, `.svg`, and `.png` artifacts without local desktop installation.
2. **`v1.1` — Modeling Ergonomics & Themes:** Added faster flow construction through the searchable **`•••` / `A` Quick-Append** workflow and introduced **Light / Dark** canvas styling for workshops and extended modeling sessions.
3. **`v1.2` — Two-Way XML & Canvas Visibility:** Introduced **`Diagram` / `Split` / `XML`** workspace views with live synchronization and `Ctrl/Cmd+Enter` XML-to-canvas updates so modelers could inspect and edit underlying BPMN 2.0 XML directly.
4. **`v2.0` — Semantic Model Tree & Metadata Inspector:** Lifted visual shapes into typed model entries with a collapsible left-hand semantic tree, right-hand metadata/properties inspector, and overwrite safeguards.
5. **`v3.0` — Project Layer, Multi-Process Tabs & Enterprise Ontology Backbone:** Introduced a top-level **Project** scope, JSON `.proj` project serialization, multi-process management, and an explicit **Enterprise Ontology** anchor linking diagrams to shared domain concepts.
6. **`v4.0` — RDF/OWL Export, Full Ontology Model & Instance Mapping:** Formally renamed the tool to **Enterprise Process Ontology Studio**, added **RDF / OWL** export and inspection, built out the full **Ontology Model Tree** and **Domain Ontology Classes** structure, added the **Edit** menu with full undo/redo/clipboard workflows, and implemented **instance-to-ontology mapping** with **Process vs. Global** IRI scope transitions and cross-process reuse highlighting.
7. **`v4.1` — Pools & Lanes Organizational Semantics & OWL/RDF Refinement:** Added full BPMN **Pool (`bpmn:Participant`)** and **Lane (`bpmn:Lane`)** modeling with automatic organizational containment and assignment mapping (`ex:includesLane`, `ex:isAssignedTo`), enhanced **RDF/XML (`.rdf`)** and **Turtle (`.ttl`)** serialization fidelity, and refined multi-diagram workspace stability and inspector synchronization.
8. **`v4.2` — Hierarchical Subprocesses & Call Activity Process Linking:** Added in-place `+` / `−` **SubProcess** expansion/collapse with context-scoped SubProcess IRIs (`ex:SubProcess`), plus **Call Activity** (`ex:CallActivity`) with a Camunda-inspired **🔗 Link** workflow that binds `calledElement` and emits `ex:callsProcess` to link reusable processes across diagrams.
9. **`v4.3` — Interactive Ontology Knowledge Graph, Split Diagram+XML Mode, Process Rename/Delete Cascade & `Save Project As...`:** Added the interactive visualized **OWL/RDF Knowledge Graph** (`Ontology` mode), restored side-by-side **Diagram + BPMN 2.0 XML** editing (`Split` mode), introduced **Process Rename (`✎`) & Delete (`🗑`)** with automatic IRI/ontology synchronization, and added native **`File → Save Project As...`** support.
10. **`v4.4` — Open-Source License Compliance, Third-Party Attributions & Production Bundle Optimization:** Added `GPL-3.0-or-later` SPDX headers and attribution blocks in the HTML release, `THIRD-PARTY-LICENSES.md` with full third-party license texts and Camunda Academy reference isolation, the **Help → Open Source Licenses & Attributions** in-app viewer, explicit clarification that user-created diagrams/projects/ontologies are not bound by GPL-3.0 copyleft, and a ~61% smaller `bpmn-js@17.11.1` production bundle (`~665 KB`).
11. **`v4.5` — Dedicated Governance & Cross-Project Model Tree Workflows:** Consolidated single-file BPMN 2.0 modeling, `Ontology Group` IRIs, cross-project drag-and-drop **Ontology Model Tree** workflows, compliance documentation, and user guides.
12. **`v4.6` — Semantic Integrity & Hard IRI Enforcement:** Added real-time hard IRI uniqueness validation (`findIriConflict` + `#iri-conflict-modal` blocking and reversion) and `bpmn:TextAnnotation` semantic mapping parity (`<bpmn:text>` → `rdfs:label` with ID-based IRIs and `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`).
13. **`v4.6.1` — Patch Release:** Advanced the `v4.6.x` line with patch-level stabilization and metadata alignment.
14. **`v4.7` — Current Release (BPMN 2.0 Compensation & UX Parity):** Adds full BPMN 2.0 compensation modeling and OWL/RDF mapping (`ex:CompensationTask`, `ex:CompensationBoundaryEvent`, `ex:CompensationThrowEvent`, `ex:CompensationEndEvent`), replaces the default sample with a color-free **Travel Booking & Cancellation** process, expands the **Append Element** catalog by category, and adds **Duplicate IRI** peer highlighting.

---

## 🔗 Full Mapping to EKA & SKDL

**Enterprise Process Ontology Studio (`v4.7`)** operationalizes [**Executable Knowledge Architecture ($EKA = (K, R, \Theta, \Phi, \Gamma)$)**](https://xiaoqi.com) and the **7-stage Semantic Knowledge Development Lifecycle (SKDL)** by treating BPMN models, XML serializations, hierarchical subprocesses, compensation semantics, and visual ontology graphs as synchronized projections of a single semantic architecture.

### Mapping to the EKA Tuple: $EKA = (K, R, \Theta, \Phi, \Gamma)$

| EKA Component | Role in EKA | How EPOS `v4.7` Maps to It |
| :--- | :--- | :--- |
| **$K$ — Knowledge** | Structured domain concepts, entities, axioms, and semantic definitions | **Project Umbrella (`BPMN:PROJECT`)**, **`ex:Group` Ontology Groups**, **Domain Ontology Classes**, `ex:CompensationTask` / `ex:CompensationEvent` / `ex:SubProcess` / `ex:CallActivity` / `ex:TextAnnotation` (`rdfs:subClassOf ex:FlowNode`) class axioms, `RDFS:LABEL` (incl. `<bpmn:text>` parity), `RDFS:COMMENT`, custom properties, OWL/RDF named individuals, and explicit user-output ownership. |
| **$R$ — Relationships & Reasoning** | Explicit structural/semantic relations, shared references, and inference readiness | Interactive **Ontology Knowledge Graph** edges (`ex:hasProcess`, `ex:hasElement`, `ex:callsProcess`, `ex:hasCompensationHandler`, `ex:compensatesActivity`, `ex:triggersCompensation`, `rdf:type`, `ex:next`, `ex:includesLane`, `ex:isAssignedTo`), **Process vs. Global** IRI scope transitions (`ProcessName_Element` $\leftrightarrow$ `ProjectName_Element`), cross-project drag-and-drop reuse, and exported Turtle (`.ttl`) / RDF-XML (`.rdf`) triples. |
| **$\Theta$ — Triggers, Rules & Constraints** | Events, conditions, gateways, decision logic, and semantic integrity constraints | Start/intermediate/boundary/end events, compensation boundary/throw/end events, exclusive/inclusive/parallel gateways, conditional branches, business rule tasks mapped to domain classes (`RegionalTaxRule`, `CreditAssessment`, etc.), plus **real-time IRI uniqueness validation & Duplicate IRI peer highlighting**. |
| **$\Phi$ — Execution** | Operational process orchestration and machine-consumable workflow/ontology outputs | Faster cold-start loading via the ~61% smaller `bpmn-js@17.11.1` production bundle, two-way **Diagram + BPMN 2.0 XML (`Split` mode)**, hierarchical subprocesses, compensation handlers, call activities, multi-diagram process hierarchy, and standards-compliant BPMN XML + OWL/RDF exports. |
| **$\Gamma$ — Governance** | Scope boundaries, naming consistency, standards compliance, and change control | `GPL-3.0-or-later` SPDX headers, `THIRD-PARTY-LICENSES.md`, **Help → Open Source Licenses & Attributions**, user-output copyleft clarification, project/group namespace & IRI governance, **Process Rename (`✎`) & Delete (`🗑`)** with automatic IRI/link cascade, **`Save Project As...`** file handle management, undo/redo checkpoints, and `.proj.json` persistence. |

### Mapping Across the 7-Stage SKDL Progression

| SKDL Stage | Primary EKA Role | EPOS `v4.7` Capability & Artifact |
| :--- | :--- | :--- |
| **1. Scope & Intent / Conceptual Modeling** | Framing boundaries ($\Gamma$) & domain concepts ($K$) | Authoring `ex:Group` ontology groups, standalone vs. grouped processes, **Travel Booking & Cancellation** sample (with parallel booking & compensation), pools/lanes, subprocesses, call activities, events, tasks, gateways, and flows. |
| **2. Semantic Description & Typing** | Enriching domain knowledge ($K$) | Enriching BPMN elements with `RDFS:LABEL`, `RDFS:COMMENT`, core BPMN-OWL classes (`ex:CompensationTask`, `ex:CompensationBoundaryEvent`, `ex:CompensationThrowEvent`, `ex:CompensationEndEvent`, `ex:SubProcess`, `ex:CallActivity`, `ex:TextAnnotation`), `<bpmn:text>` parity, and custom properties in the **Element & Semantics** inspector. |
| **3. Knowledge Reuse & Enterprise Alignment** | Structural & semantic relations ($R$) | Linking `bpmn:CallActivity` to target processes via **🔗 Link** (`ex:callsProcess`), promoting shared elements from **Process Specific** to **Ontology Global Element** (`ProjectName_Element`), dragging reusable elements across projects in the **Ontology Model Tree**, and tracing dependencies visually. |
| **4. Architectural Governance ($\Gamma$)** | Compliance, versioning & lifecycle ($\Gamma$) | Structuring models under the **Project Umbrella** and **Process Hierarchy** with consistent base IRIs, cascading process rename/delete synchronization, `Save Project As...` file management, edit history (**Undo / Redo**), and open-source/third-party license compliance (`GPL-3.0-or-later`, `THIRD-PARTY-LICENSES.md`, and user-output freedom). |
| **5. Validation & Integrity** | Guardrails & constraints ($\Theta$) | Real-time **IRI uniqueness validation, Duplicate IRI modal & peer highlighting**, and two-way BPMN 2.0 XML inspection/validation directly in **Split Mode** (`Ctrl/Cmd+Enter`). |
| **6. Semantic Reasoning & Exploration ($R$)** | Graph inspection & triple synthesis ($R$) | Exploring the interactive SVG **OWL / RDF Knowledge Graph** with search/filters, exporting Turtle (`.ttl`) and RDF/XML (`.rdf`), and inspecting generated RDF triples for querying and downstream reasoning. |
| **7. Publishing & Executable Knowledge ($\Theta, \Phi$)** | Operationalization & distribution ($\Phi$ / $\Gamma$) | Connecting process triggers, compensation reversal handlers, decision gateways, subprocess invocations, and domain entities toward rule-driven, machine-executable knowledge architectures; packaging GPL-3.0-or-later releases, SourceForge builds, and `./archive/` snapshots. |

---

## 🏗️ Positioning Across BPMN, DMN, and MES

| Layer / Standard | Primary Concern | How EPOS `v4.7` Connects & Enables It |
| :--- | :--- | :--- |
| **BPMN 2.0** *(Orchestration & Flow)* | End-to-end activity sequencing, compensation flows, pools/lanes, hierarchical subprocesses, reusable call activities, events, gateways, and XML serialization | Provides the visual canvas (~61% smaller `bpmn-js@17.11.1` production bundle), categorized **Append Element** popover, two-way **Split (Diagram + XML)** editor, `+` / `−` subprocess toggle, `🔗 Link` process binder, and BPMN 2.0 XML serialization. |
| **OWL / RDF** *(Semantic Knowledge Layer)* | Formal classes, named individuals, visual knowledge graphs, and triple-store interoperability | Renders an interactive **Ontology Knowledge Graph**, validates IRI uniqueness with peer highlighting, maps BPMN elements (`ex:CompensationTask`, `ex:CompensationEvent`, `ex:callsProcess`, `ex:includesLane`, `ex:TextAnnotation`) to ontology classes and scoped IRIs, and exports Turtle/RDF graphs as non-copyleft user artifacts. |
| **DMN** *(Decision Logic & Rules)* | Declarative rules, decision tables, and decision evaluation | Grounds gateways and business rule tasks in domain ontology classes and semantic notes for downstream rule modeling. |
| **MES** *(Operational & Shop-Floor Execution)* | Work execution, resource/event tracking, and operational handoffs | Connects high-level enterprise and regional processes to reusable subprocesses, called processes, compensation handlers, semantic entities, and structured execution flows. |

---

## 🔮 Forecast & Next Releases (`v5.0` & Learning BPMN)

### `v5.0` Forecast — Finalized Ontology Knowledge Graph, Nested Subprocess Contents & DMN Logic Integration
Building directly on `v4.3`–`v4.7`'s hierarchical `bpmn:SubProcess`, `bpmn:CallActivity`, compensation semantics, interactive Knowledge Graph, IRI validation, and production runtime foundation, **`v5.0`** focuses on finalizing the graph visualization alongside deeper hierarchical authoring and decision integration:
- **Finalized Interactive Ontology Knowledge Graph:** Graduating the Knowledge Graph into its finalized `v5.0` release with refined layout physics, semantic cluster grouping, dependency path tracing, and richer graph analytics.
- **Authoring Inside Expanded Subprocesses:** Dropping, nesting, and connecting child tasks, events, gateways, and sequence flows directly inside expanded `bpmn:SubProcess` containers while preserving parent-child containment in BPMN DI, the Knowledge Graph, and exported RDF/OWL files.
- **DMN Decision Logic Integration:** Connecting business rule tasks and decision gateways to decision models/tables so semantic decision logic works alongside BPMN orchestration and OWL individuals.
- **Hierarchical RDF / OWL Roll-Up & Querying:** Enriching parent-child containment (`ex:hasSubElement` / `ex:hasElement`), subprocess boundary events, and multi-hop `ex:callsProcess` chains for richer semantic reasoning.

### Future Releases & Ongoing BPMN Learning Path
- **BPMN Learning & Pattern Library:** Exploring richer BPMN 2.0 constructs—such as message flows, signal/timer/error/escalation events, data associations, and deeper compensation patterns—and turning lessons learned into practical starter templates.
- **Richer Knowledge Graph Analytics & SPARQL-Style Filtering:** Expanding graph query filters and semantic dependency tracing across large multi-diagram architectures.
- **Richer RDF / JSON-LD & DMN Integration:** Expanding semantic export options and structured hooks for decision logic (**DMN**) and execution-oriented workflows.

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

## 🚀 Quick Start & Offline Usage

**Enterprise Process Ontology Studio (`v4.7`)** runs as a self-contained HTML application with an embedded inline vector brand mark, `GPL-3.0-or-later` header/attribution metadata, and a ~61% smaller `bpmn-js@17.11.1` production bundle (`~665 KB`):

1. Download the current v4.7 HTML build (`enterprise_process_ontology_studio_v4_7.html`) from [**GitHub Releases**](https://github.com/EA-PlayGround/process_modeling/releases) or [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download).
2. Open the `.html` file in a modern browser (Chrome, Edge, Firefox, or Safari).
3. Explore the preloaded **Travel Booking & Cancellation** sample process (including parallel booking and compensation handlers).
4. Click **Ontology** in the top bar to inspect the live Knowledge Graph alongside Turtle/RDF-XML output, switch to **Split** for two-way XML editing, or inspect **Help → Open Source Licenses & Attributions**.
5. Use **File → Export Ontology** to download `.ttl` or `.rdf` files, or **Save / Save As** to persist your `.proj.json` project.

---

## Documentation and Reference

- [`RELEASE_NOTES_v4.7.md`](RELEASE_NOTES_v4.7.md) — v4.7 GitHub release notes and changelog.
- [`USER_GUIDE_v4.7.md`](USER_GUIDE_v4.7.md) — User guide, Travel Booking compensation walkthrough, and v4.6.1 fixes.
- [`SEMANTIC_MAPPING_v4.7.md`](SEMANTIC_MAPPING_v4.7.md) — Normative BPMN 2.0 to OWL/RDF mapping (including compensation events and tasks) and IRI rules.
- [`LICENSE`](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) & [`THIRD-PARTY-LICENSES.md`](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) — GPL-3.0-or-later terms and third-party attributions.
- [Archived Versions](./archive/)

---

## 🙏 Acknowledgments

- **bpmn.io & Camunda Services GmbH:** Powered by [`bpmn-js`](https://github.com/bpmn-io/bpmn-js), [`diagram-js`](https://github.com/bpmn-io/diagram-js), [`bpmn-moddle`](https://github.com/bpmn-io/bpmn-moddle), and [`bpmn-font`](https://github.com/bpmn-io/bpmn-font), plus the **Camunda** **"Link"** workflow concept for connecting a Call Activity directly to a target process.
- **Tailwind Labs:** Styled with [Tailwind CSS](https://tailwindcss.com/).

---

## 🤝 Contributing & Resources

- **Repository & License Docs:** [EA-PlayGround / Process Modeling](https://github.com/EA-PlayGround/process_modeling), [`LICENSE`](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE), [`THIRD-PARTY-LICENSES.md`](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md), and [BPMN Modeling Tool Archive](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive)
- **SourceForge Downloads:** [BPMN Modeling Playground on SourceForge](https://sourceforge.net/projects/bpmn-modeling-playground/files/)
- **EKA & Ontology Resources:** [xiaoqi.com](https://xiaoqi.com) and [Mastering Ontology Engineering with Protégé and Pizza.owl](https://github.com/yasenstar/protege_pizza)

---

## License

The studio application is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. User-created models, project files, and exported ontologies belong to their authors and are not bound by GPL-3.0 copyleft restrictions. BPMN 2.0 rendering is powered by `bpmn-js` under its respective open-source license.

---

Last updated at 2026-12-20