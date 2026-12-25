# ISSUE-001: Natural Alphanumeric Sorting (A–Z, 1–9) Across Left Sidebar & State Lifecycle

- **Status:** Resolved / Verified in `v5.4`
- **Target Version:** `v5.4` (frozen from `working3`)
- **Component:** Left Sidebar (`Process Hierarchy`, `Active Diagram Elements`, `Ontology Model Tree`) & Project State Lifecycle
- **Severity / Priority:** Medium (Usability & Consistency)

## Problem Statement (v5.3)
In `v5.3`, items in the left sidebar (Process Groups, Processes within groups, Active Diagram Elements, and Ontology Model Tree categories/elements) appeared in insertion or registry order. When projects contained numbered items (e.g., `Process 2`, `Process 10`), naive string sorting or unsorted lists made navigation difficult.

## Root Cause
No centralized natural-sort comparator existed, and neither render functions nor state mutation/load handlers enforced deterministic ordering.

## Resolution (v5.4)
1. Added reusable sorting helpers:
   - `compareNaturalAZ(a, b)` using `String.prototype.localeCompare(..., undefined, { numeric: true, sensitivity: 'base' })`
   - `getElementDisplayLabel(el)` resolving `businessObject.name` → `label` → `id`
   - `sortProcessGroupsAZ()` and `sortProcessesAZ()`
2. Applied sorting across all left-sidebar renderers:
   - `renderProcessHierarchy()`: sorts groups A–Z, 1–9 and child processes within each group A–Z, 1–9.
   - `renderActiveElementsList()`: sorts visible BPMN elements A–Z, 1–9 by display label.
   - `renderOntologyModelTree()`: sorts Global Elements, type groups (`CallActivity`, `Event`, `FlowNode`, `Gateway`, `Participant`, `SubProcess`), and individual elements within each group A–Z, 1–9.
3. Enforced automatic sorting in state lifecycle handlers (`applyOpenedProjectJson`, `addProcessGroup`, `addProcessToGroup`).

## Verification
- Verified that `Item 2` sorts before `Item 10` case-insensitively.
- Verified that opening a JSON project and adding new groups/processes maintain A–Z, 1–9 order automatically.