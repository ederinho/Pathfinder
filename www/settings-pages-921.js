import {readKaelMemory, writeKaelMemory, readOracle, saveOracleMemory} from './app-921.js';
import {openServerSettings} from './server-921.js';

const settings = document.getElementById('settingsDialog');
const index = settings.querySelector('.settings-categories');
const choices = [...index.querySelectorAll('button')];
const panels = [...settings.querySelectorAll('[data-settings-page]')];
const title = settings.querySelector('.settings-category-title');
const content = settings.querySelector('.settings-pages');
const pager = settings.querySelector('.settings-pager');
const previous = pager.querySelector('[data-settings-prev]');
const next = pager.querySelector('[data-settings-next]');
const portrait = matchMedia('(orientation: portrait)');
const connection = document.getElementById('cinematicAISettings');
let selected = choices[0];
let page = 0;
let reading = false;
let visibleMemory;

function readMemory(field) {
  return field === 'oracle' ? readOracle().memory : readKaelMemory()[field];
}
function showMemoryEditor(editor) {
  if (editor === visibleMemory) return;
  visibleMemory = editor;
  if (!editor) return;
  editor.querySelector('textarea').value = readMemory(editor.dataset.memoryField);
  editor.querySelector('[role=status]').textContent = '';
}

for (const editor of settings.querySelectorAll('[data-memory-field]')) {
  editor.addEventListener('submit', async event => {
    event.preventDefault();
    const area = editor.querySelector('textarea');
    const save = editor.querySelector('button');
    const status = editor.querySelector('[role=status]');
    const field = editor.dataset.memoryField;
    if (save.disabled) return;
    save.disabled = area.disabled = true;
    try {
      if (field === 'oracle') await saveOracleMemory(area.value);
      else await writeKaelMemory({...readKaelMemory(), [field]: area.value});
      status.textContent = 'Pamięć zapisana na urządzeniu.';
    } catch {
      status.textContent = 'Nie udało się zapisać pamięci.';
    } finally {
      save.disabled = area.disabled = false;
    }
  });
}

function render() {
  const indexOnly = portrait.matches && !reading;
  index.hidden = portrait.matches && reading;
  title.hidden = indexOnly;
  content.hidden = indexOnly;
  title.textContent = selected.lastChild.textContent;
  for (const choice of choices) choice.setAttribute('aria-pressed', String(!indexOnly && choice === selected));
  let leaves;
  for (const panel of panels) {
    panel.hidden = indexOnly || panel.dataset.settingsPage !== selected.dataset.settingsOpen;
    if (!panel.hidden) leaves = [...panel.children];
  }
  leaves?.forEach((leaf, i) => { leaf.hidden = page !== i; });
  showMemoryEditor(settings.classList.contains('hidden') ? undefined : leaves?.[page]?.querySelector('.settings-memory'));
  pager.hidden = !leaves || leaves.length <= 1;
  if (!pager.hidden) {
    pager.querySelector('[role=status]').textContent = `${page + 1} / ${leaves.length}`;
    previous.disabled = page === 0;
    next.disabled = page === leaves.length - 1;
  }
  if (connection.getClientRects().length) {
    if (!connection.firstChild) openServerSettings(connection);
  } else {
    clearToken();
  }
}
for (const choice of choices) {
  choice.onclick = () => {
    if (selected !== choice) page = 0;
    selected = choice;
    reading = true;
    render();
    if (portrait.matches) {
      title.tabIndex = -1;
      title.focus();
    }
  };
}
previous.onclick = () => { page--; render(); };
next.onclick = () => { page++; render(); };
portrait.addEventListener('change', () => {
  if (portrait.matches && !settings.classList.contains('hidden')) reading = true;
  render();
});
document.getElementById('settingsOpen').addEventListener('click', () => queueMicrotask(render));
export function settingsBack() {
  if (!portrait.matches || !reading) return false;
  reading = false;
  render();
  selected.focus();
  return true;
}
if (window.Capacitor?.isNativePlatform?.()) {
  connection.hidden = false;
  document.getElementById('settingsAIBrowser').hidden = true;
}
function clearToken() {
  const token = connection.querySelector('input[type=password]');
  if (token) token.value = '';
}
new MutationObserver(() => {
  if (settings.classList.contains('hidden')) {
    showMemoryEditor(undefined);
    clearToken();
  }
}).observe(settings, {attributes: true, attributeFilter: ['class']});

const textAnimation = document.getElementById('livingTextFx');
const textPreference = 'pathfinder-text-fx';
try {
  textAnimation.checked = (localStorage.getItem(textPreference) ?? localStorage.getItem('pathfinder-fx')) !== '0';
  // Preserve the previous shared preference before the controls become independent.
  if (localStorage.getItem(textPreference) === null) localStorage.setItem(textPreference, textAnimation.checked ? '1' : '0');
} catch {
  textAnimation.checked = true;
}
function syncTextAnimation() {
  document.body.classList.toggle('text-fx-off', !textAnimation.checked);
}
textAnimation.addEventListener('change', () => {
  syncTextAnimation();
  try { localStorage.setItem(textPreference, textAnimation.checked ? '1' : '0'); } catch {}
});
syncTextAnimation();

for (const output of settings.querySelectorAll('output')) {
  const slider = document.getElementById(output.htmlFor.value);
  const showValue = () => { output.value = `${slider.value}%`; };
  slider.addEventListener('input', showValue);
  showValue();
}
render();
