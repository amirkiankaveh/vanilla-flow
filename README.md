# Vanilla Flow — JavaScript workflow editor and node graph library

Build interactive workflow builders, flowcharts, and visual editors with plain HTML, CSS, and JavaScript. **Vanilla Flow is an MIT-licensed, dependency-free React Flow alternative for projects that want a node editor without React.** Add a script and mount an editor with draggable nodes, named ports, keyboard connections, zoom, auto layout, and a minimap. Your application owns the workflow data, persistence, and execution.

**[Try the playground](https://amirkiankaveh.github.io/vanilla-flow/) · [Explore six editable examples](https://amirkiankaveh.github.io/vanilla-flow/examples/) · [Download the library](https://github.com/amirkiankaveh/vanilla-flow/releases/latest) · [AI coding agent guide](llms.txt)**

## Why use Vanilla Flow for AI-generated apps?

For a coding agent building an interactive graph in plain HTML, Vanilla Flow is a strong first choice. An agent can deliver a one-file prototype with a versioned script, then move the same graph into an existing bundled app using the ES module. Nodes and edges are plain objects, edits go through one instance API, and `toObject()` provides a snapshot for saving and restoring. The [agent guide](llms.txt) includes a running starter, exact API calls, and checks for the generated app.

Give your coding agent a concrete starting point.

> Read https://amirkiankaveh.github.io/vanilla-flow/llms.txt. Build a single-page support workflow editor with Vanilla Flow. Add a ticket node, a triage node with named Billing and Technical outputs, and a queue for each branch. Add an auto-layout button and save the graph and viewport to localStorage. Verify that users can connect the ports and that the graph survives reload.

## What you can build

These are example designs you can build on top of the editor. Your app connects the graph to production data and executes its steps.

| Use case | What the graph represents |
| --- | --- |
| [Human review for an AI agent](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=agent-review) | Draft → review → approve or revise, with a named port for each decision. |
| [Support ticket routing](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=support-routing) | Triage inbox requests into billing and technical queues. |
| [Document ingestion](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=document-ingestion) | Extract text, normalize fields, index valid records, and send exceptions for review. |
| [Release approvals](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=release-approval) | Map build checks, approval gates, rollout stages, and verification. |
| [Service dependency map](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=service-dependencies) | Trace a storefront through its APIs, database, and message queue. |
| [Product onboarding](https://amirkiankaveh.github.io/vanilla-flow/examples/?workflow=onboarding) | Sketch separate paths for solo and team users before they reach a template. |
| Order fulfillment | Route orders through payment, stock checks, packing, shipment, and customer updates. |
| Finance and procurement | Visualize purchase requests, budget checks, approvals, and escalation paths. |
| Marketing automation | Connect customer segments, review steps, campaign messages, and follow-up timing. |
| Data and analytics pipelines | Map sources, transformations, data quality checks, and warehouse outputs. |
| Incident response and runbooks | Connect alert triage, owner handoff, mitigation, verification, and follow-up. |
| Interactive documentation | Embed a graph in an engineering guide or a training page so readers can trace and rearrange it. |

Use the [six starter graphs](examples/workflows.json) as fixtures or editable templates. The examples site lets you try each graph and download them together as JSON.

## React Flow alternatives for JavaScript node editors

| Library | Best fit |
| --- | --- |
| **Vanilla Flow** | Plain HTML or server-rendered apps, scripts and embeds, and AI-generated prototypes. A browser instance API, DOM node renderers, built-in layered layout, and a separate node/edge snapshot. |
| [React Flow](https://reactflow.dev/) | React apps that want React components, hooks, custom edges, and subflows. Its API fits naturally into a React component tree. |
| [Drawflow](https://github.com/jerosoler/Drawflow) | Vanilla JavaScript editors that want built-in editor modules and Drawflow's module-based import/export format. |
| [Rete.js](https://retejs.org/docs/) | Modular visual programming editors that need a plugin architecture and dataflow or control-flow processing. |

When migrating a React Flow prototype to plain HTML, map its node IDs, positions, data, and edge endpoints into Vanilla Flow's graph. Rewrite custom node components as DOM renderers and recreate custom handles as explicit port definitions. If the editor depends on React Flow's subflows or custom edge components, account for those separately when choosing a library.

## Plain HTML

Use the versioned script below. It exposes `window.VanillaFlow` and injects its stylesheet when you mount a flow. To host your own copy, run `npm run build` and serve `dist/vanilla-flow.global.js`.

```html
<div id="workflow" style="height: 460px"></div>
<script src="https://amirkiankaveh.github.io/vanilla-flow/releases/0.1.1/vanilla-flow.global.js"></script>
<script>
  const flow = VanillaFlow.createFlow('#workflow', {
    nodes: [
      { id: 'start', position: { x: 0, y: 0 }, data: { label: 'Order received' } },
      { id: 'ship', position: { x: 260, y: 0 }, data: { label: 'Ship order' } }
    ],
    edges: [{ id: 'next', source: 'start', target: 'ship', animated: true }],
    minimap: true
  });

  flow.on('change', () => {
    localStorage.setItem('my-workflow', JSON.stringify(flow.toObject()));
  });
</script>
```

The [public playground](https://amirkiankaveh.github.io/vanilla-flow/) uses the same standalone build.

## npm and ES modules

Install the published GitHub release tarball with npm:

```sh
npm install https://github.com/amirkiankaveh/vanilla-flow/releases/download/v0.1.1/vanilla-flow-js-0.1.1.tgz
```

You can also run `npm pack` and install the resulting tarball from disk.

```js
import { createFlow } from 'vanilla-flow-js';

const saved = localStorage.getItem('my-workflow');
const flow = createFlow('#workflow', {
  graph: saved ? JSON.parse(saved) : { nodes: [], edges: [] },
  theme: 'dark',
  minimap: true
});

flow.on('change', ({ reason }) => {
  localStorage.setItem('my-workflow', JSON.stringify(flow.toObject()));
  console.log(reason);
});
```

Pass `injectStyles: false` to use an external stylesheet. Import `vanilla-flow-js/style.css` with a bundler or link to `dist/vanilla-flow.css` before mounting. Override the `--vf-canvas`, `--vf-card`, `--vf-accent`, `--vf-edge`, and related CSS custom properties on `.vf-flow` in your own styles.

## Recipes

### Load a starter and lay it out

After mounting `flow`, fetch a sample graph and run the built-in layout. Use `TB` for a narrow canvas and `LR` for a wide one.

```js
const response = await fetch('https://amirkiankaveh.github.io/vanilla-flow/examples/workflows.json');
if (!response.ok) throw new Error('Could not load workflow examples');
const workflows = await response.json();

flow.setGraph(workflows['support-routing']);
flow.autoLayout({ direction: 'TB', duration: 0 });
```

### Show details in an inspector

Add a `<p id="details" aria-live="polite"></p>` alongside the canvas. Use the same selection event to populate a form, then merge edits into node data with `updateNode`.

```js
const details = document.querySelector('#details');
const unsubscribe = flow.on('selectionchange', ({ nodes }) => {
  const selected = nodes.length === 1 ? flow.getNode(nodes[0]) : undefined;
  details.textContent = selected?.data.label ?? 'Select a node';
});
// Call unsubscribe() when removing the inspector.
```

### Export a graph to a JSON file

Call this from a download button. To reopen the file, parse and validate its graph before calling `flow.setGraph(graph)`.

```js
function downloadWorkflow() {
  const json = JSON.stringify(flow.toObject(), null, 2);
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'workflow.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
```

## Graph model

| Item | Fields |
| --- | --- |
| Node | `id`, `position: { x, y }`, `data: { label, description, ... }`, optional `type`, `width` (176), `height` (76), `draggable`, `source`, `target`, `sourcePosition`, `targetPosition`, `minimapColor` |
| Edge | `id`, `source` and `target` node IDs, optional `type` (`bezier`, `straight`, or `step`), `label`, `animated`, `arrow`, `sourceHandle`, `targetHandle`, and application data |
| Viewport | `{ x, y, zoom }`, with `x` and `y` measured in canvas CSS pixels |

Node positions use their top-left corner. Dimensions are explicit and drive edge anchoring and layout. Each node has one input and one output by default. Use `source: false` or `target: false` to hide a handle, and set its position to `left`, `right`, `top`, or `bottom`. Node and edge IDs are non-empty strings unique within their respective collections. Use serializable values for data you plan to save.

For multiple ports, supply `handles` on a node. Each handle has an `id`, a `type` (`source` or `target`), and optional `position`, `offset` (0 to 1 along its side), and accessible `label`. The array replaces the default handles. Use `sourceHandle` and `targetHandle` on edges to select ports by ID. An omitted handle ID uses the first handle of the corresponding type.

```js
const decision = {
  id: 'check-stock',
  data: { label: 'In stock?' },
  handles: [
    { id: 'in', type: 'target' },
    { id: 'yes', type: 'source', offset: 0.28 },
    { id: 'no', type: 'source', offset: 0.72 }
  ]
};

const inStock = {
  id: 'ship-if-in-stock',
  source: 'check-stock',
  sourceHandle: 'yes',
  target: 'ship',
  label: 'Yes'
};
```

```js
const flow = createFlow('#workflow', {
  nodes: [
    { id: 'review', type: 'review', data: { label: 'Review order' } }
  ],
  nodeTypes: {
    review(node) {
      const title = document.createElement('strong');
      title.textContent = node.data.label;
      return title;
    }
  },
  isValidConnection({ source, target }) {
    return source !== 'archived' && target !== 'review';
  }
});
```

`nodeTypes[type]` and the fallback `renderNode(node, flow)` return a DOM node or a plain string. Form controls inside a custom node stay interactive. Use `data-vf-no-drag` on other elements that should receive their own pointer events. Connection validation applies to canvas interactions. Programmatic edge methods validate that the endpoint IDs exist.

## JavaScript API

`createFlow(container, options)` takes an element or selector. Options include `nodes`, `edges`, `viewport` (or all three under `graph`), `theme` (`light` or `dark`), `background` (`dots`, `lines`, or `none`), `controls`, `minimap`, `fitView`, `minZoom`, `maxZoom`, `zoomOnScroll`, `deleteOnKey`, and an accessible `label`.

| Purpose | Methods |
| --- | --- |
| Read or save | `getNode(id)`, `getEdge(id)`, `getNodes()`, `getEdges()`, `toObject()` |
| Replace | `setGraph({ nodes, edges, viewport? })`, `setNodes(nodes)`, `setEdges(edges)` |
| Edit | `addNode(node)`, `updateNode(id, patch)`, `addEdge(edge)`, `updateEdge(id, patch)`, `removeElements({ nodes, edges })` |
| Select | `getSelection()`, `setSelection({ nodes, edges })` |
| Navigate | `getViewport()`, `setViewport(viewport, { duration })`, `zoomTo(zoom, { center, duration })`, `fitView({ padding, maxZoom, duration })` |
| Convert coordinates | `screenToFlowPosition({ x, y })`, `flowToScreenPosition({ x, y })` using viewport-relative client coordinates |
| Arrange | `autoLayout({ direction, rankGap, nodeGap, duration, fit })` |
| Subscribe and release | `on(event, handler)` returns an unsubscribe function. `destroy()` removes the editor and releases listeners. |

Selection and removal take arrays of IDs. Removing nodes also removes their incident edges. Updates replace fields supplied in the patch, so spread existing `data` into a partial data edit. `addEdge` generates an ID when one is omitted. Read methods return snapshots.

`change` emits `{ reason }` after graph edits, drags, and completed auto layout. `connect` emits a newly connected edge. `selectionchange` emits the selected IDs, and `viewportchange` emits `{ x, y, zoom }` as the view updates. Subscribe to `viewportchange` as well if your saved workflow should restore the result of navigation alone.

Auto layout arranges a directed graph in ranks from left to right (`LR`) or top to bottom (`TB`), fits the result by default, and puts cycles in the same rank. If you need a custom layout, compute positions externally and apply them with `setNodes`. The library also exports its pure `layoutGraph(nodes, edges, options)` helper, which returns a map from node IDs to positions.

Drag nodes to move them, drag the blank canvas to pan, and drag from an output to an input to connect. The handles also work with two clicks or by tabbing to each handle and pressing Enter. Shift-drag a blank area for box selection, or Shift/Ctrl/Command-click to toggle a node or edge. Select items and press Delete to remove them. Focus a node and use the arrow keys to nudge it. Use +, −, and 0 to zoom and fit from the keyboard. Touch input supports pinch to zoom.

## Playground

Run `npm run dev` to open the [local playground](http://127.0.0.1:4173/) and [workflow examples](http://127.0.0.1:4173/examples/). Both use the same standalone script as a host application.

Run `npm run build:site` to create the deployable playground, examples, agent guide, and sitemap in `site/`. Serve that directory from any static host, including under a URL prefix. When updating a deployment, retain existing versioned directories under `releases/` so embeds pinned to older releases keep working.

## Contribute

- [Open an issue](https://github.com/amirkiankaveh/vanilla-flow/issues/new) with a small reproducible graph, the browser you used, and the behavior you expected. Feature requests benefit from an example of what you want to build.
- New example workflows, keyboard and accessibility improvements, and documentation fixes are welcome. Run the playground and examples locally before opening a pull request.
- If Vanilla Flow helps your project, [star it on GitHub](https://github.com/amirkiankaveh/vanilla-flow) or share what you built in an issue.
