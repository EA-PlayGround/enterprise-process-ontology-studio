# Enterprise Process Ontology Studio (EPOS) `v5.2` — User & Training Guide

**Audience:** Enterprise Architects, Process Engineers, Ontology Modelers, and Technical Trainers  
**Format:** Self-contained single-file web application (`enterprise_process_ontology_studio_v5_2.html`)  
**Prerequisites:** Modern Chromium-based browser (recommended for native OS Save/Open in-place file overwriting) or Firefox/Safari (automatic download fallback).

---

## What Changed Since `v5.0` (Quick Orientation for Returning Users)

| Area | `v5.0` | `v5.2` (Current) |
| :--- | :--- | :--- |
| **CallActivity Linking** | Legacy mapping only | Native BPMN 2.0.2 `calledElement` synced with `epos:calledElementRef` (+ cross-group advisory) |
| **Element Identity** | Process-local only | **IRI Scope toggle** (`Process Specific` vs. `Ontology Global`) with live Computed IRI |
| **Cross-Process Reuse** | Manual recreation | **Global Elements (All Processes)** tree section, `(N)` reuse badge, inspector Reuse button, and shared **`epos:Global_<Key>`** hub nodes |
| **Process Switching** | Required careful saving | Automatic **pre-switch XML flush** + **debounced modeling autosave** |
| **File Persistence** | Download-only `.v5.proj.json` | Native OS **File System Access API** (`Open`, in-place `Save`, `Save As...`) with clean **`<project>.proj.json`** names |
| **Theme & Branding** | Default dark/saved state, `E` badge | **Light theme default** + embedded offline **EKA BPMN** logo |

---

## Module 1: Workbench Orientation

EPOS `v5.2` organizes the screen into three resizable zones separated by draggable splitters:

1. **Top Header & Menus:**
   - **File:** New Project (`Ctrl+N`), Open Project... (`Ctrl+O`), Load Sample (Call Center), Save Project (`Ctrl+S`), Save As... (`Ctrl+Shift+S`), Export BPMN XML (`.bpmn`), Export Turtle (`.ttl`), Export RDF/XML (`.rdf`).
   - **Edit / Insert / View:** Undo/Redo/Delete, quick BPMN & Compensation insertion, and view switching (**Diagram**, **XML Source**, **Split Diagram/XML**, **Ontology**).
2. **Left Sidebar (Governance & Model Trees):**
   - **Project Umbrella:** Project name and Base Ontology IRI (`epos:`).
   - **Process Hierarchy:** Create/rename/delete `ProcessGroup` containers and `BpmnProcess` diagrams; drag processes between groups or onto the canvas to create a linked `CallActivity`.
   - **Active Diagram Elements:** Click to select; **Shift+Click** to toggle multi-selection (`selected/total`).
   - **Ontology Model Tree:** **Global Elements (All Processes)** hub list with `(N)` reuse counters, followed by elements grouped by type (`SubProcess`, `CallActivity`, `Participant`, `Event`, `Gateway`, `FlowNode`).
3. **Center Workspace:**
   - **Diagram:** Visual BPMN 2.0.2 canvas with palette, context pad, and `+ Append Element ▾` searchable catalog.
   - **XML Source:** Full-width BPMN 2.0 XML editor with **Apply XML (`Ctrl/Cmd+Enter`)**.
   - **Split Diagram/XML:** Side-by-side visual and XML editing.
   - **Ontology:** Interactive SVG Knowledge Graph paired with live **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** panes.
4. **Right Inspector & Class Registry:**
   - **Element & Semantics Inspector:** `dp:bpmnId`, `dp:bpmnName`, **IRI Scope** (`Process Specific` / `Ontology Global`), **Computed OWL/RDF IRI**, **Reuse Global Element** picker, conditional **Called Element (`bpmn:calledElement`)** panel, and `L3` EPOS OWL Class selector.
   - **EPOS v5.1/v5.2 OWL Classes:** Browse the 3-level class registry and add custom classes with `+ Class`.

---

## Module 2: Hands-On Training Labs (45–60 Minutes)

### Lab 1 — Project Umbrella, Theme & Hierarchy Setup
1. Open `enterprise_process_ontology_studio_v5_2.html` in your browser.
2. Confirm the studio launches in **light mode** with the **EKA BPMN** logo in the top-left corner and the **Call Center Support** sample loaded.
3. Click the **☀️/🌙** toggle in the header to test dark/light mode, then return to your preferred theme.
4. Click **+ Group** to create a new governance container (e.g., `Customer Operations`), then click **+ Process** to add a second process (e.g., `Billing Dispute`).
5. Drag a process between groups in **Process Hierarchy** and verify the group pill updates.

