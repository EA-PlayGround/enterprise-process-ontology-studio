# Enterprise Process Ontology Studio v4.4 — Comprehensive User Guide

**Enterprise Process Ontology Studio v4.4** (`enterprise-process-ontology-studio-v4.4.html`) is a browser-based, single-file **OMG BPMN 2.0 + OWL/RDF** semantic process engineering workbench. Building directly on `v4.3`'s multi-process lifecycle governance, `Save Project As...`, `Diagram | Split | Ontology` modes, and interactive Knowledge Graph canvas, **`v4.4`** introduces full `GPL-3.0-or-later` open-source license compliance, explicit user-output and ontology data ownership clarification, comprehensive third-party license attributions, and a ~61% smaller production `bpmn-js@17.11.1` runtime bundle.

---

## 1. What's New in v4.4 (Upgrade Highlights from v4.3)

| Capability | v4.3 Behavior | v4.4 Upgrade |
| :--- | :--- | :--- |
| **Open-Source License Compliance & Attributions** | Embedded inline SVG EKA BPMN mark; repository license details not summarized in the v4.3 guide | Adds an SPDX (`GPL-3.0-or-later`) and attribution header block in `enterprise-process-ontology-studio-v4.4.html`, a root `THIRD-PARTY-LICENSES.md` file with full license texts (`bpmn.io License`, `MIT License`, `SIL Open Font License 1.1`) and Camunda Academy reference isolation (`BPMN/Camunda_BPMN_*`), plus an in-app **Help → Open Source Licenses & Attributions** viewer |
| **User Output & Ontology Data Clarification** | Project `.proj.json`, BPMN, graphics, and RDF/OWL exports generated without explicit GPL copyleft clarification | Explicitly documents in the HTML header, `.proj.json` exports, `THIRD-PARTY-LICENSES.md`, and the in-app license dialog that user-created BPMN diagrams (`.bpmn`, `.xml`), `.proj.json` workspaces, exported graphics (`.svg`, `.png`), and OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts not bound by GPL-3.0 copyleft restrictions |
| **Production `bpmn-js` Bundle Optimization** | Loaded `bpmn-js@17.11.1` via `bpmn-modeler.development.js` (`~1.71 MB`) | Upgrades `bpmn-js@17.11.1` to `bpmn-modeler.production.min.js` (`~665 KB`), cutting runtime payload size by ~61% for faster cold-start loading while keeping the `bpmn.io` canvas attribution watermark |
| **Core v4.3 Modeling & Graph Capabilities** | Multi-process workspace, `Save Project As...`, `✎` Rename / `🗑` Delete cascade, `Diagram \| Split \| Ontology` modes, and interactive SVG Knowledge Graph | Preserved across `v4.4` alongside `v4.2` hierarchical `bpmn:SubProcess` (`+` / `−`) and `bpmn:CallActivity` (`🔗 Link` / `ex:callsProcess`) workflows |

---

## 2. Licensing, User Output Freedom & Third-Party Attributions (v4.4)

### 2.1 GPL-3.0-or-Later & User-Generated Artifact Rights
* **Application License:** `enterprise-process-ontology-studio-v4.4.html` and the repository are governed under `SPDX-License-Identifier: GPL-3.0-or-later` (see `LICENSE` at the repository root).
* **Your Diagrams, Projects & Ontologies:** User-created BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) are user-generated artifacts and are **not** bound by GPL-3.0 copyleft restrictions. This clarification is included in the HTML header, `.proj.json` project exports, `THIRD-PARTY-LICENSES.md`, and the in-app license viewer.

### 2.2 Third-Party Licenses & In-App Viewer
* **In-App Viewer:** When working offline or online in `enterprise-process-ontology-studio-v4.4.html`, open **Help → Open Source Licenses & Attributions** to inspect GPL-3.0 terms, user-output freedoms, and all third-party library attributions directly inside the studio.
* **Repository Documentation (`THIRD-PARTY-LICENSES.md`):** Includes full license texts for the **bpmn.io License**, **MIT License**, and **SIL Open Font License 1.1** covering `bpmn-js`, `diagram-js`, `bpmn-moddle`, `bpmn-font`, and Tailwind CSS, together with copyright isolation for Camunda Academy educational reference materials in `BPMN/Camunda_BPMN_*`.

---

## 3. Workspace Architecture & The Three View Modes

### 3.1 Persistent Studio Surround
* **Top Header Bar:**
  * **Left:** Inline SVG **EKA BPMN** brand emblem, title, **`v4.4`** badge, and `File`, `Edit`, `Export`, `View`, and `Help` menus.
  * **Right:** Quick-insert **`+ SubProcess`** and **`+ Call Activity`** buttons, **`OWL / RDF`** code inspector button, **`Diagram | Split | Ontology`** segmented switcher, and **Light/Dark (`☀️` / `🌙`)** theme toggle.
