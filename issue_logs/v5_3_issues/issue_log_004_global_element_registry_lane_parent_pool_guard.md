# ISSUE-004: Global Element Registry, Reuse Counters & Lane Parent-Pool Backfill

- **Status:** Resolved / Verified in `v5.4`
- **Target Version:** `v5.4` (frozen from `working3`)
- **Component:** Ontology Model Tree, Global Element Reuse, RDF Export
- **Severity / Priority:** High (Semantic Integrity)

## Problem Statement (v5.3)
Global elements lacked cross-process reuse counts, and reusing a global `bpmn:Lane` on a new canvas could fail or orphan the lane if its parent `bpmn:Participant` pool was not yet marked as Ontology Global.

## Resolution (v5.4)
1. Added `computeGlobalUsageMap()` and `getGlobalReuseCount()` to count and display cross-process usage `(n)` in the Ontology Model Tree and Knowledge Graph.
2. Added `resolveLaneParentPoolFromProject()` and `backfillLaneParentPoolMetadata()` to resolve parent pool metadata across project XML files.
3. Updated `reuseGlobalElementOnCanvas()` to automatically create/locate the global parent pool when reusing a global lane, or prompt the user clearly if the parent pool is not yet marked Ontology Global.

## Verification
- Global element counts update dynamically across processes.
- Reusing a global lane enforces valid pool containment in BPMN and emits `epos:parentParticipantPool` in OWL/RDF.