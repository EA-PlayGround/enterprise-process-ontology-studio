# EPOS v5.1 OWL Object & Data Properties Definition List

- **Version:** v5.1 (aligned with `epos_v5_1_semantic_mapping_specification.md`)
- **Change Summary (`v5.0` → `v5.1`):** Clarified `OP-026` (`epos:calledElementRef`) and added `DP-027` (`epos:calledProcessId`) to capture the `v5.1` semantic fix for `CallActivity` invocation references.
- **Namespaces:**
  - `epos:` `<https://w3id.org/epos/ontology/v5#>`
  - `bpmn:` `<https://w3id.org/epos/bpmn202#>`
  - `owl:` `<http://www.w3.org/2002/07/owl#>`
  - `xsd:` `<http://www.w3.org/2001/XMLSchema#>`
  - `rdfs:` `<http://www.w3.org/2000/01/rdf-schema#>`

---

## 1. Object Properties Definition List

### 1.1 Governance & Portfolio Containment (Tool-Specific)

| Property_ID | IRI | Label | Domain | Range | Inverse_Of | Characteristics | Cardinality_Hint | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OP-001` | `epos:containsProcessGroup` | contains process group | `epos:ProjectUmbrella` | `epos:ProcessGroup` | `epos:isContainedInProjectUmbrella` | Asymmetric, Irreflexive | `0..*` | EPOS v5.0 Row 1–2 | Relates a Project Umbrella to a Process Group governed under that umbrella. |
| `OP-002` | `epos:isContainedInProjectUmbrella` | is contained in project umbrella | `epos:ProcessGroup` | `epos:ProjectUmbrella` | `epos:containsProcessGroup` | Functional, Asymmetric | `0..1` | EPOS v5.0 Row 1–2 | Inverse of `epos:containsProcessGroup`; links a Process Group to its parent umbrella. |
| `OP-003` | `epos:containsProcess` | contains process | `epos:ProcessGroup` | `epos:BpmnProcess` | `epos:belongsToProcessGroup` | Asymmetric, Irreflexive | `0..*` | EPOS v5.0 Row 2–3 | Relates a Process Group (formerly Ontology Group) to a member BPMN Process. |
| `OP-004` | `epos:belongsToProcessGroup` | belongs to process group | `epos:BpmnProcess` | `epos:ProcessGroup` | `epos:containsProcess` | Asymmetric | `0..*` | EPOS v5.0 Row 2–3 | Inverse of `epos:containsProcess`; associates a process with one or more groups. |

### 1.2 Process Structure, Swimlanes & Containment

| Property_ID | IRI | Label | Domain | Range | Inverse_Of | Characteristics | Cardinality_Hint | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OP-005` | `epos:hasFlowElement` | has flow element | `epos:BpmnProcess` | `epos:FlowElement` | `epos:isFlowElementOf` | Asymmetric | `0..*` | Sec. 10.2 (`FlowElementsContainer`) | Links a Process or Sub-Process to its contained Flow Elements (Activities, Events, Gateways, Sequence Flows, Data). |
| `OP-006` | `epos:isFlowElementOf` | is flow element of | `epos:FlowElement` | `epos:BpmnProcess` | `epos:hasFlowElement` | Asymmetric | `0..1` | Sec. 10.2 | Inverse of `epos:hasFlowElement`. |
| `OP-007` | `epos:hasLaneSet` | has lane set | `epos:BpmnProcess` | `epos:LaneSet` | `epos:laneSetOfProcess` | Functional, Asymmetric | `0..1` | Sec. 11.3 (`Process.laneSet`) | Associates a Process with its top-level Lane Set. |
| `OP-008` | `epos:hasLane` | has lane | `epos:LaneSet` | `epos:Lane` | `epos:inLaneSet` | Asymmetric | `1..*` | Sec. 11.3 (`LaneSet.lane`) | Relates a Lane Set to each Lane it contains. |
| `OP-009` | `epos:hasChildLaneSet` | has child lane set | `epos:Lane` | `epos:LaneSet` | `epos:parentLaneOf` | Asymmetric | `0..1` | Sec. 11.3 (`Lane.childLaneSet`) | Supports nested lane hierarchies within a Lane. |
| `OP-010` | `epos:flowsNodeRef` | flows node ref | `epos:Lane` | `epos:FlowNode` | `epos:assignedToLane` | — | `0..*` | Sec. 11.3 (`Lane.flowNodeRef`) | Connects a Lane to the Flow Nodes partitioned inside it. |
| `OP-011` | `epos:assignedToLane` | assigned to lane | `epos:FlowNode` | `epos:Lane` | `epos:flowsNodeRef` | — | `0..*` | Sec. 11.3 | Inverse of `epos:flowsNodeRef`. |
| `OP-012` | `epos:hasParticipant` | has participant | `epos:Collaboration` | `epos:Participant` | `epos:participantInCollaboration` | Asymmetric | `0..*` | Sec. 9.6 (`Collaboration.participants`) | Links a Collaboration/Choreography to its participating pools. |
| `OP-013` | `epos:participantProcessRef` | participant process ref | `epos:Participant` | `epos:BpmnProcess` | — | Functional | `0..1` | Sec. 9.6 (`Participant.processRef`) | References the Process implemented by a Pool/Participant (absent for black-box pools). |

