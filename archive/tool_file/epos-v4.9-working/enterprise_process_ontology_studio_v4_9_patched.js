/**
 * Enterprise Process Ontology Studio (EPOS) v4.9
 * Complete Ontology & RDF/OWL (Turtle + RDF/XML) Generator Module
 *
 * Fixes included:
 *  1. Removes non-standard rdfs:DataArtifact declaration (moves DataArtifact under ex:DataArtifact).
 *  2. Emits ex:hasElement links on ex:Process individuals in RDF/XML as well as Turtle.
 *  3. Emits gateway default flows (ex:DefaultFlow, ex:hasDefaultFlow, ex:isDefaultFlow).
 *  4. Guards DOMParser against malformed BPMN XML (<parsererror>).
 *  5. Escapes Turtle string literals and IRIs safely.
 */

export const DEFAULT_BASE_IRI = 'http://example.org/eka/process#';

export function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeTurtleString(str = '') {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

export function sanitizeLocalName(str = '') {
  const cleaned = String(str)
    .trim()
    .replace(/[^A-Za-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || 'Element';
}

function getLocalName(tagName = '') {
  const idx = tagName.indexOf(':');
  return idx >= 0 ? tagName.slice(idx + 1) : tagName;
}

function mapBpmnLocalNameToClass(localName, base) {
  switch (localName) {
    case 'startEvent':
    case 'intermediateCatchEvent':
    case 'intermediateThrowEvent':
    case 'boundaryEvent':
    case 'endEvent':
      return { type: `${base}Event`, bpmnType: `bpmn:${localName}` };
    case 'task':
    case 'userTask':
    case 'serviceTask':
    case 'scriptTask':
    case 'sendTask':
    case 'receiveTask':
    case 'manualTask':
    case 'businessRuleTask':
      return { type: `${base}Activity`, bpmnType: `bpmn:${localName}` };
    case 'subProcess':
      return { type: `${base}SubProcess`, bpmnType: 'bpmn:subProcess' };
    case 'callActivity':
      return { type: `${base}CallActivity`, bpmnType: 'bpmn:callActivity' };
    case 'exclusiveGateway':
    case 'parallelGateway':
    case 'inclusiveGateway':
    case 'eventBasedGateway':
    case 'complexGateway':
      return { type: `${base}Gateway`, bpmnType: `bpmn:${localName}` };
    case 'sequenceFlow':
      return { type: `${base}SequenceFlow`, bpmnType: 'bpmn:sequenceFlow' };
    case 'dataObjectReference':
    case 'dataStoreReference':
      return { type: `${base}DataArtifact`, bpmnType: `bpmn:${localName}` };
    default:
      return null;
  }
}

function parseBpmnXml(xmlString) {
  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlString, 'text/xml');
    if (doc.getElementsByTagName('parsererror').length > 0) {
      throw new Error('Malformed BPMN XML (parsererror)');
    }
    return {
      isDom: true,
      doc,
      getElements(tag) {
        return Array.from(doc.getElementsByTagName(tag));
      }
    };
  }
  throw new Error('DOMParser not available in this runtime.');
}

/**
 * Generates both Turtle (.ttl) and RDF/XML (.rdf/.owl) graphs from an EPOS v4.9 project.
 *
 * @param {object} project - EPOS project object { name, groups, diagrams }
 * @param {object} [options] - { baseIri, ontologyLabel, includeAxioms }
 * @returns {{ turtle: string, rdfXml: string, warnings: string[] }}
 */
export function generateOntologyGraphs(project, options = {}) {
  const base = (options.baseIri || DEFAULT_BASE_IRI).endsWith('#') || (options.baseIri || DEFAULT_BASE_IRI).endsWith('/')
    ? (options.baseIri || DEFAULT_BASE_IRI)
    : `${options.baseIri || DEFAULT_BASE_IRI}#`;
  const ontologyIri = base.slice(0, -1);
  const projectName = project?.name || 'UntitledProject';
  const ontologyLabel = options.ontologyLabel || `${projectName} Ontology (v4.9)`;
  const warnings = [];

  const groups = Array.isArray(project?.groups) ? project.groups : [];
  const diagrams = Array.isArray(project?.diagrams) ? project.diagrams : [];

  // Collect custom semantic classes declared in diagram annotations/properties if present
  const customClasses = new Set();
  const elementMeta = new Map(); // id -> { iri, label, comment, bpmnId, bpmnType, owlClass, slaMinutes, callsProcess, flowsToIds, isDefault }
  const processRecords = [];

  for (const diag of diagrams) {
    const diagName = diag.name || diag.id || 'Process';
    const processLocal = `Process_${sanitizeLocalName(diagName)}`;
    const processIri = `${base}${processLocal}`;
    const elementIris = [];

    if (!diag.xml) {
      warnings.push(`Diagram "${diagName}" has no XML; emitting empty ex:Process individual.`);
      processRecords.push({ diag, processIri, elementIris });
      continue;
    }

    let parsed;
    try {
      parsed = parseBpmnXml(diag.xml);
    } catch (err) {
      warnings.push(`Skipped diagram "${diagName}": ${err.message}`);
      continue;
    }

    const allNodes = Array.from(parsed.doc.getElementsByTagName('*'));
    const flowById = new Map();
    const incomingFlowsByTarget = new Map();
    const outgoingFlowsBySource = new Map();

    // Pass 1: index sequence flows
    for (const node of allNodes) {
      const local = getLocalName(node.tagName);
      if (local === 'sequenceFlow') {
        const id = node.getAttribute('id') || `Flow_${sanitizeLocalName(node.getAttribute('name') || '')}`;
        const sourceRef = node.getAttribute('sourceRef') || '';
        const targetRef = node.getAttribute('targetRef') || '';
        const name = node.getAttribute('name') || id;
        flowById.set(id, { id, sourceRef, targetRef, name });
        if (!outgoingFlowsBySource.has(sourceRef)) outgoingFlowsBySource.set(sourceRef, []);
        outgoingFlowsBySource.get(sourceRef).push(targetRef);
        if (!incomingFlowsByTarget.has(targetRef)) incomingFlowsByTarget.set(targetRef, []);
        incomingFlowsByTarget.get(targetRef).push(sourceRef);
      }
    }

    // Pass 2: index BPMN elements
    for (const node of allNodes) {
      const local = getLocalName(node.tagName);
      const mapped = mapBpmnLocalNameToClass(local, base);
      if (!mapped || local === 'sequenceFlow') continue;

      const bpmnId = node.getAttribute('id') || sanitizeLocalName(node.getAttribute('name') || local);
      const label = node.getAttribute('name') || bpmnId;
      const elemLocal = `${sanitizeLocalName(diagName)}_${sanitizeLocalName(local)}_${sanitizeLocalName(label)}`;
      const iri = `${base}${elemLocal}`;

      // Optional EPOS/extension attributes
      const extClass = node.getAttribute('epos:owlClass') || node.getAttribute('data-owl-class') || '';
      const comment = node.getAttribute('epos:comment') || '';
      const slaMinutes = node.getAttribute('epos:slaMinutes') || '';
      const calledElement = node.getAttribute('calledElement') || '';
      const defaultFlowId = node.getAttribute('default') || '';

      // Check <documentation> child if present
      let docText = comment;
      if (!docText) {
        for (const child of Array.from(node.children || [])) {
          if (getLocalName(child.tagName) === 'documentation' && child.textContent?.trim()) {
            docText = child.textContent.trim();
            break;
          }
        }
      }

      const extraTypes = [];
      if (extClass) {
        const clsLocal = sanitizeLocalName(getLocalName(extClass));
        customClasses.add(clsLocal);
        extraTypes.push(`${base}${clsLocal}`);
      }

      // Resolve outgoing targets via outgoing edge tags or sequenceFlow map
      const flowsToIds = [];
      for (const child of Array.from(node.children || [])) {
        if (getLocalName(child.tagName) === 'outgoing' && child.textContent?.trim()) {
          const flow = flowById.get(child.textContent.trim());
          if (flow?.targetRef) flowsToIds.push(flow.targetRef);
        }
      }
      if (flowsToIds.length === 0 && outgoingFlowsBySource.has(bpmnId)) {
        flowsToIds.push(...outgoingFlowsBySource.get(bpmnId));
      }

      elementMeta.set(bpmnId, {
        iri,
        label,
        comment: docText,
        bpmnId,
        bpmnType: mapped.bpmnType,
        primaryType: mapped.type,
        extraTypes,
        slaMinutes,
        calledElement,
        defaultFlowId,
        flowsToIds
      });
      elementIris.push(iri);
    }

    processRecords.push({ diag, processIri, elementIris });
  }

  // --- Build Turtle (.ttl) ---
  const ttl = [];
  ttl.push(`@prefix ex: <${base}> .`);
  ttl.push(`@prefix owl: <http://www.w3.org/2002/07/owl#> .`);
  ttl.push(`@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .`);
  ttl.push(`@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .`);
  ttl.push(`@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .`);
  ttl.push('');
  ttl.push(`<${ontologyIri}> a owl:Ontology ;`);
  ttl.push(`  rdfs:label "${escapeTurtleString(ontologyLabel)}" .`);
  ttl.push('');

  // TBox (valid OWL/RDFS classes & properties; NO rdfs:DataArtifact)
  const tboxClasses = [
    'ex:Project a owl:Class .',
    'ex:Group a owl:Class .',
    'ex:Process a owl:Class .',
    'ex:ProcessElement a owl:Class .',
    'ex:Activity a owl:Class ; rdfs:subClassOf ex:ProcessElement .',
    'ex:SubProcess a owl:Class ; rdfs:subClassOf ex:Activity .',
    'ex:CallActivity a owl:Class ; rdfs:subClassOf ex:Activity .',
    'ex:Event a owl:Class ; rdfs:subClassOf ex:ProcessElement .',
    'ex:Gateway a owl:Class ; rdfs:subClassOf ex:ProcessElement .',
    'ex:SequenceFlow a owl:Class ; rdfs:subClassOf ex:ProcessElement .',
    'ex:DataArtifact a owl:Class ; rdfs:subClassOf ex:ProcessElement .',
    'ex:DefaultFlow a owl:Class ; rdfs:subClassOf ex:SequenceFlow .'
  ];
  ttl.push(...tboxClasses);

  for (const cls of Array.from(customClasses).sort()) {
    ttl.push(`ex:${cls} a owl:Class ; rdfs:label "${escapeTurtleString(cls)}" .`);
  }
  ttl.push('');

  const tboxProps = [
    'ex:hasGroup a owl:ObjectProperty ; rdfs:domain ex:Project ; rdfs:range ex:Group .',
    'ex:containsProcess a owl:ObjectProperty ; rdfs:domain ex:Group ; rdfs:range ex:Process .',
    'ex:hasProcess a owl:ObjectProperty ; rdfs:domain ex:Project ; rdfs:range ex:Process .',
    'ex:hasElement a owl:ObjectProperty ; rdfs:domain ex:Process ; rdfs:range ex:ProcessElement .',
    'ex:callsProcess a owl:ObjectProperty ; rdfs:domain ex:CallActivity ; rdfs:range ex:Process .',
    'ex:flowsTo a owl:ObjectProperty ; rdfs:domain ex:ProcessElement ; rdfs:range ex:ProcessElement .',
    'ex:flowsFrom a owl:ObjectProperty ; owl:inverseOf ex:flowsTo .',
    'ex:hasDefaultFlow a owl:ObjectProperty ; rdfs:domain ex:Gateway ; rdfs:range ex:ProcessElement .',
    'ex:isDefaultFlow a owl:DatatypeProperty ; rdfs:domain ex:ProcessElement ; rdfs:range xsd:boolean .',
    'ex:bpmnId a owl:DatatypeProperty ; rdfs:domain ex:ProcessElement ; rdfs:range xsd:string .',
    'ex:bpmnType a owl:DatatypeProperty ; rdfs:domain ex:ProcessElement ; rdfs:range xsd:string .',
    'ex:slaMinutes a owl:DatatypeProperty ; rdfs:domain ex:Activity ; rdfs:range xsd:integer .'
  ];
  ttl.push(...tboxProps);
  ttl.push('');

  // Project & Group individuals
  const projectIri = `${base}${sanitizeLocalName(projectName)}`;
  const allProcessIris = processRecords.map(r => r.processIri);

  for (const grp of groups) {
    const grpIri = `${base}Group_${sanitizeLocalName(grp.name || grp.id || 'Group')}`;
    const grpProcIris = (grp.diagramIds || [])
      .map(id => processRecords.find(r => r.diag.id === id)?.processIri)
      .filter(Boolean);
    ttl.push(`<${grpIri}> a ex:Group ;`);
    ttl.push(`  rdfs:label "${escapeTurtleString(grp.name || 'Group')}"`);
    if (grpProcIris.length > 0) {
      ttl.push(`  ; ex:containsProcess ${grpProcIris.map(i => `<${i}>`).join(', ')}`);
    }
    ttl.push(' .');
  }

  ttl.push(`<${projectIri}> a ex:Project ;`);
  ttl.push(`  rdfs:label "${escapeTurtleString(projectName)}"`);
  if (groups.length > 0) {
    const grpIris = groups.map(grp => `<${base}Group_${sanitizeLocalName(grp.name || grp.id || 'Group')}>`);
    ttl.push(`  ; ex:hasGroup ${grpIris.join(', ')}`);
  }
  if (allProcessIris.length > 0) {
    ttl.push(`  ; ex:hasProcess ${allProcessIris.map(i => `<${i}>`).join(', ')}`);
  }
  ttl.push(' .');
  ttl.push('');

  // Process & Element individuals
  const rdfXmlIndividuals = [];

  for (const { diag, processIri, elementIris } of processRecords) {
    const diagName = diag.name || diag.id || 'Process';
    ttl.push(`# Process: ${diagName}`);
    ttl.push(`<${processIri}> a ex:Process ;`);
    ttl.push(`  rdfs:label "${escapeTurtleString(diagName)}"`);
    if (elementIris.length > 0) {
      ttl.push(`  ; ex:hasElement\n    ${elementIris.map(i => `<${i}>`).join(',\n    ')}`);
    }
    ttl.push(' .');
    ttl.push('');

    // RDF/XML Process individual with ex:hasElement
    rdfXmlIndividuals.push(
      `  <owl:NamedIndividual rdf:about="${escapeXml(processIri)}">`,
      `    <rdf:type rdf:resource="${escapeXml(base)}Process"/>`,
      `    <rdfs:label>${escapeXml(diagName)}</rdfs:label>`,
      ...elementIris.map(iri => `    <ex:hasElement rdf:resource="${escapeXml(iri)}"/>`),
      `  </owl:NamedIndividual>`
    );
  }

  for (const meta of elementMeta.values()) {
    const types = [meta.primaryType, ...meta.extraTypes].map(t => `<${t}>`);
    ttl.push(`<${meta.iri}> a ${types.join(', ')} ;`);
    ttl.push(`  rdfs:label "${escapeTurtleString(meta.label)}"`);
    if (meta.comment) {
      ttl.push(`  ; rdfs:comment "${escapeTurtleString(meta.comment)}"`);
    }
    ttl.push(`  ; ex:bpmnId "${escapeTurtleString(meta.bpmnId)}"`);
    ttl.push(`  ; ex:bpmnType "${escapeTurtleString(meta.bpmnType)}"`);
    if (meta.slaMinutes) {
      ttl.push(`  ; ex:slaMinutes "${escapeTurtleString(meta.slaMinutes)}"^^xsd:integer`);
    }
    if (meta.calledElement) {
      const targetProc = processRecords.find(r => r.diag.id === meta.calledElement || sanitizeLocalName(r.diag.name || '') === sanitizeLocalName(meta.calledElement));
      if (targetProc) {
        ttl.push(`  ; ex:callsProcess <${targetProc.processIri}>`);
      }
    }
    const targetIris = meta.flowsToIds
      .map(id => elementMeta.get(id)?.iri)
      .filter(Boolean);
    if (targetIris.length > 0) {
      ttl.push(`  ; ex:flowsTo ${targetIris.map(i => `<${i}>`).join(', ')}`);
    }
    if (meta.defaultFlowId) {
      const defTarget = elementMeta.get(meta.defaultFlowId)?.iri;
      if (defTarget) {
        ttl.push(`  ; ex:hasDefaultFlow <${defTarget}>`);
        ttl.push(`  ; ex:isDefaultFlow "true"^^xsd:boolean`);
      }
    }
    ttl.push(' .');
    ttl.push('');

    // RDF/XML Element individual
    rdfXmlIndividuals.push(
      `  <owl:NamedIndividual rdf:about="${escapeXml(meta.iri)}">`,
      `    <rdf:type rdf:resource="${escapeXml(meta.primaryType)}"/>`,
      ...meta.extraTypes.map(t => `    <rdf:type rdf:resource="${escapeXml(t)}"/>`),
      `    <rdfs:label>${escapeXml(meta.label)}</rdfs:label>`,
      ...(meta.comment ? [`    <rdfs:comment>${escapeXml(meta.comment)}</rdfs:comment>`] : []),
      `    <ex:bpmnId>${escapeXml(meta.bpmnId)}</ex:bpmnId>`,
      `    <ex:bpmnType>${escapeXml(meta.bpmnType)}</ex:bpmnType>`,
      ...(meta.slaMinutes ? [`    <ex:slaMinutes rdf:datatype="http://www.w3.org/2001/XMLSchema#integer">${escapeXml(meta.slaMinutes)}</ex:slaMinutes>`] : []),
      ...targetIris.map(iri => `    <ex:flowsTo rdf:resource="${escapeXml(iri)}"/>`),
      `  </owl:NamedIndividual>`
    );
  }

  // --- Build RDF/XML ---
  const rdfXml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"`,
    `         xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"`,
    `         xmlns:owl="http://www.w3.org/2002/07/owl#"`,
    `         xmlns:xsd="http://www.w3.org/2001/XMLSchema#"`,
    `         xmlns:ex="${escapeXml(base)}">`,
    `  <owl:Ontology rdf:about="${escapeXml(ontologyIri)}">`,
    `    <rdfs:label>${escapeXml(ontologyLabel)}</rdfs:label>`,
    `  </owl:Ontology>`,
    `  <owl:Class rdf:about="${escapeXml(base)}DataArtifact">`,
    `    <rdfs:subClassOf rdf:resource="${escapeXml(base)}ProcessElement"/>`,
    `  </owl:Class>`,
    `  <owl:ObjectProperty rdf:about="${escapeXml(base)}hasElement">`,
    `    <rdfs:domain rdf:resource="${escapeXml(base)}Process"/>`,
    `    <rdfs:range rdf:resource="${escapeXml(base)}ProcessElement"/>`,
    `  </owl:ObjectProperty>`,
    ...rdfXmlIndividuals,
    `</rdf:RDF>`
  ].join('\n');

  return {
    turtle: ttl.join('\n'),
    rdfXml,
    warnings
  };
}
