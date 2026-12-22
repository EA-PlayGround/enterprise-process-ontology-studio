# Enterprise Process Ontology Studio v4.5 — Comprehensive User Guide

**Enterprise Process Ontology Studio v4.5** (`enterprise-process-ontology-studio-v4.5.html`) is a single-file, browser-based **OMG BPMN 2.0 + OWL/RDF** semantic modeling environment launched on its dedicated repository at [`https://github.com/EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio). Building on `v4.4`'s `GPL-3.0-or-later` compliance, user-output ownership clarity, and production `bpmn-js@17.11.1` bundle, **`v4.5`** introduces the context-aware **`Append Element (...)`** pop-up picker, floating **`+` / `−`** canvas toggles on `SubProcess` elements, enhanced `CallActivity` linking and drag-and-drop workflows, first-class `ex:Group` ontology group management, standalone/isolated processes, a live **Ontology** workspace combining an interactive SVG Knowledge Graph with real-time **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** panes, a two-way **Split XML** editor, resizable splitters, and project-wide Undo/Redo.

---

## 1. What's New in v4.5 (Compared to v4.4)

| Area | v4.4 | v4.5 |
| :--- | :--- | :--- |
| **Repository & Release Target** | Released on `EA-PlayGround/process_modeling` (`v4.3...v4.4`) & SourceForge | Launched on dedicated repository **[`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)** |
| **Element Creation & Appending** | Standard `bpmn-js` palette & context pad | Searchable, keyboard-navigable context-aware **`Append Element (...)`** popover (`A` hotkey, palette `...`, context pad `...`, canvas toolbar `+ Append Element ▾`) with boundary event attachment (`cancelActivity` interrupting and non-interrupting timer, message, error, escalation, signal, and conditional boundary events) and quick ontology creation actions |
| **SubProcess & CallActivity** | Standard BPMN modeling & OWL/RDF export | Floating **`+` / `−`** canvas toggle buttons on `bpmn:SubProcess` (`140×90` collapsed ↔ `380×220` expanded) synced with `ex:SubProcess` (`rdfs:subClassOf ex:Activity`), cross-process drag-and-drop linking on `CallActivity` (`ex:callsProcess`), dropping Ontology Model Tree items onto expanded `SubProcess` or `CallActivity` elements, amber target highlighting in **Process Hierarchy**, and one-click **`↗ Open`** / **`✕`** unlink in the inspector |
| **Groups & Process Hierarchy** | Project umbrella, process list, & domain classes | First-class **`ex:Group`** CRUD (`+ Group`, rename with IRI preview, and safe removal of empty groups only), standalone/isolated processes (`+ Process` via append picker with `isolated: true`), cascade IRI/XML/CallActivity updates on process rename, and reference cleanup on process delete |
| **Ontology & XML Inspection** | OWL/RDF export modal (`.ttl` / `.rdf`) & production `bpmn-js` bundle | Live **Ontology** workspace (`Graph + Code`, `Graph Only`, `Turtle (.ttl)`, and `RDF/XML (.rdf)`) with interactive SVG Knowledge Graph, **Split XML** two-way editor (`Format XML` and `Apply to Canvas` via `Ctrl/Cmd+Enter`), draggable splitters across studio panes, and snapshot-based **Undo/Redo** (`Ctrl+Z`, `Ctrl+Y` / `Ctrl+Shift+Z`) |

---

## 2. Workspace Layout & Top-Level Navigation

### 2.1 Top Header & Menu Bar
* **Brand & Repository Context:** Displays the **Enterprise Process Ontology Studio (by Yasen)** title and **`v4.5`** badge, corresponding to the dedicated repository at `https://github.com/EA-PlayGround/enterprise-process-ontology-studio`.
* **Top Menus:**
  * **File:** `New Project`, `Load Sample Project`, `Open Project (.json)...`, `Import BPMN (.bpmn/.xml)...`, `Save Project` (`Ctrl+S`), `Save Project As...` (`.proj.json`), `Export Active BPMN XML` (`.bpmn`), `Export Diagram SVG` (`.svg`), `Export Diagram PNG` (`.png`), `Export OWL / RDF (Turtle)` (`.ttl`), and `Export OWL / RDF (RDF/XML)` (`.rdf`).
  * **Edit:** `Undo` (`Ctrl+Z`), `Redo` (`Ctrl+Y`), `Cut` (`Ctrl+X`), `Copy` (`Ctrl+C`), `Paste` (`Ctrl+V`), and `Delete Selected` (`Del`).
  * **View:** `Diagram Only`, `Split (Diagram + BPMN XML)`, `Ontology (Graph + Turtle / RDF)`, and `Fit Diagram to Viewport`.
  * **Ontology:** `Open Knowledge Graph + Code`, `Inspect Live Turtle (.ttl)`, `Inspect Live RDF/XML (.rdf)`, `+ Add Ontology Group (Unique IRI)`, and `+ Add Domain Ontology Class`.
  * **Help & Licenses:** `Studio Guide & Shortcuts` and `Open-Source Licenses (GPL-3.0 & bpmn-js)`.
