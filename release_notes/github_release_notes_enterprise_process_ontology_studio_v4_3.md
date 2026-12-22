# 🚀 Enterprise Process Ontology Studio `v4.3` — Visual Ontology Knowledge Graph Preview, Split Diagram+XML Workspace & Full Multi-Process Governance

We are excited to announce **Enterprise Process Ontology Studio `v4.3`**! 🎉

Building on the hierarchical `bpmn:SubProcess` and `bpmn:CallActivity` (`ex:callsProcess`) foundations introduced in `v4.2`, **`v4.3`** takes a major leap forward in **Executable Knowledge Architecture ($EKA$)** and **Semantic Knowledge Development Lifecycle (SKDL)** tooling—introducing an interactive **Visualized Ontology Knowledge Graph Preview**, restoring the classic **two-way `Diagram | Split (Diagram + XML) | Ontology`** workspace, delivering full **Process Rename & Delete IRI cascade governance**, and adding native **`Save Project As...`** file-system support.

---

## ✨ What's New in `v4.3`

### 1. 🌐 Interactive Visualized Ontology Knowledge Graph (*Preview — Evolving Toward `v5.0`*)
For the first time, your BPMN processes and OWL/RDF semantic triples come alive visually inside the studio!
* **Live Semantic Graph Rendering (`Ontology` Mode):** Switch to **`Ontology`** in the top-right mode bar to render an interactive SVG **OWL / RDF Knowledge Graph** connecting `ex:Project` (`ex:hasProcess`), `ex:Process` (`ex:hasElement`), `ex:SubProcess`, `ex:CallActivity` (directed amber `ex:callsProcess` edges), Activities, Events, Gateways, and `Domain Ontology Classes` (dashed `rdf:type` edges).
* **Interactive Exploration & Inspector Synchronization:** Pan and zoom across multi-process architectures, drag nodes to organize semantic clusters, hover any node to inspect its full OWL IRI tooltip, filter by scope (`Entire Project` vs. `Active Process`), toggle `Domain Classes`, `SubProcess / CallActivity`, or `SequenceFlows` (`ex:next`), search nodes in real time, and click any node to edit its metadata in the **Element & Semantics Inspector**.
* **🔮 Roadmap Note (`v4.3` Preview → `v5.0` Finalization):** The Knowledge Graph visualization launches in **`v4.3` as an interactive preview**. Over upcoming iterations, we will continue fine-tuning its layout physics, cluster grouping, path tracing, and semantic analytics—culminating in its finalized, full-featured release alongside nested subprocesses and DMN logic in **`v5.0`**!

### 2. ⚡ Restored Classic `Diagram | Split (Diagram + XML) | Ontology` Workspace
We brought back the beloved three-mode center workspace switcher so visual modelers and XML/ontology engineers can work seamlessly side by side:
* **`Diagram` Mode:** Distraction-free, full-width visual **OMG BPMN 2.0** modeling canvas with quick-insert element strips and in-place **`+` / `−`** SubProcess toggles.
* **`Split` Mode (Live Diagram + BPMN 2.0 XML):** Edit your BPMN diagram visually on the left while watching standards-compliant **BPMN 2.0 XML** update in real time on the right—complete with a draggable divider, one-click **Format XML** pretty-printing, and **`Ctrl/Cmd + Enter`** (`Apply to Canvas`) two-way code-to-diagram synchronization.
* **`Ontology` Mode:** Full-viewport interactive **OWL / RDF Knowledge Graph** preview.

### 3. 🔄 Process Rename (`✎`) & Delete (`🗑`) with Full IRI & Ontology Cascade
Managing multi-process enterprise architectures is now effortless and semantically safe:
* **Rename Process (`✎`):** Rename any process or update its group directly from **Process Hierarchy** with a live OWL IRI preview (`<baseIri><NewProcessName>_Process`). Confirming automatically cascades updates across `<bpmn:process name="...">` in the XML, all process-scoped element IRIs, and every `bpmn:CallActivity` (`ex:callsProcess`) across the project that links to the renamed process.
* **Delete Process (`🗑`):** Safely remove obsolete processes with full semantic cleanup—purging the `ex:Process` individual and all owned process-scoped ontology annotations while automatically unlinking any referencing `CallActivity` nodes and cleaning up stale `ex:callsProcess` triples.

### 4. 💾 Native `File → Save Project As...` (`Ctrl+Shift+S`)
* Choose any target directory and custom `.proj.json` filename using the modern **File System Access API (`showSaveFilePicker`)**, with a clean modal download fallback in restricted or sandboxed browser environments.
* The header displays your active saved filename badge, and subsequent **`File → Save Project`** (`Ctrl+S`) actions save directly back to the active file handle.

### 5. 🎨 Crisp Inline SVG `EKA BPMN` Brand Mark
* Replaced external image dependencies with an embedded, high-DPI inline vector **EKA BPMN** brain-and-knowledge-graph emblem in the top-left header for razor-sharp rendering in offline and single-file deployments.

---

## ⌨️ Updated Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`Ctrl + S` / `Cmd + S`** | Global | Save Project (writes directly to active file handle or downloads `.proj.json`) |
| **`Ctrl + Shift + S` / `Cmd + Shift + S`** | Global | **Save Project As...** (select destination folder & custom `.proj.json` filename) |
| **`Ctrl + Enter` / `Cmd + Enter`** | Split XML Editor | Apply manual BPMN 2.0 XML edits directly to the visual canvas |
| **`Ctrl + Z` / `Cmd + Z`** | Canvas / Global | Undo last modeling, process rename/delete, or XML edit |
| **`Ctrl + Y` / `Cmd + Shift + Z`** | Canvas / Global | Redo last undone action |
| **`Ctrl + C` / `Ctrl + X` / `Ctrl + V`** | BPMN Canvas | Copy, Cut, and Paste selected BPMN elements with semantic annotations |
| **`Delete` / `Backspace`** | BPMN Canvas | Delete selected element from canvas and ontology |

---

## 📦 Downloads & Getting Started

* **Self-Contained Single-File Release:** Download `enterprise-process-ontology-studio-v4.3.html` from the release assets below or from [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/).
* **Zero Installation Required:** Double-click the `.html` file in any modern browser (Chrome, Edge, Firefox, Safari) to start modeling immediately—or load the built-in multi-process demo (*Order-to-Cash Orchestration* + *Regional Tax & Invoicing*) to test `SubProcess` toggling, `CallActivity` linking, `Split` XML editing, and the new **Ontology Knowledge Graph** preview right away!

---

## 🔮 Looking Ahead to `v5.0`
Your feedback on the **`v4.3` Ontology Knowledge Graph preview** will directly shape our upcoming fine-tuning updates leading into **`v5.0`**, where we will finalize the interactive Knowledge Graph experience alongside **nested child authoring inside expanded `bpmn:SubProcess` containers** and **DMN decision logic integration**.

---

## 🙏 Acknowledgments
* **Camunda:** Special thanks to [Camunda](https://camunda.com/)—the **`🔗 Link`** workflow for connecting a Call Activity directly to a target process is leveraged from Camunda's BPMN modeling experience.
* **bpmn.io:** Powered by the open-source [`bpmn-js`](https://github.com/bpmn-io/bpmn-js) toolkit.

**Full Changelog:** [`v4.2...v4.3`](https://github.com/EA-PlayGround/process_modeling/compare/v4.2...v4.3)