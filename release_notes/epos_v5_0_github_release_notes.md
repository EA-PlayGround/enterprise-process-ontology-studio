# Enterprise Process Ontology Studio (EPOS) — Release Notes `v5.0`

**Release Tag:** `v5.0`  
**Artifact:** `enterprise_process_ontology_studio_v5.0.html`  
**Baseline:** `v4.9` (`epos-v4.9-working14.html`)  
**License:** `GPL-3.0-or-later` (studio application; user-generated models and ontology exports remain author-owned)

---

## Highlights

`v5.0` fulfills the primary commitment of the `v4.9` freeze: turning EPOS from a BPMN 2.0 modeling workbench with experimental ontology output into a **trustworthy OWL 2 / RDF semantic process engineering studio**. It freezes `v5.0-working8_2.html` into the formal `v5.0` single-file release with live Turtle (`.ttl`) and RDF/XML (`.rdf`) serialization, an interactive SVG knowledge graph, 3-level OWL class inference, and hierarchy-aware semantic inspection.

---

## 1. Three-Part Semantic Mapping (`v5.0`)

1. **Three-Level OWL Class Registry (`L1` / `L2` / `L3`):**
   - **L1 (Domain / Structural Buckets):** `Project Umbrella`, `Process Group`, `Process`, `Gateways`, `Events`, `Activities`, `Data`, `Artifacts`, `Swimlanes`, `ConnectingObjects`.
   - **L2 (Intermediate Categorization):** `PortfolioContainer`, `DomainGroup`, `ExecutableProcess`, `Gateway`, `StartEvent`, `IntermediateCatchEvent`, `IntermediateThrowEvent`, `BoundaryEvent`, `EndEvent`, `Task`, `SubProcess`, `CallActivity`, etc.
   - **L3 (Concrete BPMN 2.0.2 & Tool Anchors):** `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `ExclusiveGateway`, `EmbeddedSubProcess`, `EventSubProcess`, `TransactionSubProcess`, `CallActivity`, event-definition-aware event classes, and `Lane`.
   - **Fallback Guard:** `resolveTypedOwlClass()` and post-serialization checks prevent silent `owl:Thing` degradation on `owl:NamedIndividual` declarations, falling back to `epos:BaseElement` when needed.

2. **Object Property Mapping (`OP-001`–`OP-032`):**
   - Captures governance and containment (`epos:containsProcessGroup`, `epos:containsProcess`, `epos:belongsToProcessGroup`), process structure (`epos:hasFlowElement`, `epos:hasLaneSet`, `epos:hasLane`, `epos:flowsNodeRef`, `epos:assignedToLane`), routing (`epos:hasSourceRef`, `epos:hasTargetRef`, `epos:hasOutgoingSequenceFlow`, `epos:hasMessageSource`, `epos:hasMessageTarget`), boundary attachment (`epos:attachedToActivity`), and cross-process invocation (`epos:calledElementRef`).
   - Emits OWL characteristics (`Functional`, `InverseFunctional`, `Asymmetric`, `Irreflexive`) and `owl:inverseOf` axioms in Turtle and RDF/XML.

3. **Data Property & Provenance Mapping (`DP-001`–`DP-026`):**
   - Preserves BPMN identifiers and labels (`epos:bpmnId`, `epos:bpmnName`), documentation (`epos:documentationText`), release provenance (`epos:eposVersion "5.0"`), mapping status (`epos:mappingStatus`), execution metadata (`epos:isExecutable`, `epos:processType`), and boundary interruption flags (`epos:isInterrupting`).

---

## 2. Development Journey (`v1.0` → `v5.0`)

- **`v1.0`–`v4.3`:** Zero-backend BPMN 2.0 canvas (`bpmn-js`), split XML editing, multi-process projects, pools/lanes, and early RDF/graph prototypes.
- **`v4.4`–`v4.6.1`:** `GPL-3.0-or-later` compliance, production `bpmn-js@17.11.1` bundle support, group concepts, IRI hygiene, and `TextAnnotation` parity.
- **`v4.7`–`v4.8`:** Compensation modeling, categorized Append Element popover, default-flow routing, and viewport controls.
- **`v4.9` (`working1`–`working14` Freeze):** Unified Process Group / Process hierarchy, drag-and-drop reorganization, hierarchy-aware inspector, and explicit freeze ahead of the ontology overhaul.
- **`v5.0` (`working1`–`working8` → Freeze):** Full OWL 2 / RDF registry, `LaneSet`/`Lane` serialization parity, interactive SVG knowledge graph with filters/pan/zoom, resizable splitters, Shift+Click multi-select, full-width XML Source mode, and formal `v5.0` freeze.

---

## 3. Scope Note: Keyboard Shortcuts & Project Load Deferred

- **Keyboard Shortcuts (Moved to Later Enhancement):** Core freeze-boundary bindings (`Ctrl/Cmd+S` to save `.v5.proj.json`, `Ctrl/Cmd+Enter` to apply XML in the editor, `A` for the Append Element popover, `Esc` to close popovers) are wired, while broader keyboard shortcut polish—alongside full `.proj.json` project file import/loading—is **explicitly deferred to a post-`v5.0` enhancement** so `v5.0` remains focused on OWL/RDF trustworthiness.

---

## Upgrade & Compatibility Notes

- Project exports now write `studioVersion: "5.0"` and `<project>.v5.proj.json`.
- Turtle and RDF/XML headers emit `owl:versionInfo "5.0"` and `epos:eposVersion "5.0"`.

---

Last updated at 2026-12-21