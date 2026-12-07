// Lanternlight Garden — satchel inventory renderer and distinct hand-crafted SVG icons.
// Brass Key (slender diagonal ornate key) vs. Oil Flask (round-bellied amber apothecary flask).

export const KEY_ICON_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <defs>
    <linearGradient id="brassKeyG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff4c4"/>
      <stop offset="48%" stop-color="#e3b14a"/>
      <stop offset="100%" stop-color="#8c5a18"/>
    </linearGradient>
  </defs>
  <g stroke="#2a190a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M12.5 14.5 L27 29 L29 27 L26.5 24.5 L28.5 22.5 L26 20 L24 22 L22 20 L24.2 17.8 L21.8 15.4 L19.6 17.6 L15 13 Z" fill="url(#brassKeyG)"/>
    <circle cx="9.5" cy="9.5" r="6.4" fill="url(#brassKeyG)"/>
    <circle cx="9.5" cy="9.5" r="2.7" fill="#1d1433"/>
  </g>
  <path d="M6.4 6.8 A4.3 4.3 0 0 1 11.4 5.2" fill="none" stroke="#fff8dc" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M15.4 15.6 L25.6 25.8" stroke="#fff2bf" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
</svg>`;

export const OIL_FLASK_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <defs>
    <radialGradient id="amberOilG" cx="38%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fff2b5"/>
      <stop offset="45%" stop-color="#f2a73b"/>
      <stop offset="100%" stop-color="#a84e14"/>
    </radialGradient>
    <linearGradient id="glassTintG" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#c9e2f5" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#6b89a8" stop-opacity="0.5"/>
    </linearGradient>
  </defs>
  <g stroke="#23160c" stroke-width="1.4" stroke-linejoin="round">
    <rect x="13" y="3" width="6" height="4.2" rx="1.2" fill="#a86d3b"/>
    <path d="M12 7.2 H20 L19.2 11.6 C24.2 13.5 26.2 18.2 25 22.6 C23.9 26.8 20.4 29 16 29 C11.6 29 8.1 26.8 7 22.6 C5.8 18.2 7.8 13.5 12.8 11.6 Z" fill="url(#glassTintG)"/>
    <path d="M8.7 19.2 C11.4 18.1 20.6 18.1 23.3 19.2 C24.3 22.8 22.4 27.2 16 27.2 C9.6 27.2 7.7 22.8 8.7 19.2 Z" fill="url(#amberOilG)" stroke="none"/>
    <rect x="11.4" y="9.8" width="9.2" height="2.6" rx="1.1" fill="#d9a648"/>
  </g>
  <path d="M10.4 16.4 C9.6 18.6 9.8 21.8 11.4 24.1" fill="none" stroke="#fff8de" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>
  <ellipse cx="16" cy="19.2" rx="6.6" ry="1.4" fill="#ffe89c" opacity="0.65"/>
</svg>`;

export function renderSatchel(container, items, selectedId, onSelect) {
  container.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'item empty';
    empty.textContent = 'Empty — search the garden';
    container.appendChild(empty);
    return;
  }

  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item' + (selectedId === item.id ? ' selected' : '');
    btn.dataset.item = item.id;
    btn.innerHTML =
      `<span class="item-icon">${item.id === 'key' ? KEY_ICON_SVG : OIL_FLASK_SVG}</span>` +
      `<span class="item-name">${item.name}</span>`;
    btn.title = item.hint;
    btn.setAttribute('aria-pressed', selectedId === item.id ? 'true' : 'false');
    btn.setAttribute('aria-label', `${item.name} — ${item.hint}`);
    btn.addEventListener('click', () => onSelect(item.id));
    container.appendChild(btn);
  }
}
