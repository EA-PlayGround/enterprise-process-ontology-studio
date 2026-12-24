# Enterprise Process Ontology Studio (by Yasen) — v4.7

A zero-install, single-file **BPMN 2.0 & OWL/RDF Ontology Modeling Studio** built on `bpmn-js` v17.11.1. Model business processes, validate semantic IRIs in real time, and export clean Turtle (`.ttl`) ontologies directly from your browser.

---

## Key Features (v4.7)

* **Single-File Architecture:** Run `enterprise_process_ontology_studio_v4_7.html` directly in any modern browser—no backend or build tools required.
* **Project Umbrella Hierarchy:** Organize multiple **Ontology Groups** and **Processes** in a single `.proj.json` workspace (backward-compatible with v4.5, v4.6, and v4.6.1).
* **BPMN 2.0 Compensation Support (New in v4.7):**
  * **Compensation Handler Tasks** (`ex:CompensationTask`, `isForCompensation="true"`).
  * **Compensation Boundary, Throw, and End Events** (`ex:CompensationBoundaryEvent`, `ex:CompensationThrowEvent`, `ex:CompensationEndEvent`).
  * Built-in **Travel Booking & Cancellation** sample process in clean black-and-white BPMN notation.
* **Complete Categorized Append Element Menu:** VS Code BPMN editor–style searchable popover grouped by **Tasks**, **Sub-processes**, **Gateways**, **Events**, **Boundary Events**, **End Events**, and **Data & Artifacts** (including *Error* and *Compensation* events).
* **Real-Time Duplicate IRI Validation & Peer Highlighting:** Detects colliding IRIs in the active process, opens a resolution popup, and highlights all sibling elements sharing that IRI (`iri-conflict-peer`) in both the **Model Tree** and on the **BPMN canvas**.
* **Two-Way Split XML & Ontology Views:** Live BPMN 2.0 XML editor (`Ctrl+Enter` to apply) and instant **OWL/RDF Turtle (`.ttl`)** preview/export.
* **Dark Mode Contrast:** Full light/dark theme support with high-contrast diagram labels, connectors, palette, and context pad entries.

---

## Quick Start

1. Download or open `enterprise_process_ontology_studio_v4_7.html`.
2. Explore the default **Travel Booking & Cancellation** sample.
3. Press **`A`** (or click **`+ Append Element ▾`**) to insert tasks, gateways, events, boundary events, or compensation elements.
4. Click **Ontology** to inspect and download your `.ttl` file, or **Save** to export your `.proj.json` project.

---

## Documentation

* [`RELEASE_NOTES_v4.7.md`](./RELEASE_NOTES_v4.7.md) — Release notes & changelog
* [`USER_GUIDE_v4.7.md`](./USER_GUIDE_v4.7.md) — User guide & Travel Booking compensation walkthrough
* [`SEMANTIC_MAPPING_v4.7.md`](./SEMANTIC_MAPPING_v4.7.md) — BPMN 2.0 to OWL/RDF mapping specification