* **Mode Switcher & Canvas Controls:**
  * Switch between **`Diagram`**, **`Split XML`**, and **`Ontology`** modes.
  * Use **`Save`** and **`Save As`** buttons on the right side of the header, **`−` / `+` / `⤢`** zoom and fit controls, and the **`🌙` / `☀️`** theme toggle.

### 2.2 Resizable Studio Panes
Draggable vertical splitters let you resize panels to match your workflow:
* **Left Sidebar Splitter:** Resize the left sidebar (`210px` to `540px`).
* **Right Inspector Splitter:** Resize the **Element & Semantics Inspector** (`240px` to `580px`).
* **Split XML Splitter:** In **Split XML** mode, drag the divider between the BPMN canvas and the BPMN 2.0 XML editor.
* **Ontology Graph / Code Splitter:** In **Ontology** mode (`Graph + Code`), drag the divider between the SVG Knowledge Graph and the inline Turtle / RDF-XML pane.

---

## 3. Context-Aware `Append Element (...)` Pop-Up Picker

The **`Append Element (...)`** popover gives you a searchable, keyboard-driven catalog of BPMN elements, boundary events, and ontology items.

### 3.1 How to Open It
* Click **`...`** in the `bpmn-js` element context pad when an element is selected.
* Click **`...`** at the bottom of the `bpmn-js` left palette.
* Click **`+ Append Element ▾`** in the canvas toolbar.
* Press **`A`** (when not typing in a text field or modal and not in `Ontology` mode) while a BPMN element is selected.

### 3.2 Search, Keyboard Navigation & Context Sensitivity
* **Live Search & Hotkeys:** Type in the search box to filter by element label, category, badge, or keyword (or click `✕` to clear). Use **`↑`** and **`↓`** to move selection, **`Enter`** to insert/append the highlighted item, and **`Esc`** to close the popover.
* **Create Mode vs. Append Mode:**
  * When no source element is selected (`CREATE ELEMENT` mode), boundary events are hidden and start events are available alongside tasks, subprocesses, gateways, intermediate/end events, data/artifact items, and ontology creation items.
  * When a source element is selected (`APPEND ELEMENT from <id>` mode), items adapt to the source element:
    * **Sequence Flow Appending:** Available from `bpmn:FlowNode` elements other than `bpmn:EndEvent` (for tasks, subprocesses, call activities, gateways, and start/intermediate events).
    * **Boundary Event Attachment:** When an activity (`bpmn:Activity`, including tasks, subprocesses, and call activities) is selected, boundary events appear with an **`Attach`** badge and attach to the activity (`cancelActivity` interrupting and non-interrupting timer, message, error, escalation, signal, and conditional boundary events).
    * **Data & Text Annotations:** `Data object reference` and `Data store reference` are available when an activity is selected; `Text annotation` is available when a source element is selected.
* **Quick Ontology Actions in the Picker:** Select **`Ontology Group (Unique IRI)`** (`ex:Group`), **`Process Diagram (Isolated)`** (`ex:Process` with `isolated: true`), or **`Domain Ontology Class`** (`owl:Class`) directly from the popover to create them immediately.

---

## 4. SubProcess Expand/Collapse (`+` / `−`) & CallActivity Linking

### 4.1 Embedded `SubProcess` (`ex:SubProcess`)
* Create a subprocess via **`⊞ SubProcess`** in the canvas toolbar or via **`Sub-process (expanded)` / `Sub-process (collapsed)`** in the **`Append Element (...)`** picker.
* Each `bpmn:SubProcess` displays a floating **`+`** or **`−`** toggle button in its lower-right corner on the canvas:
  * Clicking **`+`** expands the subprocess shape to **`380×220`** and marks it expanded in its annotations.
  * Clicking **`−`** collapses the subprocess back to **`140×90`**.
