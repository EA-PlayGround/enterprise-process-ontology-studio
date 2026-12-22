# Enterprise Process Ontology Studio (EPOS) v4.6

**Release Date:** December 17, 2026  
**License:** GPL-3.0-or-later  

**EPOS v4.6** focuses on **semantic integrity and BPMN Data & Artifacts fidelity**—two critical safeguards as we march toward v5.0 and full Executable Knowledge Architecture (EKA) alignment.

## ✨ What's New in v4.6

### 🛡️ Hard Real-Time IRI Uniqueness Validation
- Added `findIriConflict()` to detect duplicate OWL/RDF IRIs in real time across the active diagram and across all diagrams for `global`-scoped elements.
- Added the **`#iri-conflict-modal`** warning dialog showing the conflicting label, element ID, BPMN type, diagram name, and exact duplicate IRI.
- Updated `handleInspectorLabelChange()` and `setElementScope()` to enforce **hard validation**: duplicate IRI edits are immediately blocked and reverted to the previous valid value.

### 📝 `bpmn:TextAnnotation` Semantic Parity
- Added `isTextAnnotationType()`, `getElementDisplayLabel()`, and `getXmlElementLabel()` helpers so `<bpmn:text>` content consistently drives **Label & `rdfs:label`** across the Inspector, Active Diagram Elements list, Ontology Model Tree, Knowledge Graph, and OWL/RDF exports.
- Updated `computeElementIri()` so `bpmn:TextAnnotation` **always** derives its `<NameToken>` from its generated BPMN ID (rather than annotation prose), keeping IRIs stable as notes evolve.
- Declared `ex:TextAnnotation` (`rdfs:subClassOf ex:FlowNode`) in both Turtle (`.ttl`) and RDF/XML (`.rdf`) outputs.

## 📚 Documentation & Downloads
- **Single-File App:** `enterprise_process_ontology_studio_v4-6.html`
- **User Guide:** `enterprise_process_ontology_studio_v4_6_user_guide.md`
- **Semantic Mapping Spec:** `semantic_mapping_epos_v4_6.md`
- **SourceForge Mirror:** [Download EPOS (latest)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

---
*Full Changelog:* v4.5 → v4.6 | Feedback, issues, and PRs welcome!