# Enterprise Process Ontology Studio v4.9 — User Guide

Welcome to **Enterprise Process Ontology Studio (by Yasen) v4.9 (`v4_9`)**. This guide extends the `v4.8` user guide with the frozen `v4.9` hierarchy, drag-and-drop, and inspector workflows while noting the current `v4.9` ontology status ahead of `v5.0`.

---

## 1. Quick Start

1. Open `epos-v4.9-working14.html` (your frozen `v4.9` single-file build) in any modern browser (Chrome, Edge, Firefox). No server or build step is required.
2. Load the sample process or create/open a project from the **File** menu.
3. Switch between **Diagram**, **XML Source**, **Split Diagram/XML**, and **Ontology** views using the top-right view switcher.
4. Use the **Element & Semantics Inspector** on the right to edit selected canvas elements or selected Groups/Processes.

---

## 2. What's New in `v4.9` (vs. `v4.8`)

### 2.1 Single Unified Group & Process Hierarchy
* Groups and processes are displayed in one nested, collapsible tree (`▾` / `▸`) with process counts.
* Use per-group `+` (add process), `✎` (rename), and `×` (delete) controls, plus per-process rename and delete buttons.
* Active processes and elements linked to a selected `CallActivity` are badged directly in the tree.

### 2.2 Drag-and-Drop Organization & Canvas Reuse
* **Reorganize Groups:** Drag a process card onto another Ontology Group to move it and update its group assignment.
* **Create Call Activities:** Drag a process onto the BPMN canvas to create a `CallActivity` referencing that process.

### 2.3 Hierarchy-Aware Inspector
* Clicking a **Group** or **Process** in the left hierarchy (when no canvas shape is selected) populates the **Element & Semantics Inspector** with its ID, class, `rdfs:label`/name, namespace IRI or group assignment, count, and editable description.
* Selecting a shape on the BPMN canvas automatically takes priority.

### 2.4 Current Ontology Status (`v4.9` Freeze Caveat)
* All necessary **BPMN 2.0 elements** are already supported for diagramming.
* **Ontology export and graph features are not working reliably in `v4.9`**; treat Turtle/RDF-XML output in this build as draft/non-authoritative until **`v5.0`**.

---

## 3. Training Walkthrough: Compensation with the Travel Booking Process (`v4.7+`–`v4.9`)

The compensation modeling concepts carried forward from `v4.7` and `v4.8` remain the reference pattern for rollback/reversal flows:

### Step 1: Explore the Happy Path
* Model the main flow from Start Event through parallel/gateway routing to completion.

### Step 2: Inspect Compensation Handler Tasks
* Select a compensation handler task (`isForCompensation="true"`).
* Review its label and semantic mapping notes in the Inspector (note that automated OWL/RDF emission is slated for review in `v5.0`).

### Step 3: Inspect Compensation Events
* Add or inspect compensation boundary, throw, or end events via **Insert**, **`+ Append Element ▾`**, or **`A`**.

### Step 4: Inspect the Ontology Tab (Draft Only)
* The **Ontology** tab and graph controls are present in `v4.9`, but full semantic verification is deferred to **`v5.0`**.

---

## 4. Working with the Complete Append Element Menu (`v4.7+`–`v4.9`)

* Press **`A`**, click **`+ Append Element ▾`**, or use the palette/context-pad **`...`** trigger.
* Filter across **Tasks**, **Sub-processes**, **Gateways**, **Events**, **Boundary Events**, **End Events**, and **Data & Artifacts**.
* Boundary events attach to a selected task, sub-process, or call activity when applicable.

---

## 5. IRI Uniqueness & Conflict Awareness

* Keep element names and IDs distinct within each process to avoid ambiguous references during diagram review and future `v5.0` ontology ingestion.
* In `v4.9`, rely on visual inspection and project naming conventions rather than automated peer-conflict enforcement.

---

## 6. Key Features Carried Over from `v4.6.1` & `v4.8`

* **Project Umbrella Metadata:** Configure project name and base IRI in the left sidebar.
* **XML Source & Split Views:** Inspect and apply BPMN 2.0 XML changes directly.
* **Default Flow & Canvas Controls:** Maintain fallback routing on gateways/activities and use viewport fit/zoom controls.
* **Dark Mode:** Toggle ☀️ / 🌙 in the top-right header.

---

## 7. Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `A` | Open **Append Element** popover |
| `Ctrl+S` / `Cmd+S` | Save Project (`.proj.json`) |
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+Y` / `Cmd+Shift+Z` | Redo |
| `Esc` | Close open popovers and modals |

---

Last updated at 2026-12-21