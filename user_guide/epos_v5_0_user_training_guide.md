# Enterprise Process Ontology Studio (EPOS) `v5.0` — User & Training Guide

**Audience:** Enterprise Architects, Process Engineers, Ontology Modelers, and Technical Trainers  
**Format:** Self-contained single-file web application (`enterprise_process_ontology_studio_v5.0.html`)

---

## Module 1: Workbench Orientation

EPOS `v5.0` organizes the screen into three dockable/resizable zones:

1. **Left Sidebar (Governance & Model Trees):**
   - **Project Umbrella:** Set the project name and Base Ontology IRI (`epos:`).
   - **Process Hierarchy:** Create/rename/delete `ProcessGroup` containers and `BpmnProcess` diagrams; drag processes between groups or onto the canvas to create a `CallActivity`.
   - **Active Diagram Elements:** Click to select; **Shift+Click** to toggle multi-selection.
   - **Ontology Model Tree:** Browse grouped BPMN elements (`SubProcess`, `CallActivity`, `Participant`, `Event`, `Gateway`, `FlowNode`) and drag to reuse.
2. **Center Workspace (Diagram / XML / Ontology):**
   - **Diagram:** Visual BPMN 2.0 modeling with palette, context pad, and `+ Append Element ▾` catalog (including compensation handlers, boundary events, sub-processes, and gateways).
   - **XML Source:** Full-width BPMN 2.0 XML editor with **Apply XML (`Ctrl/Cmd+Enter`)**.
   - **Split Diagram/XML:** Side-by-side visual and XML editing.
   - **Ontology:** Interactive SVG Knowledge Graph paired with live **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** panes.
3. **Right Inspector & Class Registry:**
   - **Element & Semantics Inspector:** Inspect `dp:bpmnId`, `dp:bpmnName`, and assign `L3` EPOS OWL classes; when no canvas element is selected, inspect and edit `ProcessGroup` or `BpmnProcess` metadata.
   - **EPOS v5.0 OWL Classes:** Quick reference of the 3-level class registry plus `+ Class` for custom extensions.

---

## Module 2: Hands-On Training Lab (30–45 Minutes)

### Lab 1 — Project Umbrella & Hierarchy Setup
1. Open `enterprise_process_ontology_studio_v5.0.html` in a modern browser.
2. Confirm the **Call Center Support** sample loads; set the Base Ontology IRI if your organization uses a custom namespace.
3. Click **+ Group** to create a governance container, then drag a process into it to verify `epos:belongsToProcessGroup` updates.

### Lab 2 — BPMN 2.0 Modeling & Compensation Semantics
1. Select a task on the canvas and click **+ Append Element ▾** (or press **`A`**).
2. Add a **Compensation boundary event** and **Compensation handler task** to model rollback semantics.
3. Use **Shift+Click** in *Active Diagram Elements* to verify multi-select counting (`selected/total`).

### Lab 3 — Cross-Process Linking (`CallActivity`)
1. Drag a process from *Process Hierarchy* onto the canvas to generate a `CallActivity`.
2. Confirm the linked target badge appears in the hierarchy when the `CallActivity` is selected.

### Lab 4 — Semantic Mapping, Knowledge Graph & RDF Audit
1. In the right inspector, verify or override the element's **EPOS v5.0 OWL Class (L3)**.
2. Switch the top mode toggle to **Ontology**.
3. Toggle **Scope**, **OWL Classes**, **SubProcess / CallActivity**, and **SequenceFlows** filters; highlight `epos:calledElementRef` edges.
4. Inspect live **Turtle** and **RDF/XML** outputs, confirm `owl:versionInfo "5.0"` and concrete `epos:` types (no `owl:Thing` individuals), and download `.ttl` or `.rdf`.

### Lab 5 — XML Round-Trip & Project Snapshot
1. Switch to **Split Diagram/XML**, edit a label or attribute, and press **`Ctrl/Cmd+Enter`** to apply.
2. Press **`Ctrl/Cmd+S`** (or click **Save**) to export `<project>.v5.proj.json`.

---

## Module 3: Trainer Checklist & Common Pitfalls

- **IRI Trailing Delimiter:** Ensure Base Ontology IRIs end with `#` or `/`; `updateProjectMeta()` normalizes missing delimiters automatically.
- **Unlinked Group Deletion:** Delete or reassign child processes before removing a `ProcessGroup`.
- **Known Scope Boundary:** Full `.proj.json` file loading and expanded keyboard shortcut customization are deferred to post-`v5.0` releases.

---

Last updated at 2026-12-21