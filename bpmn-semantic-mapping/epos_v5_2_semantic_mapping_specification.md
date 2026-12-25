# Enterprise Process Ontology Studio (EPOS) `v5.2` — Semantic Mapping Specification

- **Document Version:** `5.2` (Revised from `epos_v5_1_semantic_mapping_specification.md` after archive validation)
- **Target Studio Release:** `enterprise_process_ontology_studio_v5_2.html` (`STUDIO_VERSION = '5.2'`)
- **Namespaces:**
  - `epos:` = `https://w3id.org/epos/ontology/v5#` (default configurable Base Ontology IRI)
  - `bpmn202:` = `https://w3id.org/epos/bpmn202#`

---

## 1. Validation Summary (`v5.1` → `v5.2` Revisions)

Validating the `v5.1` specification against `enterprise_process_ontology_studio_v5_2.html` identified **four concrete gaps** requiring revision in `v5.2`:

1. **Global Element Hub Semantics Added:** `v5.1` did not specify `iriScope: "global"`, `epos:Global_<Key>` hub individuals, or multi-process linkage (`epos:referencesGlobalElement`, `epos:usedInProcess`, `epos:hasParticipantReference`, `epos:reuseCount`).
2. **Scoped IRI Computation Rules Added:** `v5.2` distinguishes **Process Specific** IRIs (`<base><ProcessId>_<Label>_<ElementId>`) from **Ontology Global** IRIs (`<base>Global_<GlobalKey>`).
3. **Project Persistence Schema Updated:** Saved `.proj.json` files now use clean `<project>.proj.json` filenames (dropping `.v5.1`) and include a top-level `globalElements` registry.
4. **Version Header Alignment:** Document metadata updated to `v5.2` while noting that the emitted ontology header retains `owl:versionInfo "5.1"` for schema continuity with `v5.1` consumers.

---

## 2. Core Mapping Architecture (`L1 / L2 / L3`)

Every model artifact maps to a typed `owl:NamedIndividual` (never bare `owl:Thing`):

| Layer | Examples | Role |
| :--- | :--- | :--- |
| **L1 (Top Domain)** | `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `Activities`, `Events`, `Gateways`, `Swimlanes`, `Data`, `Artifacts`, `ConnectingObjects` | Organizational & BPMN 2.0.2 family grouping |
| **L2 (Intermediate Category)** | `Task`, `SubProcess`, `CallActivity`, `StartEvent`, `IntermediateCatchEvent`, `IntermediateThrowEvent`, `BoundaryEvent`, `EndEvent`, `Gateway`, `Swimlane` | Structural BPMN 2.0.2 abstraction |
| **L3 (Concrete Class)** | `UserTask`, `ServiceTask`, `EmbeddedSubProcess`, `ExclusiveGateway`, `CompensationBoundaryEvent`, `ParticipantPool`, `Lane`, etc. | Concrete typed class assigned to individuals |

---

## 3. Process Composition & `CallActivity` Mapping

- **Native Attribute Priority:** `getCalledProcessRef(el)` reads `el.businessObject.calledElement` first and falls back to legacy `state.mappings[el.id].calledProcessId`.
- **OWL Mapping:** Emits `epos:calledElementRef` (`OP-026`) pointing from the `CallActivity` individual to the target `BpmnProcess` individual.
- **Cross-Group Advisory:** If the caller process and target process reside in different `ProcessGroup` containers, the inspector displays a governance advisory suggesting confirmation vs. async `MessageFlow`.

---

## 4. `v5.2` IRI Scoping & Global Element Hub Mapping

### 4.1 Scoped IRI Computation Rules

| Scope | Trigger | Computed IRI Pattern |
| :--- | :--- | :--- |
| **Process Specific (`LOCAL`)** | Default for new elements | `<baseIri><sanitize(processId)>_<sanitize(label)>_<sanitize(elementId)>` |
| **Ontology Global (`GLOBAL`)** | User selects **Ontology Global** in Inspector | `<baseIri>Global_<sanitize(globalKey || label || elementId)>` |

### 4.2 Global Hub Individual & Multi-Process Edges

For each entry in `state.globalElements`, `generateOntologySerializations()` computes cross-process usage across both the **active `bpmn-js` canvas** and the **stored XML of inactive processes** (`computeGlobalUsageMap()`), then emits:

```turtle
epos:Global_Customer a owl:NamedIndividual, epos:ParticipantPool ;
  epos:bpmnName "Customer" ;
  epos:iriScope "global" ;
  epos:reuseCount 2 ;
  epos:usedInProcess epos:proc_root ;
  epos:usedInProcess epos:proc_secondary ;
  epos:hasParticipantReference epos:Participant_Customer ;
  epos:hasParticipantReference epos:Participant_Secondary .

epos:proc_root epos:referencesGlobalElement epos:Global_Customer .
epos:proc_secondary epos:referencesGlobalElement epos:Global_Customer .
```

This dual-direction pattern enables both **top-down** (`Process → Global Hub`) and **bottom-up** (`Global Hub → Process`) SPARQL traversal and renders as a single shared green hub node in the SVG Knowledge Graph.

---

## 5. Project JSON Schema (`<project>.proj.json`)

```json
{
  "studioVersion": "5.2",
  "projectName": "CallCenter_Support",
  "baseIri": "https://w3id.org/epos/ontology/v5#",
  "processGroups": [],
  "domainClasses": [],
  "processes": [],
  "mappings": {},
  "globalElements": {}
}
```

- **Backward Compatibility:** Importers accept both `processes`/`processGroups` and legacy `diagrams`/`groups`/`ontologyGroups` schemas, and strip legacy `.v5.1` / `.vX.Y` suffixes from filenames on open/save.