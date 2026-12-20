# Enterprise Process Ontology Studio (by Yasen) — v4.7 Release Notes

**Release Tag:** `v4.7` (Frozen)  
**Artifact:** `enterprise_process_ontology_studio_v4_7.html`  
**Previous Baseline:** `v4.6.1`

---

## Highlights

v4.7 introduces full **BPMN 2.0 Compensation** modeling and semantic ontology mapping, replaces the default sample with a clean **Travel Booking & Cancellation** process, expands the **Append Element** catalog to match the VS Code BPMN editor experience, and adds visual peer highlighting for **Duplicate IRI** conflicts.

---

## What's New in v4.7

### 1. BPMN 2.0 Compensation Modeling & Semantics
* **Compensation Handler Tasks (`isForCompensation="true"`):** Tasks can now be marked as compensation handlers directly from the **Element & Semantics Inspector**, automatically mapping to `ex:CompensationTask` with `ex:isForCompensation "true"^^xsd:boolean`.
* **Compensation Events:** Full support for **Compensation Boundary Events** (`ex:CompensationBoundaryEvent`), **Compensation Intermediate Throw Events** (`ex:CompensationThrowEvent`), and **Compensation End Events** (`ex:CompensationEndEvent`).
* **Semantic Vocabulary Expansion:** Added `ex:CompensationEvent`, `ex:CompensationBoundaryEvent`, `ex:CompensationThrowEvent`, `ex:CompensationEndEvent`, `ex:CompensationTask`, `ex:hasCompensationHandler`, `ex:compensatesActivity`, `ex:triggersCompensation`, and `ex:isForCompensation` to the Turtle (`.ttl`) ontology export.

### 2. Clean Default Sample: Travel Booking & Cancellation
* Replaced the legacy sample with the **Travel Booking & Cancellation** BPMN 2.0 process featuring parallel booking (`Book hotel`, `Book flight`), an event-based gateway (`Travel time` vs. `Travel canceled`), and parallel compensation handlers (`Cancel hotel`, `Cancel flight`) ending in a **Compensation End Event**.
* **No Hardcoded Colors:** Stripped all `bioc:stroke`, `bioc:fill`, and `color:*` attributes so the sample renders in clean, standard black-and-white BPMN notation.

### 3. Complete Categorized Append Element Menu
* Expanded the **Append Element (`...`)** catalog to provide a comprehensive list of BPMN 2.0 elements grouped by category, matching the VS Code BPMN editor layout:
  * **Tasks** (including *Compensation handler task*)
  * **Sub-processes** (collapsed, expanded, event sub-process, transaction, call activity)
  * **Gateways** (exclusive, parallel, event-based, inclusive, complex)
  * **Events** (start & intermediate catch/throw events)
  * **Boundary Events** (including *Error boundary event* and *Compensation boundary event*)
  * **End Events** (including *Error end event* and *Compensation end event*)
  * **Data & Artifacts** (data object, data store, text annotation)
* Fixed search filtering so terms like `error`, `timer`, or `compensation` return all matching elements across categories.
* Selecting any **Boundary Event** while a task is selected attaches it directly to that task.

### 4. Duplicate IRI Conflict Detection & Peer Highlighting
* Clicking the **Duplicate IRIs** status badge in the sidebar opens the conflict resolution modal listing every colliding IRI and its associated elements.
* **Peer Highlighting:** Locating a conflicting element (or selecting any element that shares an IRI) highlights all *other* elements with the same IRI in a lighter amber/yellow style (`iri-conflict-peer`) both in the **Model Tree** and on the **BPMN canvas**.

---

## Fixes Carried Forward from v4.6.1
* **Single-File Packaging:** All HTML, CSS, and JavaScript remain self-contained in a single `.html` file using `bpmn-js` v17.11.1.
* **Dark Mode Contrast:** High-contrast fixes for diagram labels, sequence flows, markers, palette, and context pad entries.
* **Flexible Project Import (`.proj.json`):** Backward-compatible import normalization supporting v4.5, v4.6, v4.6.1, and v4.7 project schemas (`ontologyGroups` + `diagrams`, `groups`, `domains`, or standalone BPMN XML).
* **Live Two-Way XML Sync & OWL/RDF Export:** Full Split XML editor (`Ctrl+Enter` to apply) and Turtle (`.ttl`) / RDF/XML (`.rdf`) generation.

---

## Full Checklist of Files
* `enterprise_process_ontology_studio_v4_7.html` — Frozen standalone application
* `RELEASE_NOTES_v4.7.md` — GitHub release notes
* `USER_GUIDE_v4.7.md` — User guide & Travel Booking compensation walkthrough
* `SEMANTIC_MAPPING_v4.7.md` — Complete BPMN-to-OWL/RDF mapping specification
* `README.md` — Project overview and quick start