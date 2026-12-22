# Enterprise Process Ontology Studio v4.9 — Development Log (`working1`–`working14`)

This log documents the iterative engineering history behind freezing **Enterprise Process Ontology Studio (by Yasen) v4.9 (`v4_9`)** from the `epos-v4.9-working.zip` archive (`working1` through `working14`, plus companion `.js`, `.rdf`, and `.proj.json` artifacts).

> **Freeze Note:** In `v4.9`, BPMN 2.0 modeling coverage is treated as complete for the release freeze, while live OWL/RDF ontology generation and graph rendering remain known limitations (`not working` for full production reasoning/export) and are scheduled for a comprehensive overhaul in **`v5.0`**.

---

## Archive Inventory Reviewed (`epos-v4.9-working.zip`)

| Artifact | Size (bytes) | Role in Investigation |
| :--- | ---: | :--- |
| `enterprise_process_ontology_studio_v4_9-working1.html` | 94,451 | Initial `v4.9` working prototype |
| `enterprise_process_ontology_studio_v4_9-working2.html` | 122,045 | Early serialization & sample expansion |
| `enterprise_process_ontology_studio_v4_9-working3.html` | 127,199 | RDF/OWL output & mapping iteration |
| `enterprise_process_ontology_studio_v4_9-working4.html` | 125,511 | Modeling & export stabilization pass |
| `enterprise_process_ontology_studio_v4_9-working5.html` | 260,154 | Heavy feature/bundle expansion (`GlobalOrderFulfillment` tests) |
| `enterprise_process_ontology_studio_v4_9-working6.html` | 264,749 | Continued heavy-build iteration |
| `enterprise_process_ontology_studio_v4_9-working7.html` | 265,355 | Peak-size working build + `.proj.json` & `.rdf` snapshots |
| `enterprise_process_ontology_studio_v4_9-working8.html` | 88,778 | Streamlined/refactored single-file attempt |
| `enterprise_process_ontology_studio_v4_9-working9.html` | 128,230 | Re-integrated workspace & palette pass |
| `enterprise_process_ontology_studio_v4_9-working10.html` | 53,803 | Minimal/stripped diagnostic build |
| `enterprise_process_ontology_studio_v4_9-working11.html` | 83,319 | Incremental recovery build |
| `enterprise_process_ontology_studio_v4_9-working12.html` | 100,627 | Explorer/inspector alignment pass |
| `enterprise_process_ontology_studio_v4_9-working13.html` | 101,435 | Pre-freeze hierarchy & popover baseline |
| `epos-v4.9-working14.html` | 115,107 | Freeze candidate (`v4.7`-style hierarchy, drag/drop, `v4.8` append catalog) |
| `enterprise_process_ontology_studio_v4_9_patched.js` | 16,610 | External patch script experimented with during `v4.9` |
| Companion `.rdf` / `.proj.json` files | 3,018–22,670 | Export regression samples (`TravelBookingSample`, `GlobalOrderFulfillment`, `ontology-v4.9-working*`) |

---

## Iteration-by-Iteration Log

### `working1` (94,451 bytes) — Initial `v4.9` Branching
* **Focus:** Opened the `v4.9` working line on top of `v4.8` to test layout, canvas controls, and semantic export hooks.
* **Outcome:** Established baseline single-file structure; ontology/export coupling remained fragile across edits.

### `working2` (122,045 bytes) — Sample & RDF Serialization Tests
* **Focus:** Expanded embedded sample/export handling (corroborated by `TravelBookingSample_v4_9-working2.rdf`).
* **Outcome:** Larger HTML footprint as inline templates/helpers grew, without resolving end-to-end ontology parity.

### `working3` (127,199 bytes) — Mapping & Export Refinement
* **Focus:** Iterated on RDF/OWL generation (`TravelBookingSample_v4_9-working3.rdf`).
* **Outcome:** Demonstrated partial triple output, but drift between canvas mutations and ontology state persisted.

### `working4` (125,511 bytes) — Stabilization & Regression Check
* **Focus:** Adjusted diagram/export flow (`TravelBookingSample_v4_9-working4.rdf`).
* **Outcome:** Modest size reduction; confirmed that ad-hoc serialization tweaks were not sufficient for freeze quality.