### Lab 2 — BPMN 2.0.2 Modeling, Autosave & Compensation Semantics
1. With **Call Center Support** active, select a task on the canvas and press **`A`** (or click **+ Append Element ▾**).
2. Add a **Compensation boundary event** and a **Compensation handler task** to model rollback semantics.
3. Immediately click **Billing Dispute** in **Process Hierarchy**, then click back to **Call Center Support**.
4. **Verify (`v5.2` Autosave):** Your newly added compensation elements and flows remain intact because `saveCurrentProcessXml()` flushed the XML automatically before switching.
5. Try **Shift+Click** across two items in **Active Diagram Elements** and confirm the count badge shows `2/<total>`.

### Lab 3 — Cross-Process Linking (`CallActivity` & Native `calledElement`)
1. Open **Call Center Support** and drag **Billing Dispute** from **Process Hierarchy** onto the canvas.
2. A **CallActivity** is created with its native BPMN 2.0.2 `calledElement` attribute linked to `Billing Dispute`.
3. Look at **Process Hierarchy**—notice the amber **`LINKED`** badge next to `Billing Dispute`.
4. In the right inspector under **Called Element (`bpmn:calledElement`)**, verify whether the cross-group advisory appears when linking across different `ProcessGroup` containers.

### Lab 4 — Global Element Reuse & Multi-Process Knowledge Graph (`v5.2` Core Feature)
1. In **Call Center Support**, select the **Customer** participant pool on the canvas.
2. In the right inspector under **IRI Scope**, click **Ontology Global**.
3. **Verify:**
   - The badge changes from `LOCAL` to **`GLOBAL`**.
   - The **Computed OWL/RDF IRI** updates to `<base>Global_Customer`.
   - **Customer (1)** appears at the top of the **Ontology Model Tree** under **Global Elements (All Processes)**.
4. Switch to **Billing Dispute** in **Process Hierarchy**.
5. Click **Customer (1)** in **Global Elements (All Processes)** (or choose it in the inspector's **Reuse Global Element** dropdown and click **Reuse**).
6. **Verify:** The reuse badge updates to **`Customer (2)`**, and hovering over it lists both processes.
7. Switch the top mode toggle to **Ontology**.
8. Locate the green **`Customer (2)`** global hub node in the SVG Knowledge Graph and verify **both** processes connect to it via **`epos:referencesGlobalElement`** edges.
9. Inspect the live **Turtle (`.ttl`)** pane and confirm it contains:
   - `epos:Global_Customer a owl:NamedIndividual, epos:ParticipantPool ; epos:iriScope "global" ; epos:reuseCount 2`
   - `epos:usedInProcess` pointing to both process IDs.
   - `epos:<processId> epos:referencesGlobalElement epos:Global_Customer .` for each process.

### Lab 5 — XML Round-Trip & Native OS Project Persistence
1. Switch to **Split Diagram/XML**, edit an element's `name` attribute in the XML editor, and press **`Ctrl/Cmd + Enter`** to apply it to the canvas.
2. Click **File → Save As...** (or press **`Ctrl/Cmd + Shift + S`**).
3. Save the file using the native OS dialog; notice the clean suggested filename **`CallCenter_Support.proj.json`** (no `.v5.1` version suffix).
4. Make one more edit on the canvas and press **`Ctrl/Cmd + S`**.
5. **Verify:** On Chromium-based browsers in a secure context, the studio overwrites the bound file directly in place without creating `(1)` / `(2)` duplicates.
6. Test **File → Export Turtle (`.ttl`)** and **File → Export RDF/XML (`.rdf`)** to verify standalone ontology exports.

---

## Module 3: Trainer Checklist & Troubleshooting

- **In-Place Save Prompts for Permission or Downloads a Copy:**
  - Confirm you are using a Chromium browser (Chrome/Edge) via `https://` or `http://localhost`. On `file://` or non-Chromium browsers, EPOS automatically falls back to standard downloads.
- **Opening Legacy `.v5.1.proj.json` Files:**
  - Use **File → Open Project...** (`Ctrl/Cmd + O`). EPOS automatically strips legacy `.v5.1` / `.vX.Y` suffixes from the project umbrella name and migrates the schema seamlessly.
- **Deleting a Process Group:**
  - Reassign or remove all child processes inside a `ProcessGroup` before deleting the group.
- **IRI Trailing Delimiter:**
  - Base Ontology IRIs should end with `#` or `/`; `updateProjectMeta()` normalizes missing delimiters automatically.