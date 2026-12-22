# EPOS v5.1 Semantic Mapping Specification (BPMN 2.0.2 to OWL Ontology)

- **Version:** v5.1 (superseding v5.0; targeted `calledElement` / `calledProcessId` semantic fix)
- **Normative Source:** OMG *Business Process Model and Notation (BPMN) Version 2.0.2*
- **Tool-Specific Anchors (Rows 1–3):** `Project Umbrella`, `Process Group` (renamed from *Ontology Group*), `Process`
- **Target Ontology Pattern:** 3-level OWL Class Hierarchy (`OWL_Class_L1`, `OWL_Class_L2`, `OWL_Class_L3`) + Object/Data Properties

---

## 1. Executive Summary & Scope

This specification defines the complete semantic mapping from **BPMN 2.0.2** into the **EPOS OWL ontology** for **v5.1**, building on the frozen v5.0 baseline with a targeted fix for **`CallActivity` (`calledElement` / `calledProcessId`)** semantics. It establishes:

1. **Tool-Specific Top-Level Anchors:** `Project Umbrella`, `Process Group`, and `Process` mapped into `OWL_Class_L1` to preserve repository, portfolio, and governance context outside strict BPMN interchange.
2. **Complete BPMN 2.0.2 Class Hierarchy:** A 3-level BPMN taxonomy (`BPMN_Category`, `BPMN_Type`, `BPMN_Element`) mapped deterministically onto the 3-level OWL class hierarchy (`OWL_Class_L1`, `OWL_Class_L2`, `OWL_Class_L3`), generalizing the gateway sample breakdown across Events, Activities, Gateways, Data, Artifacts, Swimlanes, Connecting Objects, and Choreography/Conversation constructs.
3. **Semantic Object & Data Properties:** Domain/range-constrained OWL properties derived from BPMN 2.0.2 metamodel semantics, including the **v5.1 fix** ensuring `epos:calledElementRef` (`CallActivity.calledElement`) and `epos:calledProcessId` stay semantically aligned between BPMN 2.0 XML and exported OWL 2 / RDF graphs.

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
| `Mapping_Status` | `Normative_Sample`, `Completed_v5.0`, `Tool_Specific` | Auditability tag for v5.0/v5.1 review |
| `BPMN_2_0_2_Ref` | Section / metamodel reference | Traceability to BPMN 2.0.2 specification |

### 2.2 IRI & Naming Rules

- **Namespaces:**
  - `epos:` — EPOS core & tool-specific ontology (`https://w3id.org/epos/ontology/v5#`)
  - `bpmn:` — BPMN 2.0.2 semantic alignment terms (`https://w3id.org/epos/bpmn202#`)
- **Class IRIs:** `UpperCamelCase` singular nouns (`epos:ExclusiveGateway`, `epos:UserTask`).
- **Object Property IRIs:** `camelCase` verb/preposition phrases (`epos:hasSequenceFlowTarget`, `epos:assignedToLane`, `epos:calledElementRef`).
- **Data Property IRIs:** `camelCase` attribute phrases (`epos:bpmnId`, `epos:isExecutable`, `epos:conditionExpression`, `epos:calledProcessId`).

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

The full row-by-row table is unchanged from v5.0 in `epos_v5_0_excel_ready_mapping_matrix.md`. Below is the structural coverage:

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
| `epos:calledElementRef` | `epos:CallActivity` | `epos:CallableElement` | Functional | `CallActivity.calledElement` **(v5.1 fix: aligned with `calledProcessId` for cross-process resolution)** |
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
| `epos:calledProcessId` | `epos:CallActivity` | `xsd:string` | Yes | **v5.1:** Normalized identifier referencing the target `BpmnProcess` / `CallableElement` invoked by `CallActivity.calledElement` |

---

## 7. Revision Notes (`v5.0` → `v5.1`)

- **`calledProcessId` & `calledElement` Semantic Fix:** Standardized how `CallActivity` references are serialized and resolved so that `epos:calledElementRef` (object property, `OP-026`) and `epos:calledProcessId` (data property, `DP-027`) remain consistent across BPMN 2.0 XML and exported OWL 2 / RDF (Turtle & RDF/XML).
- **Unchanged Artifacts:** The 68-row 3-level class mapping matrix (`epos_v5_0_excel_ready_mapping_matrix.md`) requires no structural changes for `v5.1`.