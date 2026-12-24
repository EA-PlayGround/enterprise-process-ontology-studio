# Release Notes — v5.1.1

**Release Date:** December 22, 2026  
**Artifact:** `enterprise_process_ontology_studio_v5_1_open_fixed.html`

## Quick Fix
* **Open Project Menu & File Import Cleanup:** Deduplicated the **Open Project...** action in the **File** menu, consolidated `<input id="open-project-file-input">` to a single element, and removed duplicate `handleOpenProjectFile(event)` definitions while preserving the `bpmn-js@17.11.1` studio baseline and `openProjectJson()` / `handleOpenProjectFile(ev)` JSON import workflow.

## Compatibility & Notes
* Supports importing `.json` and `.proj.json` project files (including legacy `diagrams` / `groups` / `ontologyGroups` shapes and v5.1 `processes` / `processGroups` structures).
* Keeps EPOS v5.1 OWL 2 / RDF generation (Turtle and RDF/XML), native `bpmn:calledElement` linking, and the interactive ontology knowledge graph intact.