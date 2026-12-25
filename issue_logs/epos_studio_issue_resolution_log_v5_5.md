# Enterprise Process Ontology Studio (EPOS) — Issue & Resolution Log

**Project:** Enterprise Process Ontology Studio (by Yasen)  
**Frozen Release:** `v5.5` (`enterprise_process_ontology_studio_v5_5.html`)  
**Engine:** `bpmn-js v18.33.1`  
**Ontology Standard:** OWL 2 / RDF (EPOS & BPMN 2.0.2 Alignment)

---

## Summary Table

| ID | Category | Issue / Requirement | Status |
| :--- | :--- | :--- | :--- |
| **ISS-001** | UI / Branding | Remove legacy `v5.1` label from the EPOS OWL Classes panel header | Resolved |
| **ISS-002** | Release Mgmt | Freeze release version to `v5.5` across title, header badge, and JS constant | Resolved |
| **ISS-003** | BPMN Modeling | Native `bpmn:calledElement` synchronization for Call Activities | Resolved |
| **ISS-004** | Ontology / IRI | Process-Specific vs. Ontology Global IRI Scope & Reuse Governance | Resolved |
| **ISS-005** | Swimlanes | Global Lane reuse dependency on Global Parent Pool | Resolved |
| **ISS-006** | BPMN Canvas | Custom `...` Append Element popover in Palette, Context Pad, and Toolbar | Resolved |
| **ISS-007** | BPMN Canvas | Swimlane containment, auto-resizing, and `flowNodeRef` assignment | Resolved |
| **ISS-008** | UI / Layout | Resizable horizontal and vertical splitters across panels and views | Resolved |
| **ISS-009** | Ontology Export | Live OWL 2 / RDF serialization (Turtle `.ttl` & RDF/XML `.rdf`) | Resolved |
| **ISS-010** | Knowledge Graph | Interactive SVG Knowledge Graph with filtering, pan/zoom, and drag | Resolved |
| **ISS-011** | File I/O | File System Access API direct save with browser download fallback | Resolved |
| **ISS-012** | Hierarchy | Drag-and-drop Process Groups, sorting, and multi-select element list | Resolved |

---

## Detailed Issue Log

### ISS-001 — Remove `v5.1` from EPOS OWL Classes Title
- **Component:** Right Inspector → `EPOS OWL Classes` Panel
- **Description:** The panel header displayed `EPOS V5.1 OWL CLASSES` (and contained a matching HTML comment), which was inconsistent with the finalized release.
- **Working Approach / Resolution:**
  - Updated the HTML comment from `<!-- EPOS v5.1 OWL Classes (L1/L2/L3 Registry) -->` to `<!-- EPOS OWL Classes (L1/L2/L3 Registry) -->`.
  - Updated the rendered heading span from `EPOS v5.1 OWL Classes` to `EPOS OWL Classes`.
- **Verification:** Header now renders cleanly as **EPOS OWL CLASSES**.

---

### ISS-002 — Freeze Release Version to `v5.5`
- **Component:** Application Metadata & Header
- **Description:** Freeze the studio version identifier to `v5.5` and provide a directly downloadable standalone HTML file.
- **Working Approach / Resolution:**
  - Updated `<title>` to `Enterprise Process Ontology Studio (by Yasen) - v5.5`.
  - Updated the top header version badge to `v5.5`.
  - Set `const STUDIO_VERSION = '5.5';` for project JSON serialization (`saveProjectJson` / `saveProjectAsJson`).
- **Verification:** Exported file is named `enterprise_process_ontology_studio_v5_5.html`.

---

