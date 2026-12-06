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
