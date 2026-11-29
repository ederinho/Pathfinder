export function formSteps(root, groups, {submit}={}) {
  const pages = groups.map(([title,nodes])=>{
    const page=document.createElement('div');
    page.className='form-step';
    page.setAttribute('role','group');
    page.setAttribute('aria-label',title);
    page.append(...nodes);
    return page;
  });
  const navigation=document.createElement('div');
  navigation.className='form-step-navigation';
  navigation.setAttribute('aria-label','Etapy formularza');
  navigation.setAttribute('role','navigation');
  const indicator=document.createElement('span');
  indicator.setAttribute('aria-live','polite');
  const previous=document.createElement('button'), next=document.createElement('button');
  previous.type=next.type='button';
  previous.textContent='Wstecz';
  next.textContent='Dalej';
  navigation.append(previous,indicator,next);
  if(submit)navigation.append(submit);
  let current=0;
  function show(index,focus=false) {
    current=index;
    pages.forEach((page,number)=>page.hidden=number!==current);
    indicator.textContent=(current+1)+' / '+pages.length+' · '+groups[current][0];
    previous.disabled=current===0;
    next.hidden=current===pages.length-1;
    if(submit)submit.hidden=!next.hidden;
    if(focus)(pages[current].querySelector('input:not([type=hidden]),textarea,select,button')??indicator).focus();
  }
  function invalidIn(page) {
    return [...page.querySelectorAll('input,select,textarea')].find(control=>control.willValidate&&!control.validity.valid);
  }
  previous.onclick=()=>show(current-1,true);
  next.onclick=()=>{
    const invalid=invalidIn(pages[current]);
    if(invalid)invalid.reportValidity();
    else show(current+1,true);
  };
  if(root instanceof HTMLFormElement){
    root.noValidate=true;
    root.addEventListener('submit',event=>{
      const index=pages.findIndex(page=>invalidIn(page));
      if(index>=0){
        event.preventDefault();
        event.stopImmediatePropagation();
        show(index);
        invalidIn(pages[index]).reportValidity();
      }
    },true);
  }
  root.append(...pages,navigation);
  show(0);
  return {reset:()=>show(0)};
}
