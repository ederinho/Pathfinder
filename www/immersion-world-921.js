export function contextMenu(title,actions,style){
  const dialog=document.createElement('dialog');
  dialog.className='scene-context';
  if(style)dialog.classList.add(style);
  dialog.setAttribute('aria-label',title);
  const heading=document.createElement('h3');heading.textContent=title;
  dialog.append(heading);
  for(const {label,activate} of actions){
    const item=document.createElement('button');
    item.type='button';item.textContent=label;
    item.onclick=()=>{dialog.close();activate()};
    dialog.append(item);
  }
  const close=document.createElement('button');
  close.type='button';close.textContent='Zamknij';close.onclick=()=>dialog.close();
  dialog.append(close);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  dialog.showModal();
}
