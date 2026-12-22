# Enterprise Process Ontology Studio v4.7 — User Guide

Welcome to **Enterprise Process Ontology Studio (by Yasen) v4.7**. This guide walks you through the workspace, key fixes carried over from v4.6.1, and a hands-on training walkthrough of **BPMN 2.0 Compensation** using the built-in **Travel Booking & Cancellation** process.

---

## 1. Quick Start

1. Open `enterprise_process_ontology_studio_v4_7.html` in any modern browser (Chrome, Edge, Firefox). No server or build step is required.
2. The studio opens directly to the **Travel Booking & Cancellation** sample process in clean black-and-white BPMN notation.
3. Use the **Top Menu Bar** for `File`, `Edit`, `Insert`, `View`, and `Help`.
4. Switch between **Diagram**, **Split XML**, and **Ontology** views using the top-right view tabs.

![epos-v4_7-screen](img/v4.7/epos-v4_7-screen.png)

---

## 2. Training Walkthrough: Compensation with the Travel Booking Process

The **Travel Booking & Cancellation** sample demonstrates how to model rollback/reversal logic in BPMN 2.0 and export it as semantic OWL/RDF triples.

### Step 1: Explore the Happy Path
* **Start Event:** `Travel required` (`Start_TravelRequired`)
* **Parallel Split:** Books **Book hotel** (`Task_BookHotel`) and **Book flight** (`Task_BookFlight`) concurrently.
* **Parallel Join & Event-Based Gateway:** Waits for either **Travel time** (Timer Intermediate Catch Event) or **Travel canceled** (Message Intermediate Catch Event).
* **Happy End:** If `Travel time` fires, the process executes **Travel** and finishes at `Travel completed`.

### Step 2: Inspect Compensation Handler Tasks
1. Click **Cancel hotel** (`Task_CancelHotel`) or **Cancel flight** (`Task_CancelFlight`) on the canvas.
2. In the **Element & Semantics Inspector** on the right:
   * Notice that **`isForCompensation="true"` (Handler Task)** is checked.
   * The **Mapped OWL Class** automatically updates to **`ex:CompensationTask`**.
   * The **Semantic Role** displays `ex:compensatesActivity`.
3. To turn any regular task into a compensation handler, select the task and check **`isForCompensation="true"`** in the **Compensation Properties (v4.7)** box.

### Step 3: Inspect Compensation Events
1. Click **Travel canceled** (`End_TravelCanceled`) at the bottom-right of the cancellation branch.
2. Notice the double-rewind marker indicating a **Compensation End Event**.
3. In the inspector, its **Mapped OWL Class** is **`ex:CompensationEndEvent`** with semantic role `ex:triggersCompensation`.
4. You can also insert additional compensation elements from the **Insert** menu or by pressing **`A`** to open the **Append Element** menu:
   * **Compensation boundary event** (`ex:CompensationBoundaryEvent`) — attaches directly to a selected task.
   * **Compensation intermediate throw event** (`ex:CompensationThrowEvent`).
   * **Compensation handler task** (`ex:CompensationTask`).

### Step 4: Inspect the Generated Ontology
1. Click the **Ontology** tab in the top-right bar.
2. Select **Active Process Only** or **Entire Project Umbrella** in the scope dropdown.
3. Verify that your compensation tasks and events export with:
   * `a ex:CompensationTask ; ex:isForCompensation "true"^^xsd:boolean .`
   * `a ex:CompensationEndEvent .`
4. Click **Copy** or **Download** to export as Turtle (`.ttl`).

---

## 3. Working with the Complete Append Element Menu (v4.7)

* Press **`A`** on your keyboard, click **`+ Append Element ▾`**, or click the **`...`** button in the diagram palette/context pad.
* Elements are grouped into **Tasks**, **Sub-processes**, **Gateways**, **Events**, **Boundary Events**, **End Events**, and **Data & Artifacts**.
* Type any keyword in the search box (for example, `error`, `timer`, `signal`, or `compensation`) to filter across all categories.
* If you select a **Boundary Event** (such as **Error boundary event**) while a task is selected, it attaches directly to the task boundary.

---

## 4. Duplicate IRI Detection & Peer Highlighting (v4.7)

Because semantic IRIs are generated from `<BaseIRI><Process>_<OWLClass>_<Name>`, two elements with the same type and name in a process will produce a **Duplicate IRI**.

1. Look at the footer of the left sidebar: if a collision exists, the badge turns red and reads **`⚠ N Duplicate IRI(s)`**.
2. Click the badge to open the **Duplicate IRIs** popup.
3. Click **`Locate →`** on any conflicting element.
4. The studio switches to the **Model Tree**, selects the primary element in blue, and highlights **all other conflicting elements sharing that same IRI** in a lighter amber/yellow style (`iri-conflict-peer`) on both the **Model Tree** and the **BPMN canvas**.
5. Rename one of the colliding elements in the Inspector to make all IRIs unique again.

---

## 5. Key Features & Fixes Carried Over from v4.6.1

* **Project Umbrella Hierarchy:** Manage multiple **Ontology Groups** and **Processes** from the left sidebar (`Groups & Processes` tab) and inspect every element of the active diagram in the `Model Tree` tab.
* **Backward-Compatible `.proj.json` Import:** Open project files saved in v4.5, v4.6, v4.6.1, or v4.7 seamlessly.
* **Call Activity Linking:** Select any `CallActivity` to bind `ex:callsProcess` to another process in your project.
* **Split XML Two-Way Sync:** Edit raw BPMN 2.0 XML in the **Split XML** tab and press **`Ctrl+Enter`** (or click **Apply XML**) to update the canvas.
* **Dark Mode Contrast:** Toggle ☀️ / 🌙 in the top-right bar. Diagram labels, sequence flows, markers, palette, and context pad entries maintain high contrast in dark mode.

---

## 6. Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `A` | Open **Append Element** popover |
| `Ctrl+S` / `Cmd+S` | Save Project (`.proj.json`) |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |
| `Ctrl+Enter` | Apply XML in **Split XML** editor |
| `Esc` | Close open popovers and modals |

---

Last updated at 2026-12-20