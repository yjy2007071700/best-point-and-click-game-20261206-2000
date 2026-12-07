// Lanternlight Garden — core puzzle state machine, memory flags, win check, and reset.
// Supports both completion orders (light lantern then unlock gate, or unlock gate then light lantern).

import {
  DIALOGUE,
  getExamineLine,
  getPickupLine,
  getWrongUseLine,
  ITEM_COPY,
} from './dialogue.js';

export const ITEMS = ITEM_COPY;

export function createInitialState() {
  return {
    hasKey: false,
    hasOil: false,
    lanternOiled: false,
    lanternLit: false,
    gateOpen: false,
    won: false,
    selected: null,
    potChecked: false,
    wellChecked: false,
    lanternChecked: false,
    gateChecked: false,
    dialogue: DIALOGUE.intro,
  };
}

export function getSatchelItems(state) {
  const list = [];
  if (state.hasKey) list.push(ITEMS.key);
  if (state.hasOil) list.push(ITEMS.oil);
  return list;
}

export function checkWin(state) {
  if (state.lanternLit && state.gateOpen && !state.won) {
    state.won = true;
    state.selected = null;
    state.dialogue = DIALOGUE.wonBanner;
    return true;
  }
  return false;
}

export function useItemOn(state, itemId, hotspot) {
  if (itemId === 'oil' && hotspot === 'lantern') {
    if (state.lanternLit) {
      state.selected = null;
      state.dialogue = DIALOGUE.lanternAlreadyLit;
      return 'already';
    }
    if (state.lanternOiled) {
      state.selected = null;
      state.dialogue = DIALOGUE.lanternAlreadyOiled;
      return 'already';
    }
    state.lanternOiled = true;
    state.lanternChecked = true;
    state.selected = null;
    state.dialogue = DIALOGUE.lanternOiled;
    return 'oiled';
  }

  if (itemId === 'key' && hotspot === 'gate') {
    if (state.gateOpen) {
      state.selected = null;
      state.dialogue = DIALOGUE.gateAlreadyOpen;
      return 'already';
    }
    state.gateOpen = true;
    state.gateChecked = true;
    state.selected = null;
    state.dialogue = DIALOGUE.gateUnlockedWait;
    checkWin(state);
    return 'unlocked';
  }

  state.dialogue = getWrongUseLine(itemId, hotspot, state);
  return 'wrong';
}

export function clickHotspot(state, hotspot) {
  if (hotspot === 'cottage' || hotspot === 'wren') {
    state.dialogue = getExamineLine(hotspot, state);
    return 'inspect';
  }
  if (state.won) {
    state.dialogue = DIALOGUE.wonIdle;
    return 'won';
  }
  if (state.selected) {
    return useItemOn(state, state.selected, hotspot);
  }

  switch (hotspot) {
    case 'lantern': {
      state.lanternChecked = true;
      if (state.lanternLit) {
        state.dialogue = DIALOGUE.lanternLitIdle;
        return 'lit_idle';
      }
      if (state.lanternOiled) {
        state.lanternLit = true;
        state.dialogue = DIALOGUE.lanternLitNow;
        checkWin(state);
        return 'lit';
      }
      state.dialogue = DIALOGUE.lanternDry;
      return 'dry';
    }
    case 'pot': {
      state.potChecked = true;
      if (state.hasKey) {
        state.dialogue = DIALOGUE.potEmpty;
        return 'empty';
      }
      state.hasKey = true;
      state.dialogue = getPickupLine('key', state);
      return 'key';
    }
    case 'well': {
      state.wellChecked = true;
      if (state.hasOil) {
        state.dialogue = DIALOGUE.wellEmpty;
        return 'empty';
      }
      state.hasOil = true;
      state.dialogue = getPickupLine('oil', state);
      return 'oil';
    }
    case 'gate': {
      state.gateChecked = true;
      if (state.gateOpen) {
        state.dialogue = DIALOGUE.gateOpenWait;
        return 'open';
      }
      state.dialogue = DIALOGUE.gateLocked;
      return 'locked';
    }
    default:
      return 'none';
  }
}

export function examineHotspot(state, hotspot) {
  if (hotspot === 'lantern') state.lanternChecked = true;
  if (hotspot === 'gate') state.gateChecked = true;
  if (hotspot === 'pot') state.potChecked = true;
  if (hotspot === 'well') state.wellChecked = true;
  state.dialogue = getExamineLine(hotspot, state);
  return 'inspect';
}

export function toggleSelectedItem(state, itemId) {
  if (state.selected === itemId) {
    state.selected = null;
    state.dialogue = DIALOGUE.deselect;
    return null;
  }
  state.selected = itemId;
  const copy = ITEMS[itemId];
  state.dialogue = copy ? copy.selectLine : DIALOGUE.deselect;
  return itemId;
}

export function resetPuzzle(state) {
  Object.assign(state, createInitialState());
  return state;
}

export function createPuzzle() {
  const state = createInitialState();
  return {
    state,
    inventory: () => getSatchelItems(state),
    say: (text) => { state.dialogue = text; },
    clickHotspot: (hotspot) => clickHotspot(state, hotspot),
    useItemOn: (itemId, hotspot) => useItemOn(state, itemId, hotspot),
    examineHotspot: (hotspot) => examineHotspot(state, hotspot),
    toggleItem: (itemId) => toggleSelectedItem(state, itemId),
    checkWin: () => checkWin(state),
    reset: () => resetPuzzle(state),
  };
}
