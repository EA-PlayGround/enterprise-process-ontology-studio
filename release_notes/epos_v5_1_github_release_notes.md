# Enterprise Process Ontology Studio (EPOS) — Release Notes `v5.1`

**Release Tag:** `v5.1`  
**Artifact:** `enterprise_process_ontology_studio_v5.1.html`  
**Baseline:** `v5.0` (`enterprise_process_ontology_studio_v5.0.html`)  
**Issue Reference:** [`EA-PlayGround/enterprise-process-ontology-studio#8`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/issues/8)  
**License:** `GPL-3.0-or-later`

---

## Summary

`v5.1` is a targeted patch release resolving [issue #8](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/issues/8): aligning `bpmn:CallActivity` cross-process references with the native **BPMN 2.0.2 `calledElement`** attribute instead of relying exclusively on EPOS's internal `calledProcessId` mapping structure.

---

## What Changed

1. **Canonical `calledElement` Resolver (`getCalledProcessRef(el)`):**
   - Reads native `el.businessObject.calledElement` first.
   - Falls back to legacy `state.mappings[id].calledProcessId` so older snapshots remain readable.
2. **Native BPMN XML Writes (`setCallActivityTarget()` & `handleCanvasDrop()`):**
   - Dragging a process from the *Process Hierarchy* onto the canvas now writes the native `calledElement` attribute via `modeling.updateProperties(...)` (so BPMN 2.0 XML exports, Undo/Redo, and external tools all see the link) while mirroring `calledProcessId` for backward compatibility.
3. **Inspector Target Picker & Governance Advisories:**
   - Selecting any `bpmn:CallActivity` now exposes a **Called Element (`bpmn:calledElement`)** dropdown in the right inspector.
   - Non-blocking advisories reinforce the collaboration-first architecture principle:
     - Warns when a `CallActivity` has no `calledElement`.
     - Advises confirming intentional shared orchestration when a `CallActivity` targets a process in a different `ProcessGroup` instead of using an asynchronous `MessageFlow`.
4. **Unified Readers (Hierarchy, Knowledge Graph, OWL/RDF):**
   - `renderProcessHierarchy()` (`LINKED` badge), `buildKnowledgeGraphData()` (`epos:calledElementRef` edge), and `generateOntologySerializations()` (Turtle `.ttl` & RDF/XML `.rdf`) now all resolve from `getCalledProcessRef()`.
5. **Version Stamp:**
   - Updated studio version, OWL ontology header (`owl:versionInfo "5.1"`), `epos:eposVersion "5.1"`, and export filenames (`.v5.1.proj.json`, `epos-v5.1-ontology.ttl/.rdf`).

---

## Compatibility Notes

- Fully backward-compatible with `v5.0` models and mappings.
- Deferred items from `v5.0` (full `.proj.json` project loading and expanded keyboard shortcut customization) remain scheduled for a future enhancement release.