### ISS-003 — Native `bpmn:calledElement` Linking for Call Activities
- **Component:** BPMN Modeler, Inspector, Process Hierarchy, Knowledge Graph
- **Description:** Call Activities needed to store and resolve target process references using the native BPMN 2.0.2 `calledElement` attribute rather than relying solely on custom mappings.
- **Working Approach / Resolution:**
  - Implemented `getCalledProcessRef(el)` to read `el.businessObject.calledElement` first, falling back to legacy `state.mappings[id].calledProcessId`.
  - Implemented `setCallActivityTarget(elementId, targetProcessId)` to update both the BPMN XML property via `modeling.updateProperties` and the mapping mirror.
  - Added inspector advisories for unlinked Call Activities and cross-group orchestrations (suggesting async `MessageFlow` review).
  - Highlighted linked processes in the Process Hierarchy with a `LINKED` badge and rendered `epos:calledElementRef` edges in the Knowledge Graph and RDF exports.

---

### ISS-004 — IRI Scope (`Process Specific` vs. `Ontology Global`) & Reuse Governance
- **Component:** Inspector, Ontology Model Tree, Global Registry
- **Description:** Elements reused across multiple processes needed a shared canonical IRI (`Global_<key>`) and protection against accidental scoping downgrades.
- **Working Approach / Resolution:**
  - Added `computeElementIri(elementId, label, scope, customGlobalKey)` supporting both local process-scoped IRIs and global IRIs.
  - Built `computeGlobalUsageMap()` and `rebuildGlobalElementsFromProject()` to track usage counts across all processes (both active canvas and inactive XML).
  - Enforced governance in `setElementIriScope()`: switching from `Ontology Global` back to `Process Specific` is **blocked** (and the button disabled in the Inspector) whenever `reuseCount > 1`.
  - Added `pruneZeroUsageGlobalElements()` to automatically clean up orphaned global entries on element/process deletion.

---

### ISS-005 — Global Lane Parent Pool Dependency Resolution
- **Component:** `reuseGlobalElementOnCanvas()`, Global Element Registry
- **Description:** Reusing a global `bpmn:Lane` on a different process canvas requires its owning `bpmn:Participant` (Pool) to exist and also be marked as `Ontology Global`.
- **Working Approach / Resolution:**
  - Implemented `findOwningPoolShape(laneEl)` and `resolveLaneParentPoolFromProject(laneElId, sourceProcessId)` to traverse the XML DOM and locate the parent `<bpmn:participant>`.
  - Added `backfillLaneParentPoolMetadata()` to ensure global lane entries carry `parentPoolElementId`, `parentPoolLabel`, and `parentPoolGlobalKey`.
  - When reusing a global Lane, if its parent Pool is not yet marked global, the studio alerts the user with clear remediation steps. If it is global, the studio reuses an existing matching Pool or creates one automatically before adding the Lane.

---

### ISS-006 — Unified Append Element Popover (`...`)
- **Component:** Palette, Context Pad, Diagram Toolbar, Keyboard Shortcut (`A`)
- **Description:** Users needed fast access to the full BPMN 2.0.2 & Compensation element catalog (`APPEND_CATALOG`) directly from the canvas, context pad, or toolbar.
- **Working Approach / Resolution:**
  - Created a searchable, categorized floating popover (`openAppendPopover`) with native `bpmn-font` icons (`getAppendElementIconClass`).
  - Used a `MutationObserver` on `#bpmn-canvas` to reliably inject the `...` button into both `.djs-palette-entries` and `.djs-context-pad`.
  - Bound keyboard shortcut `A` to open the popover and `Escape` to close it.

---

### ISS-007 — Swimlane Containment, Auto-Resizing & `flowNodeRef`
- **Component:** `appendBpmnElement()`
- **Description:** Appending shapes inside a Pool or Lane could cause elements to overflow boundaries or lose their XML lane membership.
- **Working Approach / Resolution:**
  - Implemented `resolveBpmnContainer()` and `resolveBpmnTargetParent()` to detect the active Pool/Lane/SubProcess container.
  - Added `ensureSwimlaneContainsShape()` to automatically expand container widths (`modeling.resizeShape`) when newly appended shapes exceed the right boundary.
  - Added `assignShapeToSourceLane()` to append the new shape's businessObject to the lane's `flowNodeRef` array.