### 1.3 Control Flow, Message Flow & Associations

| Property_ID | IRI | Label | Domain | Range | Inverse_Of | Characteristics | Cardinality_Hint | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OP-014` | `epos:hasSourceRef` | has source ref | `epos:SequenceFlow` | `epos:FlowNode` | `epos:hasOutgoingSequenceFlow` | Functional | `1` | Sec. 8.3.2 (`SequenceFlow.sourceRef`) | Identifies the originating Flow Node of a Sequence Flow. |
| `OP-015` | `epos:hasTargetRef` | has target ref | `epos:SequenceFlow` | `epos:FlowNode` | `epos:hasIncomingSequenceFlow` | Functional | `1` | Sec. 8.3.2 (`SequenceFlow.targetRef`) | Identifies the destination Flow Node of a Sequence Flow. |
| `OP-016` | `epos:hasOutgoingSequenceFlow` | has outgoing sequence flow | `epos:FlowNode` | `epos:SequenceFlow` | `epos:hasSourceRef` | Asymmetric | `0..*` | Sec. 8.3.2 (`FlowNode.outgoing`) | Inverse of `epos:hasSourceRef`. |
| `OP-017` | `epos:hasIncomingSequenceFlow` | has incoming sequence flow | `epos:FlowNode` | `epos:SequenceFlow` | `epos:hasTargetRef` | Asymmetric | `0..*` | Sec. 8.3.2 (`FlowNode.incoming`) | Inverse of `epos:hasTargetRef`. |
| `OP-018` | `epos:hasDefaultSequenceFlow` | has default sequence flow | `epos:Gateway` \| `epos:Activity` | `epos:SequenceFlow` | — | Functional | `0..1` | Sec. 10.5.2 / 10.2.3 | Designates the fallback Sequence Flow taken when no condition evaluates to true. |
| `OP-019` | `epos:hasMessageSource` | has message source | `epos:MessageFlow` | `epos:InteractionNode` | — | Functional | `1` | Sec. 8.3.3 (`MessageFlow.sourceRef`) | Identifies the sending Participant, Activity, or Event of a Message Flow. |
| `OP-020` | `epos:hasMessageTarget` | has message target | `epos:MessageFlow` | `epos:InteractionNode` | — | Functional | `1` | Sec. 8.3.3 (`MessageFlow.targetRef`) | Identifies the receiving Participant, Activity, or Event of a Message Flow. |
| `OP-021` | `epos:hasAssociationSource` | has association source | `epos:Association` | `epos:BaseElement` | — | Functional | `1` | Sec. 8.3.4 (`Association.sourceRef`) | Identifies the source element of an Association (e.g., Artifact or FlowElement). |
| `OP-022` | `epos:hasAssociationTarget` | has association target | `epos:Association` | `epos:BaseElement` | — | Functional | `1` | Sec. 8.3.4 (`Association.targetRef`) | Identifies the target element of an Association. |

### 1.4 Events, Boundaries & Call Semantics

| Property_ID | IRI | Label | Domain | Range | Inverse_Of | Characteristics | Cardinality_Hint | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OP-023` | `epos:hasBoundaryEvent` | has boundary event | `epos:Activity` | `epos:BoundaryEvent` | `epos:attachedToActivity` | InverseFunctional | `0..*` | Sec. 10.4.4 (`BoundaryEvent.attachedToRef`) | Links an Activity to boundary events attached to its perimeter. |
| `OP-024` | `epos:attachedToActivity` | attached to activity | `epos:BoundaryEvent` | `epos:Activity` | `epos:hasBoundaryEvent` | Functional | `1` | Sec. 10.4.4 | Inverse of `epos:hasBoundaryEvent`. |
| `OP-025` | `epos:hasEventDefinition` | has event definition | `epos:Event` | `epos:EventDefinition` | — | — | `0..*` | Sec. 10.4 (`EventDefinition`) | Associates an Event with its trigger/result definitions (Message, Timer, Error, Escalation, Signal, etc.). |
| `OP-026` | `epos:calledElementRef` | called element ref | `epos:CallActivity` | `epos:CallableElement` | — | Functional | `1` | Sec. 10.2.4 (`CallActivity.calledElement`) | References the reusable Process or Global Task invoked by a Call Activity. **v5.1 fix:** aligned with `epos:calledProcessId` (`DP-027`) for accurate cross-process resolution between BPMN 2.0 XML and OWL/RDF exports. |
| `OP-027` | `epos:compensatesActivity` | compensates activity | `epos:CompensateEventDefinition` | `epos:Activity` | — | Functional | `0..1` | Sec. 10.4.2 (`activityRef`) | Identifies the specific Activity targeted for compensation. |

