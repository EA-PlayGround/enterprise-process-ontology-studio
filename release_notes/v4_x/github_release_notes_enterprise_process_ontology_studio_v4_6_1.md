## Enterprise Process Ontology Studio v4.6.1 — Dark Mode Contrast Fix

**Release Date:** December 18, 2026  
**Type:** Patch Release (UI / Accessibility)

### What's Fixed
- **Dark Mode Context Pad Icons:** Restored crisp visibility for all `.djs-context-pad .entry` action squares by styling them with a slate-dark background (`#1e293b`), light icon foreground (`#f1f5f9`), and subtle border (`#475569`) with sky-blue hover states (`#38bdf8`), eliminating the white-on-white icon issue in dark mode.
- **External BPMN Labels & Annotations:** Fixed unreadable dark text on the `slate-950` dark canvas for external event/gateway labels (e.g., *StartEvent*, *EndEvent*, *ExclusiveGateway*) and `bpmn:TextAnnotation` elements by forcing light slate text (`#e2e8f0`) while keeping text inside light-filled shapes (Tasks, Call Activities) dark (`#0f172a`).
- **Connectors & Markers:** Improved dark-mode contrast for sequence flows, dashed association lines, arrowheads, and `TextAnnotation` brackets (`#94a3b8`).
- **Left Palette Styling:** Aligned `.djs-palette` background, borders, and icon colors with the dark theme for consistent contrast across the canvas.

### Version Updates
- Updated single-file bundle to `enterprise_process_ontology_studio_v4_6_1.html`.
- Bumped application version metadata, header badge, Help guide title, and project JSON export `version` field to `4.6.1`.

### Upgrade Notes
No breaking changes. All existing `.proj.json` project files, `.bpmn` diagrams, and OWL/RDF (`.ttl` / `.rdf`) exports from `v4.6` remain 100% compatible.