### `working5` (260,154 bytes) — Heavy Enterprise Build (`GlobalOrderFulfillment`)
* **Focus:** Scaled up to a ~260 KB single-file build alongside `GlobalOrderFulfillment-v4.9-working5.rdf` (~21.2 KB).
* **Outcome:** Proved multi-element enterprise scenarios could be loaded, but bundle bloat and state complexity increased maintenance risk.

### `working6` (264,749 bytes) — Continued Heavy-Build Iteration
* **Focus:** Extended the `working5` architecture with additional UI/ontology logic.
* **Outcome:** Reached ~264.7 KB; UI responsiveness and debugging overhead highlighted the need to decouple canvas UX from ontology fixes.

### `working7` (265,355 bytes) — Peak Heavy Snapshot & Project Persistence
* **Focus:** Largest build in the archive (`GlobalOrderFulfillment-v4.9-working7.rdf`, `GlobalOrderFulfillment.proj-v4.9-working7.json`).
* **Outcome:** Useful reference for project/RDF volume, but confirmed that continuing inside the monolithic `working5`–`working7` path was slowing iteration.

### `working8` (88,778 bytes) — Slimmed Single-File Reset
* **Focus:** Aggressively pruned the ~265 KB build down to ~88.8 KB (`ontology-v4.9-working8.rdf`, ~3.0 KB).
* **Outcome:** Restored fast loading and cleaner code structure, at the cost of trimmed/simplified ontology output.

### `working9` (128,230 bytes) — Re-Integration Attempt
* **Focus:** Re-introduced broader editor/ontology capabilities on top of the leaner base.
* **Outcome:** Balanced footprint (~128 KB), though ontology graph/RDF accuracy still lagged behind BPMN editing.

### `working10` (53,803 bytes) — Minimal Diagnostic Isolate
* **Focus:** Stripped down to ~53.8 KB (`ontology_v4_9-working10.rdf`, ~4.2 KB) to isolate rendering and interaction issues.
* **Outcome:** Confirmed core `bpmn-js` canvas and controls could run cleanly without heavy wrappers.

### `working11` (83,319 bytes) — Recovery & Feature Re-Assembly
* **Focus:** Rebuilt workspace panels and controls above the `working10` isolate.
* **Outcome:** Improved stability for diagram work; ontology remained a secondary/incomplete layer.

### `working12` (100,627 bytes) — Hierarchy & Inspector Alignment
* **Focus:** Reconciled sidebar navigation, selection state, and inspector fields.
* **Outcome:** Cleaner selection behavior across UI surfaces.

### `working13` (101,435 bytes) — Pre-Freeze Baseline
* **Focus:** Hardened append/popover interactions and process hierarchy prior to the final freeze candidate.
* **Outcome:** Set up the direct transition to `working14`.

### `working14` (`epos-v4.9-working14.html`, 115,107 bytes) — Freeze Candidate
* **Focus:** Consolidated the `v4.7`-style single nested Group/Process tree, drag-and-drop between groups, canvas `CallActivity` drop creation, Group/Process inspector semantics, and the categorized `v4.8` Append Element catalog (`ontology_v4_9-working14.rdf`, ~4.7 KB).
* **Outcome:** Selected as the **`v4.9` freeze baseline** for BPMN modeling workflows, with ontology/semantic-mapping defects explicitly logged for **`v5.0`**.

---

## Key Lessons for `v5.0`

1. **Separate UX Freeze from Ontology Refactoring:** Trying to solve OWL/RDF reasoning, graph layout, and BPMN editor ergonomics inside a single 260+ KB working file stalled freeze readiness.
2. **Preserve Deterministic Serialization Tests:** Keep `.proj.json` and `.rdf` fixtures (such as `TravelBooking` and `GlobalOrderFulfillment`) as automated round-trip checks when rebuilding the ontology engine in `v5.0`.
3. **Unify Selection & IRI State:** Ensure group moves, renames, compensation flags, and default flows update a single source of truth before emitting Turtle or RDF/XML.