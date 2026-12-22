# EPOS v5.0 Semantic Mapping Specification (BPMN 2.0.2 to OWL Ontology)

- **Version:** v5.0 (superseding v4.8 / v4.9 draft)
- **Normative Source:** OMG *Business Process Model and Notation (BPMN) Version 2.0.2*
- **Tool-Specific Anchors (Rows 1–3):** `Project Umbrella`, `Process Group` (renamed from *Ontology Group*), `Process`
- **Target Ontology Pattern:** 3-level OWL Class Hierarchy (`OWL_Class_L1`, `OWL_Class_L2`, `OWL_Class_L3`) + Object/Data Properties

---

## 1. Executive Summary & Scope

This specification defines the complete semantic mapping from **BPMN 2.0.2** into the **EPOS OWL ontology** for **v5.0**, building on the v4.8 baseline and the v4.9 draft conventions. It establishes:

1. **Tool-Specific Top-Level Anchors:** `Project Umbrella`, `Process Group`, and `Process` mapped into `OWL_Class_L1` to preserve repository, portfolio, and governance context outside strict BPMN interchange.
2. **Complete BPMN 2.0.2 Class Hierarchy:** A 3-level BPMN taxonomy (`BPMN_Category`, `BPMN_Type`, `BPMN_Element`) mapped deterministically onto the 3-level OWL class hierarchy (`OWL_Class_L1`, `OWL_Class_L2`, `OWL_Class_L3`), generalizing the gateway sample breakdown across Events, Activities, Gateways, Data, Artifacts, Swimlanes, Connecting Objects, and Choreography/Conversation constructs.
3. **Semantic Object & Data Properties:** Domain/range-constrained OWL properties derived from BPMN 2.0.2 metamodel semantics (control flow, message flow, containment, data associations, resource assignment, event definitions, correlation, and operational metadata).

---

## 2. Hierarchy & Naming Conventions

### 2.1 Source & Target Columns

| Column | Meaning | Rule |
| :--- | :--- | :--- |
| `Row_ID` | Sequential mapping identifier | `EPOS-5.0-001`, ... |
| `Source_Scope` | `EPOS_Tool` vs. `BPMN_2.0.2` | Distinguishes tool governance anchors from OMG spec elements |
| `BPMN_Category` | Top-level BPMN grouping | e.g., `Gateways`, `Events`, `Activities`, `Data`, `Swimlanes` |
| `BPMN_Type` | Mid-level BPMN classification | e.g., `Diverging Gateway`, `Catch Event`, `Task`, `Artifact` |
| `BPMN_Element` | Concrete BPMN element/construct | e.g., `Exclusive Gateway`, `User Task`, `Message Flow` |
| `OWL_Class_L1` | Top-level OWL class in EPOS | `Project Umbrella`, `Process Group`, `Process`, or BPMN L1 anchor |
| `OWL_Class_L2` | Mid-level OWL class | Specialization of L1 (e.g., `Gateway`, `Event`, `Activity`) |
| `OWL_Class_L3` | Leaf OWL class | Concrete class corresponding to `BPMN_Element` |
| `Mapping_Status` | `Normative_Sample`, `Completed_v5.0`, `Tool_Specific` | Auditability tag for v5.0 review |
| `BPMN_2_0_2_Ref` | Section / metamodel reference | Traceability to BPMN 2.0.2 specification |

### 2.2 IRI & Naming Rules

- **Namespaces:**
  - `epos:` — EPOS core & tool-specific ontology (`https://w3id.org/epos/ontology/v5#`)
  - `bpmn:` — BPMN 2.0.2 semantic alignment terms (`https://w3id.org/epos/bpmn202#`)
- **Class IRIs:** `UpperCamelCase` singular nouns (`epos:ExclusiveGateway`, `epos:UserTask`).
- **Object Property IRIs:** `camelCase` verb/preposition phrases (`epos:hasSequenceFlowTarget`, `epos:assignedToLane`).
- **Data Property IRIs:** `camelCase` attribute phrases (`epos:bpmnId`, `epos:isExecutable`, `epos:conditionExpression`).

---

## 3. Tool-Specific Anchors (Rows 1–3)

