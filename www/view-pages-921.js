function control(label, callback) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', callback);
  return button;
}

const responsivePages = new WeakMap();
function resizePages() {
  for (const root of document.querySelectorAll('[data-responsive-pages]')) {
    responsivePages.get(root)?.();
  }
}
globalThis.window?.addEventListener('resize',resizePages);
globalThis.window?.visualViewport?.addEventListener('resize',resizePages);

export function playerPageSize(rowHeight, columns, max) {
  return () => {
    const viewport = window.visualViewport;
    const height = viewport?.scale===1 ? Math.min(innerHeight,viewport.height) : innerHeight;
    const reserved = innerWidth > innerHeight ? 245 : 320;
    return Math.min(max, Math.max(1, Math.floor((height-reserved)/rowHeight))*columns);
  };
}

export function viewPages(root, entries, size, state = {page:0}, render = entry => entry) {
  const content = document.createElement('div');
  content.className = 'view-page-content';
  const bar = document.createElement('div');
  bar.className = 'view-page-controls';
  const status = document.createElement('span');
  status.setAttribute('aria-live','polite');
  const turn=direction=>{
    state.page+=direction;
    draw();
    root.dispatchEvent(new CustomEvent('pathfinder-page-turn',{bubbles:true,detail:direction}));
  };
  const prev = control('Poprzednia',()=>turn(-1));
  const next = control('Następna',()=>turn(1));
  bar.append(prev,status,next);
  root.replaceChildren(content,bar);
  let previousCount;
  function draw(preserve = false) {
    const count = typeof size==='function' ? size() : size;
    if (preserve && count===previousCount) return;
    if (preserve && previousCount) state.page = Math.floor(state.page*previousCount/count);
    previousCount = count;
    const total = Math.max(1, Math.ceil(entries.length/count));
    state.page = Math.max(0, Math.min(state.page,total-1));
    content.replaceChildren(...entries.slice(state.page*count,(state.page+1)*count).map(render));
    prev.disabled = state.page===0;
    next.disabled = state.page+1===total;
    status.textContent = 'Strona '+(state.page+1)+' / '+total;
    bar.hidden = total===1;
  }
  if (typeof size==='function') {
    root.dataset.responsivePages = '';
    responsivePages.set(root, () => draw(true));
  } else if(responsivePages.delete(root)) {
    delete root.dataset.responsivePages;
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
