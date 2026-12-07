// Lanternlight Garden — bootstrap, inventory UI, hotspot wiring and screenshots.
// Shot mode (?shot=start|play|win&seed=1) stages a fixed state so screenshots
// are deterministic renders of the game's own code.
import { createGame, ITEMS } from './logic.js';
import { createRenderer } from './scene.js';
import { createAudio } from './audio.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const canvas = document.getElementById('game');
const dialogueText = document.getElementById('dialogue-text');
const itemsEl = document.getElementById('items');
const statusEl = document.getElementById('status');
const winEl = document.getElementById('win');

const game = createGame();
const renderer = createRenderer(canvas);
const audio = createAudio();
const state = game.state;

const KEY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffd97a" stroke-width="2"><circle cx="8" cy="8" r="4"/><path d="M11 11 L20 20 M16 16 L19 13 M18 18 L21 15"/></svg>';
const OIL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffd97a" stroke-width="2"><path d="M10 3 L14 3 L15 8 L18 12 A5 5 0 1 1 8 12 L11 8 Z"/><path d="M12 13 L12 18"/></svg>';

function renderInventory() {
  itemsEl.innerHTML = '';
  const inv = game.inventory();
  for (const item of inv) {
    const b = document.createElement('button');
    b.className = 'item' + (state.selected === item.id ? ' selected' : '');
    b.innerHTML = (item.id === 'key' ? KEY_SVG : OIL_SVG) + `<span>${item.name}</span>`;
    b.title = item.hint;
    b.setAttribute('aria-label', `${item.name} — ${item.hint}`);
    b.addEventListener('click', () => {
      state.selected = state.selected === item.id ? null : item.id;
      audio.click();
      if (state.selected) {
        game.say(`${item.name} in hand. ${item.hint}`);
      } else {
        game.say('Wren puts the item away.');
      }
      sync();
    });
    itemsEl.appendChild(b);
  }
  if (inv.length === 0) {
    const s = document.createElement('span');
    s.className = 'item empty';
    s.textContent = 'Empty — click around the garden';
    itemsEl.appendChild(s);
  }
}

function sync() {
  dialogueText.textContent = state.dialogue;
  statusEl.textContent = state.dialogue;
  renderInventory();
  winEl.classList.toggle('show', state.won);
  renderer.draw(state, performance.now());
}

document.querySelectorAll('.hotspot').forEach((el) => {
  el.addEventListener('click', () => {
    const before = state.won;
    const result = game.clickHotspot(el.dataset.hotspot);
    if (result === 'key' || result === 'oil') audio.pickup();
    else if (result === 'unlocked' || result === 'lit') audio.unlock();
    else audio.click();
    if (state.won && !before) audio.win();
    sync();
  });
});

document.getElementById('again').addEventListener('click', () => {
  game.reset();
  sync();
});

function stageShot(name) {
  if (name === 'play') {
    state.hasKey = true; state.hasOil = true;
    game.say('Two things in hand: a brass key and an oil flask. The lantern first, then the gate.');
  } else if (name === 'win') {
    state.hasKey = true; state.hasOil = true;
    state.lanternOiled = true; state.lanternLit = true; state.gateOpen = true; state.won = true;
    game.say('The light returns to Lanternlight Garden!');
  }
  sync();
  // Paint twice so gradients and glow settle, then signal readiness.
  let painted = 0;
  (function paint() {
    renderer.draw(state, 1200);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  })();
}

if (shot) {
  stageShot(shot);
} else {
  sync();
  // Gentle firefly shimmer while playing.
  (function loop(t) {
    if (!state.won) renderer.draw(state, t);
    requestAnimationFrame(loop);
  })(0);
}
