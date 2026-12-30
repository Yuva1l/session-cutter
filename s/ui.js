// What the pages share: making elements, one line of news, a title. No framework, no build.
export const main = document.getElementById('main');
const sayBox = document.getElementById('say');
let sayTimer = 0;

// Every word that came from outside goes in as a text node, never as HTML.
export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(9).filter((x) => x != null && x !== false));
  return el;
}
export const paper = (...k) => h('section', { class: 'paper' }, ...k);
export const say = (t) => { sayBox.textContent = t; clearTimeout(sayTimer); sayTimer = setTimeout(() => { sayBox.textContent = ''; }, 6000); };
export const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const day = (s) => new Date(s * 1000).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' });
export const show = (title, ...kids) => { main.replaceChildren(h('h1', null, title), ...kids.flat().filter(Boolean)); document.title = `${title} · Coacher`; };
