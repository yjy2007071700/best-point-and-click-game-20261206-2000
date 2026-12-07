// Lanternlight Garden — entry bootstrap, responsive stage scaling, interaction loop, and screenshot staging.
// Deterministic shot mode (?shot=play|start|lantern|win) renders exact frames of the live engine.

import { createAudioEngine } from './audio.js';
import {
  commandWrenWalk,
  createWrenController,
  snapWrenTo,
  updateWrenMotion,
} from './characters.js';
import { DIALOGUE, getDynamicHotspotLabel } from './dialogue.js';
import { renderSatchel } from './inventory.js';
import { createPuzzle } from './puzzle.js';
import { createSceneRenderer } from './scene.js';

const params = new URLSearchParams(window.location.search);
const shotParam = params.get('shot');

const stageEl = document.getElementById('stage');
const canvas = document.getElementById('game');
const dialogueText = document.getElementById('dialogue-text');
const itemsEl = document.getElementById('items');
const satchelTipEl = document.getElementById('satchel-tip');
const statusEl = document.getElementById('status');
const winEl = document.getElementById('win');
const soundBtn = document.getElementById('sound-toggle');
const hotspotEls = [...document.querySelectorAll('.hotspot')];

const puzzle = createPuzzle();
const state = puzzle.state;
const wren = createWrenController();
const renderer = createSceneRenderer(canvas);
const audio = createAudioEngine();

let hoveredHotspot = null;
let forcedFocusHotspot = null;

const HOTSPOT_FX = {
  well: { x: 349, y: 368, color: 'rgba(255, 214, 114, ALPHA)' },
  pot: { x: 924, y: 520, color: 'rgba(255, 230, 128, ALPHA)' },
  lantern: { x: 720, y: 290, color: 'rgba(255, 206, 94, ALPHA)' },
  gate: { x: 1123, y: 382, color: 'rgba(214, 232, 255, ALPHA)' },
};

export function fitStageToViewport() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stageEl.style.transform = `scale(${scale > 0 ? scale : 1})`;
}

export function syncUI() {
  dialogueText.textContent = state.dialogue;
  statusEl.textContent = state.dialogue;
  stageEl.classList.toggle('has-item', Boolean(state.selected));
  stageEl.classList.toggle('is-won', state.won);

  renderSatchel(itemsEl, puzzle.inventory(), state.selected, (itemId) => {
    puzzle.toggleItem(itemId);
    audio.click();
    syncUI();
  });

  if (state.selected === 'oil') {
    satchelTipEl.textContent = 'Click the Brass Lantern to pour oil';
  } else if (state.selected === 'key') {
    satchelTipEl.textContent = 'Click the Garden Gate to unlock';
  } else {
    satchelTipEl.textContent = 'Right-click any spot to inspect';
  }

  for (const el of hotspotEls) {
    const id = el.dataset.hotspot;
    const tag = el.querySelector('.tag');
    if (tag) tag.textContent = getDynamicHotspotLabel(id, state);
    const done =
      (id === 'pot' && state.hasKey) ||
      (id === 'well' && state.hasOil) ||
      (id === 'lantern' && state.lanternLit) ||
      (id === 'gate' && state.gateOpen);
    el.classList.toggle('is-done', done);
    el.classList.toggle('is-focused', forcedFocusHotspot === id);
  }

  winEl.classList.toggle('show', state.won);
}

function triggerHotspotOutcome(hotspotId) {
  const wasWon = state.won;
  const result = puzzle.clickHotspot(hotspotId);
  const fx = HOTSPOT_FX[hotspotId];

  if (result === 'key') {
    audio.pickupKey();
    if (fx) renderer.spawnBurst(fx.x, fx.y, fx.color, 20, 105);
  } else if (result === 'oil') {
    audio.pickupOil();
    if (fx) renderer.spawnBurst(fx.x, fx.y, fx.color, 20, 100);
  } else if (result === 'oiled') {
    audio.pourOil();
    if (fx) renderer.spawnBurst(fx.x, fx.y + 16, 'rgba(246, 178, 66, ALPHA)', 16, 75);
  } else if (result === 'lit') {
    audio.lightLantern();
    if (fx) renderer.spawnBurst(fx.x, fx.y, 'rgba(255, 232, 146, ALPHA)', 34, 155);
  } else if (result === 'unlocked') {
    audio.unlockGate();
    if (fx) renderer.spawnBurst(fx.x, fx.y, 'rgba(255, 238, 168, ALPHA)', 26, 125);
  } else if (result === 'wrong') {
    audio.wrong();
  } else {
    audio.click();
  }

  if (state.won && !wasWon) {
    audio.win();
    renderer.spawnBurst(720, 290, 'rgba(255, 232, 138, ALPHA)', 30, 145);
    renderer.spawnBurst(1123, 376, 'rgba(218, 235, 255, ALPHA)', 24, 130);
  }

  syncUI();
}

