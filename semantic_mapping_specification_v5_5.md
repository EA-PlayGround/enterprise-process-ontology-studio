# Enterprise Process Ontology Studio (EPOS) `v5.5` — Complete Semantic Mapping Specification, Properties & Matrix

**Document Version:** `5.5` (Reconciled from `v5.4` — No OWL 2 Property/Class Contract Changes)  
**Target Studio Release:** `enterprise_process_ontology_studio_v5_5.html` (`STUDIO_VERSION = '5.5'`)  
**BPMN 2.0.2 Engine:** `bpmn-js v18.33.1`  
**Ontology Standard:** `OWL 2 / RDF (Turtle & RDF/XML)`  
**Namespaces:**
- `epos:` = `https://w3id.org/epos/ontology/v5#` (configurable Base Ontology IRI)
- `bpmn202:` = `https://w3id.org/epos/bpmn202#`

---

## 1. Change Summary (`v5.4` → `v5.5`)

- **Semantic Mapping Contract:** **Unchanged.** No new or modified OWL 2 object properties (`OP-001`–`OP-035`), data properties (`DP-001`–`DP-028`), or `L1/L2/L3` class mappings were introduced in `v5.5`.
- **Release-Freeze Context (`ISS-001` & `ISS-002`):**
  - Removed the legacy `v5.1` label from the Right Inspector's **EPOS OWL Classes** header.
  - Froze `STUDIO_VERSION` to `'5.5'` and updated `.proj.json` export metadata accordingly.
- **Emitter Compatibility Note:** `generateOntologySerializations()` continues to emit `"5.1"` in `owl:versionInfo` / `rdfs:label` / `epos:eposVersion` literals for downstream consumer compatibility.

---

## 2. Core `L1 / L2 / L3` Semantic Mapping Architecture

Every BPMN 2.0.2 and EPOS governance artifact maps to a typed `owl:NamedIndividual` (guarded against bare `owl:Thing` collapse):

