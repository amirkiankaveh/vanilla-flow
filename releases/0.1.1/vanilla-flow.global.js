/*! Vanilla Flow v0.1.1
MIT License

Copyright (c) 2026 Vanilla Flow contributors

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
*/
(function () {
'use strict';
const version = "0.1.1";
const bundledStyles = ".vf-flow {\n  --vf-canvas: #f7f7ff;\n  --vf-grid: #c1bbd9;\n  --vf-panel: #ffffff;\n  --vf-card: #ffffff;\n  --vf-border: #bfb9d8;\n  --vf-text: #211a38;\n  --vf-muted: #625b78;\n  --vf-edge: #8376a8;\n  --vf-accent: #7648d1;\n  --vf-accent-soft: #e7dcff;\n  --vf-map-node: #a08ed0;\n  --vf-shadow: 0 2px 8px #2c235619;\n  --vf-grid-gap: 20px;\n  position: relative;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  isolation: isolate;\n  touch-action: none;\n  background-color: var(--vf-canvas);\n  color: var(--vf-text);\n  font: 14px/1.35 system-ui, sans-serif;\n  text-align: start;\n  direction: ltr;\n  cursor: grab;\n  user-select: none;\n}\n\n.vf-flow[data-theme=\"dark\"] {\n  --vf-canvas: #0e0b21;\n  --vf-grid: #625780;\n  --vf-panel: #151129;\n  --vf-card: #19152f;\n  --vf-border: #6f6494;\n  --vf-text: #f7f3ff;\n  --vf-muted: #c4b9de;\n  --vf-edge: #b8addb;\n  --vf-accent: #b080ff;\n  --vf-accent-soft: #352354;\n  --vf-map-node: #a885eb;\n  --vf-shadow: 0 2px 10px #0805136e;\n}\n\n.vf-flow, .vf-flow :where(*) { box-sizing: border-box; }\n.vf-flow[data-background=\"dots\"] {\n  background-image: radial-gradient(circle, var(--vf-grid) .85px, transparent 1px);\n  background-size: var(--vf-grid-gap) var(--vf-grid-gap);\n}\n.vf-flow[data-background=\"lines\"] {\n  background-image: linear-gradient(to right, var(--vf-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--vf-grid) 1px, transparent 1px);\n  background-size: var(--vf-grid-gap) var(--vf-grid-gap);\n}\n.vf-flow:focus-visible { outline: 2px solid var(--vf-accent); outline-offset: -2px; }\n.vf-flow[data-gesture=\"pan\"], .vf-flow[data-gesture=\"drag\"], .vf-flow[data-gesture=\"pinch\"] { cursor: grabbing; }\n.vf-flow[data-gesture=\"box\"], .vf-flow[data-gesture=\"connect\"] { cursor: crosshair; }\n.vf-world, .vf-nodes, .vf-edges { position: absolute; inset: 0; pointer-events: none; }\n.vf-world { transform-origin: 0 0; }\n.vf-edges { overflow: visible; }\n.vf-node {\n  display: flex;\n  align-items: stretch;\n  position: absolute;\n  top: 0;\n  left: 0;\n  border: 1px solid var(--vf-border);\n  border-radius: 12px;\n  background: var(--vf-card);\n  color: var(--vf-text);\n  box-shadow: var(--vf-shadow);\n  pointer-events: auto;\n  outline: 0;\n  cursor: inherit;\n  transition: border-color .16s, box-shadow .16s;\n}\n.vf-node:hover { border-color: var(--vf-accent); }\n.vf-node[data-selected=\"true\"], .vf-node:focus-visible, .vf-node[data-connecting=\"true\"] {\n  z-index: 1;\n  border-color: var(--vf-accent);\n  box-shadow: 0 0 0 2px var(--vf-accent), var(--vf-shadow);\n}\n.vf-node-content { flex: 1; min-width: 0; min-height: 0; }\n.vf-node-content :is(input, select, textarea, [contenteditable]) { cursor: auto; user-select: text; }\n.vf-default-node { display: grid; align-content: center; gap: 4px; height: 100%; padding: 10px 16px; overflow: hidden; }\n.vf-default-node strong, .vf-default-node span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.vf-default-node span { color: var(--vf-muted); font-size: .88em; }\n.vf-handle {\n  appearance: none;\n  padding: 0;\n  background: transparent;\n  border: 0;\n  position: absolute;\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  transform: translate(-50%, -50%);\n  cursor: crosshair;\n}\n.vf-handle::after {\n  content: '';\n  border: 2px solid var(--vf-edge);\n  border-radius: 50%;\n  width: 9px;\n  height: 9px;\n  background: var(--vf-canvas);\n  transition: background .15s, border-color .15s, scale .15s;\n}\n.vf-handle:hover::after, .vf-handle:focus-visible::after, .vf-handle[data-connect-hover]::after {\n  background: var(--vf-accent);\n  border-color: var(--vf-accent);\n  scale: 1.22;\n}\n.vf-handle:focus-visible { outline: 0; }\n.vf-handle[data-side=\"left\"] { left: 0; top: var(--vf-handle-offset, 50%); }\n.vf-handle[data-side=\"right\"] { left: 100%; top: var(--vf-handle-offset, 50%); }\n.vf-handle[data-side=\"top\"] { left: var(--vf-handle-offset, 50%); top: 0; }\n.vf-handle[data-side=\"bottom\"] { left: var(--vf-handle-offset, 50%); top: 100%; }\n.vf-edge { outline: 0; }\n.vf-edge-hit { stroke: transparent; stroke-width: 18; fill: none; pointer-events: stroke; cursor: pointer; }\n.vf-edge-line, .vf-preview { stroke: var(--vf-edge); stroke-width: 1.8; fill: none; pointer-events: none; }\n.vf-edge[data-selected=\"true\"] .vf-edge-line, .vf-edge:hover .vf-edge-line, .vf-edge:focus-visible .vf-edge-line, .vf-preview {\n  stroke: var(--vf-accent);\n  stroke-width: 2.4;\n}\n.vf-edge[data-animated=\"true\"] .vf-edge-line, .vf-preview { stroke: var(--vf-accent); stroke-dasharray: 8 5; }\n.vf-edge[data-animated=\"true\"] .vf-edge-line { animation: vf-dash .75s linear infinite; }\n@keyframes vf-dash { to { stroke-dashoffset: -13; } }\n.vf-edge-label {\n  fill: var(--vf-text);\n  font-size: 13px;\n  font-weight: 600;\n  pointer-events: painted;\n  cursor: pointer;\n}\n.vf-edge-label-box { fill: var(--vf-panel); stroke: var(--vf-edge); stroke-width: 1.2; pointer-events: all; cursor: pointer; }\n.vf-selection-box { position: absolute; border: 1px solid var(--vf-accent); background: color-mix(in srgb, var(--vf-accent) 15%, transparent); pointer-events: none; }\n.vf-controls, .vf-minimap {\n  position: absolute;\n  bottom: 20px;\n  border: 1px solid var(--vf-border);\n  border-radius: 9px;\n  background: var(--vf-panel);\n  box-shadow: var(--vf-shadow);\n}\n.vf-controls { display: flex; padding: 3px; align-items: center; left: 20px; cursor: default; }\n.vf-controls button {\n  appearance: none;\n  border: 0;\n  padding: 0;\n  display: grid;\n  place-items: center;\n  height: 32px;\n  min-width: 33px;\n  border-radius: 5px;\n  color: var(--vf-text);\n  background: transparent;\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n}\n.vf-controls button + button { margin-left: 2px; }\n.vf-controls button:hover, .vf-controls button:focus-visible { background: var(--vf-accent-soft); outline: 0; }\n.vf-controls button svg { width: 16px; height: 16px; }\n.vf-controls .vf-zoom { padding: 0 8px; min-width: 58px; font-size: 12px; font-variant-numeric: tabular-nums; }\n.vf-minimap { width: min(200px, 30%); aspect-ratio: 2 / 1; right: 20px; cursor: crosshair; }\n.vf-minimap-node { fill: var(--vf-map-node); }\n.vf-minimap-edge { stroke: var(--vf-edge); stroke-width: 1.25; vector-effect: non-scaling-stroke; fill: none; }\n.vf-minimap-viewport { stroke: var(--vf-accent); stroke-width: 1; vector-effect: non-scaling-stroke; fill: var(--vf-accent); fill-opacity: .08; }\n.vf-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n@media (prefers-reduced-motion: reduce) {\n  .vf-flow *, .vf-flow *::before, .vf-flow *::after { animation: none !important; transition: none !important; }\n}\n";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const lerp = (a, b, t) => a + (b - a) * t;
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const vectors = {
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  top: { x: 0, y: -1 },
  bottom: { x: 0, y: 1 },
};

function edgeGeometry(source, target, type = 'bezier') {
  const { x, y } = source;
  const { x: tx, y: ty } = target;
  if (type === 'straight' || !source.side || !target.side) {
    return { path: `M ${x} ${y} L ${tx} ${ty}`, label: midpoint(source, target) };
  }
  const s = vectors[source.side];
  const t = vectors[target.side];
  const gap = Math.max(26, Math.min(140, distance(source, target) * 0.46));
  const a = { x: x + s.x * gap, y: y + s.y * gap };
  const b = { x: tx + t.x * gap, y: ty + t.y * gap };
  if (type === 'step') {
    const center = midpoint(a, b);
    const bridge = s.x ? { x: center.x, y: a.y } : { x: a.x, y: center.y };
    const exit = s.x ? { x: center.x, y: b.y } : { x: b.x, y: center.y };
    return {
      path: `M ${x} ${y} L ${a.x} ${a.y} L ${bridge.x} ${bridge.y} L ${exit.x} ${exit.y} L ${b.x} ${b.y} L ${tx} ${ty}`,
      label: center,
    };
  }
  return {
    path: `M ${x} ${y} C ${a.x} ${a.y}, ${b.x} ${b.y}, ${tx} ${ty}`,
    label: { x: (x + tx + 3 * a.x + 3 * b.x) / 8, y: (y + ty + 3 * a.y + 3 * b.y) / 8 },
  };
}

function graphBounds(nodes) {
  if (!nodes.length) return { x: 0, y: 0, width: 0, height: 0 };
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const { position: { x, y }, width, height } of nodes) {
    left = Math.min(left, x);
    top = Math.min(top, y);
    right = Math.max(right, x + width);
    bottom = Math.max(bottom, y + height);
  }
  return { x: left, y: top, width: right - left, height: bottom - top };
}

const svgNamespace = 'http://www.w3.org/2000/svg';

function html(tag, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

function svg(tag, attributes = {}) {
  const element = document.createElementNS(svgNamespace, tag);
  setAttributes(element, attributes);
  return element;
}

function setAttributes(element, attributes) {
  for (const [attribute, value] of Object.entries(attributes)) element.setAttribute(attribute, value);
}

function button(label, content, className) {
  const element = html('button', className);
  element.type = 'button';
  element.title = label;
  element.setAttribute('aria-label', label);
  element.append(content);
  return element;
}

function icon(path) {
  const image = svg('svg', { viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' });
  image.append(svg('path', {
    d: path, stroke: 'currentColor', 'stroke-width': 1.65,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  }));
  return image;
}

function defaultNode(node) {
  const content = html('div', 'vf-default-node');
  const label = html('strong');
  label.textContent = node.data.label ?? node.id;
  content.append(label);
  if (node.data.description) {
    const description = html('span');
    description.textContent = node.data.description;
    content.append(description);
  }
  return content;
}

const interactive = 'button, input, select, textarea, a[href], [contenteditable]:not([contenteditable="false"]), [data-vf-no-drag]';

/**
 * Return positions for a layered directed graph. Strongly connected components
 * share a rank, so loops and cycles do not prevent the rest of the graph laying out.
 */
function layoutGraph(nodes, edges, { direction = 'LR', rankGap = 82, nodeGap = 44 } = {}) {
  if (!['LR', 'TB'].includes(direction)) throw new TypeError('Expected layout direction LR or TB');
  if (![rankGap, nodeGap].every(value => Number.isFinite(value) && value >= 0)) {
    throw new TypeError('Layout gaps must be finite non-negative numbers');
  }

  const outgoing = new Map(nodes.map(node => [node.id, []]));
  const incoming = new Map(nodes.map(node => [node.id, []]));
  for (const { source, target } of edges) {
    if (!outgoing.has(source) || !outgoing.has(target)) continue;
    outgoing.get(source).push(target);
    incoming.get(target).push(source);
  }

  const finished = [];
  const visited = new Set();
  for (const { id } of nodes) {
    if (visited.has(id)) continue;
    const stack = [[id, 0]];
    visited.add(id);
    while (stack.length) {
      const frame = stack.at(-1);
      const neighbors = outgoing.get(frame[0]);
      if (frame[1] >= neighbors.length) {
        finished.push(stack.pop()[0]);
        continue;
      }
      const neighbor = neighbors[frame[1]++];
      if (visited.has(neighbor)) continue;
      visited.add(neighbor);
      stack.push([neighbor, 0]);
    }
  }

  const component = new Map();
  const successors = [];
  for (const id of finished.reverse()) {
    if (component.has(id)) continue;
    const index = successors.length;
    successors.push(new Set());
    const stack = [id];
    component.set(id, index);
    while (stack.length) {
      for (const neighbor of incoming.get(stack.pop())) {
        if (component.has(neighbor)) continue;
        component.set(neighbor, index);
        stack.push(neighbor);
      }
    }
  }

  for (const [source, targets] of outgoing) {
    const parent = component.get(source);
    for (const target of targets) {
      const child = component.get(target);
      if (parent !== child) successors[parent].add(child);
    }
  }
  // The second DFS discovers components in source-to-target order.
  const ranks = successors.map(() => 0);
  successors.forEach((targets, index) => {
    for (const target of targets) ranks[target] = Math.max(ranks[target], ranks[index] + 1);
  });

  const columns = [];
  for (const node of nodes) {
    const rank = ranks[component.get(node.id)];
    (columns[rank] ??= []).push(node);
  }

  const horizontal = direction === 'LR';
  const mainSize = node => horizontal ? (node.width ?? 176) : (node.height ?? 76);
  const crossSize = node => horizontal ? (node.height ?? 76) : (node.width ?? 176);
  const positions = new Map();
  let main = 0;
  for (const column of columns) {
    const mainExtent = column.reduce((size, node) => Math.max(size, mainSize(node)), 0);
    const crossExtent = column.reduce((size, node) => size + crossSize(node), 0) + (column.length - 1) * nodeGap;
    let cross = -crossExtent / 2;
    for (const node of column) {
      const centered = main + (mainExtent - mainSize(node)) / 2;
      positions.set(node.id, horizontal ? { x: centered, y: cross } : { x: cross, y: centered });
      cross += crossSize(node) + nodeGap;
    }
    main += mainExtent + rankGap;
  }
  return positions;
}

const mountedFlows = new WeakMap();
let flowSequence = 0;

function normalizeNode(node) {
  const { id, position = { x: 0, y: 0 }, width = 176, height = 76 } = node;
  const { x, y } = position;
  if (typeof id !== 'string' || !id || ![x, y, width, height].every(Number.isFinite) || width <= 0 || height <= 0) {
    throw new TypeError('Expected a node with a non-empty ID, finite position and positive dimensions');
  }
  for (const side of [node.sourcePosition, node.targetPosition]) {
    if (side != null && !Object.hasOwn(vectors, side)) throw new TypeError('Invalid handle position');
  }
  if (node.handles !== undefined) {
    if (!Array.isArray(node.handles)) throw new TypeError('Expected an array of node handles');
    const seen = new Set();
    for (const { id: handleId, type, position: side, offset = 0.5 } of node.handles) {
      if (typeof handleId !== 'string' || !handleId || !['source', 'target'].includes(type)
        || (side != null && !Object.hasOwn(vectors, side)) || !Number.isFinite(offset) || offset < 0 || offset > 1
        || seen.has(`${type}:${handleId}`)) {
        throw new TypeError('Expected unique handle IDs, valid types and sides, and offsets from 0 to 1');
      }
      seen.add(`${type}:${handleId}`);
    }
  }
  return { ...structuredClone(node), id, position: { x, y }, width, height, data: structuredClone(node.data ?? {}) };
}

function normalizeEdge(edge, nodes) {
  const { id, source, target } = edge;
  if (typeof id !== 'string' || !id || !nodes.has(source) || !nodes.has(target)) {
    throw new TypeError('Expected an edge with a non-empty ID and two existing endpoint IDs');
  }
  for (const kind of ['source', 'target']) {
    const handleId = edge[`${kind}Handle`];
    if (handleId != null && !findHandle(nodes.get(edge[kind]), kind, handleId)) {
      throw new TypeError(`Unknown ${kind} handle: ${handleId}`);
    }
  }
  return structuredClone(edge);
}

function indexItems(items, normalize) {
  const indexed = new Map();
  for (const input of items) {
    const item = normalize(input);
    if (indexed.has(item.id)) throw new TypeError(`Duplicate ID: ${item.id}`);
    indexed.set(item.id, item);
  }
  return indexed;
}

function installStyles(owner) {
  if (owner.querySelector('style[data-vanilla-flow]')) return;
  const style = html('style');
  style.dataset.vanillaFlow = '';
  style.textContent = bundledStyles;
  (owner.head ?? owner).append(style);
}

function nodeHandles(node, kind) {
  if (node[kind] === false) return [];
  return node.handles?.filter(handle => handle.type === kind) ?? [{ type: kind }];
}

function findHandle(node, kind, id) {
  const handles = nodeHandles(node, kind);
  return id == null ? handles[0] : handles.find(handle => handle.id === id);
}

function handlePoint(node, kind, id) {
  const handle = findHandle(node, kind, id);
  const side = handle?.position ?? (kind === 'source' ? (node.sourcePosition ?? 'right') : (node.targetPosition ?? 'left'));
  const { x, y } = vectors[side];
  const offset = handle?.offset ?? 0.5;
  return {
    x: node.position.x + node.width * (x === 0 ? offset : (1 + x) / 2),
    y: node.position.y + node.height * (y === 0 ? offset : (1 + y) / 2),
    side,
  };
}

function handleEndpoint(handle) {
  return { nodeId: handle.closest('.vf-node').dataset.nodeId, handleId: handle.dataset.handleId };
}

class VanillaFlow {
  #host;
  #options;
  #root;
  #world;
  #nodeLayer;
  #edgeLayer;
  #preview;
  #selectionBox;
  #live;
  #zoomLabel;
  #mini;
  #miniNodes;
  #miniViewport;
  #marker = `vf-arrow-${++flowSequence}`;
  #nodes = new Map();
  #edges = new Map();
  #nodeViews = new Map();
  #edgeViews = new Map();
  #selection = { nodes: new Set(), edges: new Set() };
  #viewport = { x: 0, y: 0, zoom: 1 };
  #events = new EventTarget();
  #scope = new AbortController();
  #observer;
  #viewFrame = 0;
  #layoutFrame = 0;
  #gesture;
  #keyboardSource;
  #pointers = new Map();
  #space = false;
  #pendingFit = false;
  #bounds = graphBounds([]);
  #minZoom;
  #maxZoom;

  constructor(container, options = {}) {
    this.#host = typeof container === 'string' ? document.querySelector(container) : container;
    if (!this.#host || this.#host.nodeType !== 1) throw new TypeError('Vanilla Flow needs a container element');
    if (mountedFlows.has(this.#host)) throw new Error('This container already has a flow. Destroy it before remounting.');
    this.#options = options;
    this.#minZoom = options.minZoom ?? 0.15;
    this.#maxZoom = options.maxZoom ?? 3;
    if (![this.#minZoom, this.#maxZoom].every(Number.isFinite) || this.#minZoom <= 0 || this.#maxZoom < this.#minZoom) {
      throw new TypeError('Zoom limits must be finite, positive and in ascending order');
    }
    const graph = options.graph ?? options;
    this.#nodes = indexItems(graph.nodes ?? [], normalizeNode);
    this.#edges = indexItems(graph.edges ?? [], edge => normalizeEdge(edge, this.#nodes));
    this.#viewport = this.#normalizeViewport(graph.viewport ?? this.#viewport);
    if (options.injectStyles !== false) {
      const owner = this.#host.getRootNode();
      installStyles(owner.nodeType === 11 && owner.host ? owner : this.#host.ownerDocument);
    }
    this.#build();
    this.#renderGraph();
    this.#host.append(this.#root);
    mountedFlows.set(this.#host, this);
    this.#renderGeometry();
    this.#renderViewport();
    this.#observe();
    if (options.fitView ?? !graph.viewport) this.fitView();
  }

  #build() {
    this.#root = html('div', 'vf-flow');
    this.#root.dataset.theme = this.#options.theme ?? 'light';
    this.#root.dataset.background = this.#options.background ?? 'dots';
    this.#root.tabIndex = 0;
    this.#root.setAttribute('role', 'region');
    this.#root.setAttribute('aria-label', this.#options.label ?? 'Flow editor');
    this.#world = html('div', 'vf-world');
    const drawing = svg('svg', { class: 'vf-edges', width: 1, height: 1 });
    const definitions = svg('defs');
    const marker = svg('marker', {
      id: this.#marker, viewBox: '0 0 10 10', refX: 9, refY: 5,
      markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse',
    });
    marker.append(svg('path', { d: 'M 1 1 L 8 5 L 1 9', fill: 'none', stroke: 'context-stroke', 'stroke-width': 1.6 }));
    definitions.append(marker);
    this.#edgeLayer = svg('g');
    this.#preview = svg('path', { class: 'vf-preview', 'aria-hidden': 'true' });
    drawing.append(definitions, this.#edgeLayer, this.#preview);
    this.#nodeLayer = html('div', 'vf-nodes');
    this.#world.append(drawing, this.#nodeLayer);
    this.#selectionBox = html('div', 'vf-selection-box');
    this.#selectionBox.hidden = true;
    this.#live = html('div', 'vf-sr-only');
    this.#live.setAttribute('aria-live', 'polite');
    this.#root.append(this.#world, this.#selectionBox, this.#live);
    if (this.#options.controls !== false) this.#buildControls();
    if (this.#options.minimap) this.#buildMinimap();

    this.#listen(this.#root, 'pointerdown', event => this.#pointerDown(event));
    this.#listen(this.#root, 'pointermove', event => this.#pointerMove(event));
    this.#listen(this.#root, 'pointerup', event => this.#pointerEnd(event, false));
    this.#listen(this.#root, 'pointercancel', event => this.#pointerEnd(event, true));
    this.#listen(this.#root, 'lostpointercapture', event => this.#pointerEnd(event, true));
    this.#listen(this.#root, 'wheel', event => this.#wheel(event), { passive: false });
    this.#listen(this.#root, 'keydown', event => this.#keyDown(event));
    this.#listen(this.#root, 'keyup', event => {
      if (event.code === 'Space') this.#setSpace(false);
    });
    this.#listen(this.#root, 'focusout', event => {
      if (!this.#root.contains(event.relatedTarget)) this.#setSpace(false);
    });
    this.#listen(this.#root, 'click', event => {
      if (event.detail !== 0) return;
      const handle = event.target.closest('.vf-handle');
      if (handle) this.#activateHandle(handle);
    });
  }

  #listen(element, type, listener, options) {
    element.addEventListener(type, listener, { ...options, signal: this.#scope.signal });
  }

  #buildControls() {
    const toolbar = html('div', 'vf-controls');
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', 'Canvas controls');
    const minus = button('Zoom out', icon('M5 12h14'));
    const plus = button('Zoom in', icon('M5 12h14M12 5v14'));
    this.#zoomLabel = button('Reset zoom to 100%', '100%', 'vf-zoom');
    const fit = button('Fit view', icon('M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5'));
    this.#listen(minus, 'click', () => this.zoomTo(this.#viewport.zoom / 1.25, { duration: 150 }));
    this.#listen(plus, 'click', () => this.zoomTo(this.#viewport.zoom * 1.25, { duration: 150 }));
    this.#listen(this.#zoomLabel, 'click', () => this.zoomTo(1, { duration: 150 }));
    this.#listen(fit, 'click', () => this.fitView({ duration: 230 }));
    toolbar.append(minus, this.#zoomLabel, plus, fit);
    this.#root.append(toolbar);
  }

  #buildMinimap() {
    this.#mini = svg('svg', { class: 'vf-minimap', 'aria-hidden': 'true' });
    this.#miniNodes = svg('g');
    this.#miniViewport = svg('rect', { class: 'vf-minimap-viewport', rx: 2 });
    this.#mini.append(this.#miniViewport, this.#miniNodes);
    this.#root.append(this.#mini);
    this.#listen(this.#mini, 'pointerdown', event => {
      if (event.button !== 0) return;
      this.#mini.setPointerCapture(event.pointerId);
      this.#panFromMap(event);
    });
    this.#listen(this.#mini, 'pointermove', event => {
      if (this.#mini.hasPointerCapture(event.pointerId)) this.#panFromMap(event);
    });
  }

  #observe() {
    this.#observer = new ResizeObserver(() => {
      if (this.#pendingFit) this.fitView();
      else this.#renderMinimapViewport();
    });
    this.#observer.observe(this.#root);
  }

  #renderGraph() {
    this.#removeViews();
    for (const node of this.#nodes.values()) this.#renderNode(node);
    for (const edge of this.#edges.values()) this.#renderEdge(edge);
    this.#renderGeometry();
    this.#renderSelection();
  }

  #removeViews() {
    for (const [id, view] of this.#nodeViews) {
      if (this.#nodes.has(id)) continue;
      view.element.remove();
      this.#nodeViews.delete(id);
    }
    for (const [id, view] of this.#edgeViews) {
      if (this.#edges.has(id)) continue;
      view.group.remove();
      this.#edgeViews.delete(id);
    }
  }

  #renderNode(node) {
    let view = this.#nodeViews.get(node.id);
    if (!view) {
      const element = html('div', 'vf-node');
      element.dataset.nodeId = node.id;
      element.tabIndex = 0;
      element.setAttribute('role', 'group');
      const content = html('div', 'vf-node-content');
      element.append(content);
      this.#nodeLayer.append(element);
      view = { element, content, handles: new Map() };
      this.#nodeViews.set(node.id, view);
    }
    const label = String(node.data.label ?? node.id);
    view.element.setAttribute('aria-label', label);
    if (view.data !== node.data || view.type !== node.type) {
      const renderer = Object.hasOwn(this.#options.nodeTypes ?? {}, node.type)
        ? this.#options.nodeTypes[node.type] : this.#options.renderNode;
      const content = renderer ? renderer(structuredClone(node), this) : defaultNode(node);
      view.content.replaceChildren(content ?? '');
      view.data = node.data;
      view.type = node.type;
    }
    const active = new Set();
    for (const kind of ['target', 'source']) {
      for (const port of nodeHandles(node, kind)) {
        const key = `${kind}:${port.id ?? ''}`;
        active.add(key);
        const labelText = `${kind === 'source' ? 'Connect from' : 'Connect to'} ${label}${port.id ? `, ${port.label ?? port.id}` : ''}`;
        const handle = view.handles.get(key) ?? button(labelText, '', 'vf-handle');
        handle.dataset.handle = kind;
        if (port.id) handle.dataset.handleId = port.id;
        handle.dataset.side = handlePoint(node, kind, port.id).side;
        handle.style.setProperty('--vf-handle-offset', `${(port.offset ?? 0.5) * 100}%`);
        handle.title = labelText;
        handle.setAttribute('aria-label', labelText);
        if (!view.handles.has(key)) view.element.append(handle);
        view.handles.set(key, handle);
      }
    }
    for (const [key, handle] of view.handles) {
      if (active.has(key)) continue;
      handle.remove();
      view.handles.delete(key);
    }
  }

  #renderEdge(edge) {
    let view = this.#edgeViews.get(edge.id);
    if (!view) {
      const group = svg('g', { class: 'vf-edge', tabindex: 0, role: 'group' });
      group.dataset.edgeId = edge.id;
      const hit = svg('path', { class: 'vf-edge-hit', 'aria-hidden': 'true' });
      const line = svg('path', { class: 'vf-edge-line', 'aria-hidden': 'true' });
      const labelBox = svg('rect', { class: 'vf-edge-label-box', rx: 5, 'aria-hidden': 'true' });
      const label = svg('text', { class: 'vf-edge-label', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      group.append(hit, line, labelBox, label);
      this.#edgeLayer.append(group);
      view = { group, hit, line, label, labelBox };
      this.#edgeViews.set(edge.id, view);
    }
    view.group.dataset.animated = Boolean(edge.animated);
    view.group.setAttribute('aria-label', `Connection from ${this.#nodes.get(edge.source).data.label ?? edge.source} to ${this.#nodes.get(edge.target).data.label ?? edge.target}${edge.label ? `, ${edge.label}` : ''}`);
    const labelText = String(edge.label ?? '');
    if (view.label.textContent !== labelText) {
      view.label.textContent = labelText;
      view.labelWidth = undefined;
    }
    view.labelBox.style.display = labelText ? '' : 'none';
    if (edge.arrow !== false) view.line.setAttribute('marker-end', `url(#${this.#marker})`);
    else view.line.removeAttribute('marker-end');
  }

  #renderGeometry() {
    for (const node of this.#nodes.values()) {
      const { element } = this.#nodeViews.get(node.id);
      element.style.translate = `${node.position.x}px ${node.position.y}px`;
      element.style.width = `${node.width}px`;
      element.style.height = `${node.height}px`;
    }
    for (const edge of this.#edges.values()) {
      const source = handlePoint(this.#nodes.get(edge.source), 'source', edge.sourceHandle);
      const target = handlePoint(this.#nodes.get(edge.target), 'target', edge.targetHandle);
      const { path, label } = edgeGeometry(source, target, edge.type);
      const view = this.#edgeViews.get(edge.id);
      view.hit.setAttribute('d', path);
      view.line.setAttribute('d', path);
      if (view.label.textContent) {
        const y = label.y + (target.y >= source.y ? -11 : 11);
        setAttributes(view.label, { x: label.x, y });
        if (view.labelWidth === undefined && this.#root.isConnected) {
          const measured = view.label.getComputedTextLength();
          if (measured) view.labelWidth = measured + 13;
        }
        const width = view.labelWidth ?? 0;
        setAttributes(view.labelBox, { x: label.x - width / 2, y: y - 10, width, height: 20 });
      }
    }
    this.#bounds = graphBounds([...this.#nodes.values()]);
    this.#renderMinimap();
  }

  #renderSelection() {
    for (const [id, { element }] of this.#nodeViews) {
      element.dataset.selected = this.#selection.nodes.has(id);
      element.dataset.connecting = this.#keyboardSource?.nodeId === id;
    }
    for (const [id, { group }] of this.#edgeViews) group.dataset.selected = this.#selection.edges.has(id);
  }

  #renderViewport() {
    const { x, y, zoom } = this.#viewport;
    this.#world.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
    this.#root.style.setProperty('--vf-grid-gap', `${20 * zoom}px`);
    this.#root.style.backgroundPosition = `${x}px ${y}px`;
    if (this.#zoomLabel) this.#zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    this.#renderMinimapViewport();
  }

  #renderMinimap() {
    if (!this.#mini) return;
    const { x, y, width, height } = this.#bounds;
    const padding = Math.max(12, Math.max(width, height) * 0.075);
    const innerWidth = width + 2 * padding;
    const innerHeight = height + 2 * padding;
    const mapWidth = Math.max(innerWidth, innerHeight * 2);
    const mapHeight = Math.max(innerHeight, innerWidth / 2);
    const bounds = { x: x + (width - mapWidth) / 2, y: y + (height - mapHeight) / 2, width: mapWidth, height: mapHeight };
    this.#mini.setAttribute('viewBox', `${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);
    const shapes = [];
    for (const edge of this.#edges.values()) {
      const source = handlePoint(this.#nodes.get(edge.source), 'source', edge.sourceHandle);
      const target = handlePoint(this.#nodes.get(edge.target), 'target', edge.targetHandle);
      shapes.push(svg('path', { class: 'vf-minimap-edge', d: edgeGeometry(source, target, edge.type).path }));
    }
    for (const { position, width, height, minimapColor } of this.#nodes.values()) {
      const rect = svg('rect', { class: 'vf-minimap-node', x: position.x, y: position.y, width, height, rx: 12 });
      if (minimapColor) rect.style.fill = minimapColor;
      shapes.push(rect);
    }
    this.#miniNodes.replaceChildren(...shapes);
    this.#renderMinimapViewport();
  }

  #renderMinimapViewport() {
    if (!this.#mini) return;
    const { x, y, zoom } = this.#viewport;
    setAttributes(this.#miniViewport, {
      x: -x / zoom, y: -y / zoom,
      width: this.#root.clientWidth / zoom, height: this.#root.clientHeight / zoom,
    });
  }

  #panFromMap(event) {
    const matrix = this.#mini.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const zoom = this.#viewport.zoom;
    this.setViewport({ x: this.#root.clientWidth / 2 - point.x * zoom, y: this.#root.clientHeight / 2 - point.y * zoom, zoom });
  }

  #emit(type, detail) {
    this.#events.dispatchEvent(new CustomEvent(type, { detail }));
  }

  on(type, handler) {
    if (typeof handler !== 'function') throw new TypeError('Expected an event handler');
    if (this.#scope.signal.aborted) throw new Error('This flow has been destroyed');
    const listener = event => handler(event.detail);
    this.#events.addEventListener(type, listener, { signal: this.#scope.signal });
    return () => this.#events.removeEventListener(type, listener);
  }

  getNodes() { return structuredClone([...this.#nodes.values()]); }
  getEdges() { return structuredClone([...this.#edges.values()]); }
  getNode(id) { return structuredClone(this.#nodes.get(id)); }
  getEdge(id) { return structuredClone(this.#edges.get(id)); }
  getViewport() { return { ...this.#viewport }; }
  getSelection() { return { nodes: [...this.#selection.nodes], edges: [...this.#selection.edges] }; }
  toObject() { return { nodes: this.getNodes(), edges: this.getEdges(), viewport: this.getViewport() }; }

  setGraph({ nodes, edges, viewport }) {
    const nextNodes = indexItems(nodes, normalizeNode);
    const nextEdges = indexItems(edges, edge => normalizeEdge(edge, nextNodes));
    const nextViewport = viewport && this.#normalizeViewport(viewport);
    this.#stopLayout();
    this.#nodes = nextNodes;
    this.#edges = nextEdges;
    this.#changed('setGraph', nextViewport);
  }

  setNodes(nodes) {
    const next = indexItems(nodes, normalizeNode);
    this.#stopLayout();
    this.#nodes = next;
    for (const [id, edge] of this.#edges) {
      const source = next.get(edge.source);
      const target = next.get(edge.target);
      if (!source || !target || (edge.sourceHandle != null && !findHandle(source, 'source', edge.sourceHandle))
        || (edge.targetHandle != null && !findHandle(target, 'target', edge.targetHandle))) this.#edges.delete(id);
    }
    this.#changed('setNodes');
  }

  setEdges(edges) {
    this.#edges = indexItems(edges, edge => normalizeEdge(edge, this.#nodes));
    this.#changed('setEdges');
  }

  addNode(node) {
    if (this.#nodes.has(node.id)) throw new TypeError(`Duplicate node ID: ${node.id}`);
    const next = normalizeNode(node);
    this.#stopLayout();
    this.#nodes.set(next.id, next);
    this.#changed('addNode');
    return this.getNode(node.id);
  }

  updateNode(id, patch) {
    const node = this.#nodes.get(id);
    if (!node) return undefined;
    const updated = normalizeNode({ ...node, ...patch, id });
    if (!Object.hasOwn(patch, 'data')) updated.data = node.data;
    const removingPort = [...this.#edges.values()].some(edge =>
      (edge.source === id && edge.sourceHandle != null && !findHandle(updated, 'source', edge.sourceHandle))
      || (edge.target === id && edge.targetHandle != null && !findHandle(updated, 'target', edge.targetHandle)));
    if (removingPort) throw new TypeError('Remove edges attached to a handle before removing that handle');
    this.#stopLayout();
    this.#nodes.set(id, updated);
    this.#changed('updateNode');
    return this.getNode(id);
  }

  addEdge(edge) {
    const id = edge.id ?? this.#nextEdgeId();
    if (this.#edges.has(id)) throw new TypeError(`Duplicate edge ID: ${id}`);
    this.#edges.set(id, normalizeEdge({ ...edge, id }, this.#nodes));
    this.#changed('addEdge');
    return this.getEdge(id);
  }

  updateEdge(id, patch) {
    const edge = this.#edges.get(id);
    if (!edge) return undefined;
    this.#edges.set(id, normalizeEdge({ ...edge, ...patch, id }, this.#nodes));
    this.#changed('updateEdge');
    return this.getEdge(id);
  }

  #nextEdgeId() {
    let index = this.#edges.size + 1;
    while (this.#edges.has(`edge-${index}`)) index++;
    return `edge-${index}`;
  }

  removeElements({ nodes = [], edges = [] } = {}) {
    const nodeIds = new Set(nodes);
    const edgeIds = new Set(edges);
    let changed = false;
    for (const id of nodeIds) if (this.#nodes.delete(id)) changed = true;
    for (const [id, { source, target }] of this.#edges) {
      if (edgeIds.has(id) || nodeIds.has(source) || nodeIds.has(target)) {
        this.#edges.delete(id);
        changed = true;
      }
    }
    if (changed) {
      this.#stopLayout();
      this.#changed('removeElements');
    }
    return changed;
  }

  #changed(reason, viewport) {
    if (this.#keyboardSource && !this.#nodes.has(this.#keyboardSource.nodeId)) this.#keyboardSource = undefined;
    this.#renderGraph();
    this.setSelection(this.getSelection());
    if (viewport) this.setViewport(viewport);
    this.#emit('change', { reason });
  }

  setSelection({ nodes = [], edges = [] } = {}) {
    const nextNodes = new Set(nodes.filter(id => this.#nodes.has(id)));
    const nextEdges = new Set(edges.filter(id => this.#edges.has(id)));
    const same = (a, b) => a.size === b.size && [...a].every(id => b.has(id));
    if (same(nextNodes, this.#selection.nodes) && same(nextEdges, this.#selection.edges)) return;
    this.#selection = { nodes: nextNodes, edges: nextEdges };
    this.#renderSelection();
    this.#emit('selectionchange', this.getSelection());
  }

  #select(kind, id, additive) {
    const current = additive ? this.getSelection() : { nodes: [], edges: [] };
    const ids = new Set(current[kind]);
    if (additive && ids.has(id)) ids.delete(id);
    else ids.add(id);
    current[kind] = [...ids];
    this.setSelection(current);
  }

  screenToFlowPosition({ x, y }) {
    const rect = this.#root.getBoundingClientRect();
    return { x: (x - rect.left - this.#viewport.x) / this.#viewport.zoom, y: (y - rect.top - this.#viewport.y) / this.#viewport.zoom };
  }

  flowToScreenPosition({ x, y }) {
    const rect = this.#root.getBoundingClientRect();
    return { x: rect.left + this.#viewport.x + x * this.#viewport.zoom, y: rect.top + this.#viewport.y + y * this.#viewport.zoom };
  }

  #normalizeViewport({ x, y, zoom }) {
    if (![x, y, zoom].every(Number.isFinite)) throw new TypeError('Expected finite viewport x, y and zoom');
    return { x, y, zoom: clamp(zoom, this.#minZoom, this.#maxZoom) };
  }

  #applyViewport(viewport) {
    if (this.#scope.signal.aborted) return;
    this.#viewport = viewport;
    this.#renderViewport();
    this.#emit('viewportchange', this.getViewport());
  }

  setViewport(viewport, { duration = 0 } = {}) {
    const next = this.#normalizeViewport(viewport);
    if (this.#scope.signal.aborted) return;
    this.#pendingFit = false;
    cancelAnimationFrame(this.#viewFrame);
    if (!(duration > 0) || reducedMotion()) {
      this.#applyViewport(next);
      return;
    }
    const from = this.#viewport;
    const started = performance.now();
    const frame = now => {
      const elapsed = clamp((now - started) / duration, 0, 1);
      const time = 1 - (1 - elapsed) ** 3;
      if (elapsed < 1) this.#viewFrame = requestAnimationFrame(frame);
      this.#applyViewport({
        x: lerp(from.x, next.x, time), y: lerp(from.y, next.y, time), zoom: lerp(from.zoom, next.zoom, time),
      });
    };
    this.#viewFrame = requestAnimationFrame(frame);
  }

  zoomTo(zoom, { center, duration } = {}) {
    const target = clamp(zoom, this.#minZoom, this.#maxZoom);
    const point = center ?? { x: this.#root.clientWidth / 2, y: this.#root.clientHeight / 2 };
    const scale = target / this.#viewport.zoom;
    this.setViewport({
      x: point.x - (point.x - this.#viewport.x) * scale,
      y: point.y - (point.y - this.#viewport.y) * scale,
      zoom: target,
    }, { duration });
  }

  fitView({ padding = 44, duration = 0, maxZoom = 1 } = {}) {
    const width = this.#root.clientWidth;
    const height = this.#root.clientHeight;
    if (!width || !height) {
      this.#pendingFit = true;
      return;
    }
    const bounds = this.#bounds;
    const zoom = this.#fitZoom(bounds, width, height, padding, maxZoom);
    this.setViewport({
      x: width / 2 - (bounds.x + bounds.width / 2) * zoom,
      y: height / 2 - (bounds.y + bounds.height / 2) * zoom, zoom,
    }, { duration });
  }

  #fitZoom(bounds, width, height, padding, maxZoom) {
    const inset = Math.min(padding, Math.min(width, height) / 4);
    return clamp(Math.min(
      (width - inset * 2) / Math.max(1, bounds.width),
      (height - inset * 2) / Math.max(1, bounds.height),
      maxZoom,
    ), this.#minZoom, this.#maxZoom);
  }

  #stopLayout() {
    cancelAnimationFrame(this.#layoutFrame);
    this.#layoutFrame = 0;
  }

  autoLayout({ direction = 'LR', rankGap, nodeGap, duration = 330, fit = true, padding = 44 } = {}) {
    const positions = layoutGraph(this.getNodes(), this.getEdges(), { direction, rankGap, nodeGap });
    this.#stopLayout();
    const previous = new Map();
    for (const node of this.#nodes.values()) {
      previous.set(node.id, node.position);
      node.sourcePosition = direction === 'LR' ? 'right' : 'bottom';
      node.targetPosition = direction === 'LR' ? 'left' : 'top';
      this.#renderNode(node);
    }
    const destinations = [...this.#nodes.values()].map(node => ({ ...node, position: positions.get(node.id) }));
    const apply = fraction => {
      for (const node of this.#nodes.values()) {
        const a = previous.get(node.id);
        const b = positions.get(node.id);
        node.position = { x: lerp(a.x, b.x, fraction), y: lerp(a.y, b.y, fraction) };
      }
      this.#renderGeometry();
    };
    if (!(duration > 0) || reducedMotion() || !this.#nodes.size) {
      apply(1);
      if (fit) this.fitView({ padding });
      this.#emit('change', { reason: 'layout' });
      return;
    }
    if (fit && this.#root.clientWidth && this.#root.clientHeight) {
      const bounds = graphBounds(destinations);
      const { clientWidth: width, clientHeight: height } = this.#root;
      const zoom = this.#fitZoom(bounds, width, height, padding, 1);
      this.setViewport({ x: width / 2 - (bounds.x + bounds.width / 2) * zoom, y: height / 2 - (bounds.y + bounds.height / 2) * zoom, zoom }, { duration });
    } else if (fit) this.#pendingFit = true;
    const started = performance.now();
    const frame = now => {
      const elapsed = clamp((now - started) / duration, 0, 1);
      apply(1 - (1 - elapsed) ** 3);
      if (elapsed < 1) this.#layoutFrame = requestAnimationFrame(frame);
      else {
        this.#layoutFrame = 0;
        this.#emit('change', { reason: 'layout' });
      }
    };
    this.#layoutFrame = requestAnimationFrame(frame);
  }

  #localPoint(event) {
    const rect = this.#root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  #wheel(event) {
    if (this.#options.zoomOnScroll === false || event.target.closest(interactive)) return;
    if (this.#gesture) return;
    event.preventDefault();
    const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? this.#root.clientHeight : 1;
    this.zoomTo(this.#viewport.zoom * Math.exp(-event.deltaY * multiplier * 0.0017), { center: this.#localPoint(event) });
  }

  #setSpace(active) {
    this.#space = active;
    this.#root.dataset.space = active;
  }

  #pointerDown(event) {
    if (event.button !== 0 && event.button !== 1) return;
    const target = event.target;
    if (target.closest('.vf-controls, .vf-minimap')) return;
    const handle = target.closest('.vf-handle');
    if (!handle && target.closest(interactive) && !this.#space) return;
    if (this.#gesture && event.pointerType !== 'touch') return;

    const point = this.#localPoint(event);
    this.#pointers.set(event.pointerId, point);
    this.#root.setPointerCapture(event.pointerId);
    if (this.#pointers.size >= 2) {
      this.#finishGesture(true);
      this.#startPinch();
      event.preventDefault();
      return;
    }

    cancelAnimationFrame(this.#viewFrame);
    this.#stopLayout();
    if (!handle) this.#keyboardSource = undefined;
    this.#renderSelection();
    const nodeId = target.closest('.vf-node')?.dataset.nodeId;
    const edgeId = target.closest('.vf-edge')?.dataset.edgeId;
    const additive = event.metaKey || event.ctrlKey || event.shiftKey;
    const pan = this.#space || event.button === 1;
    let gesture = { mode: 'pan', point, view: this.getViewport() };
    if (!pan && handle) {
      if (handle.dataset.handle === 'source') gesture = { mode: 'connect', endpoint: handleEndpoint(handle), handle, point };
      else gesture = { mode: 'select', point };
      handle.focus({ preventScroll: true });
    } else if (!pan && nodeId != null) {
      const wasSelected = this.#selection.nodes.has(nodeId);
      if (!wasSelected || additive) this.#select('nodes', nodeId, additive);
      const positions = new Map([...this.#selection.nodes]
        .filter(id => this.#nodes.get(id)?.draggable !== false)
        .map(id => [id, this.#nodes.get(id)?.position]).filter(([, position]) => position));
      gesture = { mode: positions.has(nodeId) ? 'drag' : 'select', nodeId, positions, point, narrow: wasSelected && !additive };
      this.#nodeViews.get(nodeId)?.element.focus({ preventScroll: true });
    } else if (!pan && edgeId != null) {
      this.#select('edges', edgeId, additive);
      gesture = { mode: 'select', point };
      this.#edgeViews.get(edgeId)?.group.focus({ preventScroll: true });
    } else {
      this.#root.focus({ preventScroll: true });
      if (event.shiftKey && !pan) {
        gesture = { mode: 'box', point, initial: event.metaKey || event.ctrlKey ? this.getSelection() : { nodes: [], edges: [] } };
      }
    }
    this.#gesture = gesture;
    this.#root.dataset.gesture = gesture.mode;
    event.preventDefault();
  }

  #startPinch() {
    const [a, b] = this.#pointers.values();
    this.#gesture = { mode: 'pinch', distance: Math.max(distance(a, b), 1), view: this.getViewport(), point: midpoint(a, b) };
    this.#root.dataset.gesture = 'pinch';
  }

  #pointerMove(event) {
    if (!this.#gesture || !this.#pointers.has(event.pointerId)) return;
    const point = this.#localPoint(event);
    this.#pointers.set(event.pointerId, point);
    const gesture = this.#gesture;
    if (gesture.mode === 'pinch') {
      const [a, b] = this.#pointers.values();
      const center = midpoint(a, b);
      const zoom = clamp(gesture.view.zoom * distance(a, b) / gesture.distance, this.#minZoom, this.#maxZoom);
      const scale = zoom / gesture.view.zoom;
      this.#applyViewport({ x: center.x - (gesture.point.x - gesture.view.x) * scale, y: center.y - (gesture.point.y - gesture.view.y) * scale, zoom });
      return;
    }
    const dx = point.x - gesture.point.x;
    const dy = point.y - gesture.point.y;
    gesture.moved ||= Math.hypot(dx, dy) > 3;
    if (!gesture.moved) return;
    if (gesture.mode === 'pan') {
      this.#applyViewport({ x: gesture.view.x + dx, y: gesture.view.y + dy, zoom: gesture.view.zoom });
    } else if (gesture.mode === 'drag') {
      const zoom = this.#viewport.zoom;
      for (const [id, position] of gesture.positions) {
        const node = this.#nodes.get(id);
        if (node) node.position = { x: position.x + dx / zoom, y: position.y + dy / zoom };
      }
      this.#renderGeometry();
    } else if (gesture.mode === 'box') {
      this.#updateBox(gesture, point);
    } else if (gesture.mode === 'connect' && this.#nodes.has(gesture.endpoint.nodeId)) {
      const start = handlePoint(this.#nodes.get(gesture.endpoint.nodeId), 'source', gesture.endpoint.handleId);
      const end = this.screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const opposite = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' };
      this.#preview.setAttribute('d', edgeGeometry(start, { ...end, side: opposite[start.side] }).path);
      const hovered = this.#elementAt(event)?.closest('.vf-handle[data-handle="target"]');
      const candidate = hovered && this.#root.contains(hovered) ? hovered : undefined;
      if (gesture.target !== candidate) {
        gesture.target?.removeAttribute('data-connect-hover');
        gesture.target = candidate;
        gesture.target?.setAttribute('data-connect-hover', '');
      }
    }
  }

  #elementAt(event) {
    const owner = this.#root.getRootNode();
    return owner.elementFromPoint?.(event.clientX, event.clientY)
      ?? this.#host.ownerDocument.elementFromPoint(event.clientX, event.clientY);
  }

  #updateBox(gesture, point) {
    const x = Math.min(gesture.point.x, point.x);
    const y = Math.min(gesture.point.y, point.y);
    const width = Math.abs(point.x - gesture.point.x);
    const height = Math.abs(point.y - gesture.point.y);
    this.#selectionBox.hidden = false;
    Object.assign(this.#selectionBox.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
    const view = this.#viewport;
    const nodes = new Set(gesture.initial.nodes);
    for (const node of this.#nodes.values()) {
      const left = node.position.x * view.zoom + view.x;
      const top = node.position.y * view.zoom + view.y;
      if (left < x + width && top < y + height && left + node.width * view.zoom > x && top + node.height * view.zoom > y) nodes.add(node.id);
    }
    this.setSelection({ nodes: [...nodes], edges: gesture.initial.edges });
  }

  #pointerEnd(event, canceled) {
    if (!this.#pointers.delete(event.pointerId)) return;
    if (this.#gesture?.mode === 'pinch' && this.#pointers.size >= 2) {
      this.#startPinch();
      return;
    }
    const remaining = this.#gesture?.mode === 'pinch' ? this.#pointers.values().next().value : undefined;
    this.#finishGesture(canceled, event);
    if (remaining) {
      this.#gesture = { mode: 'pan', point: remaining, view: this.getViewport(), moved: true };
      this.#root.dataset.gesture = 'pan';
    }
  }

  #finishGesture(canceled, event) {
    const gesture = this.#gesture;
    if (!gesture) return;
    this.#gesture = undefined;
    delete this.#root.dataset.gesture;
    this.#selectionBox.hidden = true;
    this.#preview.removeAttribute('d');
    gesture.target?.removeAttribute('data-connect-hover');

    if (gesture.mode === 'drag' && gesture.moved) {
      if (canceled) {
        for (const [id, position] of gesture.positions) {
          const node = this.#nodes.get(id);
          if (node) node.position = position;
        }
        this.#renderGeometry();
      } else {
        this.#emit('change', { reason: 'drag' });
      }
    }
    if (canceled) return;
    if (gesture.mode === 'pan' && !gesture.moved) this.setSelection();
    if (gesture.mode === 'box' && !gesture.moved) this.setSelection(gesture.initial);
    if (gesture.mode === 'drag' && !gesture.moved && gesture.narrow) {
      this.setSelection({ nodes: [gesture.nodeId] });
    }
    if (gesture.mode === 'connect' && event && gesture.moved) {
      const handle = this.#elementAt(event)?.closest('.vf-handle[data-handle="target"]');
      if (handle && this.#root.contains(handle)) this.#connect(gesture.endpoint, handleEndpoint(handle));
    } else if (gesture.mode === 'connect' && !gesture.moved) {
      if (this.#root.contains(gesture.handle)) this.#activateHandle(gesture.handle);
    } else if (gesture.mode === 'select' && !gesture.moved && event) {
      const handle = this.#elementAt(event)?.closest('.vf-handle[data-handle="target"]');
      if (handle && this.#root.contains(handle)) this.#activateHandle(handle);
    }
  }

  #activateHandle(handle) {
    const endpoint = handleEndpoint(handle);
    if (handle.dataset.handle === 'source') {
      const active = this.#keyboardSource?.nodeId === endpoint.nodeId && this.#keyboardSource?.handleId === endpoint.handleId;
      this.#keyboardSource = active ? undefined : endpoint;
      this.#renderSelection();
      this.#live.textContent = this.#keyboardSource ? 'Source selected. Choose an input handle to connect.' : 'Connection canceled.';
      return;
    }
    if (!this.#keyboardSource) {
      this.#live.textContent = 'Choose an output handle first.';
      return;
    }
    if (this.#connect(this.#keyboardSource, endpoint)) {
      this.#keyboardSource = undefined;
      this.#renderSelection();
    }
  }

  #connect(from, to) {
    const source = from.nodeId;
    const target = to.nodeId;
    const sourceNode = this.#nodes.get(source);
    const targetNode = this.#nodes.get(target);
    if (!sourceNode || !targetNode || source === target) return false;
    const link = { source, target };
    if (from.handleId) link.sourceHandle = from.handleId;
    if (to.handleId) link.targetHandle = to.handleId;
    const duplicate = [...this.#edges.values()].some(edge =>
      edge.source === source && edge.target === target
      && findHandle(sourceNode, 'source', edge.sourceHandle)?.id === from.handleId
      && findHandle(targetNode, 'target', edge.targetHandle)?.id === to.handleId);
    if (!findHandle(sourceNode, 'source', from.handleId) || !findHandle(targetNode, 'target', to.handleId)
      || duplicate || this.#options.isValidConnection?.(link, this) === false) {
      this.#live.textContent = 'These handles cannot be connected.';
      return false;
    }
    const edge = this.addEdge(link);
    this.#live.textContent = `Connected ${sourceNode.data.label ?? source} to ${targetNode.data.label ?? target}.`;
    this.#emit('connect', edge);
    return true;
  }

  #keyDown(event) {
    if (event.defaultPrevented) return;
    if (event.key === 'Escape') {
      this.#keyboardSource = undefined;
      this.#renderSelection();
      this.setSelection();
      this.#finishGesture(true);
      this.#pointers.clear();
      return;
    }
    if (event.target.closest(interactive)) return;
    const nodeId = event.target.closest('.vf-node')?.dataset.nodeId;
    const edgeId = event.target.closest('.vf-edge')?.dataset.edgeId;
    if (event.code === 'Space' && event.target === this.#root) {
      this.#setSpace(true);
      event.preventDefault();
    } else if (event.key === 'Enter' || event.code === 'Space') {
      if (nodeId != null) this.#select('nodes', nodeId, event.shiftKey);
      else if (edgeId != null) this.#select('edges', edgeId, event.shiftKey);
      else return;
      event.preventDefault();
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      if (this.#options.deleteOnKey === false) return;
      const selection = this.getSelection();
      if (selection.nodes.length || selection.edges.length) {
        this.removeElements(selection);
        this.#root.focus({ preventScroll: true });
        event.preventDefault();
      }
    } else if (nodeId != null && event.key.startsWith('Arrow')) {
      const node = this.#nodes.get(nodeId);
      if (node.draggable === false) return;
      const step = event.shiftKey ? 20 : 5;
      const delta = {
        ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step],
      }[event.key];
      if (!delta) return;
      this.updateNode(nodeId, { position: { x: node.position.x + delta[0], y: node.position.y + delta[1] } });
      event.preventDefault();
    } else if (event.key === '+' || event.key === '=' || event.key === '-') {
      this.zoomTo(this.#viewport.zoom * (event.key === '-' ? 0.8 : 1.25), { duration: 150 });
      event.preventDefault();
    } else if (event.key === '0') {
      this.fitView({ duration: 200 });
      event.preventDefault();
    }
  }

  destroy() {
    if (this.#scope.signal.aborted) return;
    this.#scope.abort();
    this.#observer.disconnect();
    this.#stopLayout();
    cancelAnimationFrame(this.#viewFrame);
    this.#root.remove();
    mountedFlows.delete(this.#host);
  }
}

function createFlow(container, options) {
  return new VanillaFlow(container, options);
}

globalThis.VanillaFlow = Object.freeze({ version, createFlow, VanillaFlow, layoutGraph });
})();
