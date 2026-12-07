// Lanternlight Garden — first-person Wren dialogue, memory callbacks, and examine lines.
// Every spoken line is crafted to stay within 40 characters for crisp single-line legibility.

export const ITEM_COPY = {
  key: {
    id: 'key',
    name: 'Brass Key',
    hint: 'Brass key — try the garden gate.',
    selectLine: 'Brass Key ready for the gate lock.',
  },
  oil: {
    id: 'oil',
    name: 'Oil Flask',
    hint: 'Lamp oil — pour in the lantern.',
    selectLine: 'Oil Flask ready for the lantern.',
  },
};

export const HOTSPOT_LABELS = {
  well: 'Old Stone Well',
  lantern: 'Brass Lantern',
  pot: 'Clay Flowerpot',
  gate: 'Garden Gate',
};

export const DIALOGUE = {
  intro: "Dusk falls—my lantern's gone cold.",
  coverShot: 'Oil for the lantern, key for the gate.',
  deselect: 'Tucked back into my satchel.',
  wonBanner: 'Light returns and the gate stands wide!',
  wonIdle: "Gold light and moonlit lane. All's well.",
  lanternDry: 'Cold brass, dry wick. Needs lamp oil.',
  lanternOiled: 'Oil poured—click once more to light!',
  lanternAlreadyOiled: 'Full of oil—click the lantern to light.',
  lanternAlreadyLit: 'Already aglow—save drops for tomorrow.',
  lanternLitNow: 'One spark—gold wakes! Now the gate.',
  lanternLitIdle: 'Warm amber flame, calling fireflies.',
  potEmpty: 'Only damp earth and petals now.',
  wellEmpty: 'Only cool echoes down the stone well.',
  gateLocked: "A heavy brass lock. Where's its key?",
  gateUnlockedWait: 'Crisp click—gate open! Now the lantern.',
  gateOpenWait: 'Gate stands wide—the lantern waits.',
  gateAlreadyOpen: 'Already free—swaying in the breeze.',
  cottageLine: 'My hearth glows warm inside the pane.',
};

export function getPickupLine(itemId, state) {
  if (itemId === 'key') {
    return state.gateChecked
      ? 'A brass key—just for that padlock!'
      : 'A brass key under the clay pot!';
  }
  if (itemId === 'oil') {
    return state.lanternChecked
      ? 'Golden oil—just what my lantern needs!'
      : 'Lamp oil wrapped in the well bucket!';
  }
  return DIALOGUE.intro;
}

export function getWrongUseLine(itemId, hotspot, state) {
  if (itemId === 'key' && hotspot === 'lantern') {
    return 'No keyhole—this lantern wants oil.';
  }
  if (itemId === 'oil' && hotspot === 'gate') {
    return 'Oil quiets hinges, not a brass lock.';
  }
  if (itemId === 'oil' && hotspot === 'pot') {
    return state.hasKey
      ? 'Petals want rain; my lantern wants oil.'
      : 'Blooms want rain—yet gold glints below.';
  }
  if (itemId === 'key' && hotspot === 'pot') {
    return 'No hiding it back—the gate awaits.';
  }
  if (itemId === 'key' && hotspot === 'well') {
    return state.hasOil
      ? 'Dark water below—keep the key dry!'
      : 'No lock here—something sits in the pail.';
  }
  if (itemId === 'oil' && hotspot === 'well') {
    return "Don't spill good oil down the well.";
  }
  return DIALOGUE.deselect;
}

export function getExamineLine(hotspot, state) {
  switch (hotspot) {
    case 'lantern':
      if (state.lanternLit) return 'Honey-gold flame, rippling on stone.';
      if (state.lanternOiled) return 'Golden oil inside—ready for a spark.';
      return 'Cold brass lantern, oil basin bone-dry.';
    case 'pot':
      return state.hasKey
        ? 'Nudged aside, pink blooms in the dusk.'
        : 'Terracotta pot—something glints below.';
    case 'well':
      return state.hasOil
        ? 'Empty oak pail above starlit water.'
        : 'Mossy well—a linen bundle in the pail.';
    case 'gate':
      return state.gateOpen
        ? 'Wide open onto the silver moonlit lane.'
        : 'Oak gate barred by a brass padlock.';
    case 'cottage':
      return DIALOGUE.cottageLine;
    case 'wren':
      if (state.won) return DIALOGUE.wonIdle;
      if (state.lanternLit && !state.gateOpen) return 'Warm light at last. Just the gate left!';
      if (state.hasKey && state.hasOil) return "Oil and key safe—let's light the dusk.";
      return 'Matches dry—just need oil and a key.';
    default:
      return DIALOGUE.intro;
  }
}

export function getDynamicHotspotLabel(hotspot, state) {
  if (hotspot === 'lantern') {
    if (state.lanternLit) return 'Glowing Lantern';
    if (state.lanternOiled) return 'Light Lantern';
    return HOTSPOT_LABELS.lantern;
  }
  if (hotspot === 'gate') {
    if (state.gateOpen) return 'Open Gate';
    if (state.selected === 'key') return 'Unlock Gate';
    return HOTSPOT_LABELS.gate;
  }
  return HOTSPOT_LABELS[hotspot] ?? '';
}
