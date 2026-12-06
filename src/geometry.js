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
