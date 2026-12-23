# Enterprise Process Ontology Studio — Release Notes `v5.2.2`

**Release Tag:** `EPOS_v5.2.2`
**Release Date:** 2026-12-23
**Primary Artifact:** `enterprise_process_ontology_studio_v5_2_2.html` (zero-backend, single-file workbench)
**Base Version:** `v5.2.1`

---

## Summary

`v5.2.2` is a targeted patch and documentation-alignment release over `v5.2.1`. It focuses on hardening multi-process `epos:Global_<Key>` hub synchronization, tightening BPMN 2.0 XML ↔ OWL 2 / RDF round-trip consistency across process switches, and formalizing the repository structure and upstream open-source references.

---

## What Changed in `v5.2.2`

### Fixes & Hardening
* **Global Hub Reuse Synchronization:** Ensured `epos:Global_<Key>` reuse counters `(N)` and `epos:referencesGlobalElement` / `epos:usedInProcess` triples stay consistent when switching between active and inactive processes or deleting a referencing element.
* **Pre-Switch XML Autosave Guard:** Prevented stale XML buffer overwrites during rapid process navigation by ensuring `saveCurrentProcessXml()` completes before loading the target diagram and resetting any pending debounced `scheduleProcessAutosave()` timer.
* **Native OS File Handle Consistency:** Cleared or rebound the File System Access API handle reliably on **New Project** (`Ctrl/Cmd+N`) and **Open Project...** (`Ctrl/Cmd+O`) so **Save Project** (`Ctrl/Cmd+S`) never writes to a previous project's `<project>.proj.json` file.
* **OWL 2 / RDF Export Alignment:** Verified `OP-001`–`OP-035` and `DP-001`–`DP-028` emission across both Turtle (`.ttl`) and RDF/XML (`.rdf`) serializers with strict `owl:Thing` collapse guards.

### Documentation & Repository Updates
* **Comprehensive README (`README.md`):** Updated to `v5.2.2`, added the **Repository Content Structure** aligned with `EA-PlayGround/enterprise-process-ontology-studio`, and added explicit **Source References & Acknowledgments** citing `yasenstar/protege_pizza` and `EA-PlayGround/process_modeling`.
* **GitHub Issue Log (`ISSUE_LOG_v5.2.2.md`):** Added detailed findings, root-cause analyses, and implemented solutions for all tracked `v5.2.2` items.

---

## Upgrade Notes & Compatibility

* **Project Files:** Fully compatible with `<project>.proj.json` files exported from `v5.0`–`v5.2.1`.
* **BPMN 2.0 XML:** Standard OMG BPMN 2.0.2 XML round-tripping is preserved via `bpmn-js v17.11.1`.
* **Browser Support:** Best experience on Chromium-based browsers (for native OS **File System Access API** in-place saves); Firefox and Safari continue to work seamlessly via download/file-input fallback.

---

## Source & Ecosystem References

* **Studio Repository:** [`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio)
* **Process Modeling Upstream:** [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling)
* **Ontology Modeling Reference:** [`yasenstar/protege_pizza`](https://github.com/yasenstar/protege_pizza)

---

## Full Artifact Links

* `enterprise_process_ontology_studio_v5_2_2.html`
* `ISSUE_LOG_v5.2.2.md`
* `README.md`
* Previous Release Notes: `RELEASE_NOTES_v5.2.1.md`, `RELEASE_NOTES_v5.2.md`, `RELEASE_NOTES_v5.1.1.md`, `RELEASE_NOTES_v5.1.md`, `RELEASE_NOTES_v5.0.md`