# Enterprise Process Ontology Studio (EPOS) `v5.4` — Complete Semantic Mapping Specification, Properties & Matrix

**Document Version:** `5.4` (Complete Standalone Reference — Validated from `v5.2` Mapping Package)  
**Target Studio Release:** `enterprise_process_ontology_studio_v5_4_2.html` / `enterprise_process_ontology_studio_v5_4-working3.html` (`STUDIO_VERSION = '5.4'`)  
**BPMN 2.0.2 Engine:** `bpmn-js v18.33.1`  
**Ontology Standard:** `OWL 2 / RDF (Turtle & RDF/XML)`  
**Namespaces:**
- `epos:` = `https://w3id.org/epos/ontology/v5#` (configurable Base Ontology IRI)
- `bpmn202:` = `https://w3id.org/epos/bpmn202#`

---

## 1. Executive Scope & Version Evolution (`v1.0` → `v5.4`)

EPOS maps OMG **BPMN 2.0.2** process models into typed **OWL 2 / RDF** ontologies and interactive knowledge graphs without requiring a backend server. Across releases, the mapping contract has evolved from single-diagram structural tagging to multi-process global hub governance and lane-aware containment:

- **`v1.0`–`v4.8`:** Foundational BPMN 2.0 rendering, pools/lanes, subprocess/call-activity linking, compensation modeling, and early RDF/graph prototypes.
- **`v4.9` Freeze:** Consolidated `ProcessGroup` / `BpmnProcess` hierarchy and governance inspection.
- **`v5.0` Freeze:** Established the 3-level `L1/L2/L3` OWL class registry, `OP-001`–`OP-032`, `DP-001`–`DP-026`, `LaneSet`/`Lane` parity, and `owl:Thing` collapse guards.
- **`v5.1` / `v5.1.1`:** Aligned `CallActivity` native `calledElement` with `epos:calledElementRef` (`OP-026`) and deduplicated file import handling.
- **`v5.2`–`v5.2.3`:** Added `IRI Scope` (`Process Specific` vs. `Ontology Global`), `epos:Global_<Key>` hub serialization, `OP-033`–`OP-035` / `DP-027`–`DP-028` reuse edges, pre-switch XML autosave, and `<project>.proj.json` persistence.
- **`v5.3`:** Upgraded to `bpmn-js v18.33.1`, enforced light-mode default, and cleaned redundant `v5.1` badges from the Ontology Model Tree.
- **`v5.4` (`working3` Freeze):** Added deterministic natural alphanumeric sorting (`A–Z, 1–9`, `ISSUE-001`), hardened File System Access save/open (`ISSUE-002`), standardized native `calledElement` with Inspector advisories (`ISSUE-003`), added global lane parent-pool validation & `epos:parentParticipantPool` (`ISSUE-004`), added swimlane auto-expansion & `flowNodeRef` containment (`ISSUE-005`), and added splitters & `Shift+Click` multi-select (`ISSUE-006`).

---

## 2. Validation Audit (`v5.2` Package → `v5.4` Runtime)

Validating the `v5.2` mapping documents (`epos_v5_2_semantic_mapping_specification_2.md`, `epos_v5_2_object_data_properties_definition_list_2.md`, `epos_v5_2_excel_ready_mapping_matrix_2.md`) against `v5.4` confirms **full backward compatibility** plus **three targeted reconciliation updates**:

1. **`OP-033` Property Drift (Resolved in `v5.4`):** The `v5.2` property list assigned `OP-033` to `epos:usedInProcess` and omitted `epos:parentParticipantPool`. In `v5.4`, `OP-033` is `epos:parentParticipantPool` (for global `bpmn:Lane` → `epos:ParticipantPool`), while `epos:usedInProcess` (`OP-034`) and `epos:hasParticipantReference` (`OP-035`) are explicitly accounted for alongside `epos:referencesGlobalElement`.
2. **Swimlane Containment & `flowNodeRef` (`ISSUE-005`):** Appending elements inside lanes/pools now triggers `assignShapeToSourceLane()` and `ensureSwimlaneContainsShape()`, keeping `bpmn:Lane/flowNodeRef` synchronized with `epos:flowsNodeRef` (`OP-010`) and `epos:assignedToLane` (`OP-011`).
3. **Global Lane Parent-Pool Guard (`ISSUE-004`):** Reusing a global `bpmn:Lane` validates and backfills its parent `bpmn:Participant` pool via `resolveLaneParentPoolFromProject()`, `backfillLaneParentPoolMetadata()`, and `reuseGlobalElementOnCanvas()`.
4. **Version Header Note:** `STUDIO_VERSION` is `'5.4'`, while ontology header/label strings emitted by `generateOntologySerializations()` retain `"5.1"` for downstream consumer compatibility.

