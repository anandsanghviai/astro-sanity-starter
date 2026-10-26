// Interactive knowledge graph shared by index.html and knowledge-graph.html.
// Expects an <svg id="kgSvg"> and a caption element with id="kgCaption".
// Layout: a core ring of the main entities and an outer ring of the entities around them.
// Interaction: hover or focus to preview, click to pin, legend chips to isolate a group,
// "Trace a risk" to walk a signal from transaction to workflow.
(function renderKnowledgeGraph() {
  const svg = document.getElementById('kgSvg');
  const caption = document.getElementById('kgCaption');
  if (!svg || !caption) return;
  const DEFAULT_CAPTION = caption.textContent;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const GROUPS = {
    people: { color: '#38bdf8', label: 'People & parties' },
    money: { color: '#818cf8', label: 'Money' },
    risk: { color: '#fb7185', label: 'Risk & rules' },
    action: { color: '#34d399', label: 'Action & audit' }
  };
  const CORE = [
    { id: 'customer', label: 'Customer', group: 'people', note: 'Who they are, and every account, loan and complaint tied to them.' },
    { id: 'account', label: 'Account', group: 'money', note: 'Balances and behaviour, linked to the customer and every transaction.' },
    { id: 'transaction', label: 'Transaction', group: 'money', note: 'Each payment in context: who sent it, who received it, and why it matters.' },
    { id: 'risk', label: 'Risk Signal', group: 'risk', note: 'Anomalies surfaced from transactions, loans and complaint data.' },
    { id: 'regulation', label: 'Regulation', group: 'risk', note: 'Each risk signal mapped to the rule it touches, audit-ready by default.' },
    { id: 'recommendation', label: 'AI Recommendation', group: 'action', note: 'What to do next, with the full chain of evidence behind it.' },
    { id: 'workflow', label: 'Workflow', group: 'action', note: 'Human-approved actions routed into the systems you already run.' },
    { id: 'loan', label: 'Loan', group: 'money', note: 'Credit exposure connected to the customer and their risk signals.' }
  ];
  const OUTER = [
    { id: 'product', label: 'Product', group: 'money', note: 'The products customers hold, tied to the accounts and loans behind them.' },
    { id: 'merchant', label: 'Merchant', group: 'people', note: 'Where money goes, and which patterns connect merchants to risk.' },
    { id: 'counterparty', label: 'Counterparty', group: 'people', note: 'The other side of the deal, with exposure mapped across the network.' },
    { id: 'complaint', label: 'Complaint', group: 'people', note: 'Grievances linked to the customer, and to the risk signals hiding inside them.' },
    { id: 'control', label: 'Control', group: 'risk', note: 'The control each regulation requires, and where it is enforced.' },
    { id: 'audit', label: 'Audit Trail', group: 'action', note: 'Every recommendation and action recorded with its evidence.' },
    { id: 'case', label: 'Case', group: 'action', note: 'Work opened from a workflow and resolved against the complaint.' },
    { id: 'kyc', label: 'KYC Profile', group: 'people', note: 'Verified identity and due-diligence status behind the customer.' }
  ];
  const NODES = CORE.concat(OUTER);
  const LINKS = [
    ['customer', 'account', 'holds'], ['account', 'transaction', 'records'], ['transaction', 'risk', 'raises'],
    ['risk', 'regulation', 'maps to'], ['risk', 'recommendation', 'triggers'], ['recommendation', 'workflow', 'routes to'],
    ['customer', 'loan', 'borrows'], ['loan', 'risk', 'exposes'], ['regulation', 'recommendation', 'informs'],
    ['workflow', 'customer', 'serves'],
    ['account', 'product', 'of'], ['loan', 'product', 'of'], ['transaction', 'merchant', 'paid to'],
    ['transaction', 'counterparty', 'with'], ['complaint', 'customer', 'raised by'], ['complaint', 'risk', 'signals'],
    ['regulation', 'control', 'mandates'], ['control', 'workflow', 'enforced in'], ['recommendation', 'audit', 'logged in'],
    ['workflow', 'audit', 'logged in'], ['workflow', 'case', 'opens'], ['case', 'complaint', 'resolves'],
    ['customer', 'kyc', 'verified by'], ['kyc', 'risk', 'informs']
  ];
  // Each scenario follows one ordinary workflow item through the graph. `adds` is what the
  // item gains at that step, so the viewer sees a plain CRM ticket become a smarter one.
  const SCENARIOS = [
    {
      key: 'complaint', button: 'Follow a complaint', start: 'A complaint lands in the queue.',
      steps: [
        { id: 'complaint', text: 'A complaint arrives as a plain ticket with no financial context.' },
        { id: 'customer', text: 'It is tied to the customer behind it.', adds: 'Customer history' },
        { id: 'account', text: 'Their accounts and balances are pulled in.', adds: 'Account exposure' },
        { id: 'transaction', text: 'A pattern of payments stands out.', adds: 'Linked payments' },
        { id: 'risk', text: 'The pattern is a risk signal hiding inside a complaint.', adds: 'Risk signal' },
        { id: 'regulation', text: 'The signal is mapped to the rule it touches.', adds: 'Rule mapped' },
        { id: 'recommendation', text: 'A recommended action is made, with its evidence.', adds: 'Next best action' },
        { id: 'workflow', text: 'A human approves, and the ticket is routed to the right team.', adds: 'Owner and deadline' },
        { id: 'case', text: 'A case opens, already prioritised and audit-ready.' }
      ]
    },
    {
      key: 'payment', button: 'Follow a payment', start: 'A payment is flagged for review.',
      steps: [
        { id: 'transaction', text: 'A payment is read in context, not in isolation.' },
        { id: 'risk', text: 'It raises a risk signal.', adds: 'Risk signal' },
        { id: 'regulation', text: 'The signal is mapped to the rule it touches.', adds: 'Rule mapped' },
        { id: 'recommendation', text: 'A recommended action is made, with its evidence.', adds: 'Next best action' },
        { id: 'workflow', text: 'A human approves, and the action is routed.', adds: 'Owner and deadline' },
        { id: 'audit', text: 'Everything is recorded, ready for the auditor.', adds: 'Audit trail' }
      ]
    },
    {
      key: 'rule', button: 'Follow a new rule', start: 'A new rule is published.',
      steps: [
        { id: 'regulation', text: 'A new rule arrives and is read against what you already run.' },
        { id: 'control', text: 'It maps to the controls it requires.', adds: 'Controls affected' },
        { id: 'workflow', text: 'The workflows that enforce those controls are found.', adds: 'Workflows affected' },
        { id: 'customer', text: 'The customers those workflows serve are identified.', adds: 'Customers in scope' },
        { id: 'kyc', text: 'Their due-diligence status is checked.', adds: 'KYC gaps' },
        { id: 'risk', text: 'Gaps become prioritised risk signals.', adds: 'Risk signals' },
        { id: 'recommendation', text: 'Actions are recommended for each.', adds: 'Next best action' },
        { id: 'audit', text: 'The response is recorded from day one.', adds: 'Audit trail' }
      ]
    }
  ];
  const STEP_MS = 1400;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const degree = {};
  NODES.forEach(n => { degree[n.id] = 0; });
  LINKS.forEach(([a, b]) => { degree[a]++; degree[b]++; });
  const nodeById = Object.fromEntries(NODES.map(n => [n.id, n]));

  let currentLayout = null;
  let pinnedId = null;
  let activeGroup = null;
  let traceRun = 0;
  let traceTimer = null;
  let traceButtons = [];
  let activeScenario = null;
  const chips = {};

  function make(tag, attributes, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    if (parent) parent.appendChild(el);
    return el;
  }

  function relationsOf(id) {
    return LINKS
      .filter(([a, b]) => a === id || b === id)
      .map(([a, b, rel]) => (a === id ? `${rel} ${nodeById[b].label}` : `${nodeById[a].label} ${rel}`));
  }

  function draw(isNarrow) {
    const width = isNarrow ? 540 : 900;
    const height = isNarrow ? 700 : 520;
    const cx = width / 2, cy = height / 2;
    const ring = isNarrow
      ? { innerX: 92, innerY: 150, outerX: 195, outerY: 290 }
      : { innerX: 185, innerY: 115, outerX: 370, outerY: 215 };
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const defs = make('defs', {}, svg);
    const coreGradient = make('radialGradient', { id: 'kgCore', cx: '35%', cy: '30%', r: '75%' }, defs);
    make('stop', { offset: '0', 'stop-color': '#818cf8' }, coreGradient);
    make('stop', { offset: '1', 'stop-color': '#3730a3' }, coreGradient);
    const glow = make('filter', { id: 'kgGlow', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    make('feGaussianBlur', { stdDeviation: '6' }, glow);

    const positions = {};
    CORE.forEach((node, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / CORE.length;
      positions[node.id] = { x: cx + ring.innerX * Math.cos(angle), y: cy + ring.innerY * Math.sin(angle), outer: false };
    });
    OUTER.forEach((node, i) => {
      const angle = -Math.PI / 2 + Math.PI / OUTER.length + (i * 2 * Math.PI) / OUTER.length;
      positions[node.id] = { x: cx + ring.outerX * Math.cos(angle), y: cy + ring.outerY * Math.sin(angle), outer: true };
    });

    make('ellipse', { class: 'kg-orbit', cx, cy, rx: ring.innerX, ry: ring.innerY }, svg);
    make('ellipse', { class: 'kg-orbit', cx, cy, rx: ring.outerX, ry: ring.outerY }, svg);

    const spokes = make('g', {}, svg);
    CORE.forEach(node => {
      const p = positions[node.id];
      make('line', { class: 'kg-spoke', 'data-ids': node.id, x1: cx, y1: cy, x2: p.x, y2: p.y }, spokes);
    });

    const links = make('g', {}, svg);
    const particles = make('g', { class: 'kg-particles' }, svg);
    const relations = make('g', {}, svg);
    LINKS.forEach(([a, b, rel], i) => {
      const pa = positions[a], pb = positions[b];
      // Bend each link toward the core so the graph reads as one connected layer
      const qx = (pa.x + pb.x) / 2 + (cx - (pa.x + pb.x) / 2) * 0.3;
      const qy = (pa.y + pb.y) / 2 + (cy - (pa.y + pb.y) / 2) * 0.3;
      const d = `M${pa.x},${pa.y} Q${qx},${qy} ${pb.x},${pb.y}`;
      make('path', { class: 'kg-link', 'data-ids': `${a} ${b}`, d }, links);
      const tx = 0.25 * pa.x + 0.5 * qx + 0.25 * pb.x;
      const ty = 0.25 * pa.y + 0.5 * qy + 0.25 * pb.y;
      const relLabel = make('text', { class: 'kg-rel', 'data-ids': `${a} ${b}`, x: tx, y: ty - 4, 'text-anchor': 'middle' }, relations);
      relLabel.textContent = rel;
      if (prefersReducedMotion) return;
      const dot = make('circle', { r: 2.2, fill: '#e0e7ff' }, particles);
      make('animateMotion', { dur: `${3.2 + (i % 4) * 0.7}s`, begin: `-${(i * 0.9) % 4}s`, repeatCount: 'indefinite', path: d }, dot);
    });

    const core = make('g', {}, svg);
    make('circle', { cx, cy, r: 40, fill: '#6366f1', opacity: 0.45, filter: 'url(#kgGlow)' }, core);
    make('circle', { class: 'kg-core-ring', cx, cy, r: 50, fill: 'none', stroke: 'rgba(199,210,254,.35)', 'stroke-width': 1, 'stroke-dasharray': '3 7' }, core);
    make('circle', { cx, cy, r: 34, fill: 'url(#kgCore)', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 1 }, core);
    const coreLabel = make('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', fill: '#fff', 'font-family': 'Inter, sans-serif', 'font-size': 10.5, 'font-weight': 700 }, core);
    coreLabel.textContent = 'ArthaShield';

    const nodesGroup = make('g', {}, svg);
    NODES.forEach((node, i) => {
      const p = positions[node.id];
      const color = GROUPS[node.group].color;
      const radius = 5 + Math.min(degree[node.id], 6) * 0.7;
      const g = make('g', { class: 'kg-node', 'data-id': node.id, 'data-group': node.group, tabindex: 0, role: 'button', 'aria-label': `${node.label}: ${node.note}` }, nodesGroup);
      const halo = make('circle', { class: 'kg-halo', cx: p.x, cy: p.y, r: radius + 9, fill: color }, g);
      halo.style.animationDelay = `${(i % 5) * 0.5}s`;
      make('circle', { cx: p.x, cy: p.y, r: radius, fill: color, stroke: '#030308', 'stroke-width': 2 }, g);
      make('circle', { cx: p.x, cy: p.y, r: 20, fill: 'transparent' }, g);

      let anchor = 'middle', labelX = p.x, labelY = p.y >= cy - 1 ? p.y + radius + 17 : p.y - radius - 9;
      if (p.outer) {
        // Outer labels sit beside the node, pointing away from the centre
        anchor = p.x >= cx ? 'start' : 'end';
        labelX = p.x + (p.x >= cx ? 1 : -1) * (radius + 8);
        labelY = p.y + 4;
      }
      const label = make('text', { x: labelX, y: labelY, 'text-anchor': anchor }, g);
      label.style.fontSize = isNarrow ? '12px' : p.outer ? '12px' : '13px';
      label.textContent = node.label;
    });

    svg.querySelectorAll('.kg-node').forEach(el => {
      el.addEventListener('pointerenter', () => { if (!pinnedId && !traceRun) focusNode(el.dataset.id); });
      el.addEventListener('focus', () => { if (!pinnedId && !traceRun) focusNode(el.dataset.id); });
      el.addEventListener('click', (e) => { e.stopPropagation(); togglePin(el.dataset.id); });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePin(el.dataset.id); }
      });
      el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinnedId && !traceRun) clearFocus(); });
      el.addEventListener('blur', () => { if (!pinnedId && !traceRun) clearFocus(); });
    });
    applyGroupFilter();
    if (pinnedId) focusNode(pinnedId);
  }

  function buildControls() {
    const bar = document.createElement('div');
    bar.className = 'kg-controls';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Knowledge graph filters');
    Object.entries(GROUPS).forEach(([key, group]) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'kg-chip';
      chip.setAttribute('aria-pressed', 'false');
      chip.innerHTML = `<span class="kg-chip-dot" style="background:${group.color}"></span>${group.label}`;
      chip.addEventListener('click', () => setGroup(activeGroup === key ? null : key));
      bar.appendChild(chip);
      chips[key] = chip;
    });
    SCENARIOS.forEach(scenario => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'kg-chip kg-chip-trace';
      button.setAttribute('aria-pressed', 'false');
      button.textContent = scenario.button;
      button.addEventListener('click', () => (activeScenario === scenario ? stopTrace() : startTrace(scenario)));
      bar.appendChild(button);
      traceButtons.push(button);
    });
    caption.parentNode.insertBefore(bar, svg.nextSibling);
  }

  function setGroup(key) {
    activeGroup = key;
    Object.entries(chips).forEach(([k, chip]) => chip.setAttribute('aria-pressed', String(k === key)));
    applyGroupFilter();
  }

  function applyGroupFilter() {
    svg.classList.toggle('is-filter', Boolean(activeGroup));
    svg.querySelectorAll('.kg-node').forEach(el => el.classList.toggle('in-group', el.dataset.group === activeGroup));
    svg.querySelectorAll('.kg-link').forEach(el => {
      const ids = el.dataset.ids.split(' ');
      el.classList.toggle('in-group', Boolean(activeGroup) && ids.every(id => nodeById[id].group === activeGroup));
    });
    if (!pinnedId && !traceRun) {
      const count = activeGroup ? NODES.filter(n => n.group === activeGroup).length : 0;
      caption.textContent = activeGroup
        ? `${GROUPS[activeGroup].label}: ${count} entities. Select one to see how it connects.`
        : DEFAULT_CAPTION;
    }
  }

  function togglePin(id) {
    if (traceRun) stopTrace();
    if (pinnedId === id) {
      pinnedId = null;
      clearFocus();
      return;
    }
    pinnedId = id;
    focusNode(id);
  }

  function focusNode(id) {
    const node = nodeById[id];
    const connected = new Set([id]);
    svg.querySelectorAll('.kg-link, .kg-spoke, .kg-rel').forEach(el => {
      const ids = el.dataset.ids.split(' ');
      const isActive = ids.includes(id);
      el.classList.toggle('is-active', isActive);
      if (isActive) ids.forEach(x => connected.add(x));
    });
    svg.querySelectorAll('.kg-node').forEach(el => el.classList.toggle('is-active', connected.has(el.dataset.id)));
    svg.classList.add('is-focus');
    const relations = relationsOf(id).join(' · ');
    const hint = pinnedId === id ? ' <span class="text-white/45">(pinned, select again to release)</span>' : '';
    caption.innerHTML = `<span class="font-semibold text-white">${node.label}.</span> ${node.note}<span class="block mt-1 text-xs sm:text-sm text-white/50">${relations}${hint}</span>`;
  }

  function clearFocus() {
    svg.classList.remove('is-focus');
    svg.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
    applyGroupFilter();
    if (!activeGroup) caption.textContent = DEFAULT_CAPTION;
  }

  function startTrace(scenario) {
    pinnedId = null;
    clearFocus();
    const run = ++traceRun;
    activeScenario = scenario;
    traceButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(SCENARIOS[i] === scenario)));
    let step = 0;
    const advance = () => {
      if (run !== traceRun) return;
      if (step >= scenario.steps.length) {
        showTraceOutcome(scenario);
        traceTimer = setTimeout(() => { if (run === traceRun) stopTrace(); }, STEP_MS * 3);
        return;
      }
      showTraceStep(scenario, step);
      step++;
      traceTimer = setTimeout(advance, STEP_MS);
    };
    advance();
  }

  function highlightPath(steps, upTo) {
    const reached = new Set(steps.slice(0, upTo + 1).map(t => t.id));
    const pairs = new Set();
    for (let i = 0; i < upTo; i++) pairs.add([steps[i].id, steps[i + 1].id].sort().join(' '));
    svg.classList.add('is-focus');
    svg.querySelectorAll('.kg-node').forEach(el => el.classList.toggle('is-active', reached.has(el.dataset.id)));
    svg.querySelectorAll('.kg-link, .kg-rel').forEach(el => {
      el.classList.toggle('is-active', pairs.has(el.dataset.ids.split(' ').sort().join(' ')));
    });
    svg.querySelectorAll('.kg-spoke').forEach(el => el.classList.remove('is-active'));
  }

  function enrichmentChips(scenario, upTo, done) {
    const added = scenario.steps.slice(0, upTo + 1).filter(t => t.adds).map(t => t.adds);
    if (!added.length) return '<span class="kg-ticket-chip kg-ticket-plain">Plain ticket</span>';
    return added.map(label => `<span class="kg-ticket-chip${done ? ' kg-ticket-done' : ''}">${label}</span>`).join('');
  }

  function showTraceStep(scenario, step) {
    highlightPath(scenario.steps, step);
    const current = scenario.steps[step];
    caption.innerHTML = `<span class="text-xs font-semibold uppercase tracking-wider text-sky-300">${scenario.start} Step ${step + 1} of ${scenario.steps.length}</span>`
      + `<span class="block mt-1"><span class="font-semibold text-white">${nodeById[current.id].label}.</span> ${current.text}</span>`
      + `<span class="kg-ticket">${enrichmentChips(scenario, step, false)}</span>`;
  }

  function showTraceOutcome(scenario) {
    highlightPath(scenario.steps, scenario.steps.length - 1);
    caption.innerHTML = `<span class="text-xs font-semibold uppercase tracking-wider text-emerald-300">Result</span>`
      + `<span class="block mt-1"><span class="font-semibold text-white">A smarter workflow.</span> The same item now carries its context, its rule and its next action.</span>`
      + `<span class="kg-ticket">${enrichmentChips(scenario, scenario.steps.length - 1, true)}</span>`;
  }

  function stopTrace() {
    traceRun = 0;
    activeScenario = null;
    clearTimeout(traceTimer);
    traceButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
    clearFocus();
  }

  document.addEventListener('click', (e) => {
    if (svg.contains(e.target) || (traceButtons[0] && traceButtons[0].parentNode.contains(e.target))) return;
    pinnedId = null;
    if (traceRun) stopTrace(); else clearFocus();
  });

  function redrawIfLayoutChanged(width) {
    const layout = width < 640 ? 'narrow' : 'wide';
    if (layout === currentLayout) return;
    currentLayout = layout;
    draw(layout === 'narrow');
  }

  buildControls();
  redrawIfLayoutChanged(svg.parentElement.getBoundingClientRect().width);
  new ResizeObserver(([entry]) => redrawIfLayoutChanged(entry.contentRect.width)).observe(svg.parentElement);
})();
