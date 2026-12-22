# Enterprise Process Ontology Studio — EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

[![Version](https://img.shields.io/badge/version-v5.0-0284c7)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v5_0)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-f59e0b.svg)](https://www.omg.org/spec/BPMN/20100524/MODEL)
[![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

![epos-cover](img/EPOS-cover.jpeg)

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio (by Yasen) `v5.0`** (`enterprise_process_ontology_studio_v5.0.html`) is a zero-backend, single-file workbench built on [`bpmn-js v17.11.1`](https://github.com/bpmn-io/bpmn-js) that unifies **OMG BPMN 2.0** process modeling, **OWL 2 / RDF** serialization (Turtle & RDF/XML), hierarchy-aware semantic inspection, and interactive SVG knowledge-graph exploration.

---

## Quick Access & Downloads

| Channel | Description | Link |
| :--- | :--- | :--- |
| **Release `v5.0`** | Frozen single-file OWL 2 / RDF & BPMN 2.0 studio (`enterprise_process_ontology_studio_v5.0.html`) | [**GitHub Releases**](https://github.com/EA-PlayGround/process_modeling/releases) |
| **Offline Download** | Self-contained HTML builds and release archives on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **Docs & Freeze Artifacts** | Release notes, dev log, audit, and training guide | [**`RELEASE_NOTES_v5.0.md`**](RELEASE_NOTES_v5.0.md) · [**`epos_v5_0_development_log.md`**](epos_v5_0_development_log.md) · [**`epos_v5_0_release_audit.md`**](epos_v5_0_release_audit.md) · [**`USER_GUIDE_v5.0.md`**](USER_GUIDE_v5.0.md) |
| **License & Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) |

---

## Dual-Architecture Mapping: EKA & SKDL

EPOS `v5.0` is designed to bridge operational process models into two complementary enterprise knowledge architectures:

| Architectural Lens | Primary Role | How EPOS `v5.0` Maps to It |
| :--- | :--- | :--- |
| **EKA (Enterprise Knowledge Architecture)** | Organizational semantics, governance umbrellas, domain taxonomies, and cross-system traceability | Maps `ProjectUmbrella`, `ProcessGroup`, `BpmnProcess`, `LaneSet`/`Lane`, and 3-level `L1/L2/L3` OWL classes with `OP-001`–`OP-032` object properties and `DP-001`–`DP-026` data properties into Turtle/RDF/XML graphs. |
| **SKDL (Semantic Knowledge & Decision / Execution Layer)** | Machine-consumable process contracts, composition boundaries, rollback/compensation semantics, and graph querying | Preserves BPMN 2.0 XML round-tripping, `CallActivity` (`epos:calledElementRef`), sub-process nesting, boundary/compensation events, and typed individuals (guarded against `owl:Thing` collapse) for downstream reasoning, RAG/KG grounding, and orchestration. |

### How the Two Arcs Work Together
1. **Authoring Arc (BPMN → EKA):** Engineers model collaborations, pools, lanes, and governance groups; EPOS `v5.0` assigns `L3` OWL classes and exports compliant OWL 2 graphs.
2. **Operationalization Arc (SKDL → Execution & Graph Reasoning):** Downstream consumers query the exported `.ttl`/`.rdf` and `.v5.proj.json` artifacts to resolve dependencies, audit compensation paths, and link processes to executable services.

---

## Comprehensive Tool Development History (`v1.0` → `v5.0`)

1. **`v1.0`–`v4.3` (Workbench Genesis):** Zero-backend `bpmn-js` canvas, split XML editing, multi-process projects, pools/lanes, subprocess/call-activity linking, and initial graph/RDF prototypes.
2. **`v4.4`–`v4.6.1` (Governance & Compliance):** `GPL-3.0-or-later` licensing, production `bpmn-js@17.11.1` loading, group organization, IRI uniqueness checks, and `TextAnnotation` parity.
3. **`v4.7`–`v4.8` (BPMN Depth & Ergonomics):** Compensation modeling, Travel Booking sample workflows, categorized Append Element catalog, default-flow routing, and viewport controls.
4. **`v4.9` (`working1`–`working14` Freeze):** Consolidated Process Group / Process hierarchy, drag-and-drop reorganization, hierarchy inspector, and explicit freeze boundary while deferring ontology overhaul.
5. **`v5.0` (`working1`–`working8` → Freeze):** Full EPOS v5.0 3-level OWL class registry, `OP-001`–`OP-032` & `DP-001`–`DP-026` serialization, `LaneSet`/`Lane` parity, `owl:Thing` guards, interactive SVG knowledge graph with filters/pan/zoom, resizable splitters, Shift+Click multi-select, full-width XML Source view, and formal `v5.0` freeze.

---

## Keyboard Shortcuts & Deferred Enhancements

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`A`** | Canvas / Global | Open **Append Element** categorized popover |
| **`Ctrl/Cmd + S`** | Global | Save project snapshot (`.v5.proj.json`) |
| **`Ctrl/Cmd + Enter`** | XML Source Editor | Apply XML changes to the BPMN canvas |
| **`Esc`** | Popovers / Inputs | Dismiss open Append Element popover |

> **Deferred to Post-`v5.0`:** Full `.proj.json` project loading and broader keyboard shortcut customization are scheduled for a subsequent release so `v5.0` stays focused on OWL/RDF trustworthiness.

---

## License

The studio application is licensed under **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. Models, project snapshots, and exported ontologies belong to their authors.

Last updated at 2026-12-21