const { createFlow, version } = window.VanillaFlow;
for (const label of document.querySelectorAll('[data-version]')) label.textContent = `v${version}`;

const icons = {
  play: 'M8 4.5v15l12-7.5L8 4.5Z',
  check: 'm4.5 12 5 5 10-10',
  branch: 'M10.7 8.7 6.5 16m6.8-7.3 4.2 7.3M14.4 6.5a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0ZM8 18.5a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0Zm12.8 0a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 0 1 4.8 0Z',
  box: 'm12 3 8 4.3v9.4L12 21l-8-4.3V7.3L12 3Zm0 8.5v9M4.2 7.6l7.8 4 7.8-4M8 5.2l8 4.4',
  mail: 'M3.5 5.5h17v13h-17zm.5 1L12 13l8-6.5',
  plus: 'M12 5v14M5 12h14',
  close: 'm6 6 12 12M18 6 6 18',
  square: 'M5 5h14v14H5zM9 10h6m-6 4h6',
};
const tones = {
  play: '#b67cff', check: '#86c6ff', branch: '#ffd36e', box: '#98e5bd', mail: '#f99bce', square: '#bda2f5',
};

function element(tag, className, value) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (value != null) result.textContent = value;
  return result;
}

function glyph(name) {
  const graphic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  graphic.setAttribute('viewBox', '0 0 24 24');
  graphic.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(graphic.namespaceURI, 'path');
  const attributes = {
    d: icons[name] ?? icons.square,
    fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8',
    'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  };
  for (const [attribute, value] of Object.entries(attributes)) path.setAttribute(attribute, value);
  graphic.append(path);
  return graphic;
}

function badge(name) {
  const frame = element('span', 'node-glyph');
  frame.style.setProperty('--tone', tones[name] ?? tones.square);
  frame.append(glyph(name));
  return frame;
}

function node(id, label, description, glyphName, x, y, width = 238) {
  return { id, position: { x, y }, width, height: 92, data: { label, description, glyph: glyphName } };
}

function renderNode({ data }) {
  const card = element('div', 'flow-card');
  const text = element('div', 'flow-card-text');
  text.append(element('strong', '', data.label || 'Untitled node'), element('span', '', data.description));
  card.append(badge(data.glyph), text);
  return card;
}

const nodes = [
  node('received', 'Order received', 'New order is placed.', 'play', 0, 0),
  node('validate', 'Validate order', 'Check order details and ensure it’s valid.', 'check', 296, 0),
  {
    ...node('stock', 'In stock?', 'Is the item in stock?', 'branch', 594, 0, 222),
    handles: [
      { id: 'check', type: 'target', label: 'Stock check' },
      { id: 'yes', type: 'source', offset: 0.34, label: 'Yes' },
      { id: 'no', type: 'source', offset: 0.66, label: 'No' },
    ],
  },
  node('ship', 'Ship order', 'Package and ship the order.', 'box', 920, -108, 240),
  node('notify', 'Notify customer', 'Let the customer know the item is out of stock.', 'mail', 920, 98, 256),
];
const edges = [
  { id: 'check-order', source: 'received', target: 'validate' },
  { id: 'check-stock', source: 'validate', target: 'stock', targetHandle: 'check', animated: true },
  { id: 'ship-order', source: 'stock', sourceHandle: 'yes', target: 'ship', label: 'Yes' },
  { id: 'notify-customer', source: 'stock', sourceHandle: 'no', target: 'notify', label: 'No' },
];

const byId = id => document.getElementById(id);
const canvas = byId('canvas');
const mobile = window.matchMedia('(max-width: 700px)');
const flow = createFlow(canvas, {
  nodes, edges, renderNode, theme: 'dark', minimap: true, fitView: false,
  label: 'Order fulfillment flow editor',
});

function fitExample() {
  flow.fitView({ padding: mobile.matches ? 42 : 38 });
  if (!mobile.matches) {
    const viewport = flow.getViewport();
    flow.setViewport({ ...viewport, y: viewport.y - canvas.clientHeight * 0.076 });
  }
}
if (mobile.matches) flow.autoLayout({ direction: 'TB', rankGap: 44, nodeGap: 30, duration: 0, fit: false });

const nodeList = byId('node-list');
const nodeLabel = byId('node-label');
const nodeDescription = byId('node-description');
const inspector = byId('node-inspector');
const notice = byId('status-action');
const rows = new Map();
let inspectedId;

function showNodes() {
  const all = flow.getNodes();
  const ids = new Set(all.map(({ id }) => id));
  const selected = new Set(flow.getSelection().nodes);
  for (const [id, row] of rows) {
    if (ids.has(id)) continue;
    row.item.remove();
    rows.delete(id);
  }
  for (const { id, data } of all) {
    let row = rows.get(id);
    if (!row) {
      const item = element('li');
      const control = element('button');
      control.type = 'button';
      control.addEventListener('click', () => flow.setSelection({ nodes: [id] }));
      const title = element('span');
      control.append(badge(data.glyph), title);
      item.append(control);
      nodeList.append(item);
      row = { item, control, title };
      rows.set(id, row);
    }
    const label = data.label || 'Untitled node';
    if (row.title.textContent !== label) row.title.textContent = label;
    row.control.setAttribute('aria-pressed', selected.has(id));
  }
  const edgeCount = flow.getEdges().length;
  byId('graph-count').textContent = `${all.length} ${all.length === 1 ? 'node' : 'nodes'} · ${edgeCount} ${edgeCount === 1 ? 'edge' : 'edges'}`;
  byId('status-count').textContent = `Nodes: ${all.length}  Edges: ${edgeCount}`;
}

function showInspector() {
  const { nodes: selectedNodes, edges: selectedEdges } = flow.getSelection();
  const single = selectedNodes.length === 1 ? flow.getNode(selectedNodes[0]) : undefined;
  inspector.hidden = !single;
  const empty = byId('inspector-empty');
  empty.hidden = Boolean(single);
  if (!single) {
    inspectedId = undefined;
    byId('inspector-heading').textContent = 'Selection';
    empty.textContent = selectedNodes.length
      ? `${selectedNodes.length} nodes selected. Press Delete on the canvas to remove them.`
      : selectedEdges.length ? 'Connection selected. Press Delete on the canvas to remove it.' : 'Select a node to edit its details.';
    return;
  }
  byId('inspector-heading').textContent = 'Selected node';
  byId('node-heading').replaceChildren(badge(single.data.glyph), element('strong', '', single.data.label || 'Untitled node'));
  if (inspectedId !== single.id || document.activeElement !== nodeLabel) nodeLabel.value = single.data.label ?? '';
  if (inspectedId !== single.id || document.activeElement !== nodeDescription) nodeDescription.value = single.data.description ?? '';
  inspectedId = single.id;
}

function editNode(field, value) {
  const selected = inspectedId && flow.getNode(inspectedId);
  if (selected) flow.updateNode(selected.id, { data: { ...selected.data, [field]: value } });
}

nodeLabel.addEventListener('input', () => editNode('label', nodeLabel.value));
nodeDescription.addEventListener('input', () => editNode('description', nodeDescription.value));
flow.on('selectionchange', () => {
  showNodes();
  showInspector();
});
flow.on('change', ({ reason }) => {
  showNodes();
  showInspector();
  if (reason === 'layout') notice.textContent = 'Layout applied';
});
flow.on('connect', () => { notice.textContent = 'Connection added'; });
flow.setSelection({ nodes: ['validate'] });
fitExample();

byId('auto-layout').addEventListener('click', () => {
  flow.autoLayout({ direction: mobile.matches ? 'TB' : 'LR', rankGap: mobile.matches ? 44 : 74, nodeGap: 65 });
});

let nextNode = 1;
byId('add-node').addEventListener('click', () => {
  const rect = canvas.getBoundingClientRect();
  const center = flow.screenToFlowPosition({ x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.28 });
  const sequence = nextNode++;
  const id = `step-${sequence}`;
  flow.addNode(node(id, `New step ${sequence}`, 'Describe this step.', 'square', center.x - 119, center.y - 46));
  flow.setSelection({ nodes: [id] });
  notice.textContent = 'Node added';
});

new ResizeObserver(() => {
  byId('status-dimensions').textContent = `Canvas: ${canvas.clientWidth} × ${canvas.clientHeight}`;
}).observe(canvas);
for (const placeholder of document.querySelectorAll('[data-icon]')) placeholder.append(glyph(placeholder.dataset.icon));

const guide = byId('guide');
const scriptUrl = new URL(`./releases/${version}/vanilla-flow.global.js`, location.href).href;
const snippet = `<div id="flow" style="height: 440px"></div>
<script src="${scriptUrl}"></script>
<script>
  const flow = VanillaFlow.createFlow('#flow', {
    nodes: [
      { id: 'start', position: { x: 0, y: 0 }, data: { label: 'Start' } },
      { id: 'done', position: { x: 260, y: 0 }, data: { label: 'Done' } }
    ],
    edges: [{ id: 'next', source: 'start', target: 'done', animated: true }],
    minimap: true
  });
</script>`;
byId('guide-snippet').textContent = snippet;
byId('open-guide').addEventListener('click', () => guide.showModal());
const copy = byId('copy-snippet');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(snippet);
    copy.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(byId('guide-snippet'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = 'HTML selected';
  }
});
guide.addEventListener('close', () => { copy.textContent = 'Copy HTML'; });
