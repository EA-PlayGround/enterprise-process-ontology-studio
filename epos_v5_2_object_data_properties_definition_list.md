# Enterprise Process Ontology Studio (EPOS) `v5.2` — Object & Data Properties Definition List

- **Document Version:** `5.2` (Revised from `epos_v5_1_object_data_properties_definition_list.md`)
- **Validation Finding:** `OP-001`–`OP-032` and `DP-001`–`DP-026` remain **100% intact** in `enterprise_process_ontology_studio_v5_2.html`. **Five new properties (`OP-033`–`OP-035`, `DP-027`–`DP-028`)** are emitted by `generateOntologySerializations()` in `v5.2` to support cross-process global element reuse and are added below.

---

## 1. Object Properties (`OP-001`–`OP-035`)

### Core `v5.1` Properties (Retained Unchanged)

| ID | Property IRI | Domain | Range | Inverse / Characteristics |
| :--- | :--- | :--- | :--- | :--- |
| `OP-001` | `epos:containsProcessGroup` | `epos:ProjectUmbrella` | `epos:ProcessGroup` | Inverse: `epos:isContainedInProjectUmbrella` (Asymmetric, Irreflexive) |
| `OP-002` | `epos:isContainedInProjectUmbrella` | `epos:ProcessGroup` | `epos:ProjectUmbrella` | Inverse: `epos:containsProcessGroup` (Functional, Asymmetric) |
| `OP-003` | `epos:containsProcess` | `epos:ProcessGroup` | `epos:BpmnProcess` | Inverse: `epos:belongsToProcessGroup` (Asymmetric, Irreflexive) |
| `OP-004` | `epos:belongsToProcessGroup` | `epos:BpmnProcess` | `epos:ProcessGroup` | Inverse: `epos:containsProcess` (Asymmetric) |
| `OP-005` | `epos:hasFlowElement` | `epos:BpmnProcess` | `epos:FlowElement` | Inverse: `epos:isFlowElementOf` (Asymmetric) |
| `OP-006` | `epos:isFlowElementOf` | `epos:FlowElement` | `epos:BpmnProcess` | Inverse: `epos:hasFlowElement` (Asymmetric) |
| `OP-007` | `epos:hasLaneSet` | `epos:BpmnProcess` | `epos:LaneSet` | Inverse: `epos:laneSetOfProcess` (Functional, Asymmetric) |
| `OP-008` | `epos:hasLane` | `epos:LaneSet` | `epos:Lane` | Inverse: `epos:inLaneSet` (Asymmetric) |
| `OP-009` | `epos:hasChildLaneSet` | `epos:Lane` | `epos:LaneSet` | Inverse: `epos:parentLaneOf` (Asymmetric) |
| `OP-010` | `epos:flowsNodeRef` | `epos:Lane` | `epos:FlowNode` | Inverse: `epos:assignedToLane` |
| `OP-011` | `epos:assignedToLane` | `epos:FlowNode` | `epos:Lane` | Inverse: `epos:flowsNodeRef` |
| `OP-012` | `epos:hasParticipant` | `epos:Collaboration` | `epos:Participant` | Inverse: `epos:participantInCollaboration` (Asymmetric) |
| `OP-013` | `epos:participantProcessRef` | `epos:Participant` | `epos:BpmnProcess` | Functional |
| `OP-014` | `epos:hasSourceRef` | `epos:SequenceFlow` | `epos:FlowNode` | Inverse: `epos:hasOutgoingSequenceFlow` (Functional) |
| `OP-015` | `epos:hasTargetRef` | `epos:SequenceFlow` | `epos:FlowNode` | Inverse: `epos:hasIncomingSequenceFlow` (Functional) |
| `OP-016` | `epos:hasOutgoingSequenceFlow` | `epos:FlowNode` | `epos:SequenceFlow` | Inverse: `epos:hasSourceRef` (Asymmetric) |
| `OP-017` | `epos:hasIncomingSequenceFlow` | `epos:FlowNode` | `epos:SequenceFlow` | Inverse: `epos:hasTargetRef` (Asymmetric) |
| `OP-018` | `epos:hasDefaultSequenceFlow` | `epos:Gateway` | `epos:SequenceFlow` | Functional |
| `OP-019` | `epos:hasMessageSource` | `epos:MessageFlow` | `epos:InteractionNode` | Functional |
| `OP-020` | `epos:hasMessageTarget` | `epos:MessageFlow` | `epos:InteractionNode` | Functional |
| `OP-021` | `epos:hasAssociationSource` | `epos:Association` | `epos:BaseElement` | Functional |
| `OP-022` | `epos:hasAssociationTarget` | `epos:Association` | `epos:BaseElement` | Functional |
| `OP-023` | `epos:hasBoundaryEvent` | `epos:Activity` | `epos:BoundaryEvent` | Inverse: `epos:attachedToActivity` (InverseFunctional) |
| `OP-024` | `epos:attachedToActivity` | `epos:BoundaryEvent` | `epos:Activity` | Inverse: `epos:hasBoundaryEvent` (Functional) |
| `OP-025` | `epos:hasEventDefinition` | `epos:Event` | `epos:EventDefinition` | — |
| `OP-026` | `epos:calledElementRef` | `epos:CallActivity` | `epos:CallableElement` | Functional |
| `OP-027` | `epos:compensatesActivity` | `epos:CompensateEventDefinition` | `epos:Activity` | Functional |
| `OP-028` | `epos:readsDataObject` | `epos:Activity` | `epos:DataObjectReference` | — |
| `OP-029` | `epos:writesDataObject` | `epos:Activity` | `epos:DataObjectReference` | — |
| `OP-030` | `epos:hasDataState` | `epos:DataObjectReference` | `epos:DataState` | Functional |
| `OP-031` | `epos:hasPerformer` | `epos:Activity` | `epos:ResourceRole` | — |
| `OP-032` | `epos:hasResourceRef` | `epos:ResourceRole` | `epos:Resource` | Functional |

### New `v5.2` Global Element Reuse Object Properties

| ID | Property IRI | Domain | Range | Purpose / Notes |
| :--- | :--- | :--- | :--- | :--- |
| **`OP-033`** | `epos:usedInProcess` | `epos:BaseElement` (Global Hub `epos:Global_<Key>`) | `epos:BpmnProcess` | Links a global hub individual to every process that references it |
| **`OP-034`** | `epos:hasParticipantReference` | `epos:BaseElement` (Global Hub `epos:Global_<Key>`) | `epos:BaseElement` | Links a global hub individual to each concrete BPMN occurrence (`elId`) |
| **`OP-035`** | `epos:referencesGlobalElement` | `epos:BpmnProcess` | `epos:BaseElement` (Global Hub `epos:Global_<Key>`) | Inverse-direction edge emitted for every referencing process; rendered in SVG Knowledge Graph |

---

## 2. Data Properties (`DP-001`–`DP-028`)

### Core `v5.1` Properties (Retained Unchanged)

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

### New `v5.2` Global Element Reuse Data Properties

| ID | Property IRI | Domain | Range | Functional | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`DP-027`** | `epos:iriScope` | `epos:BaseElement` | `xsd:string` | Yes | `"process"` (default) or `"global"` |
| **`DP-028`** | `epos:reuseCount` | `epos:BaseElement` (Global Hub) | `xsd:integer` | Yes | Total unique processes referencing the global hub individual |