# Enterprise Process Ontology Studio v4.7 — Semantic Mapping Specification

This document defines how **BPMN 2.0** elements modeled in **Enterprise Process Ontology Studio v4.7** map to **OWL / RDF** classes, properties, and IRIs.

---

## 1. Namespaces & Prefixes

```turtle
@prefix ex:   <http://example.org/eka/process#> .
@prefix owl:  <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .
```

---

## 2. IRI Generation Rule

Every BPMN element in an active process receives a deterministic semantic IRI:

```text
{baseIri}{SanitizedProcessName}_{OWLClassShort}_{SanitizedLabelOrId}
```

* **Example (Task):** `Task_BookHotel` (`Book hotel`) in `Travel Booking & Cancellation`  
  `http://example.org/eka/process#Travel_Booking_Cancellation_Activity_Book_hotel`
* **Example (Compensation Task):** `Task_CancelHotel` (`Cancel hotel`, `isForCompensation="true"`)  
  `http://example.org/eka/process#Travel_Booking_Cancellation_CompensationTask_Cancel_hotel`
* **Example (Compensation End Event):** `End_TravelCanceled` (`Travel canceled`)  
  `http://example.org/eka/process#Travel_Booking_Cancellation_CompensationEndEvent_Travel_canceled`

If two elements within the same process resolve to the same IRI, the **IRI Validator** flags a duplicate and highlights all peer elements using `iri-conflict-peer`.

---

## 3. BPMN 2.0 to OWL Class Mapping

| BPMN 2.0 Type / Condition | Mapped OWL Class | Superclass |
| :--- | :--- | :--- |
| Project Umbrella | `ex:Project` | — |
| Ontology Group | `ex:Group` | — |
| `bpmn:Process` | `ex:Process` | — |
| `bpmn:Task` (and subtypes where `isForCompensation` is false/unset) | `ex:Activity` | — |
| `bpmn:*Task` with **`isForCompensation="true"`** | **`ex:CompensationTask`** | `ex:Activity` |
| `bpmn:SubProcess` | `ex:SubProcess` | `ex:Activity` |
| `bpmn:CallActivity` | `ex:CallActivity` | `ex:Activity` |
| `bpmn:StartEvent`, `bpmn:IntermediateCatchEvent`, `bpmn:IntermediateThrowEvent`, `bpmn:BoundaryEvent`, `bpmn:EndEvent` | `ex:Event` | — |
| `bpmn:BoundaryEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationBoundaryEvent`** | `ex:CompensationEvent` (`ex:Event`) |
| `bpmn:IntermediateThrowEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationThrowEvent`** | `ex:CompensationEvent` (`ex:Event`) |
| `bpmn:EndEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationEndEvent`** | `ex:CompensationEvent` (`ex:Event`) |
| `bpmn:*Gateway` | `ex:Gateway` | — |
| `bpmn:TextAnnotation` | `ex:TextAnnotation` | — |
| `bpmn:SequenceFlow` | `ex:SequenceFlow` | — |
| `bpmn:Participant` | `ex:Participant` | — |
| `bpmn:Lane` | `ex:Lane` | — |
| Any other flow node | `ex:FlowNode` | — |

---

## 4. Object & Datatype Properties

### Hierarchy & Structure
* `ex:hasGroup` (`ex:Project` → `ex:Group`)
* `ex:containsProcess` (`ex:Group` → `ex:Process`)
* `ex:hasProcess` (`ex:Project` → `ex:Process`)
* `ex:hasElement` (`ex:Process` → Element IRI)
* `ex:callsProcess` (`ex:CallActivity` → `ex:Process`)

### Compensation Semantics (v4.7)
| Property | Type | Domain | Range | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ex:hasCompensationHandler` | `owl:ObjectProperty` | `ex:Activity` | `ex:CompensationTask` | Links an activity to its reversal/undo handler task. |
| `ex:compensatesActivity` | `owl:ObjectProperty` | `ex:CompensationTask` | `ex:Activity` | Inverse semantic role for a compensation handler task. |
| `ex:triggersCompensation` | `owl:ObjectProperty` | `ex:CompensationEvent` | `ex:Activity` | Indicates that a compensation boundary, throw, or end event triggers compensation. |
| `ex:isForCompensation` | `owl:DatatypeProperty` | `ex:Activity` | `xsd:boolean` | Emitted as `"true"^^xsd:boolean` for tasks with `isForCompensation="true"`. |

---

## 5. Sample Turtle Output (Travel Booking Compensation)

```turtle
<http://example.org/eka/process#Travel_Booking_Cancellation_CompensationTask_Cancel_hotel>
    a ex:CompensationTask ;
    rdfs:label "Cancel hotel" ;
    ex:isForCompensation "true"^^xsd:boolean .

<http://example.org/eka/process#Travel_Booking_Cancellation_CompensationTask_Cancel_flight>
    a ex:CompensationTask ;
    rdfs:label "Cancel flight" ;
    ex:isForCompensation "true"^^xsd:boolean .

<http://example.org/eka/process#Travel_Booking_Cancellation_CompensationEndEvent_Travel_canceled>
    a ex:CompensationEndEvent ;
    rdfs:label "Travel canceled" .
```

---

Last updated at 2026-12-20