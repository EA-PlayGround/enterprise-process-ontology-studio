# Enterprise Process Ontology Studio -- EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

Mission: To make semantic process engineering accessible, open, extensible, and interoperable.

[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-blue.svg)](https://www.omg.org/spec/BPMN/2.0/)
[![Current Release](https://img.shields.io/badge/Release-v4.5-emerald.svg)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0--or--later-brightgreen.svg)](./LICENSE)
[![Download on SourceForge](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg?label=SourceForge%20Downloads&color=blue)](https://sourceforge.net/projects/bpmn-modeling-playground/files/)

> **Dedicated Repository Release Notice (`v4.5`):**  
> **Enterprise Process Ontology Studio (`EPOS`) `v4.5`** launches on its dedicated repository [**`EA-PlayGround/enterprise-process-ontology-studio`**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio) (`enterprise-process-ontology-studio-v4.5.html`).  
> Broader BPMN, DMN, MES, and process ontology learning/research notes remain in [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling).

**Enterprise Process Ontology Studio** (`v4.5`) is a single-file, browser-based modeling and semantic architecture workbench for designing, inspecting, mapping, visualizing, and exporting **OMG BPMN 2.0** process diagrams alongside a live **OWL / RDF Ontology Knowledge Graph** and **Turtle (`.ttl`) / RDF/XML (`.rdf`)** serializations. Built on `bpmn-js@17.11.1`, it connects visual process modeling with **Executable Knowledge Architecture ($EKA$)**, the **Semantic Knowledge Development Lifecycle (SKDL)**, **DMN** decision logic, and **RDF / OWL** semantic standards.

---

## 🌐 Quick Access, Downloads & Distribution Channels

| Channel | Role & Description | Link |
| :--- | :--- | :--- |
| **Dedicated Studio Repository** | Source code, documentation, issues, and releases for **Enterprise Process Ontology Studio** | [**`EA-PlayGround/enterprise-process-ontology-studio`**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio) |
| **Current Tool File (Unversioned)** | Latest runnable single-file HTML build at the repository root | [**`enterprise_process_ontology_studio.html`**](./enterprise_process_ontology_studio.html) |
| **Versioned Documentation (`v4.5`)** | User guide and semantic mapping specification for `v4.5` | [**User Guide (`v4.5`)**](./enterprise_process_ontology_studio_v4_5_user_guide.md) · [**Semantic Mapping (`v4.5`)**](./semantic_mapping_epos_v4_5.md) |
| **SourceForge Downloads & Sync** | Release file distribution and discovery channel connected to GitHub Releases | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |
| **License & Third-Party Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](./LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](./THIRD-PARTY-LICENSES.md) |
| **Research & Learning Hub** | Umbrella repository for BPMN, DMN, MES, Process Ontology, and EKA learning/research | [**`EA-PlayGround/process_modeling`**](https://github.com/EA-PlayGround/process_modeling) |
| **Historical Archive (`v1.0`–`v4.4`)** | Prior builds and `v4.3...v4.4` release notes in the research repository and SourceForge | [**`v4.4` Release Notes**](https://github.com/EA-PlayGround/process_modeling/releases/tag/v4.4) · [**Archive (`v3.0-v4.3`)**](https://github.com/EA-PlayGround/process_modeling/tree/main/Enterprise_Process_Ontology_Studio/archive) · [**Archive (`v1.0-v2.0`)**](https://github.com/EA-PlayGround/process_modeling/tree/main/BPMN/BPMN_Modeling_Tool/archive) |

---

## 📁 Repository Structure

```text
enterprise-process-ontology-studio/
├── enterprise_process_ontology_studio.html        # Current unversioned runnable HTML build
├── enterprise_process_ontology_studio_v4_5_user_guide.md
├── semantic_mapping_epos_v4_5.md
├── README.md
├── LICENSE
├── THIRD-PARTY-LICENSES.md
├── archive/
│   └── tool_file/
│       └── enterprise_process_ontology_studio_v4-4.html
└── .github/
    └── FUNDING.yml
```

---

## ✨ What's New in `v4.5` (Compared to `v4.4`)

### 1. Context-Aware `Append Element (...)` Pop-Up Picker

- **Multi-Entry Access (`...`, `+ Append Element ▾`, and `A` Shortcut):** Searchable, keyboard-navigable (`↑` / `↓` / `Enter` / `Esc`) **Append Element** popover accessible from the `bpmn-js` context pad (`...`), left palette (`...`), canvas quick toolbar (`+ Append Element ▾`), or the `A` hotkey when a BPMN element is selected.
- **Context-Sensitive Filtering & Boundary Attachment:** Adapts dynamically to `create` vs. `append` mode, supports boundary event attachment (`cancelActivity` interrupting and non-interrupting timer, message, error, escalation, signal, and conditional boundary events) on `bpmn:Activity` elements, and includes quick actions for `ex:Group`, isolated `ex:Process`, and `owl:Class`.

### 2. Embedded `SubProcess` Expand/Collapse (`+` / `−`) & `CallActivity` Process Linking

- **Floating Canvas `+` / `−` SubProcess Toggle:** Toggles `bpmn:SubProcess` shapes between collapsed (`140×90`) and expanded (`380×220`) states while keeping `ex:SubProcess` (`rdfs:subClassOf ex:Activity`) synchronized in OWL/RDF exports and the inspector.
- **Streamlined `CallActivity` Linking & Cross-Process Drag-and-Drop:** Binds `calledElement` and emits `ex:callsProcess` when linked via the **Link Process** modal, by dropping a process card from **Process Hierarchy** onto the canvas or onto a `CallActivity`, or by dropping an **Ontology Model Tree** item onto an expanded `SubProcess` or `CallActivity`.
- **Linked-Target Highlighting & Quick Navigation:** Highlights target processes with an amber ring and `LINKED` badge in **Process Hierarchy** when a linked `CallActivity` is selected, with one-click **`↗ Open`** and **`✕`** unlink controls in the inspector.

### 3. Ontology Groups (`ex:Group`), Process Hierarchy & Cascade Lifecycle

- **Ontology Group CRUD (`+ Group`, Rename, & Safe Empty-Group Removal):** First-class `ex:Group` management with unique IRIs (`<baseIri>Group_<Name>`), `ex:hasGroup` and `ex:containsProcess` predicates, group rename with IRI preview, and guardrails preventing removal of non-empty groups.
- **Standalone / Isolated Processes:** Supports standalone/isolated processes (`+ Process` via the append picker with `isolated: true`) grouped under **Standalone / Isolated Processes** in **Process Hierarchy**.
- **Cascade Rename & Delete Cleanup:** Renaming a process updates `processIri`, `<bpmn:process name="...">`, process-prefixed custom IRIs, and referencing `CallActivity` annotations (`calledProcessIri` and default `Call: <Name>` labels) across all diagrams; deleting a process cleans up scoped annotations and unlinks referencing `CallActivity` elements.

### 4. Live Ontology Workspace & Two-Way `Split XML` Editor

- **Live `Ontology` Mode (`Graph + Code`, `Graph Only`, `Turtle (.ttl)`, `RDF/XML (.rdf)`):** Combines an interactive SVG Knowledge Graph (with scope, domain class/group, `SubProcess / CallActivity`, and `SequenceFlow` filters, search, pan/zoom, node dragging, and bidirectional selection sync) with live **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** panes, clipboard copy, and file download.
- **Two-Way `Split XML` Editor & Resizable Panes:** Synchronizes active diagram BPMN 2.0 XML with **Format XML** and **Apply to Canvas** (`Ctrl/Cmd+Enter`), paired with draggable splitters across studio panes, project-wide **Undo/Redo** (`Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z`), and **Save** / **Save As** (`Ctrl+S`) with overwrite confirmation.

### 5. `v4.4` Foundation Retained

- **`GPL-3.0-or-later` Compliance & User Output Freedom:** Preserves SPDX and third-party license notices (`LICENSE`, `THIRD-PARTY-LICENSES.md`, and in-app license dialog) while clarifying that user-created BPMN diagrams, `.proj.json` workspaces, images, and exported OWL/RDF ontologies remain user-generated artifacts outside `GPL-3.0` copyleft restrictions.
- **Production `bpmn-js@17.11.1` Bundle:** Continues using `bpmn-modeler.production.min.js` (`~665 KB`) while preserving `bpmn.io` attribution.

### Summary of Changes (`v4.4` → `v4.5`)

| Area | `v4.4` | `v4.5` |
| :--- | :--- | :--- |
| **Repository & Release Target** | Released on `EA-PlayGround/process_modeling` (`v4.3...v4.4`) & SourceForge | Launched on dedicated repository [**`EA-PlayGround/enterprise-process-ontology-studio`**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio) |
| **Element Creation & Appending** | Standard `bpmn-js` palette & context pad | Searchable context-aware **`Append Element (...)`** popover (`A` hotkey, palette `...`, context pad `...`, toolbar `+ Append Element ▾`) with boundary event attachment |
| **SubProcess & CallActivity** | Standard BPMN modeling & OWL/RDF export | Floating `+` / `−` canvas toggles on `SubProcess`, drag-and-drop process/model-tree reuse & linking on `CallActivity`, linked-process highlighting, and `↗ Open` jump |
| **Groups & Process Hierarchy** | Project umbrella, process list, & domain classes | First-class `ex:Group` CRUD/rename/empty-removal, isolated process support, cascade IRI updates on process rename, and reference cleanup on process delete |
| **Ontology & XML Inspection** | OWL/RDF export modal (`.ttl` / `.rdf`) & production `bpmn-js` bundle | Live **Ontology** workspace (`Graph + Code`, `Graph Only`, `Turtle (.ttl)`, `RDF/XML (.rdf)`), **Split XML** two-way editor, draggable splitters, and project-wide Undo/Redo |

---

## 🧭 Development Journey: From `v1.0` to `v4.5`

1. **`v1.0` — Zero-Install Visual Canvas:** Single-file browser workbench powered by `bpmn-js` for BPMN 2.0 modeling and `.bpmn`, `.svg`, and `.png` exports.
2. **`v1.1` — Modeling Ergonomics & Themes:** Added faster flow construction and **Light / Dark** canvas styling.
3. **`v1.2` — Two-Way XML & Canvas Visibility:** Introduced diagram and XML inspection with live synchronization and `Ctrl/Cmd+Enter` updates.
4. **`v2.0` — Semantic Model Tree & Metadata Inspector:** Added a semantic model tree, metadata/properties inspector, and overwrite safeguards.
5. **`v3.0` — Project Layer, Multi-Process Tabs & Enterprise Ontology Backbone:** Introduced a top-level **Project** scope, JSON project serialization, multi-process management, and ontology anchoring.
6. **`v4.0` — RDF/OWL Export, Full Ontology Model & Instance Mapping:** Added **RDF / OWL** export and inspection, **Ontology Model Tree** and **Domain Ontology Classes**, **Edit** menu actions, and **Process vs. Global** IRI scope transitions.
7. **`v4.1` — Pools & Lanes Organizational Semantics & OWL/RDF Refinement:** Added BPMN **Pool (`bpmn:Participant`)** and **Lane (`bpmn:Lane`)** semantics (`ex:includesLane`, `ex:isAssignedTo`) and refined `.rdf` / `.ttl` serialization.
8. **`v4.2` — Hierarchical Subprocesses & Call Activity Process Linking:** Added `+` / `−` **SubProcess** expansion/collapse (`ex:SubProcess`) and **Call Activity** (`ex:CallActivity`) process linking (`ex:callsProcess`).
9. **`v4.3` — Interactive Ontology Knowledge Graph, Split Diagram+XML Mode, Process Rename/Delete Cascade & `Save Project As...`:** Added the interactive **OWL/RDF Knowledge Graph**, **Split** mode, **Process Rename (`✎`) & Delete (`🗑`)** cascade, and **`Save Project As...`**.
10. **`v4.4` — Open-Source License Compliance, Third-Party Attributions & Production Bundle Optimization:** Added `GPL-3.0-or-later` headers/notices, `THIRD-PARTY-LICENSES.md`, user-output copyleft clarification, and the `bpmn-js@17.11.1` production bundle (`~665 KB`).
11. **`v4.5` — Dedicated Repository Launch, Context-Aware `Append Element (...)` Picker, `SubProcess` / `CallActivity` Upgrades & Live Ontology Workspace:** Launched on `EA-PlayGround/enterprise-process-ontology-studio` with the context-aware **`Append Element (...)`** picker, floating **`+` / `−`** `SubProcess` toggles, `CallActivity` drag-and-drop/tree linking, `ex:Group` and isolated process lifecycle management, live **Ontology** graph + Turtle/RDF-XML panes, two-way **Split XML** editing, draggable splitters, and project-wide Undo/Redo.

---

## 🔗 Mapping to EKA & SKDL

**Enterprise Process Ontology Studio** (`v4.5`) operationalizes [**Executable Knowledge Architecture ($EKA = (K, R, \Theta, \Phi, \Gamma)$)**](https://xiaoqi.com) and the **Semantic Knowledge Development Lifecycle (SKDL)** by synchronizing BPMN models, XML serializations, hierarchical subprocesses, and OWL/RDF graphs.

### Mapping to the EKA Tuple: $EKA = (K, R, \Theta, \Phi, \Gamma)$

| EKA Component | Role in EKA | How EPOS `v4.5` Maps to It |
| :--- | :--- | :--- |
| **$K$ — Knowledge** | Structured domain concepts, entities, axioms, and semantic definitions | **Project Umbrella (`BPMN:PROJECT`)**, **Ontology Groups (`ex:Group`)**, **Domain Ontology Classes**, `ex:SubProcess` / `ex:CallActivity` class axioms, `rdfs:label`, `rdfs:comment`, custom properties, OWL/RDF named individuals, and explicit user-output ownership. |
| **$R$ — Relationships & Reasoning** | Explicit structural/semantic relations, shared references, and inference readiness | Live **Ontology Knowledge Graph** edges (`ex:hasGroup`, `ex:containsProcess`, `ex:hasProcess`, `ex:hasElement`, `ex:callsProcess`, `rdf:type`, `ex:next`), **Process vs. Global** IRI scope transitions, cross-process reuse, and Turtle/RDF-XML exports. |
| **$\Theta$ — Triggers & Rules** | Events, conditions, gateways, and decision logic activating behavior | Start, intermediate, boundary (interrupting and non-interrupting), and end events, gateways, conditional branches, and business rule tasks mapped to domain classes. |
| **$\Phi$ — Execution** | Operational process orchestration and machine-consumable workflow/ontology outputs | Fast loading via `bpmn-js@17.11.1` production bundle, two-way **Split XML** editor, `+` / `−` subprocess toggles, `CallActivity` process linking, and BPMN XML + OWL/RDF exports. |
| **$\Gamma$ — Governance** | Scope boundaries, naming consistency, standards compliance, and change control | `GPL-3.0-or-later` notices, `THIRD-PARTY-LICENSES.md`, user-output copyleft clarification, `ex:Group` empty-removal guardrails, isolated process support, cascade process rename/delete cleanup, **Save / Save As** with overwrite confirmation, and snapshot **Undo/Redo**. |

---

## 🏗️ Positioning Across BPMN, DMN, and MES

| Layer / Standard | Primary Concern | How EPOS `v4.5` Connects & Enables It |
| :--- | :--- | :--- |
| **BPMN 2.0** *(Orchestration & Flow)* | End-to-end activity sequencing, pools/lanes, hierarchical subprocesses, reusable call activities, events, gateways, and XML serialization | Provides the visual canvas, context-aware **`Append Element (...)`** picker, two-way **Split XML** editor, `+` / `−` subprocess toggle, `CallActivity` linking, and BPMN 2.0 XML export. |
| **OWL / RDF** *(Semantic Knowledge Layer)* | Formal classes, named individuals, visual knowledge graphs, and triple-store interoperability | Renders a live **Ontology Knowledge Graph** alongside **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** panes and exports OWL/RDF graphs as non-copyleft user artifacts. |
| **DMN** *(Decision Logic & Rules)* | Declarative rules, decision tables, and decision evaluation | Grounds gateways and business rule tasks in domain ontology classes and semantic properties for rule modeling and downstream decision integration. |
| **MES** *(Operational & Shop-Floor Execution)* | Work execution, resource/event tracking, and operational handoffs | Connects enterprise and regional processes to subprocesses, called processes, semantic entities, and execution flows. |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`A`** | Diagram / Split XML (element selected) | Open context-aware **`Append Element (...)`** popover |
| **`↑` / `↓` / `Enter` / `Esc`** | `Append Element (...)` Popover | Navigate, select/append highlighted item, or close popover |
| **`Ctrl + S` / `Cmd + S`** | Global | Save Project (with overwrite confirmation when a `Save As` target is set) |
| **`Ctrl + Enter` / `Cmd + Enter`** | Split XML Editor | Apply BPMN 2.0 XML edits to the visual canvas |
| **`Ctrl + Z` / `Cmd + Z`** | Global | Undo last diagram, hierarchy, or ontology action |
| **`Ctrl + Y` / `Ctrl + Shift + Z`** | Global | Redo previously undone action |
| **`Ctrl + C` / `Cmd + C`** | BPMN Canvas | Copy selected element and its semantic annotation |
| **`Ctrl + X` / `Cmd + X`** | BPMN Canvas | Cut selected element |
| **`Ctrl + V` / `Cmd + V`** | BPMN Canvas | Paste copied element |
| **`Delete` / `Backspace`** | BPMN Canvas | Delete selected element |

---

## 🚀 Offline & Local Usage

1. Obtain `enterprise-process-ontology-studio-v4.5.html` from [**`EA-PlayGround/enterprise-process-ontology-studio`**](https://github.com/EA-PlayGround/enterprise-process-ontology-studio) or [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/).
2. Open the `.html` file in a modern browser (Chrome, Edge, Firefox, Safari) to author BPMN 2.0 diagrams, manage `ex:Group` and processes, switch between **Diagram**, **Split XML**, and **Ontology** views, and export `.bpmn`, `.svg`, `.png`, `.ttl`, `.rdf`, or `.proj.json` files.

---

## 📄 Licensing & User Output Freedom

- **Application License:** Distributed under the **GNU General Public License v3.0 or later (`GPL-3.0-or-later`)** — see [`LICENSE`](./LICENSE) and [`THIRD-PARTY-LICENSES.md`](./THIRD-PARTY-LICENSES.md).
- **User-Created Models & Ontologies:** User-authored BPMN diagrams (`.bpmn`, `.xml`), project files (`.proj.json`), exported visuals (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts and are not bound by `GPL-3.0-or-later` copyleft restrictions solely due to creation in EPOS.

---

## 🙏 Acknowledgments

- **bpmn.io & Camunda Services GmbH:** Powered by `bpmn-js@17.11.1` (`bpmn-modeler.production.min.js`, `diagram-js`, `bpmn-moddle`, and `bpmn-font`) and the **Call Activity** process-linking workflow.
- **Tailwind Labs:** Styled with [Tailwind CSS](https://tailwindcss.com/).

---

## 🤝 Contributing & Resources

- **Dedicated Studio Repository:** [EA-PlayGround / Enterprise Process Ontology Studio](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)
- **Process Modeling Research & Learning Hub:** [EA-PlayGround / Process Modeling](https://github.com/EA-PlayGround/process_modeling)
- **License & Attribution Docs:** [`LICENSE`](./LICENSE) · [`THIRD-PARTY-LICENSES.md`](./THIRD-PARTY-LICENSES.md)
- **SourceForge Downloads:** [BPMN Modeling Playground on SourceForge](https://sourceforge.net/projects/bpmn-modeling-playground/files/)
- **EKA & Ontology Resources:** [xiaoqi.com](https://xiaoqi.com) and [Mastering Ontology Engineering with Protégé and Pizza.owl](https://github.com/yasenstar/protege_pizza)