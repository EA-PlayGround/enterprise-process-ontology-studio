# Enterprise Process Ontology Studio -- EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

Mission: To make semantic process engineering accessible, open, extensible, and interoperable.

[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-blue.svg)](https://www.omg.org/spec/BPMN/2.0/)
[![Current Baseline](https://img.shields.io/badge/Baseline-v4.4%20%7C%20Next%3A%20v5.0-emerald.svg)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0--or--later-brightgreen.svg)](./LICENSE)
[![Download on SourceForge](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg?label=SourceForge%20Downloads&color=blue)](https://sourceforge.net/projects/bpmn-modeling-playground/files/)

> **Repository & Product Milestone Notice (`v4.4` Baseline → `v5.0` Independent Product):**  
> Starting after **`v4.4`**, **Enterprise Process Ontology Studio (`EPOS`)** has moved into this dedicated repository (`EA-PlayGround/enterprise-process-ontology-studio`) as its **primary development, release, and open-source product repository**—with **`v5.0.0`** as the first official release milestone from the standalone repository.  
> Broader BPMN, DMN, MES, and process ontology learning/research notes remain in [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling).

**Enterprise Process Ontology Studio** (`v4.4` current baseline; `v5.0` in active development here) is a browser-based modeling and semantic architecture workbench for designing, inspecting, mapping, visualizing, and exporting **OMG BPMN 2.0** process diagrams alongside a live **OWL / RDF Ontology Knowledge Graph**. Built on [`bpmn-js`](https://github.com/bpmn-io/bpmn-js), it connects visual process modeling with **Executable Knowledge Architecture ($EKA$)**, the **Semantic Knowledge Development Lifecycle (SKDL)**, **DMN** decision logic, and **RDF / OWL** semantic standards.

In **`v4.4`**, the studio established full open-source license compliance (`GPL-3.0-or-later`), explicit user-output and ontology data freedom, comprehensive third-party attributions, and a production `bpmn-js` runtime bundle optimization alongside the `v4.3` multi-process, interactive Knowledge Graph, and `Split` editing capabilities:

- **Full Open-Source License Compliance & Attributions:** Includes an SPDX (`GPL-3.0-or-later`) and attribution header block in `enterprise-process-ontology-studio-v4.4.html`, a root `THIRD-PARTY-LICENSES.md` file with full license texts and Camunda Academy reference isolation, and an in-app **Help → Open Source Licenses & Attributions** viewer.
- **Explicit User Output & Ontology Data Clarification:** Confirms that user-created BPMN diagrams (`.bpmn`, `.xml`), project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts not bound by GPL-3.0 copyleft restrictions.
- **Production `bpmn-js` Bundle Optimization (~61% Smaller):** Upgraded `bpmn-js@17.11.1` from `bpmn-modeler.development.js` (`~1.71 MB`) to `bpmn-modeler.production.min.js` (`~665 KB`) for faster cold-start loading while preserving the `bpmn.io` canvas attribution watermark.
- **Interactive Ontology Knowledge Graph, `Split` Mode & Process Lifecycle Cascade:** Retains `v4.3`'s filterable SVG **OWL / RDF Knowledge Graph** (`Ontology` mode), `Diagram | Split (Diagram + XML) | Ontology` views, **Process Rename (`✎`) & Delete (`🗑`)** with IRI/ontology cascade, and **`Save Project As...` (`Ctrl+Shift+S`)**.

---

## 🌐 Quick Access, Downloads & Distribution Channels

| Channel | Role & Description | Link |
| :--- | :--- | :--- |
| **Standalone Product Repo (`v5.0+`)** | Active source code, issues, roadmap, and upcoming `v5.0.0` release for **Enterprise Process Ontology Studio** | [**`EA-PlayGround/enterprise-process-ontology-studio`**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio) |
| **Current Tool File (Unversioned)** | Latest runnable single-file HTML build at the repository root (currently `v4.4`) | [**`enterprise_process_ontology_studio.html`**](./enterprise_process_ontology_studio.html) |
| **Baseline Release (`v4.4`)** | Latest stable `v4.4` release migrated as the starting baseline for `v5.0` | [**GitHub Release (`v4.4`)**](https://github.com/EA-PlayGround/process_modeling/releases/tag/Enterprise-Process-Ontology-Studio-v4.4) · [**Archived `v4.4` Build**](./archive/tool_file/enterprise_process_ontology_studio_v4-4.html) |
| **Versioned Documentation (`v4.4`)** | User guide and semantic mapping specification for the `v4.4` baseline | [**User Guide (`v4.4`)**](./enterprise_process_ontology_studio_v4_4_user_guide.md) · [**Semantic Mapping (`v4.4`)**](./semantic_mapping_epos_v4_4.md) |
| **SourceForge Downloads & Sync** | Release file distribution and discovery channel (connected to GitHub Releases; GitHub remains the single primary source repository) | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |
| **License & Third-Party Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](./LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](./THIRD-PARTY-LICENSES.md) |
| **Research & Learning Hub** | Original umbrella repository for BPMN, DMN, MES, Process Ontology, and EKA learning/research | [**`EA-PlayGround/process_modeling`**](https://github.com/EA-PlayGround/process_modeling) |
| **Historical Archive (`v1.0`–`v4.3`)** | Prior builds and historical versions in the research repository archive and SourceForge | **GitHub Archive Folder:** [`v1.0-v2.0`](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive), [`v3.0-v4.3`](https://github.com/EA-PlayGround/process_modeling/tree/main/Enterprise_Process_Ontology_Studio/archive) · [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |

---

## 📁 Repository Structure

```text
enterprise-process-ontology-studio/
├── enterprise_process_ontology_studio.html        # Current unversioned runnable HTML build
├── enterprise_process_ontology_studio_v4_4_user_guide.md
├── semantic_mapping_epos_v4_4.md
├── README.md
├── LICENSE
├── THIRD-PARTY-LICENSES.md
├── archive/
│   └── tool_file/
│       └── enterprise_process_ontology_studio_v4-4.html
└── .github/
    └── FUNDING.yml
```

- Keeping `enterprise_process_ontology_studio.html` unversioned at the root provides a stable path for current usage and links, while pinned versioned builds live under [`archive/tool_file/`](archive/tool_file/) and user guides keep explicit version numbers for clarity.

---

## ✨ What's New in `v4.4` & Core Capabilities

### 1. Open-Source License Compliance & Third-Party Attributions (*`v4.4`*)

- **SPDX & Attribution Header Block:** `enterprise-process-ontology-studio-v4.4.html` includes a standardized header declaring `SPDX-License-Identifier: GPL-3.0-or-later`, copyright ownership, and explicit attribution notices for direct and transitive runtime dependencies (`bpmn-js`, `diagram-js`, `bpmn-moddle`, `bpmn-font`, and Tailwind CSS).
- **Dedicated `THIRD-PARTY-LICENSES.md`:** Provides complete license texts at the repository root for the **bpmn.io License**, **MIT License**, and **SIL Open Font License 1.1**, along with a copyright isolation notice for Camunda Academy educational reference materials.
- **In-App License & Attribution Viewer (`Help → Open Source Licenses & Attributions`):** Lets users running the standalone single-file HTML offline review GPL-3.0 terms, user-output freedoms, and all third-party attributions directly inside the UI.

### 2. Explicit User Output & Ontology Data Clarification (*`v4.4`*)

- **Copyleft-Free User Artifacts:** Documented in the HTML header, `.proj.json` project exports, `THIRD-PARTY-LICENSES.md`, and the in-app license dialog that user-created BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts not bound by GPL-3.0 copyleft restrictions.

### 3. Production `bpmn-js` Bundle Optimization (*`v4.4`*)

- **~61% Smaller Runtime Payload:** Upgraded `bpmn-js@17.11.1` from `bpmn-modeler.development.js` (`~1.71 MB`) to `bpmn-modeler.production.min.js` (`~665 KB`) in `v4.4`, improving cold-start load speed while keeping the `bpmn.io` canvas attribution watermark intact.

### 4. Visualized Ontology Knowledge Graph (`Ontology` Mode)

- **Interactive Semantic Graph Canvas:** Switching to **Ontology** renders a live, color-coded SVG Knowledge Graph of the entire project or active process, visualizing `ex:Project` (`ex:hasProcess`), `ex:Process` (`ex:hasElement`), `ex:SubProcess`, `ex:CallActivity` (directed amber `ex:callsProcess` edges), Activities, Events, Gateways, and `Domain Ontology Classes` (dashed `rdf:type` edges).
- **Interactive Exploration & Inspector Sync:** Pan and zoom across large multi-process graphs, drag nodes to organize clusters, hover any node to inspect its full OWL IRI tooltip, filter by scope/class/subprocess/sequence flow or search query, and click any node to edit its semantics in the right-hand **Element & Semantics Inspector**.

### 5. Classic `Diagram | Split (Diagram + XML) | Ontology` Modes

- **Three Dedicated Center Workspace Views:**
  - **`Diagram`:** Full-width visual BPMN 2.0 modeling canvas with quick-insert palette and in-place **`+` / `−`** SubProcess toggles.
  - **`Split`:** Side-by-side **BPMN 2.0 Canvas + Live BPMN 2.0 XML Editor** separated by a draggable splitter bar—supporting XML pretty-printing (**Format XML**) and direct code-to-canvas rendering (**Apply to Canvas** / `Ctrl+Enter`).
  - **`Ontology`:** Interactive **OWL / RDF Knowledge Graph** viewport.

### 6. Process Rename & Delete with Full IRI/Ontology Synchronization

- **Rename Process (`✎`):** Renaming a process in **Process Hierarchy** previews its updated OWL IRI in real time and automatically cascades changes across `<bpmn:process name="...">`, all process-scoped element IRIs, and any `bpmn:CallActivity` (`ex:callsProcess`) referencing that process.
- **Delete Process (`🗑`):** Safely deletes a process diagram and purges all owned process-scoped ontology individuals and annotations while unlinking any referencing Call Activities across the project.

### 7. Native `Save Project As...` & Crisp Inline Brand Mark

- **Save Project As... (`Ctrl+Shift+S`):** Uses the browser **File System Access API (`showSaveFilePicker`)** so you can browse to a target directory and choose a custom `.proj.json` filename (with a clean modal download fallback in sandboxed environments). Subsequent `Save Project` (`Ctrl+S`) saves directly to the active file handle.
- **Crisp Inline SVG EKA BPMN Mark:** Embeds a high-DPI vector brain-and-knowledge-graph emblem directly in the top-left header for reliable offline and single-file rendering.

### 8. Hierarchical Subprocesses, Call Activities & RDF / OWL Export

- **In-Place SubProcess Expand / Collapse (`+` / `−`):** Toggle `bpmn:SubProcess` shapes between collapsed (`140×90`) and expanded (`380×220`) states directly on the canvas overlay or in the **Element & Semantics** inspector with context-scoped IRIs (`<baseIri><Scope>_SubProcess_<LocalName>`) under `ex:SubProcess ⊑ ex:Activity`.
- **Call Activity (`bpmn:CallActivity`) & Cross-Process Linking (`🔗 Link`):** Connect Call Activities to any process in the project via a Camunda-inspired **🔗 Link** workflow that binds `calledElement`, emits `ex:callsProcess`, highlights target processes in **Process Hierarchy**, and enables one-click **Open Target** navigation.
- **RDF / Turtle & OWL Export:** Generates OWL/RDF/XML (`.rdf`) and Turtle (`.ttl`) graphs—including `ex:SubProcess`, `ex:CallActivity`, `ex:callsProcess`, `ex:includesLane`, and `ex:isAssignedTo`—complete with an in-app **OWL / RDF** modal, one-click copy, and file download.

---

## 🧭 Full Development Journey: From `v1.0` to `v4.4`

Reaching **`v4.4`** followed a deliberate progression from a lightweight visual diagrammer to a compliant, full-lifecycle semantic process ontology studio:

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

---

## 🔗 Full Mapping to EKA & SKDL

**Enterprise Process Ontology Studio** (`v4.4` baseline; `v5.0+` standalone product) operationalizes [**Executable Knowledge Architecture ($EKA = (K, R, \Theta, \Phi, \Gamma)$)**](https://xiaoqi.com) and the **Semantic Knowledge Development Lifecycle (SKDL)** by treating BPMN models, XML serializations, hierarchical subprocesses, and visual ontology graphs as synchronized projections of a single semantic architecture.

### Mapping to the EKA Tuple: $EKA = (K, R, \Theta, \Phi, \Gamma)$

| EKA Component | Role in EKA | How EPOS Maps to It |
| :--- | :--- | :--- |
| **$K$ — Knowledge** | Structured domain concepts, entities, axioms, and semantic definitions | **Project Umbrella (`BPMN:PROJECT`)**, **Domain Ontology Classes**, `ex:SubProcess` / `ex:CallActivity` class axioms, `RDFS:LABEL`, `RDFS:COMMENT`, custom properties, OWL/RDF named individuals, and explicit user-output ownership. |
| **$R$ — Relationships & Reasoning** | Explicit structural/semantic relations, shared references, and inference readiness | Interactive **Ontology Knowledge Graph** edges (`ex:hasProcess`, `ex:hasElement`, `ex:callsProcess`, `rdf:type`, `ex:next`, `ex:includesLane`, `ex:isAssignedTo`), **Process vs. Global** IRI scope transitions (`ProcessName_Element` $\leftrightarrow$ `ProjectName_Element`), cross-process reuse, and exported Turtle/RDF triples. |
| **$\Theta$ — Triggers & Rules** | Events, conditions, gateways, and decision logic activating behavior | Start/intermediate/boundary/end events, exclusive/inclusive/parallel gateways, conditional branches, and business rule tasks mapped to domain classes (`RegionalTaxRule`, `CreditAssessment`, etc.). |
| **$\Phi$ — Execution** | Operational process orchestration and machine-consumable workflow/ontology outputs | Faster cold-start loading via the ~61% smaller `bpmn-js@17.11.1` production bundle, two-way **Diagram + BPMN 2.0 XML** (`Split` mode), hierarchical subprocesses and call activities, multi-diagram process hierarchy, and standards-compliant BPMN XML + OWL/RDF exports. |
| **$\Gamma$ — Governance** | Scope boundaries, naming consistency, standards compliance, and change control | `GPL-3.0-or-later` SPDX headers, `THIRD-PARTY-LICENSES.md`, **Help → Open Source Licenses & Attributions**, user-output copyleft clarification, project namespace/IRI governance, **Process Rename (`✎`) & Delete (`🗑`)** with automatic IRI/link cascade, **`Save Project As...`** file handle management, undo/redo checkpoints, and `.proj.json` persistence. |

### Mapping Across the 7-Stage SKDL Progression

1. **Conceptual Modeling & Capture:** Authoring process groups, diagrams, pools/lanes, subprocesses, call activities, events, tasks, gateways, and flows across the modeling canvas and **Process Hierarchy**.
2. **Semantic Description & Typing:** Enriching BPMN elements with `RDFS:LABEL`, `RDFS:COMMENT`, core BPMN-OWL classes (`ex:SubProcess`, `ex:CallActivity`, etc.), and custom properties in the **Element & Semantics** inspector.
3. **Knowledge Reuse & Enterprise Alignment:** Linking `bpmn:CallActivity` to target processes via **🔗 Link** (`ex:callsProcess`), promoting shared elements from **Process Specific** to **Ontology Global Element** (`ProjectName_Element`), dragging reusable elements into other processes, and tracing dependencies visually in the **Knowledge Graph**.
4. **Architectural Governance ($\Gamma$):** Structuring models under the **Project Umbrella** and **Process Hierarchy** with consistent base IRIs, cascading process rename/delete synchronization, `Save Project As...` file management, edit history (**Undo / Redo**), and open-source/third-party license compliance (`GPL-3.0-or-later`, `THIRD-PARTY-LICENSES.md`, and user-output freedom).
5. **Validation & Integrity:** Inspecting and validating underlying BPMN 2.0 XML directly in **Split Mode** (`Ctrl/Cmd+Enter`), maintaining synchronized element IDs, labels, IRI formatting, and subprocess geometry across edits.
6. **Semantic Reasoning ($R$):** Exploring the visual **OWL / RDF Knowledge Graph**, exporting Turtle (`.ttl`) and RDF/XML (`.rdf`), and inspecting generated RDF triples for querying and downstream semantic reasoning.
7. **Executable Knowledge ($\Theta, \Phi$):** Connecting process triggers, decision gateways, subprocess invocations, and domain entities toward rule-driven and machine-executable knowledge architectures.

---

## 🏗️ Positioning Across BPMN, DMN, and MES

| Layer / Standard | Primary Concern | How EPOS Connects & Enables It |
| :--- | :--- | :--- |
| **BPMN 2.0** *(Orchestration & Flow)* | End-to-end activity sequencing, pools/lanes, hierarchical subprocesses, reusable call activities, events, gateways, and XML serialization | Provides the visual canvas (with a ~61% smaller `bpmn-js@17.11.1` production bundle), two-way **Split (Diagram + XML)** editor, `+` / `−` subprocess toggle, `🔗 Link` process binder, and BPMN 2.0 XML serialization. |
| **OWL / RDF** *(Semantic Knowledge Layer)* | Formal classes, named individuals, visual knowledge graphs, and triple-store interoperability | Renders an interactive **Ontology Knowledge Graph**, maps BPMN elements to ontology classes and scoped IRIs (`ex:callsProcess`, `ex:includesLane`), and exports Turtle/RDF graphs as non-copyleft user artifacts. |
| **DMN** *(Decision Logic & Rules)* | Declarative rules, decision tables, and decision evaluation | Grounds gateways and business rule tasks in domain ontology classes and semantic notes for downstream rule modeling and `v5.0` DMN integration. |
| **MES** *(Operational & Shop-Floor Execution)* | Work execution, resource/event tracking, and operational handoffs | Connects high-level enterprise and regional processes to reusable subprocesses, called processes, semantic entities, and structured execution flows. |

---

## 🔀 Repository Split, Migration Roadmap & Dual-Channel Governance

### 1. Why Split at `v5.0`?
- **`v1.0`–`v4.4` (Foundation & Productization Readiness):** Established BPMN 2.0 modeling, XML synchronization, multi-process hierarchies, RDF/OWL export, subprocess/call-activity semantics, interactive Knowledge Graph visualization, and full `GPL-3.0-or-later` license compliance.
- **`v5.0`+ (Independent Open-Source Product):** Separates product engineering, releases, issue tracking, and community contributions from the broader BPMN / DMN / MES / EKA research repository (`EA-PlayGround/process_modeling`), while keeping a tight feedback loop between research findings and product capabilities.

### 2. Migration & Repository Governance Roadmap
- **Completed / In Progress:**
  - Created standalone repository `EA-PlayGround/enterprise-process-ontology-studio` and migrated the `v4.4` baseline and license artifacts (`LICENSE`, `THIRD-PARTY-LICENSES.md`).
  - Connecting SourceForge release distribution (`bpmn-modeling-playground`) to GitHub Releases while keeping GitHub as the single primary development source.
  - Cross-linking with `EA-PlayGround/process_modeling` so learners and researchers find study materials there while Studio users and contributors come here.
- **Next Open-Source Project Steps (`v5.0.0` Rollout):**
  1. **Project Structure & Docs:** Establish clear repository layout (`src/`, `docs/`, `examples/`, `.github/`), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `CHANGELOG.md`.
  2. **Community & Issue Workflows:** Enable GitHub Issues / Discussions templates and label taxonomy (`bug`, `enhancement`, `ontology`, `bpmn`, `dmn`, `good-first-issue`).
  3. **SourceForge Sync Check:** Verify GitHub Release integration on SourceForge so new GitHub releases sync cleanly without creating a competing Git source branch.
  4. **Release `v5.0.0`:** Publish `v5.0.0` as the first official release from the standalone repository.

---

## 🔮 Forecast & Next Releases (`v5.0` & Beyond)

### `v5.0` Forecast — Finalized Ontology Knowledge Graph, Nested Subprocess Contents & DMN Logic Integration
Building directly on `v4.3`–`v4.4`'s hierarchical `bpmn:SubProcess`, `bpmn:CallActivity`, interactive Knowledge Graph preview, and production runtime foundation, **`v5.0`** focuses on finalizing the graph visualization alongside deeper hierarchical authoring and decision integration:
- **Finalized Interactive Ontology Knowledge Graph:** Graduating the Knowledge Graph preview into its finalized `v5.0` release with refined layout physics, semantic cluster grouping, dependency path tracing, and richer graph analytics.
- **Authoring Inside Expanded Subprocesses:** Dropping, nesting, and connecting child tasks, events, gateways, and sequence flows directly inside expanded `bpmn:SubProcess` containers while preserving parent-child containment in BPMN DI, the Knowledge Graph, and exported RDF/OWL files.
- **DMN Decision Logic Integration:** Connecting business rule tasks and decision gateways to decision models/tables so semantic decision logic works alongside BPMN orchestration and OWL individuals.
- **Hierarchical RDF / OWL Roll-Up & Querying:** Enriching parent-child containment (`ex:hasSubElement` / `ex:hasElement`), subprocess boundary events, and multi-hop `ex:callsProcess` chains for richer semantic reasoning.

### Future Releases & Ongoing BPMN Learning Path
As we continue learning BPMN 2.0 deeply and evolving the studio beyond `v5.0`, planned learning and capability milestones include:
- **BPMN Learning & Pattern Library:** Exploring richer BPMN 2.0 constructs—such as message flows, signal/timer/error/escalation events, data associations, and compensation flows—and turning lessons learned into practical starter templates.
- **Richer Knowledge Graph Analytics & SPARQL-Style Filtering:** Expanding graph query filters and semantic dependency tracing across large multi-diagram architectures.
- **Richer RDF / JSON-LD & DMN Integration:** Expanding semantic export options and structured hooks for decision logic (**DMN**) and execution-oriented workflows.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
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

## 🚀 Offline & Local Usage

**Enterprise Process Ontology Studio** (`v4.4` baseline) runs as a self-contained HTML application (`enterprise-process-ontology-studio-v4.4.html`) with an embedded inline vector brand mark, `GPL-3.0-or-later` header/attribution metadata, and a ~61% smaller `bpmn-js@17.11.1` production bundle (`~665 KB`):

1. Download `enterprise-process-ontology-studio-v4.4.html` from the [**GitHub Release (`v4.4`)**](https://github.com/EA-PlayGround/process_modeling/releases/tag/Enterprise-Process-Ontology-Studio-v4.4), [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/), or inspect archived builds in the [**GitHub Archive Folder**](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive) (with `v5.0.0+` releases published here).
2. Open the `.html` file in a modern browser (Chrome, Edge, Firefox, Safari) to model processes, switch between **Diagram**, **Split (Diagram + XML)**, and **Ontology Knowledge Graph** modes, inspect **Help → Open Source Licenses & Attributions**, rename/delete processes with automatic IRI updates, and save `.proj.json`, `.rdf`, `.ttl`, `.svg`, or `.png` files.

---

## 📄 Licensing & User Output Freedom

- **Application License:** Distributed under the **GNU General Public License v3.0 or later (`GPL-3.0-or-later`)** — see [`LICENSE`](./LICENSE) and [`THIRD-PARTY-LICENSES.md`](./THIRD-PARTY-LICENSES.md).
- **User-Created Models & Ontologies:** User-authored BPMN diagrams (`.bpmn`, `.xml`), project files (`.proj.json`), exported visuals (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts and are not bound by `GPL-3.0-or-later` copyleft restrictions solely due to creation in EPOS.

---

## 🙏 Acknowledgments

- **bpmn.io & Camunda Services GmbH:** Powered by [`bpmn-js`](https://github.com/bpmn-io/bpmn-js), [`diagram-js`](https://github.com/bpmn-io/diagram-js), [`bpmn-moddle`](https://github.com/bpmn-io/bpmn-moddle), and [`bpmn-font`](https://github.com/bpmn-io/bpmn-font), plus the **Camunda** **"Link"** workflow concept for connecting a Call Activity directly to a target process.
- **Tailwind Labs:** Styled with [Tailwind CSS](https://tailwindcss.com/).

---

## 🤝 Contributing & Resources

- **Standalone Studio Repository:** [EA-PlayGround / Enterprise Process Ontology Studio](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)
- **Process Modeling Research & Learning Hub:** [EA-PlayGround / Process Modeling](https://github.com/EA-PlayGround/process_modeling) & [BPMN Modeling Tool Archive](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive)
- **License & Attribution Docs:** [`LICENSE`](./LICENSE) · [`THIRD-PARTY-LICENSES.md`](./THIRD-PARTY-LICENSES.md)
- **SourceForge Downloads:** [BPMN Modeling Playground on SourceForge](https://sourceforge.net/projects/bpmn-modeling-playground/files/)
- **EKA & Ontology Resources:** [xiaoqi.com](https://xiaoqi.com) and [Mastering Ontology Engineering with Protégé and Pizza.owl](https://github.com/yasenstar/protege_pizza)

---

Last updated at 2026-12-13