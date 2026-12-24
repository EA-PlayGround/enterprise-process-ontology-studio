# Enterprise Process Ontology Studio `v5.2.3` — Release Notes

- **Release Tag:** `v5.2.3`
- **Date:** 2026-12-23
- **Artifact:** `enterprise_process_ontology_studio_v5_2_3.html`
- **Previous Release:** `v5.2.2`

## Summary

`v5.2.3` is a focused stability and synchronization patch release over `v5.2.2`. It confirms reliable **Project Umbrella** & custom **Base Ontology IRI (`epos:`)** handling, synchronized **Process Group / Process** breadcrumb navigation, and accurate real-time **Active Diagram Elements** listing when working with complex multi-process enterprise models.

## What's Fixed & Updated

- **Synchronized Active Diagram Elements Inspector (`EPOS-523-01`):** Fixed stale element counts/lists on process selection so **Active Diagram Elements** always reflects the active `bpmn-js` canvas (events, tasks, sequence flows, and annotations).
- **Breadcrumb & Tree Selection Parity:** Confirmed seamless alignment between the highlighted process in the left-hand sidebar (`Invoicing-and-Billing`), the group/process breadcrumb (`Contract-Administration / Invoicing-and-Billing`), and the rendered BPMN diagram.
- **Custom Base IRI Continuity:** Verified preservation of project-specific `Base Ontology IRI (epos:)` values (e.g., `http://vfs.org/process#`) alongside the **Project Umbrella** metadata.
- **Version Metadata:** Bumped the in-app header badge to `v5.2.3`.

## Semantic Mapping Compatibility

No OWL 2 / RDF schema, property, or class mapping changes were introduced in `v5.2.3`. All three `v5.2` mapping artifacts remain fully compatible and unchanged:
- `epos_v5_2_semantic_mapping_specification.md`
- `epos_v5_2_object_data_properties_definition_list.md` (`OP-001`–`OP-035`, `DP-001`–`DP-028`)
- `epos_v5_2_excel_ready_mapping_matrix.md`

## Documentation & Issue Log

- Detailed root-cause analysis and verification notes are available in [`issue_logs/ISSUE_LOG_v5.2.3.md`](../issue_logs/ISSUE_LOG_v5.2.3.md).