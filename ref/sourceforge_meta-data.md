# Meta Data for SourceForge

## Version 5.3

Enterprise Process Ontology Studio (EPOS) is an open-source, zero-backend, single-file modeling and semantic architecture workbench built on bpmn-js v18.33.1 for OMG BPMN 2.0.2 process modeling and OWL 2 / RDF ontology engineering. Designed around Executable Knowledge Architecture (EKA) and the Semantic Knowledge Development Lifecycle (SKDL), it bridges operational process diagrams, enterprise knowledge graphs, and machine-consumable semantic contracts.

What's New in v5.3 (Current Release):

- Upgraded bpmn-js engine from v17.11.1 to v18.33.1 (latest BPMN 2.0.2 rendering & icon support)

- Default light color scheme confirmed on startup

- Removed redundant v5.1 badge from the Ontology Model Tree

- Updated v5.3 metadata, README, and release notes (with special thanks to the bpmn-js team)

## Version 5.2.2

### Summary (Short Description - <= 1,000 chars>)

> Enterprise Process Ontology Studio (EPOS) v5.2.2 is a zero-backend, browser-based single-file workbench built on bpmn-js (v17.11.1) for OMG BPMN 2.0.2 process modeling and OWL 2 / RDF ontology engineering. Designed around Executable Knowledge Architecture (EKA) and the Semantic Knowledge Development Lifecycle (SKDL), it connects visual process diagrams with structured semantic knowledge, interactive SVG knowledge graphs, cross-process Global Element Reuse, and real-time Turtle (.ttl) / RDF/XML (.rdf) serialization.

### Full Project Description

Enterprise Process Ontology Studio (EPOS) is an open-source, zero-backend, single-file modeling and semantic architecture workbench built on bpmn-js v17.11.1 for OMG BPMN 2.0.2 process modeling and OWL 2 / RDF ontology engineering. Designed around Executable Knowledge Architecture (EKA) and the Semantic Knowledge Development Lifecycle (SKDL), it bridges operational process diagrams, enterprise knowledge graphs, and machine-consumable semantic contracts.

### What's New in v5.2.2 (Current Release)

- Same-Pool Container & Append Reliability: Hardened resolveBpmnTargetParent() and SequenceFlow fallback handling in appendBpmnElement() for reliable element placement and auto-connection inside Pools, Lanes, and Sub-Processes.

- Undo/Redo & Autosave Sync: Improved Undo/Redo UI synchronization with scheduleProcessAutosave() and pre-switch XML flushing.

- Project & Documentation Alignment: Aligned with the v5.2–v5.2.2 mapping specifications (OP-001–OP-035, DP-001–DP-028), Excel-ready mapping matrix, and repository structure (including issue_logs/, release_notes/, and user_guide/).

### Highlights from v5.0 $\to$ v5.2.1

- Cross-Process Global Element Reuse & IRI Scope (v5.2): Toggle elements between Process Specific (LOCAL) and Ontology Global (GLOBAL) scopes with live Computed OWL/RDF IRI previews, (N) reuse counters, and SPARQL-ready epos:Global_<Key> hub serialization.

- Native OS Save / Open (v5.2): Direct in-place Save (Ctrl/Cmd+S), Save As... (Ctrl/Cmd+Shift+S), and Open Project... (Ctrl/Cmd+O) via the File System Access API with clean <project>.proj.json filenames and automatic browser-download fallback.

- Composition & calledElement Parity (v5.1): Aligned native BPMN 2.0.2 CallActivity calledElement attributes with epos:calledElementRef (OP-026) and legacy calledProcessId fallback.

- EPOS v5.x 3-Level OWL Taxonomy (v5.0): Full L1/L2/L3 class registry, LaneSet/Lane parity, and strict owl:Thing collapse guards.

- Offline-Ready UX (v5.2): Embedded base64 EKA BPMN logo and light-mode default with Dark/Light theme toggle.

### Features List (Bullet Field on SourceForge)

- Zero-Backend Single-File Architecture: Runs completely locally in any modern browser (enterprise_process_ontology_studio_v5_2_2.html) with no server or database required.

- OMG BPMN 2.0.2 Compliant Modeling: Powered by bpmn-js v17.11.1 with pools, lanes, sub-processes, transactions, call activities, compensation events, default flows, TextAnnotation parity, and a categorized Append Element popover.

- EPOS v5.x OWL 2 / RDF Serialization: Real-time Turtle (.ttl) and RDF/XML (.rdf) export backed by the 3-level (L1/L2/L3) class registry, OP-001–OP-035 object properties, DP-001–DP-028 data properties, and owl:Thing collapse guards.

- Cross-Process Global Element Reuse & IRI Scope: Assign Process Specific or Ontology Global IRI scopes with live IRI previews, cross-process (N) reuse counters, and shared epos:Global_<Key> hub individuals.

- Interactive SVG Knowledge Graph: Explore ProjectUmbrella, ProcessGroup, BpmnProcess, CallActivity, and global hub nodes with scope/type filters, search, pan, zoom, and Shift+Click multi-select.

- Dual-View Diagram & XML Source Editor: Resizable split panels and full-width BPMN 2.0 XML editing with instant round-trip synchronization (Ctrl/Cmd+Enter).

- Native OS Project Persistence & Autosave: Direct in-place save/open via File System Access API (<project>.proj.json), pre-switch XML autosave, and Undo/Redo state sync.

- Clean Light/Dark Workbench UI: Resizable sidebars and splitters, standardized File / Edit / Insert / View menus, keyboard shortcuts, and offline-embedded branding.

### SourceForge Tags / Categories

- License: GPL-3.0-or-later

- Version: v5.2.2

- Topics / Tags: BPMN 2.0, OWL 2, RDF, Turtle, Ontology, Knowledge Graph, Enterprise Architecture, Process Modeling, bpmn-js, Semantic Web, EKA, SKDL

## Version 4.0

### Full Project Description

Enterprise Process Ontology Studio is a browser-based, single-file modeling and semantic architecture workbench built on bpmn-js for OMG BPMN 2.0 process modeling and OWL/RDF ontology engineering. Designed around Executable Knowledge Architecture (EKA) and the Semantic Knowledge Development Lifecycle (SKDL), it connects visual process diagrams with structured semantic knowledge.

Key features in v4.0:

Full Ontology Model & RDF/OWL Export: Organize projects, process groups, diagrams, domain ontology classes, and an Ontology Model Tree with BPMN type icons, plus RDF/Turtle export and an in-app RDF inspector.

Instance-to-Ontology Mapping & Reuse: Map BPMN elements to OWL individuals with Process Specific vs. Global IRI scopes, live IRI previews, labels, comments, and cross-process drag-and-drop reuse.

Enhanced UI & Editing: File, Edit (Undo/Redo, Cut/Copy/Paste), Export (OWL/RDF, SVG, PNG), View, and Help menus, plus Dark/Light themes.

More planned in v5.0

### Key Features

- Full Ontology Model & RDF Export: Manage projects, process groups, diagrams, domain ontology classes, and the Ontology Model Tree with BPMN type icons, plus RDF/Turtle export and an in-app RDF viewer.
- Model-to-Ontology Instance Mapping: Map elements to OWL individuals with Process vs. Global IRI scopes, live IRI previews, labels, comments, and drag-and-drop reuse with cross-process highlighting.
- Enhanced UI & Editing: File, Edit (Undo/Redo, Cut/Copy/Paste), Export (OWL/RDF, SVG, PNG), View, and Help menus, resizable split panels, and Light/Dark themes.
- OMG BPMN 2.0 Compliant: Powered by bpmn-js for portable BPMN 2.0 modeling.