* You can also toggle expand/collapse from the **Element & Semantics Inspector** under **⊞ Embedded SubProcess (ex:SubProcess)**.
* In OWL/RDF exports, subprocesses are emitted as `ex:SubProcess` (`rdfs:subClassOf ex:Activity`) with scoped IRIs.

### 4.2 `CallActivity` Linking & Cross-Process Workflows (`ex:callsProcess`)
* Create a call activity via **`⇄ CallActivity`** in the canvas toolbar or **`Call activity`** in the **`Append Element (...)`** picker.
* **Ways to Link a `CallActivity` to a Target Process:**
  1. **Link Process Modal:** Select a `CallActivity` and click **`🔗 Link Process`** in the right-hand inspector, then choose a target process from the list.
  2. **Drag a Process Card onto a `CallActivity`:** Drag any process card from **Process Hierarchy** and drop it onto an existing `bpmn:CallActivity` on the canvas.
  3. **Drag a Process Card onto Empty Canvas:** Drag any process card from **Process Hierarchy** and drop it onto the canvas to create a new `bpmn:CallActivity` pre-linked to that process (`calledElement` and `ex:callsProcess`).
  4. **Drag from Ontology Model Tree:** Drag an item from the **Ontology Model Tree**:
     * Drop onto an existing **`bpmn:CallActivity`** (when dragging an item from another diagram) to link that `CallActivity` to the item's source diagram.
     * Drop onto an **expanded `bpmn:SubProcess`** to nest/create the element inside that subprocess.
     * Drop onto the canvas or another area to reuse the element and copy compatible semantic annotations (`scope`, `domainClass`, `comment`, `customProps`).
* **Target Highlighting & Quick Navigation:**
  * When a linked `bpmn:CallActivity` is selected, its target process card in **Process Hierarchy** is highlighted with an amber ring and **`LINKED`** badge.
  * In the **Element & Semantics Inspector**, click **`↗ Open`** to switch directly to the linked target process diagram, or **`✕`** to unlink it.

---

## 5. Ontology Groups (`ex:Group`), Process Hierarchy & Cascade Lifecycle

### 5.1 Project Umbrella & Base IRI
* In **Project Umbrella (`BPMN:PROJECT`)**, edit the **Project Name** and **Base Ontology IRI** (default `http://example.org/eka/process#`).
* Updating the project name or base IRI refreshes process IRIs and group IRIs across the project (and updates the default `.proj.json` filename when no custom `Save As` name has been set).

### 5.2 Ontology Groups (`ex:Group`) & Standalone Processes
* Click **`+ Group`** in **Process Hierarchy** (or use **Ontology → + Add Ontology Group (Unique IRI)**) to create an `ex:Group` with a unique IRI (`<baseIri>Group_<Name>...`).
* Groups appear in both the **Ontology Groups** summary list and as sections in **Process Hierarchy** showing their child processes.
* **Renaming a Group (`✎`):** Click **`✎`** on a group to rename it, preview the updated `ex:Group` IRI, and update linked processes (`groupId` / `group`).
* **Removing an Empty Group (`🗑`):** The **`🗑`** button on a group is enabled only when the group has **0** child processes. If a group still contains processes, move or remove those processes first.
* **Standalone / Isolated Processes:** Creating a process with `isolated: true` (for example, via **`Process Diagram (Isolated)`** in the **`Append Element (...)`** picker) places it under **◈ Standalone / Isolated Processes** in **Process Hierarchy** rather than inside a group.

### 5.3 Cascade Rename (`✎`) & Delete Cleanup (`🗑`) on Processes
* **Rename (`✎`):** Opens **Rename Process & Update IRIs**, where you can edit the **Process Name** and **Ontology Group**, preview the new `processIri`, and apply the cascade:
  * Updates `diag.name`, `diag.processIri`, and the `<bpmn:process name="...">` attribute in the diagram XML.
  * Updates process-prefixed custom IRIs in that diagram's annotations.
  * Updates referencing `CallActivity` annotations (`calledDiagramId`, `calledProcessId`, `calledProcessIri`) across all diagrams in the project and updates default `Call: <OldName>` labels to `Call: <NewName>` when appropriate.
* **Delete (`🗑`):** Opens **Delete Process & Ontology Elements?** (a project must keep at least one process). Confirming removes the process diagram, cleans up its scoped annotations, and unlinks any `CallActivity` elements across other diagrams that referenced the deleted process.

---

