# Enterprise Process Ontology Studio v4.8 — Semantic Mapping Specification

This document defines how **BPMN 2.0** elements modeled in **Enterprise Process Ontology Studio v4.8 (`v4_8`)** map to **OWL / RDF** classes, properties, and IRIs. It preserves all normative mappings from **`v4.7`** and earlier releases while adding the **`v4.8` Context Layer**, **Default Flow Handling**, and **Graph Visualization** semantics.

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

| BPMN 2.0 Type / Condition | Mapped OWL Class | Superclass | Version Introduced |
| :--- | :--- | :--- | :--- |
| Project Umbrella | `ex:Project` | — | `v3.0` |
| Ontology Group | `ex:Group` | — | `v4.5` |
| `bpmn:Process` | `ex:Process` | — | `v4.0` |
| `bpmn:Task` (and subtypes where `isForCompensation` is false/unset) | `ex:Activity` | — | `v4.0` |
| `bpmn:*Task` with **`isForCompensation="true"`** | **`ex:CompensationTask`** | `ex:Activity` | `v4.7` |
| `bpmn:SubProcess` | `ex:SubProcess` | `ex:Activity` | `v4.2` |
| `bpmn:CallActivity` | `ex:CallActivity` | `ex:Activity` | `v4.2` |
| `bpmn:StartEvent`, `bpmn:IntermediateCatchEvent`, `bpmn:IntermediateThrowEvent`, `bpmn:BoundaryEvent`, `bpmn:EndEvent` | `ex:Event` | — | `v4.0` |
| `bpmn:BoundaryEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationBoundaryEvent`** | `ex:CompensationEvent` (`ex:Event`) | `v4.7` |
| `bpmn:IntermediateThrowEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationThrowEvent`** | `ex:CompensationEvent` (`ex:Event`) | `v4.7` |
| `bpmn:EndEvent` with `bpmn:CompensateEventDefinition` | **`ex:CompensationEndEvent`** | `ex:CompensationEvent` (`ex:Event`) | `v4.7` |
| `bpmn:*Gateway` | `ex:Gateway` | — | `v4.0` |
| `bpmn:TextAnnotation` | `ex:TextAnnotation` | `ex:FlowNode` | `v4.6` |
| `bpmn:SequenceFlow` | `ex:SequenceFlow` | — | `v4.0` |
| `bpmn:SequenceFlow` (marked as `default` on Gateway/Activity) | **`ex:DefaultFlow`** *(or flagged via `ex:isDefaultFlow`)* | `ex:SequenceFlow` | **`v4.8`** |
| `bpmn:Participant` | `ex:Participant` | — | `v4.1` |
| `bpmn:Lane` | `ex:Lane` | — | `v4.1` |
| Any other flow node | `ex:FlowNode` | — | `v4.0` |

---

## 4. Object & Datatype Properties

### Hierarchy & Structure (Historical `v4.0`–`v4.6`)
* `ex:hasGroup` (`ex:Project` → `ex:Group`)
* `ex:containsProcess` (`ex:Group` → `ex:Process`)
* `ex:hasProcess` (`ex:Project` → `ex:Process`)
* `ex:hasElement` (`ex:Process` → Element IRI)
* `ex:callsProcess` (`ex:CallActivity` → `ex:Process`)
* `ex:includesLane` (`ex:Participant` → `ex:Lane`)
* `ex:isAssignedTo` (`ex:FlowNode` → `ex:Lane`)

### Compensation Semantics (`v4.7`)
| Property | Type | Domain | Range | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ex:hasCompensationHandler` | `owl:ObjectProperty` | `ex:Activity` | `ex:CompensationTask` | Links an activity to its reversal/undo handler task. |
| `ex:compensatesActivity` | `owl:ObjectProperty` | `ex:CompensationTask` | `ex:Activity` | Inverse semantic role for a compensation handler task. |
| `ex:triggersCompensation` | `owl:ObjectProperty` | `ex:CompensationEvent` | `ex:Activity` | Indicates that a compensation boundary, throw, or end event triggers compensation. |
| `ex:isForCompensation` | `owl:DatatypeProperty` | `ex:Activity` | `xsd:boolean` | Emitted as `"true"^^xsd:boolean` for tasks with `isForCompensation="true"`. |

### Default Flow Handling Semantics (**New in `v4.8`**)
| Property | Type | Domain | Range | Description |
| :--- | :--- | :--- | :--- | :--- |
| `ex:hasDefaultFlow` | `owl:ObjectProperty` | `ex:Gateway` / `ex:Activity` | `ex:SequenceFlow` | Links a gateway or activity to its designated fallback `default` sequence flow. |
| `ex:isDefaultFlow` | `owl:DatatypeProperty` | `ex:SequenceFlow` | `xsd:boolean` | Emitted as `"true"^^xsd:boolean` when a sequence flow acts as the default branch. |

---

## 5. New `v4.8` Context Layer & Graph Exploration Architecture

In `v4.8`, semantic nodes are surfaced not only in Turtle/RDF-XML exports but also inside the **interactive Graph Visual**, where every node resolves with explicit contextual metadata:

$$\text{Semantic Node} = \langle \text{Entity}, \text{Scope}, \text{Verification State} \rangle$$

* **Entity:** The core BPMN-to-OWL concept (`ex:Activity`, `ex:CompensationTask`, `ex:Gateway`, `ex:SequenceFlow`, etc.).
* **Scope:** Process-scoped vs. Global project-scoped IRI boundary (`v4_8`, backward-compatible with `v4.6`/`v4.7`).
* **Verification State:** Tracks active validation status (e.g., unique IRI vs. `iri-conflict-peer`) and default-flow attachment.

---

## 6. Sample Turtle Output (Travel Booking Compensation)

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