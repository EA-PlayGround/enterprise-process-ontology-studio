# Semantic Mapping — Enterprise Process Ontology Studio (EPOS) `v4.4`

Complete code-verified reference mapping hierarchical structures, BPMN 2.0 element types, and flows in `enterprise_process_ontology_studio.html` (`v4.4`) to their generated W3C **OWL / RDF** classes, object properties, and individual IRIs.

---

## 1. Ontology Header, Core Classes & Object Properties

- **Ontology Individual:** `<baseIriWithoutTrailingSlash>` (e.g., `http://example.org/eka/process`) typed as `owl:Ontology` with `rdfs:label` `"<projectName> Ontology"`.
- **Core Classes (`owl:Class`):**
  - `ex:Project`
  - `ex:Process`
  - `ex:Activity`
  - `ex:SubProcess` (`rdfs:subClassOf ex:Activity`)
  - `ex:CallActivity` (`rdfs:subClassOf ex:Activity`)
  - `ex:Participant`
  - `ex:Lane`
  - `ex:Event`
  - `ex:Gateway`
  - `ex:FlowNode`
  - `ex:SequenceFlow`
- **Domain Classes:** Any entry in `state.domainClasses` is emitted as `ex:<ToIriToken(className)>` (`owl:Class`) with `rdfs:label`.
- **Declared Object Properties (`owl:ObjectProperty`):**
  - `ex:hasProcess` (`rdfs:domain ex:Project`, `rdfs:range ex:Process`)
  - `ex:hasElement` (`rdfs:domain ex:Process`, `rdfs:range owl:Thing`)
  - `ex:callsProcess` (`rdfs:domain ex:CallActivity`, `rdfs:range ex:Process`)
  - `ex:includesLane` (`rdfs:domain ex:Participant`, `rdfs:range ex:Lane`)
  - `ex:isAssignedTo` (`rdfs:domain ex:Activity`, `rdfs:range ex:Lane`)

---

## 2. Hierarchical & Structural Elements → RDF / OWL & IRI Mapping

| Hierarchical / Structural Construct | Individual IRI Pattern | `rdf:type` (`owl:NamedIndividual`) | Key Structural & Semantic Predicates |
| :--- | :--- | :--- | :--- |
| **Project** (`state.projectName`) | `<baseIri><ProjectToken>` (e.g., `http://example.org/eka/process#GlobalOrderFulfillment`) | `ex:Project` | `rdfs:label`, `ex:hasProcess <ProcessIri>...` |
| **Process** (`<bpmn:process>`) | `<baseIri><ProcessToken>_Process` (e.g., `http://example.org/eka/process#OrderToCashOrchestration_Process`) | `ex:Process` | `rdfs:label`, `ex:hasElement <ElementIri>...` (emitted in Turtle per diagram in `generateOntologyGraphs()`) |
| **SubProcess** (`bpmn:SubProcess`) | `<baseIri><ScopeToken>_SubProcess_<LocalNameToken>` (unless `customIri` is set) | `ex:SubProcess` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` custom properties |
| **Participant / Pool** (`bpmn:Participant`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:Participant` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, `ex:includesLane <LaneIri>...` (when lanes exist in that diagram), optional `ex:<propKey>` |
| **Lane** (`bpmn:Lane`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:Lane` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |

---

## 3. BPMN Elements & Flows → RDF / OWL & IRI Mapping

All non-process BPMN elements below follow the same `<ScopeToken>` resolution rule:

- **Process scope (`scope !== 'global'`):** `<ScopeToken>` = `toIriToken(diagram.name, 'Process')`
- **Global scope (`scope === 'global'`):** `<ScopeToken>` = `toIriToken(state.projectName, 'Project')`
- **Override:** If `ann.customIri` is present, it takes precedence; `<LocalNameToken>` = `toIriToken(bo.name || bo.id, bo.id)`.

| BPMN Element / Flow Type | Individual IRI Pattern | `rdf:type` (`owl:NamedIndividual`) | Key Predicates Emitted |
| :--- | :--- | :--- | :--- |
| **Call Activity** (`bpmn:CallActivity`) | When `ann.calledProcessIri` is set: `<baseIri><ScopeToken>_Call_<LocalNameToken>`; otherwise `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:CallActivity` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, `ex:callsProcess <calledProcessIri>`, optional `ex:<propKey>` |
| **Tasks** (`*Task`: `task`, `userTask`, `serviceTask`, `businessRuleTask`, `scriptTask`, `sendTask`, `receiveTask`, `manualTask`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:Activity` (plus `ex:<DomainClass>` if assigned; note lowercase `task` falls through to `ex:FlowNode` in `generateOntologyGraphs()`) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Events** (`*Event`: `startEvent`, `intermediateCatchEvent`, `intermediateThrowEvent`, `boundaryEvent`, `endEvent`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:Event` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Gateways** (`*Gateway`: `exclusiveGateway`, `parallelGateway`, `inclusiveGateway`, `eventBasedGateway`, `complexGateway`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:Gateway` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Data References** (`dataObjectReference`, `dataStoreReference`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:FlowNode` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Sequence Flow** (`bpmn:sequenceFlow`) | `<baseIri><ScopeToken>_<LocalNameToken>` | `ex:SequenceFlow` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` *(Note: in the interactive SVG Knowledge Graph, `ex:next` edges are also drawn when `showSequenceFlows` is enabled)* |

---

## 4. Notable Implementation Nuances in `v4.4` Code

- **Property Name Casing & Format Parity:** In `generateOntologyGraphs()`, custom properties emit `ex:${toIriToken(cp.key, 'prop')}`—for example, `invocationMode` in the sample becomes `ex:InvocationMode` in Turtle (`GlobalOrderFulfillment.ttl`), whereas the RDF/XML (`.rdf`) export branch does not currently serialize custom properties.
- **Plain `bpmn:task` Class Check:** `localName.endsWith('Task')` matches camelCase subtypes (`userTask`, `serviceTask`, `businessRuleTask`, `scriptTask`, `sendTask`, `receiveTask`, `manualTask`) as `ex:Activity`, while plain lowercase `task` falls back to `ex:FlowNode` (as seen on `GlobalOrderFulfillment_ValidateCustomerCredit` and `GlobalOrderFulfillment_ApplyJurisdictionTaxRule`).
- **Lane Assignment (`ex:isAssignedTo`):** Although `ex:isAssignedTo` (`rdfs:domain ex:Activity`, `rdfs:range ex:Lane`) is declared in the ontology schema and `ex:includesLane` is emitted on `Participant` individuals (when lanes precede or are collected), `generateOntologyGraphs()` does not currently emit `ex:isAssignedTo` triples from `<bpmn:flowNodeRef>` elements.
- **Nested Subprocess Containment:** `bpmn:subProcess` elements are emitted as `ex:SubProcess` individuals linked to the diagram's `ex:Process` via `ex:hasElement` rather than nested parent-child containment triples.