# ISSUE-003: Native BPMN 2.0.2 `calledElement` Resolution & Inspector Advisories

- **Status:** Resolved / Verified in `v5.4`
- **Target Version:** `v5.4` (frozen from `working3`)
- **Component:** Inspector, Knowledge Graph, RDF Export, Canvas Drop
- **Severity / Priority:** High (BPMN 2.0.2 & Ontology Conformance)

## Problem Statement (v5.3)
`CallActivity` links relied solely on `state.mappings[id].calledProcessId` rather than the native BPMN 2.0.2 `calledElement` attribute, which risked desynchronization with exported BPMN XML.

## Resolution (v5.4)
1. Added `getCalledProcessRef(el)` to read native `el.businessObject.calledElement` with fallback to legacy `state.mappings[id].calledProcessId`.
2. Added `setCallActivityTarget(elementId, targetProcessId)` to update both native BPMN `calledElement` and the mapping mirror.
3. Updated `handleCanvasDrop()` to populate native `calledElement` when dragging a process onto the canvas.
4. Added contextual Inspector advisories for missing `calledElement` links and cross-group `CallActivity` orchestration.

## Verification
- Linked `CallActivity` elements persist `calledElement` directly in BPMN XML and render `epos:calledElementRef` edges in OWL/RDF and the Knowledge Graph.