| Layer | Examples | Role |
| :--- | :--- | :--- |
| **L1 (Top Domain)** | `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `Activities`, `Events`, `Gateways`, `Swimlanes`, `Data`, `Artifacts`, `ConnectingObjects` | Organizational & BPMN 2.0.2 family grouping |
| **L2 (Intermediate Category)** | `Task`, `SubProcess`, `CallActivity`, `StartEvent`, `IntermediateCatchEvent`, `IntermediateThrowEvent`, `BoundaryEvent`, `EndEvent`, `Gateway`, `Swimlane` | Structural BPMN 2.0.2 abstraction |
| **L3 (Concrete Class)** | `UserTask`, `ServiceTask`, `ScriptTask`, `BusinessRuleTask`, `ManualTask`, `SendTask`, `ReceiveTask`, `EmbeddedSubProcess`, `EventSubProcess`, `TransactionSubProcess`, `AdHocSubProcess`, `ExclusiveGateway`, `InclusiveGateway`, `ParallelGateway`, `EventBasedGateway`, `ComplexGateway`, `CompensationBoundaryEvent`, `ParticipantPool`, `Lane` | Concrete typed OWL class assigned to individuals |

---

## 3. Scoped IRIs, Global Hubs & `CallActivity` Composition

### 3.1 IRI Scoping Rules

| Scope | Trigger | Computed IRI Pattern |
| :--- | :--- | :--- |
| **Process Specific (`LOCAL`)** | Default for new elements | `<baseIri><sanitize(processId)>_<sanitize(label)>_<sanitize(elementId)>` |
| **Ontology Global (`GLOBAL`)** | User selects **Ontology Global** in Inspector | `<baseIri>Global_<sanitize(globalKey \|\| label \|\| elementId)>` |

### 3.2 Project JSON Schema (`<project>.proj.json`)

```json
{
  "studioVersion": "5.5",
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

## 4. Object Properties Reference (`OP-001`–`OP-035`, Unchanged from `v5.4`)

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
| `OP-033` | `epos:parentParticipantPool` | `epos:Lane` | `epos:ParticipantPool` | Functional; inverse `epos:containsLane` |
| `OP-034` | `epos:usedInProcess` | `epos:BaseElement` (Global Hub) | `epos:BpmnProcess` | Cross-process hub membership |
| `OP-035` | `epos:hasParticipantReference` | `epos:BaseElement` (Global Hub) | `epos:BaseElement` | Concrete occurrence reference |

---

## 5. Data Properties Reference (`DP-001`–`DP-028`, Unchanged from `v5.4`)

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

## 6. Excel-Ready Mapping Matrix (`v5.5`)

| Row ID | L1 Category | L2 Category | L3 EPOS OWL Class | BPMN 2.0.2 Type / Artifact | Key Object Properties | Key Data Properties | Scope / Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `EPOS-5.5-001` | Project Umbrella | PortfolioContainer | `epos:ProjectUmbrella` | Project Root | `epos:containsProcessGroup` | `epos:bpmnId`, `epos:bpmnName`, `epos:eposVersion` | `EPOS_Tool` / `v5.5` |
| `EPOS-5.5-002` | Process Group | DomainGroup | `epos:ProcessGroup` | Group Container (sorted `A–Z, 1–9`) | `epos:isContainedInProjectUmbrella`, `epos:containsProcess` | `epos:bpmnId`, `epos:bpmnName`, `epos:mappingStatus` | `EPOS_Tool` / `v5.5` |
| `EPOS-5.5-003` | Process | ExecutableProcess | `epos:BpmnProcess` | `bpmn:Process` | `epos:belongsToProcessGroup`, `epos:hasLaneSet`, `epos:referencesGlobalElement` | `epos:bpmnId`, `epos:bpmnName`, `epos:isExecutable`, `epos:processType` | `EPOS_Tool` / `v5.5` |
| `EPOS-5.5-004` | Activities | Task | `epos:*Task` | `bpmn:*Task` | `epos:isFlowElementOf`, `epos:assignedToLane`, `epos:hasOutgoingSequenceFlow` | `epos:bpmnId`, `epos:bpmnName`, `epos:isForCompensation` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-005` | Activities | SubProcess | `epos:*SubProcess` | `bpmn:SubProcess` / `bpmn:Transaction` | `epos:isFlowElementOf`, `epos:hasBoundaryEvent` | `epos:triggeredByEvent`, `epos:completionCondition`, `epos:adHocOrdering` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-006` | Activities | CallActivity | `epos:CallActivity` | `bpmn:CallActivity` | `epos:calledElementRef` (native `calledElement` + fallback) | `epos:bpmnId`, `epos:bpmnName`, `epos:mappingStatus` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-007` | Gateways | Gateway | `epos:*Gateway` | `bpmn:*Gateway` | `epos:hasDefaultSequenceFlow`, `epos:hasOutgoingSequenceFlow` | `epos:gatewayDirection` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-008` | Events | Start/Catch/Throw/Boundary/End | `epos:*Event` | `bpmn:*Event` | `epos:attachedToActivity`, `epos:hasEventDefinition`, `epos:compensatesActivity` | `epos:isInterrupting`, `epos:timeCycle`, `epos:timeDuration`, `epos:errorCode`, `epos:escalationCode` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-009` | Swimlanes | Swimlane | `epos:ParticipantPool` / `epos:Lane` | `bpmn:Participant` / `bpmn:Lane` | `epos:inLaneSet`, `epos:flowsNodeRef`, `epos:parentParticipantPool`, `epos:participantProcessRef` | `epos:bpmnId`, `epos:bpmnName`, `epos:iriScope` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-010` | Data & Artifacts | DataElement / Artifact | `epos:DataObjectReference` / `epos:DataStoreReference` / `epos:TextAnnotation` | `bpmn:Data*Reference` / `bpmn:TextAnnotation` | `epos:readsDataObject`, `epos:writesDataObject`, `epos:hasDataState` | `epos:isCollection`, `epos:textAnnotationBody` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-011` | ConnectingObjects | Flow | `epos:SequenceFlow` / `epos:MessageFlow` | `bpmn:SequenceFlow` / `bpmn:MessageFlow` | `epos:hasSourceRef`, `epos:hasTargetRef`, `epos:hasMessageSource`, `epos:hasMessageTarget` | `epos:bpmnId`, `epos:conditionExpression` | `BPMN_2.0.2` / `v5.5` |
| `EPOS-5.5-012` | Enterprise Reuse | GlobalHub | `epos:Global_<Key>` | Any element with `iriScope: "global"` | `epos:usedInProcess`, `epos:hasParticipantReference`, `epos:referencesGlobalElement` | `epos:iriScope`, `epos:reuseCount`, `epos:bpmnName` | `EPOS_Tool` / `v5.5` |