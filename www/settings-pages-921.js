const dialog = document.getElementById('settingsDialog');
const list = dialog.querySelector('.settings-categories');
const back = dialog.querySelector('.settings-back');
const panels = [...dialog.querySelectorAll('[data-settings-page]')];
let previous;

function show(page, focus = true) {
  list.hidden = Boolean(page);
  back.hidden = !page;
  for (const panel of panels) panel.hidden = panel.dataset.settingsPage!==page;
  if (focus) (page ? back : previous ?? list.querySelector('button'))?.focus();
}
for (const button of list.querySelectorAll('[data-settings-open]')) {
  button.addEventListener('click',()=>{
    previous = button;
    show(button.dataset.settingsOpen);
  });
}
back.addEventListener('click',()=>show());
dialog.addEventListener('cancel', event => {
  if (!list.hidden) return;
  event.preventDefault();
  show();
});
dialog.addEventListener('close',()=>show(undefined,false));
show(undefined,false);
