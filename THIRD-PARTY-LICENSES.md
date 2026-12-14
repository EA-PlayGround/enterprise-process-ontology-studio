# Third-Party Licenses & Attribution Notices

**Enterprise Process Ontology Studio** (part of the [EA-PlayGround / Process Modeling](https://github.com/EA-PlayGround/process_modeling) project) is licensed under the **GNU General Public License v3.0 (GPL-3.0)** — see the root [`LICENSE`](./LICENSE) file for complete terms.

## Output & User-Generated Data Clarification

> **Data & Ontology Output Freedom:** BPMN 2.0 diagrams (`.bpmn`, `.xml`), multi-process project workspaces (`.proj.json`), exported vector/raster graphics (`.svg`, `.png`), and generated OWL/RDF ontologies (`.ttl`, `.rdf`) created using **Enterprise Process Ontology Studio** are user-generated artifacts and are **not** bound by GPL-3.0 copyleft restrictions.

---

## Summary of Third-Party Software & Assets

| Component | Version / Source | License | Copyright Holder |
| :--- | :--- | :--- | :--- |
| **`bpmn-js`** | `17.11.1` | **bpmn.io License** (MIT + visual watermark preservation condition) | Camunda Services GmbH / bpmn.io |
| **`diagram-js`** | Bundled in `bpmn-js@17.11.1` | **MIT License** | Camunda Services GmbH / bpmn.io |
| **`bpmn-moddle` / `moddle` / `moddle-xml`** | Bundled in `bpmn-js@17.11.1` | **MIT License** | Camunda Services GmbH / bpmn.io |
| **`min-dom` / `min-dash` / `tiny-svg` / `ids`** | Bundled in `bpmn-js@17.11.1` | **MIT License** | Camunda Services GmbH / bpmn.io |
| **`bpmn-font`** | Bundled in `bpmn-js@17.11.1` | **SIL Open Font License 1.1** (fonts) & **MIT License** (CSS) | bpmn.io (Fontello glyph sources: SIL OFL / MIT / CC-BY) |
| **Tailwind CSS (Play CDN)** | `3.x` | **MIT License** | Tailwind Labs, Inc. |

---

## Full License Texts

### 1. `bpmn-js` (bpmn.io License)

* **Repository:** https://github.com/bpmn-io/bpmn-js
* **Copyright:** Copyright (c) 2014-present Camunda Services GmbH

```text
Copyright (c) 2014-present Camunda Services GmbH

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

A project logo / link (https://bpmn.io) must remain visible in the lower
right corner of the rendered diagram unless you have obtained a commercial
license from Camunda Services GmbH.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

### 2. `diagram-js`, `bpmn-moddle`, `moddle`, `moddle-xml` & Utilities (MIT License)

* **Repositories:** https://github.com/bpmn-io/diagram-js | https://github.com/bpmn-io/bpmn-moddle
* **Copyright:** Copyright (c) 2014-present Camunda Services GmbH

```text
Copyright (c) 2014-present Camunda Services GmbH

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

### 3. Tailwind CSS (MIT License)

* **Repository:** https://github.com/tailwindlabs/tailwindcss
* **Copyright:** Copyright (c) Tailwind Labs, Inc.

```text
MIT License

Copyright (c) Tailwind Labs, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

### 4. `bpmn-font` (SIL Open Font License 1.1)

* **Repository:** https://github.com/bpmn-io/bpmn-font
* **Copyright:** Copyright (c) 2014-present Camunda Services GmbH / bpmn.io

```text
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created using
the fonts or their derivatives.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY KIND, INDIRECT, INCIDENTAL, OR SPECIAL DAMAGES, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR
IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
FONT SOFTWARE.
```

---

## Repository Educational Reference Materials Notice

Educational BPMN 2.0 reference posters and exercise diagrams located under `BPMN/Camunda_BPMN_*` (such as `Camunda_2025-BPMN-Poster_EN_dark_24x18in.pdf`) are third-party training materials copyrighted by **Camunda Services GmbH** and are provided solely for educational reference; they are not licensed under GNU GPL-3.0.

---

Last updated at 2026-12-11