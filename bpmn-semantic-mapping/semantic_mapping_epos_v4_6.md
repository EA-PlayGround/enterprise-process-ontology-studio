# Enterprise Process Ontology Studio (EPOS) — Semantic Mapping Specification (v4.6)

This document defines the normative BPMN 2.0 to OWL/RDF semantic mapping implemented in **Enterprise Process Ontology Studio v4.6** (`enterprise_process_ontology_studio_v4-6.html`).

---

## 1. Core Ontology Classes

All core classes are declared under the project base IRI (`ex:`, defaulting to `http://example.org/eka/process#`):

| OWL Class | Parent Class | Description |
| :--- | :--- | :--- |
| `ex:Project` | `owl:Thing` | Root project umbrella container (`BPMN:PROJECT`). |
| `ex:Group` | `owl:Thing` | Logical namespace/group containing one or more processes. |
| `ex:Process` | `owl:Thing` | A BPMN 2.0 process diagram. |
| `ex:Activity` | `owl:Thing` | Generic executable or abstract BPMN activity/task. |
| `ex:SubProcess` | `ex:Activity` | Embedded BPMN SubProcess with expand/collapse state. |
| `ex:CallActivity` | `ex:Activity` | CallActivity invoking another process via `ex:callsProcess`. |
| `ex:Participant` | `owl:Thing` | BPMN Pool / Participant. |
| `ex:Lane` | `owl:Thing` | Swimlane within a Participant. |
| `ex:Event` | `owl:Thing` | Start, intermediate, boundary, or end event. |
| `ex:Gateway` | `owl:Thing` | Exclusive, parallel, inclusive, event-based, or complex gateway. |
| `ex:FlowNode` | `owl:Thing` | General BPMN flow node or artifact base class. |
| `ex:SequenceFlow` | `owl:Thing` | Directed sequence flow connecting flow nodes. |
| `ex:TextAnnotation` | `ex:FlowNode` | BPMN Text Annotation whose text content maps to `rdfs:label` while its IRI is derived from its BPMN ID. |

---

## 2. Core Object Properties

| Property | Domain | Range | Description |
| :--- | :--- | :--- | :--- |
| `ex:hasGroup` | `ex:Project` | `ex:Group` | Links the project umbrella to an Ontology Group. |
| `ex:containsProcess` | `ex:Group` | `ex:Process` | Links an Ontology Group to its member processes. |
| `ex:hasProcess` | `ex:Project` | `ex:Process` | Links the project umbrella to a BPMN process. |
| `ex:hasElement` | `ex:Process` | `owl:Thing` | Links a process to its constituent BPMN elements. |
| `ex:callsProcess` | `ex:CallActivity` | `ex:Process` | Links a Call Activity to the target process it invokes. |
| `ex:includesLane` | `ex:Participant` | `ex:Lane` | Links a Participant pool to its child lanes. |
| `ex:isAssignedTo` | `ex:Activity` | `ex:Lane` | Links an activity to its responsible swimlane. |

---

## 3. Element-to-OWL/RDF Mapping Table

The standard IRI pattern for elements is:

```text
<baseIri><ScopeToken>_<KindToken>_<NameToken>
```

where `<ScopeToken>` is either `Global` (when scope is set to **Ontology Global**) or the sanitized active process name (when scope is **Process Specific**).

| BPMN 2.0 Element | OWL Class (`rdf:type`) | IRI Pattern | `rdfs:label` Source |
| :--- | :--- | :--- | :--- |
| **Project Umbrella** | `ex:Project` | `<baseIri><ProjectName>` | Project name input |
| **Ontology Group** | `ex:Group` | `<baseIri>Group_<GroupName>[_<suffix>]` | Group name |
| **Process** | `ex:Process` | `<baseIri>Process_<ProcessName>` | Process name |
| **Task / UserTask / ServiceTask / etc.** | `ex:Activity` | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `name` attribute (fallback: `id`) |
| **SubProcess** | `ex:SubProcess` | `<baseIri><ScopeToken>_SubProcess_<NameToken>` | `name` attribute (fallback: `id`) |
| **CallActivity** | `ex:CallActivity` | `<baseIri><ScopeToken>_CallActivity_<NameToken>` | `name` attribute (fallback: `id`) |
| **Event (Start/Intermediate/Boundary/End)** | `ex:Event` | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `name` attribute (fallback: `id`) |
| **Gateway (XOR/AND/OR/etc.)** | `ex:Gateway` | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `name` attribute (fallback: `id`) |
| **SequenceFlow** | `ex:SequenceFlow` | `<baseIri><ScopeToken>_SequenceFlow_<NameToken>` | `name` attribute (fallback: `id`) |
| **Text Annotation** (`bpmn:textAnnotation`) | `ex:TextAnnotation` | `<baseIri><ScopeToken>_TextAnnotation_<id>` | `<bpmn:text>` content (fallback: `name` or `id`) |

> **Note on `bpmn:TextAnnotation`:** Because annotation text can be long or contain arbitrary prose, `computeElementIri()` **always** uses the generated BPMN element ID (e.g., `TextAnnotation_07d5boc`) as `<NameToken>`. The human-readable `<bpmn:text>` content is synchronized to **Label & `rdfs:label`** across the Inspector, Active Diagram Elements list, Ontology Model Tree, Knowledge Graph, and OWL/RDF exports.

---

## 4. Hard IRI Uniqueness Validation (v4.6)

Starting in **v4.6**, EPOS enforces strict real-time IRI uniqueness across both label edits and scope changes:

1. **Duplicate Detection (`findIriConflict`)**: Whenever a user modifies an element's label or switches its scope between *Process Specific* and *Ontology Global*, the studio computes the candidate IRI `<ScopeToken>_<KindToken>_<NameToken>` and checks it against all other elements in the active diagram.
2. **Global Scope Cross-Diagram Check**: When the target scope is `global`, uniqueness is verified across **all** process diagrams in the project.
3. **Hard Blocking & Reversion**: If a conflict is detected (e.g., renaming `Flow_2` to `Flow_3` when `Flow_3` already exists), the change is **blocked**, the `#iri-conflict-modal` warning dialog displays the conflicting element metadata and duplicate IRI, and the input reverts to the previous valid value.
4. **Exemption for `TextAnnotation`**: Because `TextAnnotation` IRIs are always derived from their unique BPMN IDs, editing annotation text updates `rdfs:label` directly without triggering name-based IRI collisions.