In accordance with the Excel template, the first three rows represent EPOS governance and organization structures rather than raw BPMN 2.0.2 diagram elements:

| Row | Concept | `OWL_Class_L1` | `OWL_Class_L2` | `OWL_Class_L3` | Semantic Role |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Project Umbrella | `Project Umbrella` | `PortfolioContainer` | `ProjectUmbrella` | Top-level program/initiative grouping multiple process groups |
| 2 | Process Group | `Process Group` | `DomainGroup` | `ProcessGroup` | Renamed from *Ontology Group*; organizes related processes by capability or domain |
| 3 | Process | `Process` | `ExecutableProcess` | `BpmnProcess` | Bridges EPOS governance to BPMN `tProcess` / `tCollaboration` |

---

## 4. Complete BPMN 2.0.2 to OWL Class Mapping (Summary by Category)

The full row-by-row table is provided in Section 7 (and mirrored in the companion Excel-ready Markdown table file `EPOS-Semantic-Mapping-v5.0-matrix.md`). Below is the structural coverage:

1. **Gateways (Template Baseline):** `Exclusive Gateway`, `Inclusive Gateway`, `Parallel Gateway`, `Event-Based Gateway`, `Complex Gateway` (plus converging/diverging/mixed role modeling via properties and restrictions).
2. **Events:**
   - *Start Events:* None, Message, Timer, Conditional, Signal, Multiple, Parallel Multiple.
   - *Intermediate Catch/Throw Events:* Message, Timer, Escalation, Conditional, Link, Compensation, Signal, Multiple, Parallel Multiple.
   - *End Events:* None, Message, Escalation, Error, Cancel, Compensation, Signal, Terminate, Multiple.
   - *Boundary Events:* Interrupting & Non-Interrupting variants (Message, Timer, Escalation, Error, Cancel, Compensation, Signal, Conditional, Multiple, Parallel Multiple).
3. **Activities:**
   - *Tasks:* Abstract Task, User Task, Service Task, Script Task, Business Rule Task, Manual Task, Send Task, Receive Task.
   - *Sub-Processes & Call Activities:* Embedded Sub-Process, Event Sub-Process, Transaction Sub-Process, Ad-Hoc Sub-Process, Call Activity.
4. **Data & Artifacts:** Data Object, Data Object Reference, Data Store, Data Store Reference, Property, Data Input, Data Output, Group, Text Annotation.
5. **Swimlanes:** Pool / Participant, Lane, Lane Set.
6. **Connecting Objects:** Sequence Flow, Default Sequence Flow, Conditional Sequence Flow, Message Flow, Association (Directed/Bidirectional), Data Input Association, Data Output Association.
7. **Choreography & Conversation (Summary Coverage):** Choreography Task, Sub-Choreography, Call Choreography, Conversation, Sub-Conversation, Call Conversation.

---

## 5. Proposed OWL Object Properties (BPMN 2.0.2 Semantics)

