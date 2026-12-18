# Semantic Mapping — Enterprise Process Ontology Studio (EPOS) `v4.5`

Code-verified reference mapping project structures, ontology groups, processes, BPMN 2.0 elements, and flows in `enterprise-process-ontology-studio-v4.5.html` (`v4.5`) to their generated W3C **OWL / RDF** classes, object properties, and individual IRIs in `generateOntologyGraphs()` and `buildKnowledgeGraphData()`.

---

## 1. Ontology Header, Core Classes & Object Properties

- **Ontology Individual:** `<baseIriWithoutTrailingSlash>` (e.g., `http://example.org/eka/process`) typed as `owl:Ontology` with `rdfs:label` `"<projectName> Ontology"`.
- **Core Classes (`owl:Class`):**
  - `ex:Project`
  - `ex:Group`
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
- **Domain Classes:** Each entry in `state.domainClasses` is emitted as `ex:<ToIriToken(className)>` (`owl:Class`) with `rdfs:label`.
- **Declared Object Properties (`owl:ObjectProperty`):**
  - `ex:hasGroup` (`rdfs:domain ex:Project`, `rdfs:range ex:Group`)
  - `ex:containsProcess` (`rdfs:domain ex:Group`, `rdfs:range ex:Process`)
  - `ex:hasProcess` (`rdfs:domain ex:Project`, `rdfs:range ex:Process`)
  - `ex:hasElement` (`rdfs:domain ex:Process`, `rdfs:range owl:Thing`)
  - `ex:callsProcess` (`rdfs:domain ex:CallActivity`, `rdfs:range ex:Process`)
  - `ex:includesLane` (`rdfs:domain ex:Participant`, `rdfs:range ex:Lane`)
  - `ex:isAssignedTo` (`rdfs:domain ex:Activity`, `rdfs:range ex:Lane`)

---

## 2. Project, Ontology Group & Process → RDF / OWL & IRI Mapping

| Construct | Individual IRI Pattern | `rdf:type` (`owl:NamedIndividual`) | Key Structural & Semantic Predicates |
| :--- | :--- | :--- | :--- |
| **Project** (`state.projectName`) | `<baseIri><ProjectToken>` (e.g., `http://example.org/eka/process#GlobalOrderFulfillment`) | `ex:Project` | `rdfs:label`, optional `ex:hasGroup <GroupIri>...`, optional `ex:hasProcess <ProcessIri>...` |
| **Ontology Group** (`state.ontologyGroups`) | `<baseIri>Group_<GroupToken>[_<Suffix>]` (e.g., `http://example.org/eka/process#Group_CoreValueStreams`) | `ex:Group` | `rdfs:label`, optional `ex:containsProcess <ProcessIri>...` for non-isolated processes in the group |
| **Process** (`<bpmn:process>` / diagram) | `<baseIri>Process_<ProcessToken>` (e.g., `http://example.org/eka/process#Process_OrderToCashOrchestration`) | `ex:Process` | `rdfs:label`, `ex:hasElement <ElementIri>...` (emitted in Turtle per diagram in `generateOntologyGraphs()`) |

---

## 3. BPMN Elements & Flows → RDF / OWL & IRI Mapping

In `v4.5`, `computeElementIri(diag, bo)` resolves element IRIs as follows:

- **Custom IRI Override:** If `ann.customIri` is set, it is returned directly.
- **Scope Token (`<ScopeToken>`):**
  - When `ann.scope === 'global'`: `'Global'`
  - Otherwise (`scope !== 'global'`): `toIriToken(diag.name, 'Process')`
- **Kind Token (`<KindToken>`):** `toIriToken((bo.$type || 'Element').replace('bpmn:', ''), 'Element')`
- **Name Token (`<NameToken>`):** `toIriToken(bo.name || bo.id || 'Node', bo.id || 'Node')`
- **Default Individual IRI:** `<baseIri><ScopeToken>_<KindToken>_<NameToken>`

| BPMN Element / Flow Type | Individual IRI Pattern (`computeElementIri`) | `rdf:type` (`owl:NamedIndividual`) | Key Predicates Emitted |
| :--- | :--- | :--- | :--- |
| **SubProcess** (`bpmn:SubProcess`) | `<baseIri><ScopeToken>_SubProcess_<NameToken>` | `ex:SubProcess` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` custom properties |
| **Call Activity** (`bpmn:CallActivity`) | `<baseIri><ScopeToken>_CallActivity_<NameToken>` | `ex:CallActivity` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:callsProcess <calledProcessIri>`, optional `ex:<propKey>` |
| **Participant / Pool** (`bpmn:Participant`) | `<baseIri><ScopeToken>_Participant_<NameToken>` | `ex:Participant` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:includesLane <LaneIri>...`, optional `ex:<propKey>` |
| **Lane** (`bpmn:Lane`) | `<baseIri><ScopeToken>_Lane_<NameToken>` | `ex:Lane` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **CamelCase Tasks** (`*Task`: `userTask`, `serviceTask`, `businessRuleTask`, `scriptTask`, `sendTask`, `receiveTask`, `manualTask`) | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `ex:Activity` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Plain Task** (`bpmn:task`) | `<baseIri><ScopeToken>_Task_<NameToken>` | `ex:FlowNode` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Events** (`*Event`: `startEvent`, `intermediateCatchEvent`, `intermediateThrowEvent`, `boundaryEvent`, `endEvent`) | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `ex:Event` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Gateways** (`*Gateway`: `exclusiveGateway`, `parallelGateway`, `inclusiveGateway`, `eventBasedGateway`, `complexGateway`) | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `ex:Gateway` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Data References** (`dataObjectReference`, `dataStoreReference`) | `<baseIri><ScopeToken>_<KindToken>_<NameToken>` | `ex:FlowNode` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` |
| **Sequence Flow** (`bpmn:sequenceFlow`) | `<baseIri><ScopeToken>_SequenceFlow_<NameToken>` | `ex:SequenceFlow` (plus `ex:<DomainClass>` if assigned) | `rdfs:label`, optional `rdfs:comment`, optional `ex:<propKey>` *(Interactive SVG Knowledge Graph also renders `ex:next` edges when `showSequenceFlows` is enabled)* |

---

## 4. Implementation Details in `v4.5`

- **Process IRI Pattern:** `computeProcessIri(processName)` generates `<baseIri>Process_<ToIriToken(processName, 'Process')>` (e.g., `http://example.org/eka/process#Process_OrderToCashOrchestration`).
- **Scope Token Convention:** Process-scoped elements use `<ScopeToken> = toIriToken(diag.name, 'Process')` and global-scoped elements (`scope === 'global'`) use `'Global'`, producing `<baseIri>Global_<KindToken>_<NameToken>` unless `customIri` is set.
- **Custom Properties Parity:** In `generateOntologyGraphs()`, custom properties emit `ex:<toIriToken(cp.key, 'prop')> "<value>"` in both Turtle (`.ttl`) and RDF/XML (`.rdf`) outputs.
- **Plain `bpmn:task` Class Check:** `localName.endsWith('Task')` assigns `ex:Activity` to camelCase task types, while plain lowercase `task` falls through to `ex:FlowNode`.
- **Lane Assignment (`ex:isAssignedTo`):** `ex:isAssignedTo` (`rdfs:domain ex:Activity`, `rdfs:range ex:Lane`) is declared in the ontology schema and `ex:includesLane` is emitted on `Participant` individuals when lanes are present in the diagram, while `ex:isAssignedTo` triples are not currently emitted from `<bpmn:flowNodeRef>`.