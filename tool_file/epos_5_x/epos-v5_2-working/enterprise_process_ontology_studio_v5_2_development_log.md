# Enterprise Process Ontology Studio — v5.2 Development Log

- **Release Target:** Formal `v5.2` (frozen from `v5.2-working10_2.html` / `v5.2-working10.html`)
- **Source Archive:** `enterprise_process_ontology_studio_v5_2_workings.zip` (13 HTML snapshots covering `working1` through `working10`, including the `working8-1`–`working8_4` iteration sequence)
- **Architecture:** Single-file HTML/CSS/JS application integrating `bpmn-js` (`17.11.1`), Tailwind CSS, an interactive SVG ontology knowledge graph, and live OWL 2 / RDF (Turtle & RDF/XML) serialization.

## Formal `v5.2` Freeze & Cleanup Changes

Converted from `v5.2-working10` to formal `v5.2` with minimal, targeted edits:

1. **Document `<title>`:** Updated from `Enterprise Process Ontology Studio (by Yasen) - v5.2-working10` to `Enterprise Process Ontology Studio (by Yasen) - v5.2`.
2. **Header Badge & Comment:** Updated the header comment to `<!-- TOP HEADER (v5.2 Release) -->`, the version pill to `v5.2`, and the Ontology view badge to `OWL 2 / RDF (v5.2)`.
3. **Runtime Constant:** Updated `const STUDIO_VERSION = '5.2';`.
4. **Code Hygiene:** Removed stray blank lines around the export modal and normalized inline comments on `getCalledProcessRef` and `setCallActivityTarget`.

## Chronological Development Log (`working1` → `working10`)

| Sequence | Archive Snapshot | Line Count | File Size (approx.) | Role in v5.2 Cycle |
|---:|---|---:|---:|---|
| 1 | `enterprise-process-ontology-studio-v5_2_working1.html` | 2,327 | ~181 KB | Initial `v5.2` working baseline branched from EPOS v5.1 Studio. |
| 2 | `enterprise-process-ontology-studio-v5_2_working2.html` | 3,619 | ~170 KB | Exploratory expansion/churn spike during UI and serialization work. |
| 3 | `enterprise-process-ontology-studio-v5_2_working3.html` | 2,155 | ~178 KB | Consolidation pass; standardized title format to `(by Yasen) - v5.2-working3`. |
| 4 | `enterprise-process-ontology-studio-v5_2_working4.html` | 2,072 | ~170 KB | Trim and cleanup of working state and layout wiring. |
| 5 | `enterprise-process-ontology-studio-v5_2_working5.html` | 2,149 | ~176 KB | Incremental refinement of process hierarchy, inspector, and RDF outputs. |
| 6 | `enterprise-process-ontology-studio-v5_2_working6.html` | 2,266 | ~182 KB | Continued stabilization of multi-process and ontology graph interactions. |
| 7 | `enterprise-process-ontology-studio-v5_2_working7.html` | 2,266 | ~202 KB | Header/release checkpoint (`TOP HEADER (v5.2-working7 Fixed Release)`). |
| 8 | `enterprise-process-ontology-studio-v5_2_working8-1.html` | 2,439 | ~212 KB | Pre-experiment `working8` peak (global element reuse, splitters, `calledElement` wiring). |
| 9 | `enterprise-process-ontology-studio-v5.2_working8-2.html` | 1,473 | ~54 KB | Focused/reduced `working8-2` experiment snapshot. |
| 10 | `enterprise-process-ontology-studio-v5.2_working8-3.html` | 969 | ~52 KB | Minimal/pruned `working8-3` scratch snapshot. |
| 11 | `enterprise-process-ontology-studio-v5_2_working8_4.html` | 2,326 | ~205 KB | Re-integration and recovery of full studio features after `working8-2`/`8-3`. |
| 12 | `enterprise-process-ontology-studio-v5_2_working9.html` | 2,432 | ~209 KB | Release-candidate parity restoration with full `working8-1` feature set. |
| 13 | `enterprise-process-ontology-studio-v5_2_working10.html` | 2,432 | ~209 KB | Final working sign-off prior to formal `v5.2` freeze. |

## Key Capabilities Frozen in `v5.2`

- **BPMN 2.0.2 Modeling:** Embedded `bpmn-js` modeler with Call Center sample project, XML Source editor, Split Diagram/XML view, undo/redo, and `+ Append Element` searchable catalog (including Compensation events and handlers).
- **Project & Process Hierarchy:** `ProjectUmbrella`, `ProcessGroup` containers with drag-and-drop process reassignment, active diagram element multi-select (`Shift+Click`), and drag-to-canvas `CallActivity` creation with native `calledElement`.
- **IRI Scoping & Global Reuse:** Per-element `Process Specific` vs. `Ontology Global` scoping, `globalElements` registry, usage counting across processes, and canvas reuse.
- **Ontology Graph & Serialization:** Interactive SVG knowledge graph (pan/zoom, node drag, scope/class/subprocess/flow filters, search) paired with live Turtle (`.ttl`) and RDF/XML (`.rdf`) generation and export modals.
- **Project Persistence:** File System Access API (`showOpenFilePicker` / `showSaveFilePicker`) with automatic `.proj.json` download fallback and keyboard shortcuts (`Ctrl+N`, `Ctrl+O`, `Ctrl+S`, `Ctrl+Shift+S`).