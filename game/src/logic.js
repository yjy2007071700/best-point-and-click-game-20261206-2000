// Lanternlight Garden — puzzle state and dialogue.
// Wren, the lantern-keeper, must relight the old brass lantern and open the
// garden gate before night fully falls. Two objects, two uses, one win.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', hint: 'Use it on the garden gate.' },
  oil: { id: 'oil', name: 'Oil Flask', hint: 'Use it on the brass lantern.' },
};

export function createGame() {
  const state = {
    hasKey: false,
    hasOil: false,
    lanternOiled: false,
    lanternLit: false,
    gateOpen: false,
    won: false,
    selected: null, // item id or null
    dialogue: 'Evening falls over Lanternlight Garden, and the old lantern has gone dark. Something in this garden can light it again.',
    potChecked: false,
    wellChecked: false,
  };

  function inventory() {
    const list = [];
    if (state.hasKey) list.push(ITEMS.key);
    if (state.hasOil) list.push(ITEMS.oil);
    return list;
  }

  function say(text) { state.dialogue = text; }

  function useItemOn(itemId, hotspot) {
    if (itemId === 'oil' && hotspot === 'lantern') {
      if (state.lanternOiled) { say('The lantern is already full of oil. It only needs a flame — click it again to light it.'); return 'already'; }
      state.lanternOiled = true; state.selected = null;
      say('Wren pours the golden oil into the lantern. It smells of summer evenings. Now it needs a flame.');
      return 'oiled';
    }
    if (itemId === 'key' && hotspot === 'gate') {
      if (state.gateOpen) { say('The gate already stands open, creaking softly in the evening breeze.'); return 'already'; }
      state.gateOpen = true; state.selected = null;
      say('The brass key turns with a satisfying click! The garden gate swings open.');
      checkWin();
      return 'unlocked';
    }
    if (itemId === 'key' && hotspot === 'lantern') { say('The lantern has no keyhole — it needs oil and a flame, not a key.'); return 'wrong'; }
    if (itemId === 'oil' && hotspot === 'gate') { say('Oil on the gate hinges would only make it squeak less. The gate needs its key.'); return 'wrong'; }
    if (itemId === 'oil' && hotspot === 'pot') { say('The flowerpot does not need oil. Something may be hidden under it, though.'); return 'wrong'; }
    if (itemId === 'key' && hotspot === 'pot') { say('Wren already found the key under this very pot.'); return 'wrong'; }
    if (itemId === 'key' && hotspot === 'well') { say('Nothing to unlock down the well — but something glints in the bucket.'); return 'wrong'; }
    if (itemId === 'oil' && hotspot === 'well') { say('The well bucket already gave up its oil flask.'); return 'wrong'; }
    return 'wrong';
  }

  function clickHotspot(hotspot) {
    if (state.won) { say('The garden glows, the gate stands open. Lanternlight Garden is safe for another night.'); return 'won'; }
    if (state.selected) return useItemOn(state.selected, hotspot);
    switch (hotspot) {
      case 'lantern': {
        if (state.lanternLit) { say('The lantern burns warm and steady, guiding the fireflies home.'); return 'lit'; }
        if (state.lanternOiled) {
          state.lanternLit = true;
          say('Wren strikes a match — the lantern flares to life, warm gold against the dusk!');
          checkWin();
          return 'lit';
        }
        say('The brass lantern is cold and dry. Its oil ran out days ago. Wren needs oil before it can burn.');
        return 'dry';
      }
      case 'pot': {
        if (state.hasKey) { say('The flowerpot sits empty now. Wren already took the brass key from beneath it.'); return 'empty'; }
        state.hasKey = true; state.potChecked = true;
        say('Under the clay flowerpot — a brass key! It must belong to the garden gate.');
        return 'key';
      }
      case 'well': {
        if (state.hasOil) { say('The well bucket hangs empty now. Wren already took the oil flask from it.'); return 'empty'; }
        state.hasOil = true; state.wellChecked = true;
        say('In the old well bucket, wrapped in cloth — a flask of lamp oil! Just what the lantern needs.');
        return 'oil';
      }
      case 'gate': {
        if (state.gateOpen) { say('The gate stands open to the moonlit lane beyond.'); return 'open'; }
        say('The garden gate is locked tight. Its brass lock looks old, but the key must be somewhere in the garden.');
        return 'locked';
      }
      default: return 'none';
    }
  }

  function checkWin() {
    if (state.lanternLit && state.gateOpen && !state.won) {
      state.won = true;
      say('The light returns to Lanternlight Garden!');
    }
  }

  function reset() {
    state.hasKey = false; state.hasOil = false; state.lanternOiled = false;
    state.lanternLit = false; state.gateOpen = false; state.won = false;
    state.selected = null; state.potChecked = false; state.wellChecked = false;
    say('Evening falls over Lanternlight Garden, and the old lantern has gone dark. Something in this garden can light it again.');
  }

  return { state, inventory, say, clickHotspot, useItemOn, reset, checkWin };
}