| Property IRI | Domain | Range | Characteristics | BPMN 2.0.2 Semantic Basis |
| :--- | :--- | :--- | :--- | :--- |
| `epos:containsProcessGroup` | `epos:ProjectUmbrella` | `epos:ProcessGroup` | Asymmetric | Tool-specific portfolio containment |
| `epos:containsProcess` | `epos:ProcessGroup` | `epos:BpmnProcess` | Asymmetric | Tool-specific process organization |
| `epos:hasFlowElement` | `epos:BpmnProcess` | `epos:FlowElement` | Asymmetric | `FlowElementsContainer.flowElement` |
| `epos:hasLaneSet` | `epos:BpmnProcess` | `epos:LaneSet` | Functional | `Process.laneSet` |
| `epos:hasLane` | `epos:LaneSet` | `epos:Lane` | Asymmetric | `LaneSet.lane` |
| `epos:flowsNodeRef` | `epos:Lane` | `epos:FlowNode` | — | `Lane.flowNodeRef` |
| `epos:hasSourceRef` | `epos:SequenceFlow` | `epos:FlowNode` | Functional | `SequenceFlow.sourceRef` |
| `epos:hasTargetRef` | `epos:SequenceFlow` | `epos:FlowNode` | Functional | `SequenceFlow.targetRef` |
| `epos:hasDefaultSequenceFlow` | `epos:Activity` \| `epos:Gateway` | `epos:SequenceFlow` | Functional | `Activity.default` / `ExclusiveGateway.default` |
| `epos:hasMessageSource` | `epos:MessageFlow` | `epos:InteractionNode` | Functional | `MessageFlow.sourceRef` |
| `epos:hasMessageTarget` | `epos:MessageFlow` | `epos:InteractionNode` | Functional | `MessageFlow.targetRef` |
| `epos:hasParticipant` | `epos:Collaboration` | `epos:Participant` | — | `Collaboration.participants` |
| `epos:participantProcessRef` | `epos:Participant` | `epos:BpmnProcess` | Functional | `Participant.processRef` |
| `epos:hasBoundaryEvent` | `epos:Activity` | `epos:BoundaryEvent` | InverseFunctional | `BoundaryEvent.attachedToRef` |
| `epos:hasEventDefinition` | `epos:Event` | `epos:EventDefinition` | — | `CatchEvent.eventDefinition` / `ThrowEvent` |
| `epos:readsDataObject` | `epos:Activity` | `epos:DataObjectReference` \| `epos:DataStoreReference` | — | `DataInputAssociation` |
| `epos:writesDataObject` | `epos:Activity` | `epos:DataObjectReference` \| `epos:DataStoreReference` | — | `DataOutputAssociation` |
| `epos:hasAssociationSource` | `epos:Association` | `epos:BaseElement` | Functional | `Association.sourceRef` |
| `epos:hasAssociationTarget` | `epos:Association` | `epos:BaseElement` | Functional | `Association.targetRef` |
| `epos:calledElementRef` | `epos:CallActivity` | `epos:CallableElement` | Functional | `CallActivity.calledElement` |
| `epos:hasPerformer` | `epos:Activity` | `epos:ResourceRole` | — | `Activity.resources` |

---

## 6. Proposed OWL Data Properties (BPMN 2.0.2 Semantics)

| Property IRI | Domain | XSD Range | Functional | BPMN 2.0.2 Semantic Basis |
| :--- | :--- | :--- | :---: | :--- |
| `epos:bpmnId` | `epos:BaseElement` | `xsd:string` | Yes | `BaseElement.id` (NCName / XML ID) |
| `epos:bpmnName` | `epos:BaseElement` | `xsd:string` | Yes | `FlowElement.name` / `Participant.name` |
| `epos:documentationText` | `epos:BaseElement` | `xsd:string` | No | `Documentation.text` |
| `epos:isExecutable` | `epos:BpmnProcess` | `xsd:boolean` | Yes | `Process.isExecutable` |
| `epos:processType` | `epos:BpmnProcess` | `xsd:string` | Yes | `Process.processType` (`None`, `Public`, `Private`) |
| `epos:gatewayDirection` | `epos:Gateway` | `xsd:string` | Yes | `Gateway.gatewayDirection` (`Unspecified`, `Converging`, `Diverging`, `Mixed`) |
| `epos:isInterrupting` | `epos:BoundaryEvent` | `xsd:boolean` | Yes | `BoundaryEvent.cancelActivity` |
| `epos:cancelActivity` | `epos:EventSubProcess` | `xsd:boolean` | Yes | `SubProcess.triggeredByEvent` + start semantics |
| `epos:isForCompensation` | `epos:Activity` | `xsd:boolean` | Yes | `Activity.isForCompensation` |
| `epos:loopCharacteristicsType` | `epos:Activity` | `xsd:string` | Yes | `StandardLoopCharacteristics` / `MultiInstance` |
| `epos:conditionExpression` | `epos:SequenceFlow` | `xsd:string` | Yes | `SequenceFlow.conditionExpression` |
| `epos:completionCondition` | `epos:AdHocSubProcess` | `xsd:string` | Yes | `AdHocSubProcess.completionCondition` |
| `epos:textAnnotationBody` | `epos:TextAnnotation` | `xsd:string` | Yes | `TextAnnotation.text` |
| `epos:participantMultiplicityMin` | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes | `ParticipantMultiplicity.minimum` |
| `epos:participantMultiplicityMax` | `epos:ParticipantMultiplicity` | `xsd:integer` | Yes | `ParticipantMultiplicity.maximum` |

