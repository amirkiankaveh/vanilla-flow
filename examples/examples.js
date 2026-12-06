const picker = document.querySelector('#workflow-example');
const canvas = document.querySelector('#example-canvas');
const status = document.querySelector('#example-status');
const reset = document.querySelector('#reset-example');

async function loadExamples() {
  const response = await fetch('./workflows.json');
  if (!response.ok) throw new Error(`Example data returned HTTP ${response.status}`);
  const workflows = await response.json();

  const flow = window.VanillaFlow.createFlow(canvas, {
    label: 'Workflow example editor',
    theme: 'dark',
    minimap: true,
    fitView: false,
  });

  function showExample() {
    flow.setGraph(workflows[picker.value]);
    flow.autoLayout({ direction: canvas.clientWidth < 640 ? 'TB' : 'LR', duration: 0 });
  }

  const requested = new URLSearchParams(location.search).get('workflow');
  if (Object.hasOwn(workflows, requested)) picker.value = requested;
  showExample();

  picker.addEventListener('change', () => {
    showExample();
    const url = new URL(location.href);
    url.searchParams.set('workflow', picker.value);
    history.replaceState(null, '', url);
  });
  reset.addEventListener('click', showExample);
  picker.disabled = false;
  reset.disabled = false;
}

loadExamples().catch(error => {
  status.textContent = 'The interactive examples could not load. Download the example graphs to use them locally.';
  console.error(error);
});
