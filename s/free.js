// The page that only cuts: no account, no server, nothing sent. Built into a folder of plain files by product/free.py.
import { sessionPages } from './session.js';
import { day, h, many, paper, say, show } from './ui.js';

function act(label, fn, props = {}) {
  const b = h('button', { type: 'button', class: 'btn', ...props, onclick: async () => { b.disabled = true; try { await fn(b); } catch (e) { say(e.message); } finally { b.disabled = false; } } }, label);
  return b;
}
const none = async () => { throw new Error('This page has no server.'); };
sessionPages({ h, paper, say, many, day, show, act, free: true, go() {}, api: none, put: none, form() {}, loadMe: none, getMe: () => null, carry() {}, signedOut() {}, offer: () => ({ tricks: {} }) }).cut();
