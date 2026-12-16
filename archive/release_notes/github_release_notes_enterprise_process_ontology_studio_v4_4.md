# 🛡️ Enterprise Process Ontology Studio `v4.4` — Open-Source License Compliance, Third-Party Attributions & Production Bundle Optimization

We are pleased to release **Enterprise Process Ontology Studio `v4.4`**! 🎉

Following a comprehensive dependency, license, and GPL-3.0 compatibility audit of `v4.3`, **`v4.4`** establishes full open-source license compliance and transparency across the single-file HTML workbench and repository—making **Enterprise Process Ontology Studio** cleanly adoptable across the **Executable Knowledge Architecture ($EKA$)** and broader open-source process modeling communities.

---

## ✨ What's New in `v4.4`

### 1. 📜 Full Open-Source License Compliance & Third-Party Attributions
* **SPDX & Attribution Header Block (`enterprise-process-ontology-studio-v4.4.html`):** Added a standardized header block declaring `SPDX-License-Identifier: GPL-3.0-or-later`, copyright ownership, and explicit attribution notices for all direct and transitive runtime libraries (`bpmn-js`, `diagram-js`, `bpmn-moddle`, `bpmn-font`, and Tailwind CSS).
* **Dedicated `THIRD-PARTY-LICENSES.md`:** Added a comprehensive third-party license file at the repository root containing complete license texts for the **bpmn.io License**, **MIT License**, and **SIL Open Font License 1.1**, along with a clear copyright isolation notice for Camunda Academy educational reference materials in `BPMN/Camunda_BPMN_*`.
* **In-App License & Attribution Viewer (`Help → Open Source Licenses & Attributions`):** Users running the standalone single-file HTML offline can now inspect GPL-3.0 terms, user-output freedoms, and all third-party library attributions directly inside the studio UI.

### 2. 🔓 Explicit User Output & Ontology Data Clarification
* Added a formal **Output & Data Clarification** in the HTML header, `.proj.json` project exports, `THIRD-PARTY-LICENSES.md`, and the in-app license dialog confirming that:
  > *BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) created with Enterprise Process Ontology Studio are user-generated artifacts and are **not** bound by GPL-3.0 copyleft restrictions.*

### 3. ⚡ Production `bpmn-js` Bundle Optimization (~61% Smaller Runtime Payload)
* Upgraded the `bpmn-js@17.11.1` script reference in `v4.4` from `bpmn-modeler.development.js` (`~1.71 MB`) to `bpmn-modeler.production.min.js` (`~665 KB`), improving cold-start load speed while preserving the required `bpmn.io` canvas attribution watermark.

---

## 📦 Downloads & Repository Files

* **Single-File Studio Release (`v4.4`):** Download `enterprise-process-ontology-studio-v4.4.html` from the release assets below or from [**SourceForge Files**](https://sourceforge.net/projects/bpmn-modeling-playground/files/).
* **License Documentation:** See [`LICENSE`](https://github.com/EA-PlayGround/process_modeling/blob/main/LICENSE) and [`THIRD-PARTY-LICENSES.md`](https://github.com/EA-PlayGround/process_modeling/blob/main/THIRD-PARTY-LICENSES.md).

## 🙏 Acknowledgments

* **bpmn.io & Camunda Services GmbH:** Powered by [`bpmn-js`](https://github.com/bpmn-io/bpmn-js), [`diagram-js`](https://github.com/bpmn-io/diagram-js), [`bpmn-moddle`](https://github.com/bpmn-io/bpmn-moddle), and [`bpmn-font`](https://github.com/bpmn-io/bpmn-font).
* **Tailwind Labs:** Styled with [Tailwind CSS](https://tailwindcss.com/).

**Full Changelog:** [`v4.3...v4.4`](https://github.com/EA-PlayGround/process_modeling/compare/v4.3...v4.4)