* **Left Sidebar:**
  * **Project Umbrella (`BPMN:PROJECT`):** Displays the active project name, active saved filename badge (e.g., `GlobalOrderFulfillment.proj.json`), and **Base Ontology IRI**.
  * **Process Hierarchy:** Interactive process cards with **`+ Process`**, **`✎` Rename**, and **`🗑` Delete** controls, plus amber **`LINKED`** badges for active `CallActivity` targets.
  * **Active Diagram Elements, Domain Ontology Classes & Ontology Model Tree:** Live synchronized lists and drag-to-reuse hierarchy.
* **Right Sidebar (Element & Semantics Inspector):**
  * Synchronized with both the **BPMN Canvas** and the **Ontology Knowledge Graph**—clicking any element on the BPMN diagram or any node in the Knowledge Graph loads its IRI, scope, domain class, SubProcess/CallActivity links, and custom properties.

### 3.2 Center Workspace Modes (`Diagram` | `Split` | `Ontology`)

1. **`Diagram` Mode:**
   * Dedicates the full center workspace to visual **BPMN 2.0** modeling (powered by the optimized `bpmn-js@17.11.1` production bundle) with the quick-insert element strip and in-place **`+` / `−`** SubProcess toggle overlays.
2. **`Split` Mode (Diagram + Live BPMN 2.0 XML):**
   * Displays the visual **BPMN 2.0 Canvas** on the left and a live **BPMN 2.0 XML Editor** on the right, separated by a draggable vertical splitter bar.
   * **Visual → XML Sync:** Every drag, resize, rename, SubProcess toggle, or CallActivity link on the canvas updates the XML editor in real time.
   * **XML → Visual Sync:** Edit the raw BPMN 2.0 XML directly, click **Format XML** to pretty-print, and click **Apply to Canvas** (or press **`Ctrl+Enter` / `Cmd+Enter`**) to re-render the diagram and update the ontology.
3. **`Ontology` Mode (Visualized OWL/RDF Knowledge Graph):**
   * Replaces the BPMN canvas with an interactive **OWL / RDF Semantic Graph** viewport.
   * **Visual Encoding:**
     * **Indigo (`PROJ`):** Root `ex:Project` node connected via `ex:hasProcess`.
     * **Sky Blue (`PROC`):** `ex:Process` nodes connected to their elements via `ex:hasElement`.
     * **Cyan (`SUBP`):** `ex:SubProcess` individuals.
     * **Amber (`CALL`):** `ex:CallActivity` individuals with amber directed arrows labeled `ex:callsProcess` pointing to target `ex:Process` nodes.
     * **Emerald (`ACTI` / `EVEN` / `GATE`):** Activities, Events, and Gateways.
     * **Purple (`DOMA`):** Domain Ontology Classes linked via dashed `rdf:type` edges.
   * **Interactive Controls:** Pan by dragging the background, zoom with the mouse wheel, drag individual nodes to rearrange clusters, hover any node to inspect its full IRI tooltip, or click any node to inspect/edit its semantics in the right-hand **Element & Semantics Inspector**.
   * **Graph Filters & Search:**
     * `Scope: Entire Project` / `Scope: Active Process` toggle
     * `Domain Classes` visibility toggle
     * `SubProcess / CallActivity` visibility toggle
     * `SequenceFlows` (`ex:next`) visibility toggle
     * Live `Search node...` filter box and **Fit Graph** reset button.

---

## 4. Project File Management (`Save Project` & `Save Project As...`)

### 4.1 Saving with Location & Custom Filename (`Save Project As...`)
1. Open **`File → Save Project As...`** (or press **`Ctrl+Shift+S` / `Cmd+Shift+S`**).
2. In Chromium-based browsers supporting the **File System Access API**, a native OS file-save dialog opens so you can browse to any folder and enter a custom `.proj.json` filename.
3. Once saved, the header badge updates to your chosen filename and remembers the file handle—subsequent **`File → Save Project`** (`Ctrl+S`) calls write directly back to that file without re-prompting.
4. In browsers or sandboxed frames where `showSaveFilePicker` is restricted, the studio automatically opens a **Save Project As...** dialog allowing you to specify an alternative `.proj.json` filename for download.

### 4.2 Opening & Importing Files
* **`File → Open Project (.proj.json)`:** Restores multi-process projects from earlier versions, preserving all diagrams, IRI scopes, domain classes, SubProcess states, and CallActivity links.
* **`File → Import BPMN (.bpmn / .xml)`:** Imports standard OMG BPMN 2.0 XML into the active process tab.

---

## 5. Process Lifecycle Governance (`Rename` & `Delete`)

### 5.1 Renaming a Process (`✎`) with Automatic IRI Cascade
1. Hover or click the **`✎`** button on any process card in **Process Hierarchy**.
2. Update the **Process Name** and/or **Process Group / Category** in the **Rename Process & Cascade IRIs** modal, previewing the updated OWL IRI (`<baseIri><NewProcessName>_Process`) in real time.
3. Click **Rename & Update IRIs** to perform a three-way cascade:
   * Updates the `name` attribute on `<bpmn:process>` inside the diagram's BPMN 2.0 XML.
   * Re-computes all process-scoped element IRIs (`<baseIri><NewProcessName>_<Element>`) while preserving `Ontology Global` IRIs.
   * Updates `calledProcessIri` (and default `Call: <ProcessName>` labels) on every `bpmn:CallActivity` across all processes in the project that link to the renamed process.

