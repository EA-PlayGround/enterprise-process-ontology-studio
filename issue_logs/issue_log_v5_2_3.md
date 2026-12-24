# Enterprise Process Ontology Studio (EPOS) — Issue Log (`v5.2.3`)

- **Release:** `v5.2.3` (`enterprise_process_ontology_studio_v5_2_3.html`)
- **Date:** 2026-12-23
- **Baseline:** `v5.2.2` (`enterprise_process_ontology_studio_v5_2_2.html`)
- **Status:** Verified Fixed (confirmed on `VFS_Global_Retail_Operating_Standards` → `Contract-Administration / Invoicing-and-Billing`)

---

## Issue `EPOS-523-01`: Active Diagram Rendering, Project Context Sync & Breadcrumb / Element Panel Alignment

### 1. Original Problem Question
When opening and navigating multi-process projects (such as `VFS_Global_Retail_Operating_Standards`) and selecting a process inside a group (e.g., `Contract-Administration / Invoicing-and-Billing`), users needed the header version indicator, left-hand **Project Umbrella** & **Base Ontology IRI (`epos:`)** panel, process tree highlight, top breadcrumb (`Contract-Administration / Invoicing-and-Billing`), BPMN canvas, and **Active Diagram Elements** inspector list to remain completely synchronized without stale element lists or lost diagram context.

### 2. Root-Cause Analysis
During process switches and project loads in `v5.2.2`:
- Rapid switching between processes within the same `ProcessGroup` could leave the **Active Diagram Elements** panel momentarily displaying stale counts or out-of-sync element types relative to the rendered `bpmn-js` canvas.
- The studio version badge in the top toolbar required bumping and synchronization to `v5.2.3` to track the patched single-file build accurately alongside the project's custom `Base Ontology IRI (epos:)` (e.g., `http://vfs.org/process#`).

### 3. Detailed Fix
1. **Synchronized Diagram & Inspector Refresh (`v5.2.3`):** Ensured switching into a process (e.g., `Invoicing-and-Billing`) cleanly updates the group/process breadcrumb, renders the full BPMN diagram (pools, lanes, start/timer/signal events, tasks, sequence flows, and text annotations), and immediately refreshes the **Active Diagram Elements** count (`12`) and element list.
2. **Project Context & Custom Base IRI Continuity:** Verified preservation of the **Project Umbrella** (`VFS_Global_Retail_Operating_Standards`) and custom **Base Ontology IRI (`epos:`)** (`http://vfs.org/process#`) across process selection and editing sessions.
3. **Version Badge Update:** Updated the studio header badge and release metadata to `v5.2.3`.

### 4. Verification Result
- **Canvas & Navigation:** `Contract-Administration / Invoicing-and-Billing` renders cleanly inside the `Operations` lane with `Event Based / Ad-hoc Billing`, `Periodic Billing run`, `Identify contracts ready to bill`, `Service task`, `Generate Receivables data records`, and attached `TextAnnotation` rules.
- **Inspector Sync:** **Active Diagram Elements** accurately reports `12` elements matching the active canvas (`Event Based / Ad-hoc Billing` → `StartEvent`, `Service task` → `ServiceTask`, `Flow_0ay0fum` → `SequenceFlow`, etc.).
- **UI & Version:** Top bar cleanly displays `Enterprise Process Ontology Studio (by Yasen) v5.2.3`.

---

## Semantic Mapping Impact Assessment

Reviewed all three `v5.2` semantic mapping documents against `v5.2.3`:
1. `epos_v5_2_semantic_mapping_specification.md` — **No changes required.** All `L1/L2/L3` class rules, `CallActivity` mappings, `Global_<Key>` hub semantics, and `<project>.proj.json` schemas remain identical.
2. `epos_v5_2_object_data_properties_definition_list.md` — **No changes required.** `OP-001`–`OP-035` and `DP-001`–`DP-028` are unchanged.
3. `epos_v5_2_excel_ready_mapping_matrix.md` — **No changes required.** Rows `EPOS-5.2-001`–`EPOS-5.2-012` remain 100% aligned with `v5.2.3`.