export function bindHotspots() {
  for (const el of hotspotEls) {
    const id = el.dataset.hotspot;
    el.addEventListener('mouseenter', () => { hoveredHotspot = id; });
    el.addEventListener('mouseleave', () => { if (hoveredHotspot === id) hoveredHotspot = null; });
    el.addEventListener('focus', () => { hoveredHotspot = id; });
    el.addEventListener('blur', () => { if (hoveredHotspot === id) hoveredHotspot = null; });

    el.addEventListener('click', () => {
      forcedFocusHotspot = null;
      commandWrenWalk(wren, id, () => triggerHotspotOutcome(id));
    });

    el.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      puzzle.examineHotspot(id);
      audio.click();
      syncUI();
    });
  }

  const cottageEl = document.getElementById('spot-cottage');
  if (cottageEl) {
    cottageEl.addEventListener('click', () => {
      puzzle.clickHotspot('cottage');
      audio.click();
      syncUI();
    });
  }

  // Click directly on Wren on the canvas for a progress-aware character line
  canvas.addEventListener('click', (ev) => {
    const rect = canvas.getBoundingClientRect();
    const cx = ((ev.clientX - rect.left) / rect.width) * 1280;
    const cy = ((ev.clientY - rect.top) / rect.height) * 720;
    if (Math.abs(cx - wren.x) <= 34 && cy >= wren.y - 114 && cy <= wren.y + 8) {
      puzzle.clickHotspot('wren');
      audio.click();
      syncUI();
    }
  });

  document.getElementById('again').addEventListener('click', () => {
    puzzle.reset();
    snapWrenTo(wren, 'center');
    forcedFocusHotspot = null;
    audio.click();
    syncUI();
  });

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      const muted = audio.toggleMute();
      soundBtn.style.opacity = muted ? '0.45' : '1';
      soundBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    });
  }
}

export function stageScreenshot(name) {
  puzzle.reset();
  let fixedTime = 2400;

  if (name === 'play') {
    state.hasKey = true;
    state.hasOil = true;
    state.potChecked = true;
    state.wellChecked = true;
    state.selected = 'oil';
    puzzle.say(DIALOGUE.coverShot);
    snapWrenTo(wren, 'center');
    forcedFocusHotspot = 'lantern';
    fixedTime = 3350;
  } else if (name === 'start') {
    snapWrenTo(wren, 'center');
    forcedFocusHotspot = 'pot';
    fixedTime = 1650;
  } else if (name === 'lantern') {
    state.hasKey = true;
    state.hasOil = true;
    state.potChecked = true;
    state.wellChecked = true;
    state.lanternOiled = true;
    state.lanternLit = true;
    state.selected = 'key';
    puzzle.say(DIALOGUE.lanternLitNow);
    snapWrenTo(wren, 'lantern');
    forcedFocusHotspot = 'gate';
    fixedTime = 3600;
  } else if (name === 'win') {
    state.hasKey = true;
    state.hasOil = true;
    state.potChecked = true;
    state.wellChecked = true;
    state.lanternOiled = true;
    state.lanternLit = true;
    state.gateOpen = true;
    state.won = true;
    state.selected = null;
    puzzle.say(DIALOGUE.wonBanner);
    snapWrenTo(wren, 'lantern');
    forcedFocusHotspot = null;
    fixedTime = 4400;
  }

  syncUI();
  let frames = 0;
  function paintShot() {
    renderer.draw(state, wren, fixedTime, 0, forcedFocusHotspot);
    frames += 1;
    if (frames < 2) {
      requestAnimationFrame(paintShot);
    } else {
      window.__shotReady = true;
    }
  }
  paintShot();
}

fitStageToViewport();
window.addEventListener('resize', fitStageToViewport);
bindHotspots();

if (shotParam) {
  stageScreenshot(shotParam);
} else {
  syncUI();
  let lastT = performance.now();
  function gameLoop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    updateWrenMotion(wren, dt, () => audio.step());
    renderer.draw(state, wren, now, dt, hoveredHotspot ?? forcedFocusHotspot);
    requestAnimationFrame(gameLoop);
  }
  requestAnimationFrame(gameLoop);
}