### 5.2 Deleting a Process (`🗑`) with Ontology Cleanup
1. Click the **`🗑`** button on any process card in **Process Hierarchy** (projects require at least one active process).
2. Confirm in the **Delete Process & Ontology Individuals** modal to clean up the workspace:
   * Removes the process diagram and its `ex:Process` individual from the project.
   * Purges all process-scoped ontology elements, annotations, and custom properties owned by that process.
   * Scans all remaining processes and unlinks any `bpmn:CallActivity` that referenced the deleted process, removing stale `ex:callsProcess` triples from the OWL/RDF graph.

---

## 6. Complete Menu & Keyboard Shortcut Reference

### 6.1 Menu Bar Overview
* **File:** `New Project`, `Load Sample Project`, `Save Project (.proj.json)`, `Save Project As...`, `Open Project (.proj.json)`, `Import BPMN (.bpmn / .xml)`, `Export Active BPMN (.bpmn)`.
* **Edit:** `Undo`, `Redo`, `Copy`, `Cut`, `Paste`, `Delete Selected`.
* **Export:** `Inspect & Export Turtle (.ttl)`, `Inspect & Export RDF/XML (.rdf)`, `Download .ttl File`, `Download .rdf File`, `Export Diagram (.svg)`, `Export Diagram (.png)`.
* **View:** `Diagram Mode`, `Split Mode (Diagram + XML)`, `Ontology Knowledge Graph`, `Zoom In`, `Zoom Out`, `Fit to Viewport`.
* **Help:** `Open Source Licenses & Attributions`, `Guide, Shortcuts & EKA/SKDL`, `Load Multi-Process Demo`.

### 6.2 Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`Ctrl + S` / `Cmd + S`** | Global | Save Project (writes to active file handle or downloads `.proj.json`) |
| **`Ctrl + Shift + S` / `Cmd + Shift + S`** | Global | **Save Project As...** (choose folder & custom filename) |
| **`Ctrl + Enter` / `Cmd + Enter`** | Split XML Editor | Apply manual BPMN 2.0 XML edits to the visual canvas |
| **`Ctrl + Z` / `Cmd + Z`** | Canvas / Global | Undo last action (including process rename/delete & XML edits) |
| **`Ctrl + Y` / `Ctrl + Shift + Z`** | Canvas / Global | Redo last undone action |
| **`Ctrl + C` / `Cmd + C`** | BPMN Canvas | Copy selected BPMN element & semantic annotations |
| **`Ctrl + X` / `Cmd + X`** | BPMN Canvas | Cut selected BPMN element |
| **`Ctrl + V` / `Cmd + V`** | BPMN Canvas | Paste copied BPMN element |
| **`Delete` / `Backspace`** | BPMN Canvas | Delete selected element from canvas and ontology |

---

## 7. End-to-End Modeling, Licensing & Ontology Tutorial (v4.4)

1. **Launch & Verify License Info:** Open `enterprise-process-ontology-studio-v4.4.html` in a modern browser (benefiting from the ~61% smaller `bpmn-js@17.11.1` production bundle) to load the two-process *GlobalOrderFulfillment* sample (*Order-to-Cash Orchestration* and *Regional Tax & Invoicing*), and check **Help → Open Source Licenses & Attributions** for `GPL-3.0-or-later`, third-party notices, and user-output rights.
2. **Model SubProcesses & Call Activities (`Diagram` Mode):**
   * Click **`+`** on *Fulfillment & Packaging* (`bpmn:SubProcess`) to expand it, add internal tasks, and collapse it back with **`−`**.
   * Select *Call: Regional Tax & Invoicing* (`bpmn:CallActivity`) to see the target process highlighted in amber in **Process Hierarchy**, or click **Open Target** to jump directly into it.
3. **Inspect & Edit Live BPMN 2.0 XML (`Split` Mode):**
   * Switch to **Split** in the top-right bar, resize the divider to taste, inspect the generated `<bpmn:subProcess>` and `<bpmn:callActivity>` XML tags, and apply direct XML edits with **`Ctrl+Enter`**.
4. **Explore the Semantic Network (`Ontology` Mode):**
   * Switch to **Ontology** in the top-right bar to view the interactive **OWL / RDF Knowledge Graph**.
   * Toggle **SequenceFlows** or **Domain Classes**, search for `Tax`, click the amber `CallActivity` node to trace its `ex:callsProcess` edge to *Regional Tax & Invoicing*, and edit its `rdfs:comment` or `Domain Ontology Class` directly in the right inspector.
5. **Rename, Save As & Export:**
   * Click **`✎`** on *Regional Tax & Invoicing* to rename it and watch its IRI and linked `CallActivity` update automatically.
   * Click **`File → Save Project As...`** to save your `.proj.json` workspace, and **`OWL / RDF`** to export `.ttl` or `.rdf` files for triple-store ingestion (with full user ownership of your exported models and ontologies).

---

Last updated at 2026-12-11