---

## 3. Core `L1 / L2 / L3` Semantic Mapping Architecture

Every BPMN 2.0.2 and EPOS governance artifact maps to a typed `owl:NamedIndividual` (guarded against bare `owl:Thing` collapse):

| Layer | Examples | Role |
| :--- | :--- | :--- |
| **L1 (Top Domain)** | `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `Activities`, `Events`, `Gateways`, `Swimlanes`, `Data`, `Artifacts`, `ConnectingObjects` | Organizational & BPMN 2.0.2 family grouping |
| **L2 (Intermediate Category)** | `Task`, `SubProcess`, `CallActivity`, `StartEvent`, `IntermediateCatchEvent`, `IntermediateThrowEvent`, `BoundaryEvent`, `EndEvent`, `Gateway`, `Swimlane` | Structural BPMN 2.0.2 abstraction |
| **L3 (Concrete Class)** | `UserTask`, `ServiceTask`, `ScriptTask`, `BusinessRuleTask`, `ManualTask`, `SendTask`, `ReceiveTask`, `EmbeddedSubProcess`, `EventSubProcess`, `TransactionSubProcess`, `AdHocSubProcess`, `ExclusiveGateway`, `InclusiveGateway`, `ParallelGateway`, `EventBasedGateway`, `ComplexGateway`, `CompensationBoundaryEvent`, `ParticipantPool`, `Lane` | Concrete typed OWL class assigned to individuals |

---

## 4. Scoped IRIs, Global Hubs & `CallActivity` Composition

### 4.1 IRI Scoping Rules

| Scope | Trigger | Computed IRI Pattern |
| :--- | :--- | :--- |
| **Process Specific (`LOCAL`)** | Default for new elements | `<baseIri><sanitize(processId)>_<sanitize(label)>_<sanitize(elementId)>` |
| **Ontology Global (`GLOBAL`)** | User selects **Ontology Global** in Inspector | `<baseIri>Global_<sanitize(globalKey \|\| label \|\| elementId)>` |

### 4.2 Global Hub Serialization Example (Turtle)

```turtle
epos:Global_Customer a owl:NamedIndividual, epos:ParticipantPool ;
  epos:bpmnName "Customer" ;
  epos:iriScope "global" ;
  epos:reuseCount 2 ;
  epos:usedInProcess epos:proc_root ;
  epos:usedInProcess epos:proc_secondary ;
  epos:hasParticipantReference epos:Participant_Customer ;
  epos:hasParticipantReference epos:Participant_Secondary .