### 1.5 Data Associations & Resource Roles

| Property_ID | IRI | Label | Domain | Range | Inverse_Of | Characteristics | Cardinality_Hint | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OP-028` | `epos:readsDataObject` | reads data object | `epos:Activity` | `epos:DataObjectReference` \| `epos:DataStoreReference` | — | — | `0..*` | Sec. 10.3.1 (`DataInputAssociation`) | Indicates that an Activity consumes data from a Data Object or Data Store reference. |
| `OP-029` | `epos:writesDataObject` | writes data object | `epos:Activity` | `epos:DataObjectReference` \| `epos:DataStoreReference` | — | — | `0..*` | Sec. 10.3.1 (`DataOutputAssociation`) | Indicates that an Activity produces or updates a Data Object or Data Store reference. |
| `OP-030` | `epos:hasDataState` | has data state | `epos:DataObjectReference` | `epos:DataState` | — | Functional | `0..1` | Sec. 10.3.1 (`dataState`) | Associates a Data Object Reference with its lifecycle state (e.g., `Draft`, `Approved`). |
| `OP-031` | `epos:hasPerformer` | has performer | `epos:Activity` | `epos:ResourceRole` | — | — | `0..*` | Sec. 10.2.2 (`resources`) | Links an Activity to a Resource Role (Performer, Human Performer, Potential Owner). |
| `OP-032` | `epos:hasResourceRef` | has resource ref | `epos:ResourceRole` | `epos:Resource` | — | Functional | `0..1` | Sec. 10.2.2 (`resourceRef`) | References the underlying organizational or system Resource definition. |

---

## 2. Data Properties Definition List

### 2.1 Identifiers, Labels & Documentation

| Property_ID | IRI | Label | Domain | XSD_Range | Functional | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `DP-001` | `epos:bpmnId` | BPMN ID | `epos:BaseElement` | `xsd:string` | Yes | Sec. 8.2.2 (`BaseElement.id`) | Unique XML/NCName identifier from the source BPMN 2.0.2 interchange artifact. |
| `DP-002` | `epos:bpmnName` | BPMN name | `epos:BaseElement` | `xsd:string` | Yes | Sec. 8.3 (`FlowElement.name`) | Human-readable label displayed on the BPMN diagram. |
| `DP-003` | `epos:documentationText` | documentation text | `epos:BaseElement` | `xsd:string` | No | Sec. 8.2.2 (`Documentation.text`) | Free-text specification notes attached to a BPMN or EPOS element. |
| `DP-004` | `epos:eposVersion` | EPOS version | `epos:BaseElement` | `xsd:string` | Yes | EPOS v5.1 Governance | Release/version tag (e.g., `v5.1`) associated with the mapped record. |
| `DP-005` | `epos:mappingStatus` | mapping status | `epos:BaseElement` | `xsd:string` | Yes | EPOS v5.0/v5.1 Audit | Audit status (`Tool_Specific`, `Normative_Sample`, `Completed_v5.0`). |

### 2.2 Process, Gateway & Flow Semantics

| Property_ID | IRI | Label | Domain | XSD_Range | Functional | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `DP-006` | `epos:isExecutable` | is executable | `epos:BpmnProcess` | `xsd:boolean` | Yes | Sec. 10.2.2 (`isExecutable`) | Indicates whether the Process is intended for execution by a BPMN engine. |
| `DP-007` | `epos:processType` | process type | `epos:BpmnProcess` | `xsd:string` | Yes | Sec. 10.2.2 (`processType`) | Classification of visibility (`None`, `Public`, `Private`). |
| `DP-008` | `epos:gatewayDirection` | gateway direction | `epos:Gateway` | `xsd:string` | Yes | Sec. 10.5.1 (`gatewayDirection`) | Routing semantics (`Unspecified`, `Converging`, `Diverging`, `Mixed`). |
| `DP-009` | `epos:conditionExpression` | condition expression | `epos:SequenceFlow` | `xsd:string` | Yes | Sec. 8.3.2 (`conditionExpression`) | Boolean or formal guard expression evaluated to enable a conditional Sequence Flow. |
| `DP-010` | `epos:associationDirection` | association direction | `epos:Association` | `xsd:string` | Yes | Sec. 8.3.4 (`associationDirection`) | Directionality of an Association (`None`, `One`, `Both`). |

### 2.3 Event, Activity & Sub-Process Flags

| Property_ID | IRI | Label | Domain | XSD_Range | Functional | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `DP-011` | `epos:isInterrupting` | is interrupting | `epos:BoundaryEvent` | `xsd:boolean` | Yes | Sec. 10.4.4 (`cancelActivity`) | `true` if firing cancels the attached Activity; `false` for non-interrupting. |
| `DP-012` | `epos:triggeredByEvent` | triggered by event | `epos:SubProcess` | `xsd:boolean` | Yes | Sec. 10.2.5 (`triggeredByEvent`) | Identifies an Event Sub-Process (`true`) versus an embedded Sub-Process (`false`). |
| `DP-013` | `epos:isForCompensation` | is for compensation | `epos:Activity` | `xsd:boolean` | Yes | Sec. 10.2.3 (`isForCompensation`) | Marks an Activity as a compensation handler invoked only on rollback/compensation. |
| `DP-014` | `epos:loopCharacteristicsType` | loop characteristics type | `epos:Activity` | `xsd:string` | Yes | Sec. 10.2.3 (`loopCharacteristics`) | Repetition mode (`None`, `StandardLoop`, `MultiInstanceParallel`, `MultiInstanceSequential`). |
| `DP-015` | `epos:completionCondition` | completion condition | `epos:AdHocSubProcess` | `xsd:string` | Yes | Sec. 10.2.5 (`completionCondition`) | Expression determining when an Ad-Hoc Sub-Process finishes. |
| `DP-016` | `epos:adHocOrdering` | ad-hoc ordering | `epos:AdHocSubProcess` | `xsd:string` | Yes | Sec. 10.2.5 (`ordering`) | Execution ordering constraint (`Parallel`, `Sequential`). |
| `DP-017` | `epos:implementationType` | implementation type | `epos:ServiceTask` \| `epos:SendTask` \| `epos:ReceiveTask` | `xsd:string` | Yes | Sec. 10.2.3 (`implementation`) | Protocol or binding reference (`##WebService`, `##unspecified`, or URI). |
| `DP-018` | `epos:scriptFormat` | script format | `epos:ScriptTask` | `xsd:string` | Yes | Sec. 10.2.3 (`scriptFormat`) | MIME/language identifier for an inline Script Task. |