---

### ISS-008 — Resizable Splitters (Horizontal & Vertical)
- **Component:** Main Workspace Layout
- **Description:** Users needed flexible panel sizing for the Left Sidebar, Right Inspector, Split Diagram/XML view, and Ontology Graph/Code view.
- **Working Approach / Resolution:**
  - Implemented `initSplitters()` attaching pointer drag handlers to:
    - Vertical splitters: `left-sidebar-splitter`, `right-inspector-splitter`, `xml-splitter`, `ont-splitter`.
    - Horizontal splitters: `left-h-splitter-1/2/3`, `right-h-splitter`.
  - Triggered `modeler.get('canvas').resized()` and `renderOntologyKnowledgeGraph(false)` dynamically during resize.

---

### ISS-009 — Live OWL 2 / RDF Serialization (Turtle & RDF/XML)
- **Component:** `generateOntologySerializations()`, Export Modal
- **Description:** Generate valid OWL 2 / RDF output covering L1/L2/L3 class hierarchies, object properties (`OP-001`–`OP-033`), data properties (`DP-001`–`DP-026`), project umbrella, groups, processes, lanes, flow elements, sequence/message flows, and global elements.
- **Working Approach / Resolution:**
  - Generated synchronized **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** strings in real time.
  - Enforced typed individuals so nodes are never emitted solely as untyped `owl:Thing` (falling back to `epos:BaseElement` via `resolveTypedOwlClass`).
  - Provided one-click copy and download actions in both the live Ontology view and the Export Modal.

---

### ISS-010 — Interactive Ontology Knowledge Graph (SVG)
- **Component:** `buildKnowledgeGraphData()`, `renderOntologyKnowledgeGraph()`, `drawKgSvg()`
- **Description:** Visualize the EPOS ontology as an interactive graph alongside the serialized RDF code.
- **Working Approach / Resolution:**
  - Built an SVG-based layout with radial/tiered positioning and iterative repulsion spacing.
  - Added pan, zoom (mouse wheel), node dragging, search highlighting, hover tooltips, and toggleable filters (Active Process vs. Entire Project, OWL Classes, SubProcess/CallActivity, SequenceFlows).
  - Clicking a graph node synchronizes selection with the Inspector and Left Sidebar.

---

### ISS-011 — Project File I/O (Direct Save & Fallback)
- **Component:** `saveProjectJson()`, `saveProjectAsJson()`, `openProjectJson()`
- **Description:** Support seamless saving and reopening of `.proj.json` project files with automatic XML autosave before write.
- **Working Approach / Resolution:**
  - Integrated the **File System Access API** (`showSaveFilePicker` / `showOpenFilePicker`) when running in a secure context so `Ctrl+S` writes directly to the active file handle.
  - Included automatic Blob download fallback (`downloadTextFile`) and hidden `<input type="file">` fallback for unsupported browsers/contexts.
  - Added keyboard shortcuts: `Ctrl+N` (New), `Ctrl+O` (Open), `Ctrl+S` (Save), `Ctrl+Shift+S` (Save As), `Ctrl+Enter` (Apply XML).

---

### ISS-012 — Process Hierarchy Drag-and-Drop & Multi-Select
- **Component:** Left Sidebar (`Process Hierarchy` & `Active Diagram Elements`)
- **Description:** Enable intuitive organization of processes into groups and quick multi-selection of diagram elements.
- **Working Approach / Resolution:**
  - Enabled natural A–Z sorting (`compareNaturalAZ`) for Process Groups, Processes, and Active Diagram Elements.
  - Enabled drag-and-drop of processes between groups (`handleGroupDrop`) and from the hierarchy directly onto the BPMN canvas to instantiate a `CallActivity`.
  - Enabled `Shift+Click` multi-selection in the `Active Diagram Elements` list (`handleActiveElementListClick`).