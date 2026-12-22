# Release Notes — Enterprise Process Ontology Studio `v4.9` (`v4_9`)

**Release Type:** Frozen Feature / UX Release (Ontology & Semantic Mapping Deferred to `v5.0`)  
**Baseline Artifact:** `epos-v4.9-working14.html` (from `epos-v4.9-working.zip`, `working1`–`working14`)

---

## Summary of Key Improvements from `v4.8`

* **Unified Group & Process Hierarchy (`v4.7`-Style Tree):** Replaced split summary strips with a single expandable Group → Process hierarchy featuring process counts, inline add/rename/delete actions, and active/linked indicators.
* **Cross-Group Drag-and-Drop & Canvas Linking:** Drag processes between Ontology Groups to reorganize project structure, or drag them onto the canvas to instantiate `CallActivity` references.
* **Group & Process Inspector Semantics:** Selecting a Group or Process in the hierarchy surfaces its metadata (ID, OWL/process class, `rdfs:label`, namespace IRI or `ex:inGroup`, count, and description) in the inspector while letting canvas selections take priority.
* **Complete BPMN Element Coverage:** Retains the searchable, categorized **Append Element** workflow (`v4.8` catalog) and quick toolbar actions covering tasks, gateways, events, boundary events, compensation elements, sub-processes, call activities, and data/artifacts.
* **Iterative Stabilization (`working1`–`working14`):** Audited 14 working builds and companion `.rdf`/`.proj.json` snapshots to freeze a predictable BPMN modeling baseline.

---

## Known Limitations & `v5.0` Roadmap

* **Ontology & Semantic Mapping (Not Working / Deferred to `v5.0`):** Live OWL/RDF generation, Turtle/RDF-XML parity, and interactive ontology graph workflows are **not yet working reliably** in `v4.9`. **Ontology and semantic mapping will be the primary focus of `v5.0`**, including a full review and redesign of the semantic mapping specification.
* **BPMN Coverage Already Complete:** All necessary BPMN 2.0 modeling elements required for day-to-day diagramming are already covered in `v4.9`.

---

## Upgrade & Compatibility Notes

* Existing `v4.8` users can adopt `v4.9` for BPMN diagramming and project organization; if your workflow depends on validated OWL/RDF exports or knowledge-graph reasoning, remain on your prior export pipeline until **`v5.0`**.