## 6. Live Ontology Workspace & Split XML Editor

### 6.1 `Ontology` Mode (SVG Knowledge Graph + Live Turtle & RDF/XML)
Switch to **`Ontology`** in the top-right mode bar to inspect your project's OWL/RDF model live. Inside the **Ontology** header you can switch sub-views:
* **`Graph + Code`:** Side-by-side interactive SVG Knowledge Graph and live OWL/RDF code pane.
* **`Graph Only`:** Full-width SVG Knowledge Graph.
* **`Turtle (.ttl)`:** Full-width live Turtle serialization.
* **`RDF/XML (.rdf)`:** Full-width live RDF/XML serialization.

**Knowledge Graph Features:**
* **Filters & Search:** Toggle **`Scope: Entire Project`** vs. **`Scope: Active Process`**, **`Domain Classes`** (including `ex:Group` and `owl:Class` nodes), **`SubProcess / CallActivity`**, and **`SequenceFlows`** (`ex:next`). Filter nodes with the search box or click **`Fit`** to reset pan/zoom (`1.0`).
* **Interaction & Selection Sync:** Drag the canvas background to pan, scroll to zoom (`0.35×` to `2.5×`), drag nodes to adjust layout, hover for IRI tooltips, or click a node to select the corresponding BPMN element/diagram and inspect it in the right-hand inspector.
* **Live Code Actions:** In the inline code pane, switch between **`Turtle (.ttl)`** and **`RDF/XML (.rdf)`**, click **`Copy`** to copy to the clipboard, or click **`Download`** to save `.ttl` or `.rdf`.

### 6.2 `Split XML` Mode (Two-Way BPMN 2.0 XML Editor)
Switch to **`Split XML`** in the top-right mode bar to view and edit the active diagram's BPMN 2.0 XML alongside the canvas:
* Canvas edits automatically sync to the XML editor.
* Click **`Format XML`** to indent tags, or click **`Apply to Canvas`** (or press **`Ctrl+Enter` / `Cmd+Enter`**) to parse and apply XML changes back to the diagram (updating the process name and IRI if `<bpmn:process name="...">` changed).

---

## 7. Saving, Exporting, Undo/Redo & Shortcuts

### 7.1 Saving & Exporting
* **`Save` (`Ctrl+S` / `Cmd+S`):** Captures the active diagram XML and saves the `.proj.json` project. If a custom `Save As` filename or file handle is active, an overwrite confirmation modal appears before overwriting.
* **`Save As`:** Uses the browser's `showSaveFilePicker` API when available, or opens the **Save Project As** modal to set a new `.proj.json` working filename and download it.
* **Exports:** Export active BPMN XML (`.bpmn`), diagram graphics (`.svg`, `.png`), or OWL/RDF ontologies (`.ttl`, `.rdf`) from the **File** menu, ontology export modal, or live ontology pane.

### 7.2 Keyboard Shortcuts

| Shortcut | Scope | Action |
| :--- | :--- | :--- |
| **`A`** | Diagram / Split XML (element selected) | Open context-aware **`Append Element (...)`** popover |
| **`↑` / `↓` / `Enter` / `Esc`** | `Append Element (...)` Popover | Navigate, select/append highlighted item, or close popover |
| **`Ctrl+Enter` / `Cmd+Enter`** | Split XML Editor | Apply XML edits to the BPMN canvas |
| **`Ctrl+S` / `Cmd+S`** | Global | Save project (with overwrite confirmation when a `Save As` target is set) |
| **`Ctrl+Z` / `Cmd+Z`** | Global | Undo last project/diagram/ontology action |
| **`Ctrl+Y` / `Ctrl+Shift+Z`** | Global | Redo previously undone action |
| **`Ctrl+C` / `Cmd+C`** | Canvas | Copy selected BPMN element and its semantic annotation |
| **`Ctrl+X` / `Cmd+X`** | Canvas | Cut selected BPMN element |
| **`Ctrl+V` / `Cmd+V`** | Canvas | Paste copied BPMN element |
| **`Delete` / `Backspace`** | Canvas | Delete selected element |

### 7.3 Licensing Note
Enterprise Process Ontology Studio `v4.5` is licensed under `GPL-3.0-or-later` for the studio application while preserving `bpmn-js` attributions; user-created BPMN diagrams (`.bpmn`, `.xml`), project files (`.proj.json`), exported images (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) remain user-generated artifacts outside `GPL-3.0` copyleft restrictions.