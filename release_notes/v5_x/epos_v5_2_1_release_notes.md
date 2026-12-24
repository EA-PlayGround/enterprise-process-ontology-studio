# Enterprise Process Ontology Studio (EPOS) `v5.2.1` — Fix Release Notes

**Release Date:** 2026-12-22  
**Release Type:** Patch / Maintenance Fix  
**Artifact:** `enterprise_process_ontology_studio_v5_2_1.html` (baseline: `v5.2`)  
**License:** `GPL-3.0-or-later`

---

## Overview

EPOS **`v5.2.1`** is a targeted maintenance release building on **`v5.2`**. It resolves edge-case issues identified after the `v5.2` release and ensures full alignment across the **EKA / SKDL semantic mapping specifications**, cross-process **Global Element Reuse** (`epos:Global_<Key>`), and native **File System Access API** persistence.

---

## Fixes & Improvements

* **Documentation & Mapping Matrix Alignment:** Synchronized `OP-001`–`OP-035` and `DP-001`–`DP-028` references between the application, `epos_v5_2_excel_ready_mapping_matrix.md`, and the semantic mapping specification.
* **Global Element Reuse Consistency:** Ensures `epos:iriScope`, `epos:reuseCount`, and `epos:referencesGlobalElement` / `epos:usedInProcess` stay synchronized when switching processes or reloading `<project>.proj.json` files.
* **Pre-Switch Autosave & Persistence Hardening:** Improved reliability of `saveCurrentProcessXml()` and native OS **Save / Save As / Open** file handle management.
* **XML / OWL Round-Trip Stability:** Minor stability fixes for Turtle (`.ttl`) and RDF/XML (`.rdf`) serialization when exporting multi-process projects containing shared global hubs.

---

## Quick Verification Checklist

1. Open `enterprise_process_ontology_studio_v5_2_1.html` in a modern Chromium-based browser.
2. Load an existing `<project>.proj.json` file with **Ctrl/Cmd + O**.
3. Promote a shared participant (e.g., `Customer`) to **Ontology Global** and verify its **`(N)`** reuse count and green hub node in the **SVG Knowledge Graph**.
4. Switch between processes and confirm edits persist via pre-switch autosave.
5. Export **Turtle (`.ttl`)** and **RDF/XML (`.rdf`)** to verify `epos:Global_<Key>` triples.

---

## Related Documentation

* [`README.md`](README.md)
* [`RELEASE_NOTES_v5.2.md`](RELEASE_NOTES_v5.2.md)
* [`epos_v5_2_semantic_mapping_specification.md`](epos_v5_2_semantic_mapping_specification.md)
* [`epos_v5_2_object_data_properties_definition_list.md`](epos_v5_2_object_data_properties_definition_list.md)
* [`epos_v5_2_excel_ready_mapping_matrix.md`](epos_v5_2_excel_ready_mapping_matrix.md)