epos:proc_root epos:referencesGlobalElement epos:Global_Customer .
epos:proc_secondary epos:referencesGlobalElement epos:Global_Customer .
```

### 4.3 `CallActivity` Resolution & Advisories

- `getCalledProcessRef(el)` reads native `el.businessObject.calledElement` first, with backward-compatible fallback to `state.mappings[el.id].calledProcessId`.
- `setCallActivityTarget()` writes native `bpmn:CallActivity/@calledElement` and emits `epos:calledElementRef` (`OP-026`).
- Cross-group orchestration links surface an Inspector advisory so architects can confirm synchronous reuse vs. asynchronous `MessageFlow`.

### 4.4 Project JSON Schema (`<project>.proj.json`)

```json
{
  "studioVersion": "5.4",
  "projectName": "CallCenter_Support",
  "baseIri": "https://w3id.org/epos/ontology/v5#",
  "processGroups": [],
  "domainClasses": [],
  "processes": [],
  "mappings": {},
  "globalElements": {}
}
```

---

## 5. Complete Object Properties Reference (`OP-001`–`OP-035`)

| ID | Property IRI | Domain | Range | Characteristics / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `OP-001` | `epos:containsProcessGroup` | `epos:ProjectUmbrella` | `epos:ProcessGroup` | Inverse: `epos:isContainedInProjectUmbrella` |
| `OP-002` | `epos:isContainedInProjectUmbrella` | `epos:ProcessGroup` | `epos:ProjectUmbrella` | Functional, Asymmetric |
| `OP-003` | `epos:containsProcess` | `epos:ProcessGroup` | `epos:BpmnProcess` | Inverse: `epos:belongsToProcessGroup` |
| `OP-004` | `epos:belongsToProcessGroup` | `epos:BpmnProcess` | `epos:ProcessGroup` | Asymmetric |
| `OP-005` | `epos:hasFlowElement` | `epos:BpmnProcess` | `epos:FlowElement` | Inverse: `epos:isFlowElementOf` |
| `OP-006` | `epos:isFlowElementOf` | `epos:FlowElement` | `epos:BpmnProcess` | Asymmetric |
| `OP-007` | `epos:hasLaneSet` | `epos:BpmnProcess` | `epos:LaneSet` | Functional, Asymmetric |
| `OP-008` | `epos:hasLane` | `epos:LaneSet` | `epos:Lane` | Asymmetric |
| `OP-009` | `epos:hasChildLaneSet` | `epos:Lane` | `epos:LaneSet` | Asymmetric |
| `OP-010` | `epos:flowsNodeRef` | `epos:Lane` | `epos:FlowNode` | Inverse: `epos:assignedToLane` |
| `OP-011` | `epos:assignedToLane` | `epos:FlowNode` | `epos:Lane` | Inverse: `epos:flowsNodeRef` |
| `OP-012` | `epos:hasParticipant` | `epos:Collaboration` | `epos:Participant` | Asymmetric |
| `OP-013` | `epos:participantProcessRef` | `epos:Participant` | `epos:BpmnProcess` | Functional |
| `OP-014` | `epos:hasSourceRef` | `epos:SequenceFlow` | `epos:FlowNode` | Functional |
| `OP-015` | `epos:hasTargetRef` | `epos:SequenceFlow` | `epos:FlowNode` | Functional |
| `OP-016` | `epos:hasOutgoingSequenceFlow` | `epos:FlowNode` | `epos:SequenceFlow` | Asymmetric |
| `OP-017` | `epos:hasIncomingSequenceFlow` | `epos:FlowNode` | `epos:SequenceFlow` | Asymmetric |
| `OP-018` | `epos:hasDefaultSequenceFlow` | `epos:Gateway` | `epos:SequenceFlow` | Functional |
| `OP-019` | `epos:hasMessageSource` | `epos:MessageFlow` | `epos:InteractionNode` | Functional |
| `OP-020` | `epos:hasMessageTarget` | `epos:MessageFlow` | `epos:InteractionNode` | Functional |
| `OP-021` | `epos:hasAssociationSource` | `epos:Association` | `epos:BaseElement` | Functional |
| `OP-022` | `epos:hasAssociationTarget` | `epos:Association` | `epos:BaseElement` | Functional |
| `OP-023` | `epos:hasBoundaryEvent` | `epos:Activity` | `epos:BoundaryEvent` | InverseFunctional |
| `OP-024` | `epos:attachedToActivity` | `epos:BoundaryEvent` | `epos:Activity` | Functional |
| `OP-025` | `epos:hasEventDefinition` | `epos:Event` | `epos:EventDefinition` | Event definition linkage |
| `OP-026` | `epos:calledElementRef` | `epos:CallActivity` | `epos:CallableElement` | Functional; synced with native `calledElement` |
| `OP-027` | `epos:compensatesActivity` | `epos:CompensateEventDefinition` | `epos:Activity` | Functional |
| `OP-028` | `epos:readsDataObject` | `epos:Activity` | `epos:DataObjectReference` | Data input |
| `OP-029` | `epos:writesDataObject` | `epos:Activity` | `epos:DataObjectReference` | Data output |
| `OP-030` | `epos:hasDataState` | `epos:DataObjectReference` | `epos:DataState` | Functional |
| `OP-031` | `epos:hasPerformer` | `epos:Activity` | `epos:ResourceRole` | Performer assignment |
| `OP-032` | `epos:hasResourceRef` | `epos:ResourceRole` | `epos:Resource` | Functional |
| `OP-033` | `epos:parentParticipantPool` | `epos:Lane` | `epos:ParticipantPool` | Functional; inverse `epos:containsLane` (`v5.4` reconciled) |
| `OP-034` | `epos:usedInProcess` | `epos:BaseElement` (Global Hub) | `epos:BpmnProcess` | Cross-process hub membership |
| `OP-035` | `epos:hasParticipantReference` | `epos:BaseElement` (Global Hub) | `epos:BaseElement` | Concrete occurrence reference |

---

## 6. Complete Data Properties Reference (`DP-001`–`DP-028`)

| ID | Property IRI | Domain | Range | Functional |
| :--- | :--- | :--- | :--- | :--- |
| `DP-001` | `epos:bpmnId` | `epos:BaseElement` | `xsd:string` | Yes |
| `DP-002` | `epos:bpmnName` | `epos:BaseElement` | `xsd:string` | Yes |
| `DP-003` | `epos:documentationText` | `epos:BaseElement` | `xsd:string` | No |
| `DP-004` | `epos:eposVersion` | `epos:BaseElement` | `xsd:string` | Yes |
| `DP-005` | `epos:mappingStatus` | `epos:BaseElement` | `xsd:string` | Yes |
| `DP-006` | `epos:isExecutable` | `epos:BpmnProcess` | `xsd:boolean` | Yes |
| `DP-007` | `epos:processType` | `epos:BpmnProcess` | `xsd:string` | Yes |
| `DP-008` | `epos:gatewayDirection` | `epos:Gateway` | `xsd:string` | Yes |
| `DP-009` | `epos:conditionExpression` | `epos:SequenceFlow` | `xsd:string` | Yes |
| `DP-010` | `epos:associationDirection` | `epos:Association` | `xsd:string` | Yes |
| `DP-011` | `epos:isInterrupting` | `epos:BoundaryEvent` | `xsd:boolean` | Yes |
| `DP-012` | `epos:triggeredByEvent` | `epos:SubProcess` | `xsd:boolean` | Yes |
| `DP-013` | `epos:isForCompensation` | `epos:Activity` | `xsd:boolean` | Yes |
| `DP-014` | `epos:loopCharacteristicsType` | `epos:Activity` | `xsd:string` | Yes |
| `DP-015` | `epos:completionCondition` | `epos:AdHocSubProcess` | `xsd:string` | Yes |
| `DP-016` | `epos:adHocOrdering` | `epos:AdHocSubProcess` | `xsd:string` | Yes |
| `DP-017` | `epos:implementationType` | `epos:ServiceTask` | `xsd:string` | Yes |
| `DP-018` | `epos:scriptFormat` | `epos:ScriptTask` | `xsd:string` | Yes |
| `DP-019` | `epos:isCollection` | `epos:DataObjectReference` | `xsd:boolean` | Yes |
| `DP-020` | `epos:textAnnotationBody` | `epos:TextAnnotation` | `xsd:string` | Yes |
| `DP-021` | `epos:participantMultiplicityMin` | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes |
| `DP-022` | `epos:participantMultiplicityMax` | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes |
| `DP-023` | `epos:timeCycle` | `epos:TimerEventDefinition` | `xsd:string` | Yes |
| `DP-024` | `epos:timeDuration` | `epos:TimerEventDefinition` | `xsd:string` | Yes |
| `DP-025` | `epos:errorCode` | `epos:ErrorEventDefinition` | `xsd:string` | Yes |
| `DP-026` | `epos:escalationCode` | `epos:EscalationEventDefinition` | `xsd:string` | Yes |
| `DP-027` | `epos:iriScope` | `epos:BaseElement` | `xsd:string` | Yes (`"process"` / `"global"`) |
| `DP-028` | `epos:reuseCount` | `epos:BaseElement` (Global Hub) | `xsd:integer` | Yes |

---

## 7. Complete Excel-Ready Mapping Matrix (`v5.4`)

| Row ID | L1 Category | L2 Category | L3 EPOS OWL Class | BPMN 2.0.2 Type / Artifact | Key Object Properties | Key Data Properties | Scope / Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `EPOS-5.4-001` | Project Umbrella | PortfolioContainer | `epos:ProjectUmbrella` | Project Root | `epos:containsProcessGroup` | `epos:bpmnId`, `epos:bpmnName`, `epos:eposVersion` | `EPOS_Tool` / `v5.4` |
| `EPOS-5.4-002` | Process Group | DomainGroup | `epos:ProcessGroup` | Group Container (sorted `A–Z, 1–9`) | `epos:isContainedInProjectUmbrella`, `epos:containsProcess` | `epos:bpmnId`, `epos:bpmnName`, `epos:mappingStatus` | `EPOS_Tool` / `v5.4` |
| `EPOS-5.4-003` | Process | ExecutableProcess | `epos:BpmnProcess` | `bpmn:Process` | `epos:belongsToProcessGroup`, `epos:hasLaneSet`, `epos:referencesGlobalElement` | `epos:bpmnId`, `epos:bpmnName`, `epos:isExecutable`, `epos:processType` | `EPOS_Tool` / `v5.4` |
| `EPOS-5.4-004` | Activities | Task | `epos:*Task` | `bpmn:*Task` | `epos:isFlowElementOf`, `epos:assignedToLane`, `epos:hasOutgoingSequenceFlow` | `epos:bpmnId`, `epos:bpmnName`, `epos:isForCompensation` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-005` | Activities | SubProcess | `epos:*SubProcess` | `bpmn:SubProcess` / `bpmn:Transaction` | `epos:isFlowElementOf`, `epos:hasBoundaryEvent` | `epos:triggeredByEvent`, `epos:completionCondition`, `epos:adHocOrdering` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-006` | Activities | CallActivity | `epos:CallActivity` | `bpmn:CallActivity` | `epos:calledElementRef` (native `calledElement` + fallback) | `epos:bpmnId`, `epos:bpmnName`, `epos:mappingStatus` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-007` | Gateways | Gateway | `epos:*Gateway` | `bpmn:*Gateway` | `epos:hasDefaultSequenceFlow`, `epos:hasOutgoingSequenceFlow` | `epos:gatewayDirection` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-008` | Events | Start/Catch/Throw/Boundary/End | `epos:*Event` | `bpmn:*Event` | `epos:attachedToActivity`, `epos:hasEventDefinition`, `epos:compensatesActivity` | `epos:isInterrupting`, `epos:timeCycle`, `epos:timeDuration`, `epos:errorCode`, `epos:escalationCode` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-009` | Swimlanes | Swimlane | `epos:ParticipantPool` / `epos:Lane` | `bpmn:Participant` / `bpmn:Lane` | `epos:inLaneSet`, `epos:flowsNodeRef`, `epos:parentParticipantPool`, `epos:participantProcessRef` | `epos:bpmnId`, `epos:bpmnName`, `epos:iriScope` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-010` | Data & Artifacts | DataElement / Artifact | `epos:DataObjectReference` / `epos:DataStoreReference` / `epos:TextAnnotation` | `bpmn:Data*Reference` / `bpmn:TextAnnotation` | `epos:readsDataObject`, `epos:writesDataObject`, `epos:hasDataState` | `epos:isCollection`, `epos:textAnnotationBody` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-011` | ConnectingObjects | Flow | `epos:SequenceFlow` / `epos:MessageFlow` | `bpmn:SequenceFlow` / `bpmn:MessageFlow` | `epos:hasSourceRef`, `epos:hasTargetRef`, `epos:hasMessageSource`, `epos:hasMessageTarget` | `epos:bpmnId`, `epos:conditionExpression` | `BPMN_2.0.2` / `v5.4` |
| `EPOS-5.4-012` | Enterprise Reuse | GlobalHub | `epos:Global_<Key>` | Any element with `iriScope: "global"` | `epos:usedInProcess`, `epos:hasParticipantReference`, `epos:referencesGlobalElement` | `epos:iriScope`, `epos:reuseCount`, `epos:bpmnName` | `EPOS_Tool` / `v5.4` |