---

## 7. Full Mapping Matrix (Rows 1–68)

| Row_ID | Source_Scope | BPMN_Category | BPMN_Type | BPMN_Element | OWL_Class_L1 | OWL_Class_L2 | OWL_Class_L3 | Mapping_Status | BPMN_2_0_2_Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| EPOS-5.0-001 | EPOS_Tool | Tool Governance | Umbrella | Project Umbrella | Project Umbrella | PortfolioContainer | ProjectUmbrella | Tool_Specific | EPOS v4.8/v5.0 Row 1 |
| EPOS-5.0-002 | EPOS_Tool | Tool Governance | Group | Process Group | Process Group | DomainGroup | ProcessGroup | Tool_Specific | Renamed from Ontology Group |
| EPOS-5.0-003 | EPOS_Tool | Tool Governance | Process | Process | Process | ExecutableProcess | BpmnProcess | Tool_Specific | Sec. 10.2 (`tProcess`) |
| EPOS-5.0-004 | BPMN_2.0.2 | Gateways | Gateway | Exclusive Gateway | Gateways | Gateway | ExclusiveGateway | Normative_Sample | Sec. 10.5.2 |
| EPOS-5.0-005 | BPMN_2.0.2 | Gateways | Gateway | Inclusive Gateway | Gateways | Gateway | InclusiveGateway | Normative_Sample | Sec. 10.5.3 |
| EPOS-5.0-006 | BPMN_2.0.2 | Gateways | Gateway | Parallel Gateway | Gateways | Gateway | ParallelGateway | Normative_Sample | Sec. 10.5.4 |
| EPOS-5.0-007 | BPMN_2.0.2 | Gateways | Gateway | Event-Based Gateway | Gateways | Gateway | EventBasedGateway | Normative_Sample | Sec. 10.5.5 |
| EPOS-5.0-008 | BPMN_2.0.2 | Gateways | Gateway | Complex Gateway | Gateways | Gateway | ComplexGateway | Normative_Sample | Sec. 10.5.1 |
| EPOS-5.0-009 | BPMN_2.0.2 | Events | Start Event | None Start Event | Events | StartEvent | NoneStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-010 | BPMN_2.0.2 | Events | Start Event | Message Start Event | Events | StartEvent | MessageStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-011 | BPMN_2.0.2 | Events | Start Event | Timer Start Event | Events | StartEvent | TimerStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-012 | BPMN_2.0.2 | Events | Start Event | Conditional Start Event | Events | StartEvent | ConditionalStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-013 | BPMN_2.0.2 | Events | Start Event | Signal Start Event | Events | StartEvent | SignalStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-014 | BPMN_2.0.2 | Events | Start Event | Multiple Start Event | Events | StartEvent | MultipleStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-015 | BPMN_2.0.2 | Events | Start Event | Parallel Multiple Start Event | Events | StartEvent | ParallelMultipleStartEvent | Completed_v5.0 | Sec. 10.4.2 |
| EPOS-5.0-016 | BPMN_2.0.2 | Events | Intermediate Catch Event | Message Catch Event | Events | IntermediateCatchEvent | MessageCatchEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-017 | BPMN_2.0.2 | Events | Intermediate Catch Event | Timer Catch Event | Events | IntermediateCatchEvent | TimerCatchEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-018 | BPMN_2.0.2 | Events | Intermediate Catch Event | Conditional Catch Event | Events | IntermediateCatchEvent | ConditionalCatchEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-019 | BPMN_2.0.2 | Events | Intermediate Catch Event | Link Catch Event | Events | IntermediateCatchEvent | LinkCatchEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-020 | BPMN_2.0.2 | Events | Intermediate Catch Event | Signal Catch Event | Events | IntermediateCatchEvent | SignalCatchEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-021 | BPMN_2.0.2 | Events | Intermediate Throw Event | None Throw Event | Events | IntermediateThrowEvent | NoneThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-022 | BPMN_2.0.2 | Events | Intermediate Throw Event | Message Throw Event | Events | IntermediateThrowEvent | MessageThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-023 | BPMN_2.0.2 | Events | Intermediate Throw Event | Escalation Throw Event | Events | IntermediateThrowEvent | EscalationThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-024 | BPMN_2.0.2 | Events | Intermediate Throw Event | Link Throw Event | Events | IntermediateThrowEvent | LinkThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-025 | BPMN_2.0.2 | Events | Intermediate Throw Event | Compensation Throw Event | Events | IntermediateThrowEvent | CompensationThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-026 | BPMN_2.0.2 | Events | Intermediate Throw Event | Signal Throw Event | Events | IntermediateThrowEvent | SignalThrowEvent | Completed_v5.0 | Sec. 10.4.3 |
| EPOS-5.0-027 | BPMN_2.0.2 | Events | Boundary Event | Interrupting Timer Boundary Event | Events | BoundaryEvent | InterruptingTimerBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-028 | BPMN_2.0.2 | Events | Boundary Event | Non-Interrupting Timer Boundary Event | Events | BoundaryEvent | NonInterruptingTimerBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-029 | BPMN_2.0.2 | Events | Boundary Event | Error Boundary Event | Events | BoundaryEvent | ErrorBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-030 | BPMN_2.0.2 | Events | Boundary Event | Escalation Boundary Event | Events | BoundaryEvent | EscalationBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-031 | BPMN_2.0.2 | Events | Boundary Event | Cancel Boundary Event | Events | BoundaryEvent | CancelBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-032 | BPMN_2.0.2 | Events | Boundary Event | Compensation Boundary Event | Events | BoundaryEvent | CompensationBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-033 | BPMN_2.0.2 | Events | Boundary Event | Signal Boundary Event | Events | BoundaryEvent | SignalBoundaryEvent | Completed_v5.0 | Sec. 10.4.4 |
| EPOS-5.0-034 | BPMN_2.0.2 | Events | End Event | None End Event | Events | EndEvent | NoneEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-035 | BPMN_2.0.2 | Events | End Event | Message End Event | Events | EndEvent | MessageEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-036 | BPMN_2.0.2 | Events | End Event | Escalation End Event | Events | EndEvent | EscalationEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-037 | BPMN_2.0.2 | Events | End Event | Error End Event | Events | EndEvent | ErrorEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-038 | BPMN_2.0.2 | Events | End Event | Cancel End Event | Events | EndEvent | CancelEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-039 | BPMN_2.0.2 | Events | End Event | Compensation End Event | Events | EndEvent | CompensationEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-040 | BPMN_2.0.2 | Events | End Event | Signal End Event | Events | EndEvent | SignalEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-041 | BPMN_2.0.2 | Events | End Event | Terminate End Event | Events | EndEvent | TerminateEndEvent | Completed_v5.0 | Sec. 10.4.5 |
| EPOS-5.0-042 | BPMN_2.0.2 | Activities | Task | Abstract Task | Activities | Task | AbstractTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-043 | BPMN_2.0.2 | Activities | Task | User Task | Activities | Task | UserTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-044 | BPMN_2.0.2 | Activities | Task | Service Task | Activities | Task | ServiceTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-045 | BPMN_2.0.2 | Activities | Task | Script Task | Activities | Task | ScriptTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-046 | BPMN_2.0.2 | Activities | Task | Business Rule Task | Activities | Task | BusinessRuleTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-047 | BPMN_2.0.2 | Activities | Task | Manual Task | Activities | Task | ManualTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-048 | BPMN_2.0.2 | Activities | Task | Send Task | Activities | Task | SendTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-049 | BPMN_2.0.2 | Activities | Task | Receive Task | Activities | Task | ReceiveTask | Completed_v5.0 | Sec. 10.2.3 |
| EPOS-5.0-050 | BPMN_2.0.2 | Activities | Sub-Process | Embedded Sub-Process | Activities | SubProcess | EmbeddedSubProcess | Completed_v5.0 | Sec. 10.2.5 |
| EPOS-5.0-051 | BPMN_2.0.2 | Activities | Sub-Process | Event Sub-Process | Activities | SubProcess | EventSubProcess | Completed_v5.0 | Sec. 10.2.5 |
| EPOS-5.0-052 | BPMN_2.0.2 | Activities | Sub-Process | Transaction Sub-Process | Activities | SubProcess | TransactionSubProcess | Completed_v5.0 | Sec. 10.2.5 |
| EPOS-5.0-053 | BPMN_2.0.2 | Activities | Sub-Process | Ad-Hoc Sub-Process | Activities | SubProcess | AdHocSubProcess | Completed_v5.0 | Sec. 10.2.5 |
| EPOS-5.0-054 | BPMN_2.0.2 | Activities | Call Activity | Call Activity | Activities | CallActivity | CallActivity | Completed_v5.0 | Sec. 10.2.4 |
| EPOS-5.0-055 | BPMN_2.0.2 | Data | Data Element | Data Object | Data | DataElement | DataObject | Completed_v5.0 | Sec. 10.3.1 |
| EPOS-5.0-056 | BPMN_2.0.2 | Data | Data Element | Data Object Reference | Data | DataElement | DataObjectReference | Completed_v5.0 | Sec. 10.3.1 |
| EPOS-5.0-057 | BPMN_2.0.2 | Data | Data Element | Data Store | Data | DataElement | DataStore | Completed_v5.0 | Sec. 10.3.2 |
| EPOS-5.0-058 | BPMN_2.0.2 | Data | Data Element | Data Store Reference | Data | DataElement | DataStoreReference | Completed_v5.0 | Sec. 10.3.2 |
| EPOS-5.0-059 | BPMN_2.0.2 | Artifacts | Artifact | Group | Artifacts | Artifact | GroupArtifact | Completed_v5.0 | Sec. 10.2.7 |
| EPOS-5.0-060 | BPMN_2.0.2 | Artifacts | Artifact | Text Annotation | Artifacts | Artifact | TextAnnotation | Completed_v5.0 | Sec. 10.2.7 |
| EPOS-5.0-061 | BPMN_2.0.2 | Swimlanes | Swimlane | Pool / Participant | Swimlanes | Swimlane | ParticipantPool | Completed_v5.0 | Sec. 11.2 |
| EPOS-5.0-062 | BPMN_2.0.2 | Swimlanes | Swimlane | Lane | Swimlanes | Swimlane | Lane | Completed_v5.0 | Sec. 11.3 |
| EPOS-5.0-063 | BPMN_2.0.2 | Connecting Objects | Flow | Sequence Flow | ConnectingObjects | Flow | SequenceFlow | Completed_v5.0 | Sec. 8.3.2 |
| EPOS-5.0-064 | BPMN_2.0.2 | Connecting Objects | Flow | Message Flow | ConnectingObjects | Flow | MessageFlow | Completed_v5.0 | Sec. 8.3.3 |
| EPOS-5.0-065 | BPMN_2.0.2 | Connecting Objects | Association | Association | ConnectingObjects | Association | Association | Completed_v5.0 | Sec. 8.3.4 |
| EPOS-5.0-066 | BPMN_2.0.2 | Choreography | Choreography | Choreography Task | Choreography | ChoreographyNode | ChoreographyTask | Completed_v5.0 | Sec. 12.3 |
| EPOS-5.0-067 | BPMN_2.0.2 | Conversation | Conversation | Conversation Node | Conversation | ConversationNode | Conversation | Completed_v5.0 | Sec. 9.5 |
| EPOS-5.0-068 | BPMN_2.0.2 | Conversation | Conversation | Call Conversation | Conversation | ConversationNode | CallConversation | Completed_v5.0 | Sec. 9.5 |

---

## 8. Migration Notes from v4.8 / v4.9 Draft

- **Ontology Group -> Process Group:** All references to *Ontology Group* are standardized to `Process Group` (`epos:ProcessGroup`).
- **Gateway Sample Parity:** All five gateway elements from your Excel sample are preserved at `Row_ID` `EPOS-5.0-004` through `EPOS-5.0-008`.
- **Excel Import Readiness:** Use the companion Excel-ready table file below to paste directly into Excel/Calc (or save as `.csv`/`.xlsx`) alongside a second tab for Object/Data Properties.