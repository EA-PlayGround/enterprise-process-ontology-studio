# EPOS v5.2 Detail Working Log

- [v5.2-working 1](#v52-working-1)
- [v5.2-working 2](#v52-working-2)
- [v5.2-working 3](#v52-working-3)
- [v5.2-working 4](#v52-working-4)
- [v5.2-working 5](#v52-working-5)
- [v5.2-working 6](#v52-working-6)
- [v5.2-working 7](#v52-working-7)
- [v5.2-working 8](#v52-working-8)
- [v5.2-working 9](#v52-working-9)
- [v5.2-working 10](#v52-working-10)

## v5.2-working 1

Requirements: base on v5.1.1, I need to following improvements:

1. replace top-left corner image with the logo image file I provide attached

2. in earlier version (refer to v4.4), when click element, process or group, in the right panel, the Label & rdfs:label, IRI Scope, Computed OWL/RDF IRI are there, restore those feature in the tool

3. Regarding IRI Scope, by default the element is Process Specific, when choosing change to Ontology Globle, e.g. I change the Guarantor to "Ontology Global", this participant element should be visible in the Ontology Model Tree always when I model another process, and I can drag this element to one another process so that reusability is happen

4. When change IRI Scope, the IRI name should be updated in the ontology accordingly

Log:

1. Top-Left Logo Replacement: Embedded your attached `EPOS_eka-bpmn-logo.png` directly as a base64 data URI in the top-left header and updated the title/version branding to `v5.2-working1`.

2. Restored Inspector Semantic Fields: Added the `Label & rdfs:label`, `IRI Scope`, and `Computed OWL/RDF IRI` controls back into the right-hand inspector panel, synced with the active BPMN element selection.

3. Ontology Global Registry & Cross-Process Reuse: Added a persistent `Ontology Global (Reusable)` section inside the Ontology Model Tree (backed by `localStorage`) so elements switched to `Ontology Global` (such as `Guarantor`) remain visible across processes and can be dragged onto another process canvas to reuse them.

4. Scope-Aware IRI Updates & Ontology Sync: Switching between `Process Specific` and `Ontology Global` — or editing the `rdfs:label` — recomputes the scoped OWL/RDF IRI (`<base>Global_<Type>_<Label>` vs. `<base><Process>_<Type>_<Label>`), updates annotations, and reflects the updated IRIs in exported ontology graphs.

## v5.2-working 2

Requirements: refer to v4.4 the UI implemented in v5.2-working1 is not correct, re-fix on this point in v5.2-working2

What has been re-fixed:

1. Element & Semantics Inspector structure: Restored the clean v4.4 field order and controls in the right sidebar—Label & `rdfs:label`, IRI Scope (Process Specific / Ontology Global segmented buttons), Computed OWL/RDF IRI, Domain Ontology Class, and Semantic Note & `rdfs:comment` — while removing the `v5.2-working1` bottom `SEMANTIC IRI & SCOPE` card and event-pill clutter.

2. Contextual capabilities preserved: Kept the conditional SubProcess (`+ / −` expand/collapse) and Call Activity (`ex:callsProcess` linking) blocks, Custom Properties, Diagram / Split (XML) / Ontology Knowledge Graph modes, and default selection of `Participant_Commerce` on initial load.

## v5.2-working 3

Requirements:

1. Only those IRI scope restored from v4.4, in v5.2-working2 that UI is ok, but all other feature should base v5.1.1.

2. in v5.2-working2: logo is ok now.

3. default color scheme is light in the beginning

4. when change a element to Ontology Global, ensure the element can be visible by all process, and can be drag and drop to the other process for reuse

Updated contents:

1. v5.1.1 baseline preserved: All menus, splitters, XML editor, EPOS v5.1 OWL/RDF serialization, knowledge graph, CallActivity `calledElement` linking, and file import/export remain intact.   
2. Light theme by default: Initializes in light mode (`localStorage` key updated to `eka-studio-v5.2-theme` so stale dark-mode flags don't override initial launch).
3. IRI Scope restored (v4.4 / v5.2-working2 style): Adds `Process Specific` vs. `Ontology Global` scope toggle and computed OWL/RDF IRI preview in the Element & Semantics Inspector, persisted in `state.mappings[id].iriScope` and emitted into Turtle/RDF-XML and project JSON.   
4. Global element visibility & cross-process reuse: Elements marked `Ontology Global` are recorded in a project-wide `globalElements` registry, surfaced in the **Ontology Model Tree under Global Elements** (All Processes) with a `GLOBAL` badge, and can be **dragged and dropped** onto any other process canvas to instantiate a linked reuse copy (sharing `globalKey` / `globalIri`) or clicked to inspect.

## v5.2-working 4

Requirements: after I added some new elements and flows in canvas, once I switch to another process and then back, the new added contents are gone (not save), fix this to ensure save content during modeling

Root Cause & Fixes in v5.2-working4:

When switching between processes in the **Process Hierarchy**, the canvas previously loaded `proc.xml` from `state.processes` without flushing the active `bpmn-js` modeler's XML back to `proc.xml` first—so newly added tasks, events, gateways, and sequence flows were lost upon switching away and back.

1. **Explicit Pre-Switch Flush (`saveCurrentProcessXml()`)**: Awaits `modeler.saveXML({ format: true })` and writes it to `proc.xml` before `selectHierarchyProcess()` loads another process.

2. **Debounced Modeling Autosave (`scheduleProcessAutosave()`)**: Hooks into `commandStack.changed` and `elements.changed` so edits are persisted to `proc.xml` continuously during modeling.

3. **Save & Export Consistency**: Flushes the active process XML before `saveProjectJson()` and `exportBpmnXml()`, and persists `globalElements` alongside `mappings`.

4. **Light Theme Default & IRI Scope Helpers**: Retains the light-mode default (`eka-studio-v5.2-theme`) and `computeElementIri` / `syncGlobalElementRegistry` / `setElementIriScope` support.

## v5.2-working 5

Requirements: save is OK, but the IRI Scope in right panel is lost, fix and take that back so that I can set element as global and reuse

What Was Restored in v5.2-working5:

1. **IRI Scope Controls in Inspector**: Brought back the **Process Specific / Ontology Global** toggle, `LOCAL` / `GLOBAL` status badge, and **Computed OWL/RDF IRI** readout inside the right-hand **Element & Semantics Inspector**.

2. **Global Element Reuse (`reuseGlobalElementOnCanvas()`)**: Added a **Reuse Global Element** selector and **Reuse** button in the inspector—plus a **Global Elements (All Processes)** section at the top of the **Ontology Model Tree** — so any element marked `Ontology Global` can be placed onto another process canvas while preserving its global IRI and OWL class mapping.

3. **Persistence & Version Bump**: Kept the pre-switch XML flush and debounced autosave from `v5.2-working4`, persisted `globalElements` in saved projects, and bumped the build label to `v5.2-working5`.

## v5.2-working 6

Requirements:

1. good, the IRI Scope is back, see attache proj file I save from v5.2-working5, making "Customer" participant as global and reuse that in another process, when switch to Ontology graph visual, it's missing the Customer need also have one line link to original process, since it's reused in two processes now, and also this reusability should reflect in the TTL / RDF, it should have two object properties from this participant to two process, so that when using SPARQL or graph traversal we can query the two route to this participant.

2. this is very important since I may have one project with many processes for one enterprise, every process may point to same set of participant, so the reusability for participants are critical. Once reused, in the model tree, give one indicator count, e.g. "(2)" for Customer shows how many reuse it already been

Root Cause Found in the Saved Project: In [CallCenter_Support.v5.1.proj.json](./CallCenter_Support.v5.1.proj.json), `Customer` was marked `iriScope: "global"` in `mappings` for both `Participant_Customer` (`proc_root`) and `Participant_1yl404e` (`proc_1797957289266`), and `globalElements.Customer` was saved—but two things were missing:

1. **Graph builder**: `buildKnowledgeGraphData()` only drew `epos:hasFlowElement` edges from the active process's live diagram elements, so when viewing one process, the other process's link to the shared global `Customer` node was not shown.

2. **OWL/RDF serialization & tree counter**: `generateOntologySerializations()` did not emit a shared `epos:Global_Customer` hub individual with multi-process object properties across all referencing processes, and `renderOntologyModelTree()` did not display a reuse count indicator.

What Was Fixed in v5.2-working6:

1. **Cross-Process Reuse Counter (`computeGlobalUsageMap()`)**: Scans the active canvas plus the stored BPMN XML of inactive processes so reuse counts stay accurate even before switching tabs.

2. **Model Tree Reuse Badge**: Displays `(N)` next to global elements in Global Elements (All Processes) (for example, `Customer (2)`), with a tooltip listing the processes referencing it.

3. **Ontology Graph Multi-Process Links**: Adds a dedicated green global hub node (`Customer (2)`) in the knowledge graph and connects every process that references it with `epos:referencesGlobalElement` edges so both routes are visible at once.

4. **SPARQL-Ready Turtle & RDF/XML**: Emits `epos:Global_<Key>` with `epos:usedInProcess`, `epos:hasParticipantReference`, and `epos:reuseCount`, and adds `epos:<processId> epos:referencesGlobalElement epos:Global_<Key>` triples for every referencing process.

5. **Project Load Persistence**: Restores `globalElements` when opening `.proj.json` files.

## v5.2-working 7

Requirement: replace top left corner's logo by the image file "EPOS_eka-bpmn-logo" - ![EPOS_eka-bpmn-logo](../../../../img/EPOS_eka-bpmn-logo.png)

Changes:

- The top-left `E` badge replaced by your provided `EKA BPMN logo` embedded as a base64 PNG data URI (so it works offline and in both light and dark modes).

## v5.2-working 8

Requirements:

1. Revise the File menu as the proposed, with adding shortcut key binding
   
   ![v5.2-working8-file-menu-proposed](img/v5.2-working8-file-menu-proposed.png)

2. Current "Save Project" behavior need to be corrected, when save project, it always generates one new project file in the file system, for Save Project, if it's the new save, pop up a save dialog (as Save As) and allow user to save first, for one existing file, pop up the alert, allow user to choose overwrite or save as other name

3. Add `Save As...` which pop up save dialog

Updates:

1. File Menu & Shortcuts

    - New Project (Ctrl+N)
    - Open Project... (Ctrl+O)
    - Load Sample (Call Center)
    - Separator
    - Save Project (Ctrl+S)
    - Save As... (Ctrl+Shift+S)
    - Separator
    - Export BPMN XML (.bpmn)
    - Export Turtle (.ttl)
    - Export RDF/XML (.rdf)

2. Corrected `Save Project` Logic

    - New / unbound project: Opens the Save As modal (and uses the File System Access API `showSaveFilePicker` when supported in Chromium browsers, with a download + session registry fallback elsewhere) so the file is bound before saving.
    - Existing bound file: Displays an alert modal offering Overwrite Existing File (writes in place to the existing `FileSystemFileHandle` when available) or Save As Other Name... (opens the Save As dialog with a `-copy` suggestion).

3. `Save As...` Dialog

    - Always opens the Save As dialog to pick a new file name/handle and binds subsequent `Ctrl+S` saves to that file.

4. File binding & save handlers:

    - Add supportsFSA (showSaveFilePicker / showOpenFilePicker), fileBinding, updateSavedBadge(), normalizeProjectFilename(), buildProjectJsonPayload(), and writeProjectToBinding(filename, handle).
    - saveProjectJson() saves the current process XML; if unbound it opens saveProjectAsJson(), and if bound it opens #existing-file-modal before overwriting.
    - Reset fileBinding in createNewProject() and loadSampleProject(), and bind file.name in handleOpenProjectFile().

5. Shortcuts: Handle Ctrl/Cmd+N, Ctrl/Cmd+O, Ctrl/Cmd+Shift+S, and Ctrl/Cmd+S in the keydown listener.

## v5.2-working 9

Requirements:

- menu items under File is good now.

- problem is the dialog, when choose Save As, should pop up standard OS file save as dialog, not the "This page says".

- when choose Save, it's still keep creating new files with (1), (2), not directly save to existing file

What Changed:

1. **Save As... (`saveProjectAsJson`)**: Removed the `prompt()` modal; calls `window.showSaveFilePicker()` in secure contexts to open the native OS Save As dialog, stores the returned `FileSystemFileHandle`, syncs the project name/badge, and writes the JSON directly.

2. **Save (`saveProjectJson`)**: Checks `currentProjectFileHandle` first (requesting `readwrite` permission if needed) and overwrites the existing file in place; if no handle exists yet (e.g., a new project), opens the OS Save As picker once and binds the handle.

3. **Open Project (`openProjectJson`)**: Uses `window.showOpenFilePicker()` when available so the opened file handle is retained for direct Save overwrites; resets `currentProjectFileHandle` on New Project and Load Sample.

4. **Fallback**: On browsers or non-secure contexts where the File System Access API isn't available, falls back to the existing download/file-input flow.

## v5.2-working 10

Requirements: one small enhance, when pop up save as, no need to automatically add version number e.g. ".v5.1", just the project umbrella name with ".proj.json" will be enough

Adjusted the project save/Save As naming behavior:

1. **Save & Save As suggested filename**: Changed from `${baseName}.v5.1.proj.json` to `${baseName}.proj.json` (e.g., `CallCenter_Support.proj.json`) in both `saveProjectJson()` and `saveProjectAsJson()`.

2. **Project name derivation on save**: Broadened the suffix cleanup regex so opening or saving legacy `.v5.1.proj.json` or versioned `.vX.Y.proj.json` files still derives the clean project umbrella name without keeping the version tag.

---

Last updated at 2026-12-22