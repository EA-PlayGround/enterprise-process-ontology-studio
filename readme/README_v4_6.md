# Enterprise Process Ontology Studio (by Yasen)

![Version](https://img.shields.io/badge/version-v4.6.1-5a728ae)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
![BPMN](https://img.shields.io/badge/BPMN-2.0-f59e0b)
![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

**Enterprise Process Ontology Studio (by Yasen) v4.6** is a single-file, zero-backend web application that unifies **BPMN 2.0 process modeling** with **OWL/RDF ontology engineering** and interactive **Knowledge Graph visualization**.

---

## Key Features

- **Single-File Architecture**: Runs directly in any modern browser from `enterprise_process_ontology_studio_v4-6.html`.
- **Full BPMN 2.0 Modeler**: Powered by `bpmn-js v17.11.1` with context-aware **Append Element (...)** search menu, embedded `SubProcess` expand/collapse (`+ / −`), and `CallActivity` cross-process linking.
- **Two-Way XML Sync**: Switch to **Split XML** mode to inspect, format, and apply live BPMN 2.0 XML edits.
- **Live OWL/RDF Ontology Engine**: Generates valid **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** graphs in real time, complete with an interactive SVG Knowledge Graph, filters, and search.
- **Ontology Groups & Hierarchy**: Organize processes under unique-IRI `ex:Group` containers or manage standalone isolated processes.
- **Hard IRI Uniqueness Validation (v4.6)**: Blocks duplicate IRIs in real time across active diagrams and global-scoped cross-diagram elements, reverting invalid edits with a conflict modal.
- **`TextAnnotation` Semantic Parity (v4.6)**: Maps `<bpmn:text>` content to **Label & `rdfs:label`** everywhere while always deriving `ex:TextAnnotation` IRIs from their generated BPMN IDs.

---

## Quick Start

1. Open [`enterprise_process_ontology_studio_4_6.html`](enterprise_process_ontology_studio.html) in a modern browser (Chrome, Edge, Firefox, or Safari).
2. Explore the preloaded **GlobalOrderFulfillment** multi-process sample.
3. Click **Ontology** in the top bar to inspect the live Knowledge Graph alongside Turtle/RDF-XML output.
4. Use **File → Export OWL / RDF** to download `.ttl` or `.rdf` files, or **Save / Save As** to persist your `.proj.json` project.

---

## Download from SourceForge

[![Download Enterprise Process Ontology Studio -EPOS](https://a.fsdn.com/con/app/sf-download-button)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

---

## Documentation and Reference

- [`enterprise_process_ontology_studio_v4_6_user_guide.md`](enterprise_process_ontology_studio_v4_6_user_guide.md) — User guide, workspace overview, and keyboard shortcuts.
- [`semantic_mapping_epos_v4_6.md`](semantic_mapping_epos_v4_6.md) — Normative BPMN 2.0 to OWL/RDF mapping and IRI validation rules.
- [Archived Versions](./archive/)

---

## Development Journey

- **1–11. v1.0 – v4.5**: Established single-file BPMN 2.0 modeling, multi-process hierarchy, `Ontology Group` IRIs, cross-project drag-and-drop Ontology Model Tree, two-way XML editor, interactive Knowledge Graph, and live Turtle/RDF-XML generation.
- **12. v4.6**: Added real-time hard IRI uniqueness validation (`findIriConflict` + `#iri-conflict-modal` blocking and reversion) and `bpmn:TextAnnotation` semantic mapping parity (`<bpmn:text>` → `rdfs:label` with ID-based IRIs and `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`).

---

## License

The studio application is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. User-created models and project files belong to their authors. BPMN 2.0 rendering is powered by `bpmn-js` under its respective open-source license.

---

Last updated as 2026-12-18