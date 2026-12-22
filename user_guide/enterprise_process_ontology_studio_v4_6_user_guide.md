# Enterprise Process Ontology Studio (by Yasen) — User Guide (v4.6)

Welcome to **Enterprise Process Ontology Studio v4.6**, a browser-based BPMN 2.0 modeling and OWL/RDF ontology engineering workbench.

---

## What's New in v4.6

- **Hard Real-Time IRI Uniqueness Validation**: Renaming an element or switching its IRI scope (`Process Specific` ↔ `Ontology Global`) is validated in real time. If the change would produce a duplicate OWL/RDF IRI (either in the active diagram or across diagrams for global-scoped elements), the edit is blocked, a **Duplicate IRI Conflict** warning modal displays the exact conflicting element and IRI, and the previous valid value is restored.
- **`TextAnnotation` Content-to-`rdfs:label` Mapping with ID-Based IRIs**: BPMN `TextAnnotation` elements now expose their `<bpmn:text>` content as **Label & `rdfs:label`** in the Inspector, Active Diagram Elements list, Ontology Model Tree, Knowledge Graph, and OWL/RDF exports (`.ttl` and `.rdf`), while always using their generated BPMN ID (e.g., `TextAnnotation_07d5boc`) to form a stable, unique IRI.

---

## 1. Workspace Layout

1. **Top Header & Menu Bar**: Access `File`, `Edit`, `View`, `Ontology`, and `Help & Licenses` menus, switch between **Diagram**, **Split XML**, and **Ontology** views, trigger **Save / Save As**, zoom controls, and toggle Light/Dark theme.
2. **Left Sidebar**:
   - **Project Umbrella (`BPMN:PROJECT`)**: Edit the project name and Base Ontology IRI.
   - **Process Hierarchy**: Create and manage **Ontology Groups** (`+ Group`) and **Process Diagrams** (`+ Process`). Drag any process onto the canvas to create a linked `CallActivity`.
   - **Active Diagram Elements**: Quick-select any element in the active diagram.
   - **Domain Ontology Classes**: Add custom OWL classes (`+ Class`) to classify elements.
   - **Ontology Model Tree**: Browse and drag-and-drop reusable elements across processes onto the canvas, into an expanded `SubProcess`, or onto a `CallActivity`.
3. **Center Workspace**:
   - **Diagram Mode**: Full BPMN 2.0 canvas powered by `bpmn-js` with `+ Append Element`, quick-create buttons, and `+ / −` SubProcess overlays.
   - **Split XML Mode**: Side-by-side diagram canvas and live two-way BPMN 2.0 XML editor.
   - **Ontology Mode**: Interactive OWL/RDF Knowledge Graph paired with live **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** serialization.
4. **Right Inspector**: Edit labels (`rdfs:label`), IRI scope, domain class (`rdf:type`), semantic comments (`rdfs:comment`), custom properties, SubProcess expansion, and CallActivity links.

---

## 2. Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `A` | Open the context-aware **Append Element (...)** pop-up picker |
| `Ctrl+S` / `Cmd+S` | Save active working project (`.proj.json`) |
| `Ctrl+Z` / `Cmd+Z` | Undo last action |
| `Ctrl+Y` / `Cmd+Shift+Z` | Redo action |
| `Ctrl+Enter` / `Cmd+Enter` | Apply BPMN XML edits to the canvas (in Split XML mode) |
| `Escape` | Close the Append Element pop-up menu |

---

## 3. Working with IRI Uniqueness & `TextAnnotation`

- **Preventing Duplicate IRIs**: When editing **Label & `rdfs:label`** or toggling **IRI Scope** in the right inspector, EPOS checks for collisions immediately. If a **⚠ Duplicate IRI Conflict (Blocked)** modal appears, choose a distinct label or keep the element *Process Specific*.
- **Editing Text Annotations**: Select any `TextAnnotation` on the canvas to edit its text in the **Label & `rdfs:label`** field. Its exported OWL/RDF individual keeps its ID-based IRI (`<baseIri><Scope>_TextAnnotation_<id>`) and stores your annotation text in `rdfs:label`.

---

## 4. Exporting & Saving

- **Project JSON (`.proj.json`)**: Preserves all diagrams, Ontology Groups, domain classes, and semantic annotations.
- **BPMN XML (`.bpmn`)**: Exports the active process diagram as standard BPMN 2.0 XML.
- **SVG / PNG**: Exports the active diagram as vector or raster graphics.
- **OWL / RDF (`.ttl` / `.rdf`)**: Exports the full project ontology in Turtle or RDF/XML format.