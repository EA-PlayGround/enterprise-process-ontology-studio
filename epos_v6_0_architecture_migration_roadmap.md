# Enterprise Process Ontology Studio (EPOS) — `v6.0` Roadmap

**From Single-File Tool to Modular, Dual-Target Semantic Process Platform**

*Baseline: `v5.2.1` · Target: `v6.0` · Strategy: Monorepo + Next.js (App Router) + Single-File Build Artifact*

---

## 1. Strategic Context: Why Move Beyond Single-File Source?

Up through **`v5.2.1`**, EPOS has thrived as a **zero-backend, single-file HTML workbench** (`enterprise_process_ontology_studio_v5_2_1.html`). This delivered zero-friction offline distribution, rapid feature iteration, and immediate accessibility.

However, as the feature density has grown—multi-process management, global element registries (`epos:Global_<Key>`), pre-switch XML autosave, native OS File System Access API integration, and OWL 2 / RDF serialization—keeping **all source code in one HTML file** creates escalating engineering tension:

* **Maintainability & Complexity:** Editing core ontology rules alongside UI layout and DOM listeners increases regression risk.
* **Testability:** Core invariants (e.g., `owl:Thing` guards, `calledElement` ↔ `epos:calledElementRef` parity, global reuse counts) cannot be verified easily with automated unit tests.
* **Collaboration & CI/CD:** Single-file source code hinders pull-request reviews, modular ownership, and community contributions.

### Core Principle for `v6.0`
> **Keep the single-file HTML as a *distribution artifact* (Build Output), not the *source architecture*.**

---

## 2. Target Architecture: Monorepo ("One Core, Two Targets")

Using **`pnpm workspaces`**, the repository will transition to a lightweight Monorepo that decouples the pure semantic engine from its UI and hosting environments:

```text
enterprise-process-ontology-studio/
├── packages/
│   ├── epos-core/                 # [Core Engine] Pure TypeScript, zero DOM/framework dependencies
│   │   ├── src/
│   │   │   ├── ontology/          # L1/L2/L3 class registry, OP-001~035, DP-001~028 rules
│   │   │   ├── serializers/       # Turtle (.ttl) & RDF/XML (.rdf) serializers
│   │   │   ├── global-registry/   # Cross-process Global_<Key> merging, deduplication & counting
│   │   │   ├── bpmn/              # BPMN XML parsing, calledElement alignment, autosave diffs
│   │   │   └── graph/             # Knowledge Graph node/edge topology (decoupled from SVG)
│   │   └── tests/                 # Vitest unit tests guarding semantic invariants
│   │
│   ├── epos-standalone/           # [Target 1] Zero-friction offline single-file HTML
│   │   ├── vite.config.ts         # Built with vite-plugin-singlefile
│   │   └── index.html             # Consumes epos-core; outputs release artifact for GitHub/SourceForge
│   │
│   └── epos-web/                  # [Target 2] Next.js (App Router) collaborative platform
│       ├── app/
│       │   ├── studio/            # BPMN-js (dynamic import, ssr: false) + Knowledge Graph workspace
│       │   └── api/               # [BFF Backend Layer] Next.js Route Handlers
│       │       ├── projects/      # Project CRUD & version snapshots
│       │       ├── sparql/        # Proxy/execute SPARQL queries against triple stores
│       │       └── ontology/      # Cloud validation & RDF publishing
│       └── components/            # Modular UI: Inspector, ModelTree, XmlEditor, GraphCanvas
```

---

## 3. Key Technical Patterns (Next.js Integration)

1. **Isolate Browser-Only Dependencies**
   * `bpmn-js`, SVG manipulation, and `window.showSaveFilePicker` require browser APIs.
   * Load the canvas and graph strictly inside Client Components (`'use client'`) via `next/dynamic(..., { ssr: false })`.
2. **Unified Storage Abstraction (`StorageAdapter`)**
   * Decouple persistence from UI logic so both targets share the same workflows:
     * `LocalFileSystemAdapter`: Uses `<project>.proj.json` and the File System Access API (Standalone & Guest mode).
     * `RestApiAdapter`: Connects to Next.js `/api/projects` for team sharing and version history.
3. **Automated Invariant Testing with Vitest**
   * Extract and test the core semantic contract inside `epos-core`:
     * Every `CallActivity` native `calledElement` aligns with `epos:calledElementRef`.
     * No valid BPMN element collapses into `owl:Thing`.
     * Global element `(N)` reuse counts match the exported `epos:Global_<Key>` Turtle triples.
4. **Progressive Front-End / Back-End Separation**
   * **State:** Replace global HTML variables with **Zustand** for clean multi-process state management.
   * **Compute:** Keep real-time Turtle/RDF serialization in-browser via `epos-core` for zero-latency previews.
   * **Scale:** Use Next.js Route Handlers (`app/api/`) to progressively offload persistence (PostgreSQL/Supabase or Git sync) and graph querying (Neo4j / Apache Jena Fuseki / GraphDB).

---

## 4. Phased Migration Plan (`v5.2.1` → `v6.0`)

Rather than a risky big-bang rewrite, the migration proceeds in **4 incremental milestones**:

| Phase | Target Version | Key Deliverables | Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Phase 1: Extract Core** | `v5.3` | Initialize `pnpm` Monorepo; extract ontology registry, serializers, and `Global_<Key>` logic from `v5.2.1` into `packages/epos-core`. | First Vitest suite passes; `vite-plugin-singlefile` produces an artifact functionally identical to `v5.2.1`. |
| **Phase 2: Next.js Shell** | `v5.4` | Scaffold `packages/epos-web` (Next.js App Router); migrate state to Zustand; split Inspector, Hierarchy, XML Editor, and Graph into components. | Full 4-pane studio operates locally in Next.js with live BPMN ↔ XML ↔ OWL ↔ SVG sync. |
| **Phase 3: Storage & API** | `v5.5` | Implement `StorageAdapter` interface and Next.js `/api/projects` routes; support seamless switching between local file and cloud project storage. | Users can work offline with `<project>.proj.json` or save/load directly via the backend API. |
| **Phase 4: Release & CI/CD** | `v6.0` | Deploy `epos-web` (e.g., `studio.xiaoqi.com` or `/studio`); configure GitHub Actions to run Vitest and auto-publish the single-file release artifact. | Official **`v6.0`** launch with dual-target delivery: collaborative web app + offline single-file HTML. |

---

## 5. Immediate Next Step

Start on a dedicated branch (`feat/v6-monorepo`) inside the existing repository **without touching any production site**:

1. Set up `pnpm-workspace.yaml` with `packages/epos-core` and `packages/epos-standalone`.
2. Move `serializeToTurtle()`, the `L1/L2/L3` class registry, and `Global_<Key>` counting logic into `epos-core`.
3. Verify parity via `vite-plugin-singlefile` and add the initial Vitest test suite.

---

# Welcome anyone interest to come to contribution!

---

Last updated as 2026-12-22