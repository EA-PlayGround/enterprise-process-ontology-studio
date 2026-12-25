# ISSUE-006: Resizable Horizontal/Vertical Splitters & Multi-Select Active Elements

- **Status:** Resolved / Verified in `v5.4`
- **Target Version:** `v5.4` (frozen from `working3`)
- **Component:** Workspace Layout & Active Diagram Elements List
- **Severity / Priority:** Low (UI Polish)

## Problem Statement (v5.3)
Sidebar sections had fixed heights and the Active Diagram Elements list only supported single-element selection.

## Resolution (v5.4)
1. Added horizontal resize splitters (`left-h-splitter-1/2/3` and `right-h-splitter`) alongside vertical splitters for the left sidebar, right inspector, XML split, and Ontology Graph/Code split.
2. Added `handleActiveElementListClick(event, elementId)` supporting `Shift+Click` multi-selection synced with `bpmn-js` selection state and displaying `selected/total` counts.

## Verification
- All panes resize smoothly while keeping BPMN canvas and Knowledge Graph dimensions synchronized.
- `Shift+Click` toggles multi-selection cleanly.