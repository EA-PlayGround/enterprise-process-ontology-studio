# Enterprise Process Ontology Studio (by Yasen)

![Version](https://img.shields.io/badge/version-v4.6.1-5a728ae)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
![BPMN](https://img.shields.io/badge/BPMN-2.0-f59e0b)
![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

**Enterprise Process Ontology Studio (by Yasen) v4.6.1** is a single-file, zero-backend web application that unifies **BPMN 2.0 process modeling** with **OWL/RDF ontology engineering** and interactive **Knowledge Graph visualization**, built as a reference implementation of **Executable Knowledge Architecture (EKA)** and the **Semantic Knowledge Development Lifecycle (SKDL)**.

---

## Key Features

- **Single-File Architecture**: Runs directly in any modern browser from the standalone EPOS HTML build (preserving the v4.6 single-file baseline while adding v4.6.1 refinements).
- **Full BPMN 2.0 Modeler**: Powered by `bpmn-js v17.11.1` with context-aware **Append Element (...)** search menu, embedded `SubProcess` expand/collapse (`+ / −`), and `CallActivity` cross-process linking.
- **Two-Way XML Sync**: Switch to **Split XML** mode to inspect, format, and apply live BPMN 2.0 XML edits.
- **Live OWL/RDF Ontology Engine**: Generates valid **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** graphs in real time, complete with an interactive SVG Knowledge Graph, filters, and search.
- **Ontology Groups & Hierarchy**: Organize processes under unique-IRI `ex:Group` containers or manage standalone isolated processes.
- **Hard IRI Uniqueness Validation (v4.6+)**: Blocks duplicate IRIs in real time across active diagrams and global-scoped cross-diagram elements, reverting invalid edits with a conflict modal.
- **`TextAnnotation` Semantic Parity (v4.6+)**: Maps `<bpmn:text>` content to **Label & `rdfs:label`** everywhere while always deriving `ex:TextAnnotation` IRIs from their generated BPMN IDs.
- **v4.6.1 Release Hardening & Polish**: Incremental patch release on top of v4.6 (exact patch-level changelog notes should be verified against the v4.6.1 release notes/tag in the repository).

---

## Quick Start

1. Open the EPOS HTML file (e.g., `enterprise_process_ontology_studio_v4-6-1.html` or the current v4.6.1 build in your workspace) in a modern browser (Chrome, Edge, Firefox, or Safari).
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

EPOS evolved from a browser-based BPMN sandbox into a semantic modeling workbench under a practitioner-educator "Diagramming / Architecture as Code" philosophy:

1. **v1.0 – v2.x (Foundational Modeler)**: Established the zero-backend, single-file HTML architecture and core `bpmn-js` editing loop.
2. **v3.x (Multi-Process & XML Round-Tripping)**: Added multi-process hierarchy, two-way BPMN 2.0 XML synchronization, and project-level persistence.
3. **v4.0 – v4.3 (Ontology & Graph Integration)**: Introduced live Turtle/RDF-XML generation, interactive Knowledge Graph visualization, and `Ontology Group` containers.
4. **v4.4 – v4.5 (Repository Governance & Tree Workflows)**: Migrated EPOS to its dedicated GPL-3.0-or-later repository with cross-project drag-and-drop Ontology Model Tree workflows, compliance documentation, and user guides.
5. **v4.6 (Semantic Integrity & IRI Enforcement)**: Added real-time hard IRI uniqueness validation (`findIriConflict` + `#iri-conflict-modal` blocking and reversion) and `bpmn:TextAnnotation` semantic mapping parity (`<bpmn:text>` → `rdfs:label` with ID-based IRIs and `ex:TextAnnotation rdfs:subClassOf ex:FlowNode`).
6. **v4.6.1 (Current Patch Release)**: Advances the `v4.6.x` line with patch-level stabilization and metadata alignment; confirm exact commit/issue fixes in the release tag before publishing.

---

## EKA & SKDL Mapping

**Executable Knowledge Architecture (EKA)** formalizes knowledge systems as $EKA = (K, R, \Theta, \Phi, \Gamma)$, and the **7-stage Semantic Knowledge Development Lifecycle (SKDL)** moves models from intent to governed, machine-checkable artifacts.

| SKDL Stage | EKA Dimension / Role | EPOS Capability & Artifact |
| :--- | :--- | :--- |
| **1. Scope & Intent** | Framing problem & boundaries ($\Gamma$ governance) | Multi-process definitions, `GlobalOrderFulfillment` sample, standalone vs. grouped scopes |
| **2. Conceptual Modeling** | Domain structure ($K$ concepts) | BPMN 2.0 canvas (`bpmn-js v17.11.1`), `SubProcess` hierarchy, `CallActivity` links |
| **3. Serialization & Interchange** | Portable representation | Two-way **Split XML** editor and `.proj.json` project persistence |
| **4. Semantic Lifting** | Ontology & axioms ($R$ relations) | Live **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** generation; `TextAnnotation` parity |
| **5. Validation & Integrity** | Constraints & guardrails ($\Theta$ rules) | Real-time hard IRI uniqueness (`findIriConflict` + `#iri-conflict-modal` reversion) |
| **6. Exploration & Reasoning** | Inspection & synthesis | Interactive SVG Knowledge Graph, search/filters, Ontology Model Tree |
| **7. Publishing & Lifecycle** | Distribution & compliance ($\Phi$ / $\Gamma$) | GPL-3.0-or-later packaging, SourceForge releases, archived snapshots (`./archive/`) |

---

## License

The studio application is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. User-created models and project files belong to their authors. BPMN 2.0 rendering is powered by `bpmn-js` under its respective open-source license.

---

Last updated as 2026-12-18