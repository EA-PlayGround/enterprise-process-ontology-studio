# 🚀 Enterprise Process Ontology Studio `v4.5` — Dedicated Repository Launch, Context-Aware Append Picker (`...`), SubProcess & CallActivity Upgrades, and Live Ontology Workspace

We are pleased to release **Enterprise Process Ontology Studio `v4.5`**! 🎉

Building directly on the open-source license compliance (`GPL-3.0-or-later`), user-output clarity, and production `bpmn-js` bundle optimization introduced in `v4.4`, **`v4.5`** graduates to its dedicated repository at **[`https://github.com/EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)** and introduces major upgrades to interactive element appending, embedded `SubProcess` and `CallActivity` workflows, ontology group and process lifecycle management, and real-time OWL/RDF knowledge graph inspection.

---

## ✨ What's New & Changed in `v4.5` (Compared to `v4.4`)

### 1. 🧭 Context-Aware `Append Element (...)` Pop-Up Picker
* **Multi-Entry Access (`...`, `+ Append Element ▾`, and `A` Shortcut):** Added a searchable, keyboard-navigable (`↑` / `↓` / `Enter` / `Esc`) **Append Element** popover accessible from the `bpmn-js` context pad (`...`), left palette (`...`), canvas quick toolbar (`+ Append Element ▾`), or the `A` hotkey when an element is selected.
* **Context-Sensitive Filtering & Boundary Attachment:** Dynamically adapts available items based on whether a source element is selected (`append` mode) or not (`create` mode), filtering out boundary events when no activity is selected, supporting boundary attachment (`cancelActivity` interrupting and non-interrupting timer, message, error, escalation, signal, and conditional boundary events), and including quick creation actions for ontology groups, standalone processes, and domain ontology classes.

### 2. ⊞ Embedded `SubProcess` Expand/Collapse (`+` / `−`) & `CallActivity` Process Linking
* **Interactive Canvas `+` / `−` SubProcess Toggle:** Added floating canvas toggle buttons (`+` / `−`) positioned on `bpmn:SubProcess` shapes that dynamically resize embedded subprocesses between collapsed (`140×90`) and expanded (`380×220`) states while keeping `ex:SubProcess` (`rdfs:subClassOf ex:Activity`) synchronized in OWL/RDF exports and the inspector.
* **Streamlined `CallActivity` Linking & Cross-Process Drag-and-Drop:** Enhanced `bpmn:CallActivity` elements to bind `calledElement` and emit `ex:callsProcess` when linked via the **Link Process** modal, by dropping a process card from the **Process Hierarchy** onto the canvas or onto an existing `CallActivity`, or by dropping a **Knowledge Graph / Ontology Model Tree** item onto an expanded `SubProcess` or `CallActivity`.
* **Linked-Target Highlighting & Quick Navigation:** Highlights target processes with an amber ring/badge in the **Process Hierarchy** when a linked `CallActivity` is selected, and provides one-click **Open (`↗`)** and **Unlink (`✕`)** actions in the right-hand inspector.

### 3. 🗂 Ontology Groups (`ex:Group`), Process Lifecycle & Full IRI Synchronization
* **Ontology Group Management (`+ Group`, Rename, & Safe Empty-Group Removal):** Added first-class `ex:Group` management with unique IRIs (`<baseIri>Group_<Name>`), `ex:hasGroup` and `ex:containsProcess` predicates, group renaming with IRI preview, and guardrails preventing deletion of non-empty groups containing child processes.
* **Standalone / Isolated Processes:** Added support for creating and displaying standalone/isolated processes (`+ Process` via the append picker with `isolated: true`) alongside grouped processes in the **Process Hierarchy**.
* **Cascade Rename & Delete Cleanup:** Renaming a process now updates its `processIri`, XML `<bpmn:process name="...">`, scoped element custom IRIs, and any referencing `CallActivity` annotations (`calledProcessIri` and default `Call: <Name>` labels) across all diagrams in the project. Deleting a process cleans up scoped ontology individuals and unlinks referencing `CallActivity` elements.

### 4. 🕸️ Real-Time Ontology Workspace (Knowledge Graph + Live Turtle & RDF/XML)
* **Interactive SVG Knowledge Graph:** Added an interactive graph canvas supporting node dragging, pan/zoom, search filtering, legend inspection, bidirectional selection sync with the BPMN canvas and right inspector, and toggleable filters for:
  * **Scope:** Entire Project vs. Active Process Only
  * **Domain Classes & Ontology Groups**
  * **SubProcess / CallActivity**
  * **SequenceFlows** (`ex:next`)
* **Live Inline Turtle (`.ttl`) & RDF/XML (`.rdf`) Pane:** Added side-by-side and single-pane views (`Graph + Code`, `Graph Only`, `Turtle (.ttl)`, and `RDF/XML (.rdf)`) inside the **Ontology** view mode with live updates, clipboard copy, and direct file download alongside the export modal.

### 5. ↔️ Two-Way BPMN 2.0 XML Split View, Undo/Redo & Project Save / Save As
* **Live BPMN 2.0 XML Editor (`Split XML` Mode):** Added a resizable split editor displaying formatted/editable BPMN 2.0 XML synchronized with the active diagram, complete with **Format XML** and **Apply to Canvas** (`Ctrl/Cmd+Enter`).
* **Project-Wide Undo/Redo & Working File Persistence:** Added snapshot-based **Undo** (`Ctrl+Z`) and **Redo** (`Ctrl+Y` / `Ctrl+Shift+Z`) across diagram, hierarchy, and ontology edits, plus **Save** (`Ctrl+S`), **Save As** (`File System Access API` with fallback filename modal), and overwrite confirmation prompts for `.proj.json` project files.
* **Resizable Studio Panes:** Added draggable splitters for the left sidebar, right inspector, BPMN/XML split view, and Ontology Graph/Code split view.

---

## 🔄 Summary of Changes Since `v4.4`

| Area | `v4.4` | `v4.5` |
| :--- | :--- | :--- |
| **Repository & Release Target** | Released on `EA-PlayGround/process_modeling` (`v4.3...v4.4`) & SourceForge | Launched on dedicated repo **[`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)** |
| **Element Creation & Appending** | Standard `bpmn-js` palette & context pad | Added searchable context-aware **`Append Element (...)`** popover (`A` hotkey, palette `...`, context pad `...`, toolbar `+ Append Element ▾`) with boundary event attachment |
| **SubProcess & CallActivity** | Standard BPMN modeling & OWL/RDF export | Added `+` / `−` expand/collapse canvas overlays on `SubProcess`, drag-and-drop process/model-tree reuse & linking on `CallActivity`, linked-process highlighting, and `↗ Open` jump |
| **Groups & Process Hierarchy** | Project umbrella, process list, & domain classes | Added `ex:Group` CRUD/rename/empty-removal, isolated process support, cascade IRI updates on process rename, and reference cleanup on process delete |
| **Ontology & XML Inspection** | OWL/RDF export modal (`.ttl` / `.rdf`) & production `bpmn-js` bundle | Added interactive **Ontology** workspace with SVG Knowledge Graph + live **Turtle / RDF/XML** pane, **Split XML** two-way editor, resizable panels, and project-wide Undo/Redo |

---

## 📦 Release & Repository Details

* **New Repository:** [`https://github.com/EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)
* **Single-File Studio Artifact (`v4.5`):** `enterprise-process-ontology-studio-v4.5.html`
* **License & User Output Notice:** Licensed under `GPL-3.0-or-later` for the studio application while preserving `bpmn-js` third-party attributions; all user-created BPMN diagrams (`.bpmn`, `.xml`), project files (`.proj.json`), exported images (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) remain user-generated artifacts outside GPL-3.0 copyleft restrictions.

**Previous Release & Reference:** [`v4.4` Release Notes](https://github.com/EA-PlayGround/process_modeling/releases/tag/v4.4) (`v4.3...v4.4`)