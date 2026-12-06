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
