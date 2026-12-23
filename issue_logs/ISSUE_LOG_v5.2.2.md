# GitHub Issue Log — EPOS `v5.2.2` (Detailed Findings & Solutions)

**Release:** `EPOS_v5.2.2`
**Date:** 2026-12-23
**Status:** Resolved & Verified

This log documents the detailed technical findings, root causes, and solutions addressed in **Enterprise Process Ontology Studio `v5.2.2`**.

---

## Summary Table

| Issue ID | Title | Severity | Area | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`EPOS-522-01`** | Stale `epos:Global_<Key>` reuse count `(N)` after element removal or process switch | Medium | Global Reuse / RDF Export | Resolved |
| **`EPOS-522-02`** | Debounced XML autosave race condition during rapid process switching | High | State Persistence | Resolved |
| **`EPOS-522-03`** | File System Access API handle retention across `New` / `Open` workflows | Medium | Native OS I/O | Resolved |
| **`EPOS-522-04`** | Missing repository content structure and upstream source attributions in `README.md` | Low | Documentation | Resolved |

---

## Detailed Findings & Solutions

### `EPOS-522-01` — Stale `epos:Global_<Key>` Reuse Count `(N)` After Element Removal or Process Switch

* **Symptom / Finding:**
  When an element scoped to `Ontology Global` was removed from an active diagram or switched across processes, the **Global Elements (All Processes)** reuse counter `(N)` and the serialized `epos:reuseCount` / `epos:usedInProcess` triples could temporarily reflect an outdated reference count until a manual full re-export was triggered.
* **Root Cause:**
  The global-element reference index was updated incrementally on element promotion and inspector edits, rather than being deterministically recomputed from the canonical XML/model state of all processes after structural mutations or deletions.
* **Solution:**
  * Recompute the `globalElements` reference map from all persisted process snapshots before rendering the **Global Elements** list and before executing Turtle (`.ttl`) / RDF/XML (`.rdf`) serialization.
  * Ensure orphaned global hub references do not emit dangling `epos:referencesGlobalElement` triples.
* **Verification:**
  Promote a participant (e.g., `Customer`) to `Ontology Global`, reuse it in 2 processes, verify `(2)` and both `epos:usedInProcess` links appear, delete one instance, switch processes, and confirm the count updates immediately to `(1)` in both UI and exported `.ttl`/`.rdf`.

---

### `EPOS-522-02` — Debounced XML Autosave Race Condition During Rapid Process Switching

* **Symptom / Finding:**
  Switching rapidly from Process A to Process B right after a canvas edit could occasionally trigger a pending debounced `scheduleProcessAutosave()` timer for Process A after the active process ID had already changed to Process B, risking XML buffer cross-contamination.
* **Root Cause:**
  The debounce timer was not consistently cleared before switching `activeProcessId` and loading the target process XML into `bpmn-js`.
* **Solution:**
  * Cancel any pending `scheduleProcessAutosave()` timer at the start of the process-switch handler.
  * Explicitly `await saveCurrentProcessXml()` against the outgoing process ID before mutating `activeProcessId` and importing the incoming process XML.
* **Verification:**
  Edit a task label in Process A and immediately switch to Process B within 100 ms; return to Process A and verify the edit persists cleanly while Process B remains unaltered.

---

### `EPOS-522-03` — File System Access API Handle Retention Across `New` / `Open` Workflows

* **Symptom / Finding:**
  In Chromium-based browsers supporting the File System Access API, starting a **New Project** (`Ctrl/Cmd+N`) or opening a project via fallback `<input type="file">` could leave the previous project's native file handle bound, causing a subsequent **Save Project** (`Ctrl/Cmd+S`) to overwrite the wrong `<project>.proj.json` file.
* **Root Cause:**
  The in-memory file handle reference was only updated during `showSaveFilePicker` and `showOpenFilePicker` success paths, rather than being explicitly cleared when resetting the project or loading via the fallback file input.
* **Solution:**
  * Explicitly reset the bound file handle to `null` in the **New Project** handler and in the fallback `<input id="open-project-file-input">` change handler.
  * Ensure **Save Project** (`Ctrl/Cmd+S`) delegates to **Save As...** (`showSaveFilePicker` or download fallback) whenever the handle is `null`.
* **Verification:**
  Open `alpha.proj.json` via native picker, trigger `Ctrl/Cmd+N`, then press `Ctrl/Cmd+S` and confirm the OS Save As dialog opens instead of overwriting `alpha.proj.json`.

---

### `EPOS-522-04` — Missing Repository Content Structure and Upstream Source Attributions in `README.md`

* **Symptom / Finding:**
  Contributors and evaluators navigating the repository lacked an at-a-glance directory tree for `EA-PlayGround/enterprise-process-ontology-studio` and explicit attribution links to the foundational OWL/Protégé and BPMN modeling repositories.
* **Root Cause:**
  `README.md` focused primarily on release highlights, dual-architecture mapping, and development history without including a repo layout map or upstream source references section.
* **Solution:**
  * Added a **Repository Content Structure** tree modeled on [`EA-PlayGround/enterprise-process-ontology-studio`](https://github.com/EA-PlayGround/enterprise-process-ontology-studio).
  * Added a **Source References & Acknowledgments** section referencing [`yasenstar/protege_pizza`](https://github.com/yasenstar/protege_pizza) and [`EA-PlayGround/process_modeling`](https://github.com/EA-PlayGround/process_modeling).
* **Verification:**
  Reviewed `README.md` for broken links, version badge consistency (`v5.2.2`), and accurate reflection of `v5.2.2` artifacts.