### 2.4 Data, Artifacts & Multiplicity

| Property_ID | IRI | Label | Domain | XSD_Range | Functional | BPMN_2_0_2_Ref | Definition |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| `DP-019` | `epos:isCollection` | is collection | `epos:DataObject` \| `epos:DataObjectReference` | `xsd:boolean` | Yes | Sec. 10.3.1 (`isCollection`) | Indicates whether the Data Object represents a collection of items. |
| `DP-020` | `epos:textAnnotationBody` | text annotation body | `epos:TextAnnotation` | `xsd:string` | Yes | Sec. 10.2.7 (`text`) | Explanatory narrative text stored in a Text Annotation artifact. |
| `DP-021` | `epos:participantMultiplicityMin` | participant multiplicity min | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes | Sec. 9.6 (`minimum`) | Minimum number of participant instances in a collaboration. |
| `DP-022` | `epos:participantMultiplicityMax` | participant multiplicity max | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes | Sec. 9.6 (`maximum`) | Maximum number of participant instances in a collaboration. |
| `DP-023` | `epos:timeCycle` | time cycle | `epos:TimerEventDefinition` | `xsd:string` | Yes | Sec. 10.4.2 (`timeCycle`) | ISO 8601 repeating interval expression for timer events. |
| `DP-024` | `epos:timeDuration` | time duration | `epos:TimerEventDefinition` | `xsd:string` | Yes | Sec. 10.4.2 (`timeDuration`) | ISO 8601 duration expression for timer events. |
| `DP-025` | `epos:errorCode` | error code | `epos:ErrorEventDefinition` | `xsd:string` | Yes | Sec. 10.4.2 (`errorRef`) | Identifier/code distinguishing a specific BPMN error condition. |
| `DP-026` | `epos:escalationCode` | escalation code | `epos:EscalationEventDefinition` | `xsd:string` | Yes | Sec. 10.4.2 (`escalationRef`) | Identifier/code distinguishing a business escalation signal. |
| `DP-027` | `epos:calledProcessId` | called process ID | `epos:CallActivity` | `xsd:string` | Yes | Sec. 10.2.4 (`CallActivity.calledElement` / EPOS `v5.1`) | **v5.1:** Normalized identifier referencing the target `BpmnProcess` or `CallableElement` invoked by `CallActivity.calledElement`, aligned with `epos:calledElementRef` (`OP-026`). |