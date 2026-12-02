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
const backToCategories=document.createElement('button');
backToCategories.type='button';
backToCategories.className='settings-category-back';
backToCategories.textContent='Kategorie';
backToCategories.onclick=()=>settingsBack();
title.after(backToCategories);
const narrow = matchMedia('(orientation: portrait), (max-width:599px)');
const connection = document.getElementById('cinematicAISettings');
let selected = choices[0];
let page = 0;
let reading = false;
let visibleMemory;
const memoryDrafts=new Map();

function readMemory(field) {
  return field === 'oracle' ? readOracle().memory : readKaelMemory()[field];
}
function showMemoryEditor(editor) {
  if (editor === visibleMemory) return;
  visibleMemory = editor;
  if (!editor) return;
  const field=editor.dataset.memoryField;
  editor.querySelector('textarea').value=memoryDrafts.get(field)??readMemory(field);
  editor.querySelector('[role=status]').textContent=memoryDrafts.has(field)
    ?'Niezapisany szkic · zachowany w tej sesji.':'';

}

for (const editor of settings.querySelectorAll('[data-memory-field]')) {
  const area=editor.querySelector('textarea');
  const save=editor.querySelector('button');
  const status=editor.querySelector('[role=status]');
  const field=editor.dataset.memoryField;
  area.addEventListener('input',()=>{
    if(area.value===readMemory(field))memoryDrafts.delete(field);
    else memoryDrafts.set(field,area.value);
    status.textContent=memoryDrafts.has(field)?'Niezapisany szkic · zachowany w tej sesji.':'';
  });
  editor.addEventListener('submit',async event=>{
    event.preventDefault();
    if(save.disabled)return;
    const value=area.value;
    if(!value.trim()&&readMemory(field).trim()&&!confirm('Wyczyścić zapisaną treść tego pola pamięci?'))return;
    save.disabled=area.disabled=true;
    try{
      if(field==='oracle')await saveOracleMemory(value);
      else await writeKaelMemory({...readKaelMemory(),[field]:value});
      if(memoryDrafts.get(field)===value)memoryDrafts.delete(field);
      status.textContent='Pamięć zapisana na urządzeniu.';
    }catch{
      status.textContent='Nie udało się zapisać pamięci.';
    }finally{
      save.disabled=area.disabled=false;
    }
  });
}
document.addEventListener('pathfinder-backup-restored',()=>{
  memoryDrafts.clear();
  const editor=visibleMemory;
  visibleMemory=undefined;
  showMemoryEditor(editor);
});

let focusFrame;
function updateSettingsViewport(){
  const viewport=window.visualViewport;
  const field=document.activeElement;
  const active=!settings.classList.contains('hidden')&&field?.matches('textarea,input:not([type=checkbox],[type=range],[type=file])')&&content.contains(field);
  const height=viewport?.scale===1?Math.min(innerHeight,viewport.height):innerHeight;
  const passwordDialog=document.querySelector('.settings-backup-password[open]');
  if(passwordDialog){
    passwordDialog.style.setProperty('--backup-visible-height',Math.max(0,height-16)+'px');
    if(passwordDialog.contains(field)){
      requestAnimationFrame(()=>{
        if(document.activeElement!==field)return;
        const panel=passwordDialog.getBoundingClientRect(),target=field.getBoundingClientRect();
        if(target.top<panel.top+6)passwordDialog.scrollTop+=target.top-panel.top-6;
        else if(target.bottom>panel.bottom-6)passwordDialog.scrollTop+=target.bottom-panel.bottom+6;
      });
    }
  }
  const compact=Boolean(active&&height<320);
  settings.classList.toggle('settings-editing-compact',compact);
  if(compact){
    const available=Math.max(0,height+Math.min(0,(viewport?.offsetTop??0)-settings.getBoundingClientRect().top));
    settings.style.setProperty('--settings-visible-height',available+'px');
    cancelAnimationFrame(focusFrame);
    focusFrame=requestAnimationFrame(()=>{
      if(document.activeElement!==field)return;
      const panel=content.getBoundingClientRect(),target=field.getBoundingClientRect();
      if(target.top<panel.top+6)content.scrollTop+=target.top-panel.top-6;
      else if(target.bottom>panel.bottom-6)content.scrollTop+=target.bottom-panel.bottom+6;
    });
  }else settings.style.removeProperty('--settings-visible-height');
}
window.addEventListener('resize',updateSettingsViewport);
window.visualViewport?.addEventListener('resize',updateSettingsViewport);
document.addEventListener('focusin',event=>{
  if(settings.contains(event.target)||event.target.closest('.settings-backup-password'))updateSettingsViewport();
});
settings.addEventListener('focusout',()=>queueMicrotask(updateSettingsViewport));

function render() {
  const indexOnly = narrow.matches && !reading;
  index.hidden = narrow.matches && reading;
  title.hidden = indexOnly;
  backToCategories.hidden = !(narrow.matches && reading);
  content.hidden = indexOnly;
  title.textContent = selected.lastChild.textContent;
  for (const choice of choices) choice.setAttribute('aria-pressed', String(!indexOnly && choice === selected));
  let leaves;
  for (const panel of panels) {
    panel.hidden = indexOnly || panel.dataset.settingsPage !== selected.dataset.settingsOpen;
    if (!panel.hidden) leaves = [...panel.children];
  }
  if(content.dataset.leaf!==selected.dataset.settingsOpen+':'+page){
    content.scrollTop=0;
    content.dataset.leaf=selected.dataset.settingsOpen+':'+page;
  }
  leaves?.forEach((leaf, i) => { leaf.hidden = page !== i; });
  showMemoryEditor(settings.classList.contains('hidden') ? undefined : leaves?.[page]?.querySelector('.settings-memory'));
  pager.hidden = !leaves || leaves.length <= 1;
  if (!pager.hidden) {
    pager.querySelector('[role=status]').textContent = `${page + 1} / ${leaves.length}`;
    previous.disabled = page === 0;
    next.disabled = page === leaves.length - 1;
  }
  updateSettingsViewport();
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
    if (narrow.matches) {
      title.tabIndex = -1;
      title.focus();
    }
  };
}
previous.onclick = () => { page--; render(); };
next.onclick = () => { page++; render(); };
narrow.addEventListener('change', () => {
  if (narrow.matches && !settings.classList.contains('hidden')) reading = true;
  render();
});
document.getElementById('settingsOpen').addEventListener('click', () => queueMicrotask(render));
export function settingsBack() {
  if (!narrow.matches || !reading) return false;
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
