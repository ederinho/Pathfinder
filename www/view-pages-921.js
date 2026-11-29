function control(label, callback) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', callback);
  return button;
}

export function viewPages(root, entries, size, state = {page:0}) {
  const content = document.createElement('div');
  content.className = 'view-page-content';
  const bar = document.createElement('div');
  bar.className = 'view-page-controls';
  const status = document.createElement('span');
  status.setAttribute('aria-live','polite');
  const prev = control('Poprzednia',()=>{state.page--; draw();});
  const next = control('Następna',()=>{state.page++; draw();});
  bar.append(prev,status,next);
  root.replaceChildren(content,bar);
  function draw() {
    const count = typeof size==='function' ? size() : size;
    const total = Math.max(1, Math.ceil(entries.length/count));
    state.page = Math.max(0, Math.min(state.page,total-1));
    content.replaceChildren(...entries.slice(state.page*count,(state.page+1)*count));
    prev.disabled = state.page===0;
    next.disabled = state.page+1===total;
    status.textContent = 'Strona '+(state.page+1)+' / '+total;
    bar.hidden = total===1;
  }
  draw();
  return draw;
}

export function textPages(text, limit) {
  const chars = Array.from(text);
  const pages = [];
  let start = 0;
  while (chars.length-start > limit) {
    const window = chars.slice(start,start+limit);
    const boundary = window.findLastIndex(char=>/\s/u.test(char));
    const end = start+(boundary>limit/2?boundary+1:limit);
    pages.push(chars.slice(start,end).join(''));
    start=end;
  }
  pages.push(chars.slice(start).join(''));
  return pages;
}
