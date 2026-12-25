# Enterprise Process Ontology Studio (EPOS) — Release Notes `v5.5`

**Release Tag:** `v5.5` (Frozen Single-File Release)  
**Artifact:** `enterprise_process_ontology_studio_v5_5.html`  
**Engine:** `bpmn-js v18.33.1`  
**Ontology Standard:** OWL 2 / RDF (Turtle `.ttl` & RDF/XML `.rdf`)  
**Issue Tracker Query:** [`V5.5-` Issues on GitHub](https://github.com/EA-PlayGround/enterprise-process-ontology-studio/issues?q=is%3Aissue+AND+V5.5-)

---

## Highlights

`v5.5` freezes the single-file Enterprise Process Ontology Studio workbench after completing the final UI cleanup and release-freeze items (`V5.5-001` / `ISS-001` and `V5.5-002` / `ISS-002`), while consolidating all 12 documented working approaches from the `v5.5` issue log (`ISS-001` through `ISS-012`):

- **Clean EPOS OWL Classes Header:** Removed the legacy `v5.1` label from the Right Inspector's **EPOS OWL Classes** panel heading and HTML comment so it renders strictly as **EPOS OWL Classes**.
- **Frozen `v5.5` Release Metadata:** Standardized `<title>`, the top header badge, and `STUDIO_VERSION = '5.5'` across the standalone HTML artifact.
- **End-to-End Modeling & Governance Parity:** Preserves native `bpmn:calledElement` synchronization, IRI scope & reuse governance, global lane parent-pool validation, searchable `...` append popover, swimlane auto-expansion & `flowNodeRef` containment, resizable horizontal/vertical splitters, live OWL 2 / RDF serialization, interactive SVG Knowledge Graph, File System Access API save/open, and drag-and-drop / multi-select hierarchy ergonomics.

---

## Issue-by-Issue Breakdown (`ISS-001` – `ISS-012`)

| Issue ID | Category | Summary | Status |
| :--- | :--- | :--- | :--- |
| **ISS-001** | UI / Branding | Remove legacy `v5.1` label from the EPOS OWL Classes panel header | Resolved |
| **ISS-002** | Release Mgmt | Freeze release version to `v5.5` across title, header badge, and JS constant | Resolved |
| **ISS-003** | BPMN Modeling | Native `bpmn:calledElement` synchronization for Call Activities | Resolved |
| **ISS-004** | Ontology / IRI | Process-Specific vs. Ontology Global IRI Scope & Reuse Governance | Resolved |
| **ISS-005** | Swimlanes | Global Lane reuse dependency on Global Parent Pool | Resolved |
| **ISS-006** | BPMN Canvas | Custom `...` Append Element popover in Palette, Context Pad, and Toolbar | Resolved |
| **ISS-007** | BPMN Canvas | Swimlane containment, auto-resizing, and `flowNodeRef` assignment | Resolved |
| **ISS-008** | UI / Layout | Resizable horizontal and vertical splitters across panels and views | Resolved |
| **ISS-009** | Ontology Export | Live OWL 2 / RDF serialization (Turtle `.ttl` & RDF/XML `.rdf`) | Resolved |
| **ISS-010** | Knowledge Graph | Interactive SVG Knowledge Graph with filtering, pan/zoom, and drag | Resolved |
| **ISS-011** | File I/O | File System Access API direct save with browser download fallback | Resolved |
| **ISS-012** | Hierarchy | Drag-and-drop Process Groups, sorting, and multi-select element list | Resolved |

### Detailed Changes

1. **`ISS-001` — Remove `v5.1` from EPOS OWL Classes Title:** Updated the Right Inspector's `EPOS OWL Classes` heading and comment to remove `v5.1`.
2. **`ISS-002` — Freeze Release Version to `v5.5`:** Updated document title, header badge, and `STUDIO_VERSION` to `5.5` in `enterprise_process_ontology_studio_v5_5.html`.
3. **`ISS-003` — Native `bpmn:calledElement` Linking:** Resolved and updated `CallActivity` targets using native `businessObject.calledElement` (with `calledProcessId` fallback), plus Inspector advisories for unlinked or cross-group orchestrations.
4. **`ISS-004` — IRI Scope & Reuse Governance:** Enforced `Process Specific` vs. `Ontology Global` (`epos:Global_<Key>`) scoping, blocked downgrades while `reuseCount > 1`, and pruned zero-usage global entries.
5. **`ISS-005` — Global Lane Parent-Pool Validation:** Resolved and backfilled parent `bpmn:Participant` metadata for global lanes and guided users when a parent pool must first be marked `Ontology Global`.
6. **`ISS-006` — Unified Append Element Popover (`...`):** Injected the searchable, categorized `APPEND_CATALOG` popover with `bpmn-font` icons into the palette, context pad, and toolbar (`A` / `Esc`).
7. **`ISS-007` — Swimlane Containment & `flowNodeRef`:** Added container resolution, automatic width expansion (`modeling.resizeShape`), and `flowNodeRef` assignment when appending inside pools or lanes.
8. **`ISS-008` — Resizable Splitters:** Added horizontal and vertical splitters across the sidebars, Diagram/XML split view, and Ontology Graph/Code view with dynamic canvas/graph resize hooks.
9. **`ISS-009` — Live OWL 2 / RDF Serialization:** Maintained real-time Turtle (`.ttl`) and RDF/XML (`.rdf`) generation with `epos:BaseElement` guards against `owl:Thing` collapse.
10. **`ISS-010` — Interactive SVG Knowledge Graph:** Supported pan, zoom, node dragging, search highlighting, tooltips, scope/layer filters, and bidirectional selection sync.
11. **`ISS-011` — Project File I/O:** Integrated File System Access API (`showSaveFilePicker` / `showOpenFilePicker`) with `<project>.proj.json` naming, pre-switch XML autosave, download fallback, and `Ctrl/Cmd+N/O/S` shortcuts.
12. **`ISS-012` — Hierarchy Drag-and-Drop & Multi-Select:** Preserved natural `A–Z, 1–9` sorting, cross-group and canvas `CallActivity` drag-and-drop, and `Shift+Click` multi-selection in **Active Diagram Elements**.

---

## Upgrade & Compatibility Notes (`v5.4` → `v5.5`)

- **Project Files (`.proj.json`):** `v5.4` project snapshots open directly in `v5.5` with `studioVersion: "5.5"` written on subsequent saves.
- **Semantic Mapping:** Core OWL 2 object properties (`OP-001`–`OP-035`) and data properties (`DP-001`–`DP-028`) remain backward-compatible with `v5.4`; see `epos_v5_5_semantic_mapping_specification_reference_complete.md` for release-freeze reconciliation notes.
- **Known Scope Caveat:** Internal RDF emitter strings in `generateOntologySerializations()` retain `"5.1"` ontology label/version literals for downstream consumer compatibility.