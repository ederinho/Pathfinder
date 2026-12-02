import {formSteps} from './form-wizard-921.js';

function setup(id, formId, groups) {
  const dialog=document.getElementById(id);
  const form=document.getElementById(formId);
  const rows=groups.map(([title,...ids])=>[title,ids.map(id=>{
    const control=document.getElementById(id);
    return control.closest('label')??(id==='extras'?control.closest('details'):control);
  })]);
  const submit=form.querySelector('button[type=submit], button:not([type])');
  const steps=formSteps(form,rows,{submit});
  dialog.addEventListener('close',steps.reset);
}

setup('editor','form',[
  ['Zlecenie','template','name','type'],
  ['Termin i nagroda','honorLabel','difficulty','xp'],
  ['Atrybuty','stat','extras'],
  ['Etapy','steps','cancel'],
]);
setup('forgeDialog','profileForm',[
  ['Tożsamość','heroName','heroTitle','heroArchetype'],
  ['Opis','heroDescription','forgePrompt','forgeSelfie'],
  ['Portret','portraitFile','removePortrait','forgePreview','forgeStatus'],
]);

function keepEditorFieldVisible() {
  const field=document.activeElement;
  const viewport=window.visualViewport;
  if(viewport && viewport.scale!==1)return;
  if(field?.matches('input,textarea,select') && field.closest('#editor[open],#forgeDialog[open]')){
    field.scrollIntoView({block:'nearest',inline:'nearest'});
  }
}

window.addEventListener('resize',keepEditorFieldVisible);
window.visualViewport?.addEventListener('resize',keepEditorFieldVisible);
