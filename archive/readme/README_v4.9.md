# Enterprise Process Ontology Studio -- EPOS (by Yasen)

**An Open-Source Semantic Process Engineering Workbench**

*Connecting BPMN, Ontology and Knowledge Graphs to Build Executable Enterprise Knowledge*

[![Version](https://img.shields.io/badge/version-v4.9-0284c7)](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/releases/tag/v4_9)
![License](https://img.shields.io/badge/license-GPL--3.0--or--later-10b981)
[![BPMN 2.0 Compliant](https://img.shields.io/badge/Standard-OMG%20BPMN%202.0-f59e0b.svg)](https://www.omg.org/spec/BPMN/20100524/MODEL)
[![Semantic Web](https://img.shields.io/badge/OWL%2FRDF-Turtle%20%7C%20RDF%2FXML-8b5cf6)
[![Powered by bpmn-js](https://img.shields.io/badge/Powered%20by-bpmn--js-orange.svg)](https://bpmn.io/toolkit/bpmn-js/)
[![Download Enterprise Process Ontology Studio -EPOS](https://img.shields.io/sourceforge/dt/bpmn-modeling-playground.svg)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

![epos-cover](img/EPOS-cover.jpeg)

**Mission: To make semantic process engineering accessible, open, extensible, and interoperable.**

**Enterprise Process Ontology Studio (by Yasen) `v4.9` (`v4_9`, frozen on `epos-v4.9-working14.html`)** is a single-file, zero-backend web application for designing, organizing, inspecting, and exporting **OMG BPMN 2.0** process diagrams built on [`bpmn-js v17.11.1`](https://github.com/bpmn-io/bpmn-js). It extends the `v4.8` baseline with a unified Group/Process hierarchy, drag-and-drop reorganization, and hierarchy-aware inspector semantics.

> **Release Status (`v4.9` Freeze):** All necessary **BPMN 2.0 modeling elements** are already covered in `v4.9`. However, **ontology generation, graph rendering, and semantic mapping are not working reliably in `v4.9`** and are targeted as the primary focus of **`v5.0`**.

---

## 🌐 Quick Access & Downloads

| Channel | Description | Link |
| :--- | :--- | :--- |
| **Frozen Release (`v4.9`)** | Single-file `v4_9` freeze (`epos-v4.9-working14.html`) with unified hierarchy, drag-and-drop, and full BPMN element coverage (ontology overhaul in `v5.0`) | [**GitHub Releases**](https://github.com/EA-PlayGround/process_modeling/releases) |
| **Offline Download** | Self-contained HTML builds and release files on SourceForge | [**Download on SourceForge**](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download) |
| **Docs & Freeze Artifacts** | Release notes, dev log, user guide, and draft semantic mapping | [**`RELEASE_NOTES_v4.9.md`**](RELEASE_NOTES_v4.9.md) · [**`epos_v4_9_development_log.md`**](epos_v4_9_development_log.md) · [**`USER_GUIDE_v4.9.md`**](USER_GUIDE_v4.9.md) · [**`SEMANTIC_MAPPING_v4.9_DRAFT.md`**](SEMANTIC_MAPPING_v4.9_DRAFT.md) |
| **License & Third-Party Notices** | Repository `LICENSE` (`GPL-3.0-or-later`) and `THIRD-PARTY-LICENSES.md` | [**`LICENSE`**](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) · [**`THIRD-PARTY-LICENSES.md`**](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md) |
| **Archived Versions** | Historical builds and `epos-v4.9-working.zip` (`working1`–`working14`) | [**Archive Subfolder (`./archive/`)**](./archive/) · [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/) |

[![Download Enterprise Process Ontology Studio -EPOS](https://a.fsdn.com/con/app/sf-download-button)](https://sourceforge.net/projects/bpmn-modeling-playground/files/latest/download)

---

## ✨ What's New in `v4.9` (Extending `v4.8`)

### 0. Unified Hierarchy, Drag-and-Drop & Freeze Scope (`v4.9` / `v4_9`)
- **Single Group/Process Tree:** Consolidates groups and processes into one expandable hierarchy with counts, inline add/rename/delete actions, and active/linked badges.
- **Drag-and-Drop Workflows:** Move processes between groups by dragging, or drag a process onto the canvas to create a `CallActivity`.
- **Hierarchy Inspector Support:** Inspect and edit Group and Process metadata directly when no canvas element is selected.
- **14-Pass Working Audit (`working1`–`working14`):** Froze `epos-v4.9-working14.html` after documenting bundle/export trade-offs across `working1`–`working14`.
- **Deferred Ontology Track (`v5.0`):** Full OWL/RDF export, knowledge-graph rendering, and semantic mapping review are scheduled for `v5.0`.

### 1. Carried-Over Capabilities (`v4.4`–`v4.8`)
- **BPMN 2.0 Compensation & Append Catalog (`v4.7`–`v4.8`):** Tasks, gateways, events, boundary events, compensation elements, sub-processes, call activities, and data/artifacts.
- **Default Flow & Canvas Controls (`v4.8`):** Fallback routing concepts and viewport controls.
- **Hard IRI Uniqueness & `TextAnnotation` Parity (`v4.6`–`v4.6.1`):** Baseline concepts retained in documentation (re-enforced in `v5.0`).
- **Open-Source License Compliance (`v4.4+`):** `GPL-3.0-or-later` studio license with copyleft-free user-generated models/exports and `bpmn-js@17.11.1` production bundle support.

---

## 🧭 Development Journey: `v1.0` to `v4.9`

1. **`v1.0`–`v4.3`:** Zero-install BPMN canvas, split XML, multi-process projects, OWL/RDF experiments, pools/lanes, subprocess/call-activity linking, and knowledge graph views.
2. **`v4.4`–`v4.6.1`:** GPL-3.0 compliance, production `bpmn-js` bundle optimization, Ontology Groups, IRI conflict checks, and `TextAnnotation` parity.
3. **`v4.7`–`v4.8`:** Compensation modeling, Travel Booking sample, categorized Append Element menu, default flow handling, and graph/canvas control refinements.
4. **`v4.9` (`working1`–`working14` Freeze):** Unified Group/Process tree, drag-and-drop reorganization, hierarchy inspector semantics, and explicit freeze boundary ahead of the **`v5.0` ontology & semantic mapping overhaul**.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Context | Action |
| :--- | :--- | :--- |
| **`A`** | Canvas / Global | Open **Append Element** categorized popover |
| **`Ctrl + S` / `Cmd + S`** | Global | Save Project (`.proj.json`) |
| **`Ctrl + Enter` / `Cmd + Enter`** | Split XML Editor | Apply manual BPMN 2.0 XML edits to the visual canvas |
| **`Ctrl + Z` / `Cmd + Z`** | Canvas / Global | Undo last diagram edit |
| **`Ctrl + Y` / `Cmd + Shift + Z`** | Canvas / Global | Redo edit |
| **`Delete` / `Backspace`** | BPMN Canvas | Delete selected element |

---

## Documentation and Reference

- [`RELEASE_NOTES_v4.9.md`](RELEASE_NOTES_v4.9.md) — `v4.9` GitHub release notes and `v5.0` focus.
- [`epos_v4_9_development_log.md`](epos_v4_9_development_log.md) — Detailed log of `working1`–`working14`.
- [`USER_GUIDE_v4.9.md`](USER_GUIDE_v4.9.md) — User guide extended from `v4.8`.
- [`SEMANTIC_MAPPING_v4.9_DRAFT.md`](SEMANTIC_MAPPING_v4.9_DRAFT.md) — Draft semantic mapping (pending full `v5.0` review).
- [`LICENSE`](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) & [`THIRD-PARTY-LICENSES.md`](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md).

---

## License

The studio application is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. User-created models, project files, and exported ontologies belong to their authors and are not bound by GPL-3.0 copyleft restrictions. BPMN 2.0 rendering is powered by `bpmn-js` under its respective open-source license.

---

Last updated at 2026-12-21