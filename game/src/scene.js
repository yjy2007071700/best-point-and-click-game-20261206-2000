// Painted-scene renderer for Lanternlight Garden.
// Everything is drawn with canvas gradients and shapes — no image files, so
// the game loads nothing from the network.
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1280, H = 720;

  function sky() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#241a4e'); g.addColorStop(0.45, '#6b3a7a');
    g.addColorStop(0.7, '#c96a4e'); g.addColorStop(1, '#f2a65e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // low sun
    const sun = ctx.createRadialGradient(1010, 300, 8, 1010, 300, 150);
    sun.addColorStop(0, 'rgba(255, 236, 170, .95)');
    sun.addColorStop(0.35, 'rgba(255, 190, 110, .55)');
    sun.addColorStop(1, 'rgba(255, 190, 110, 0)');
    ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(1010, 300, 150, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(1010, 300, 34, 0, Math.PI * 2); ctx.fill();
    // early stars
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    for (const [x, y, r] of [[90, 70, 1.6], [240, 120, 1.2], [420, 60, 1.8], [620, 90, 1.2], [820, 55, 1.5], [1120, 90, 1.3], [60, 190, 1.1], [520, 150, 1.1]]) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function hills() {
    ctx.fillStyle = '#3d2b63';
    ctx.beginPath(); ctx.moveTo(0, 430); ctx.quadraticCurveTo(320, 340, 640, 420);
    ctx.quadraticCurveTo(960, 500, 1280, 400); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
    ctx.fillStyle = '#4a3568';
    ctx.beginPath(); ctx.moveTo(0, 480); ctx.quadraticCurveTo(400, 400, 800, 470);
    ctx.quadraticCurveTo(1080, 520, 1280, 460); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
    // garden ground
    const g = ctx.createLinearGradient(0, 470, 0, 720);
    g.addColorStop(0, '#5d7a4a'); g.addColorStop(1, '#3c5a34');
    ctx.fillStyle = g; ctx.fillRect(0, 500, W, 220);
  }

  function tree(x, y, s) {
    ctx.fillStyle = '#4a2f22'; ctx.fillRect(x - 7 * s, y, 14 * s, 60 * s);
    ctx.fillStyle = '#2f5a2e';
    ctx.beginPath(); ctx.arc(x, y - 20 * s, 52 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3f7a35';
    ctx.beginPath(); ctx.arc(x - 30 * s, y + 5 * s, 34 * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 32 * s, y + 2 * s, 36 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8b4d0';
    for (const [dx, dy] of [[-18, -30], [8, -48], [24, -14], [-4, -8]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, 4 * s, 0, Math.PI * 2); ctx.fill();
    }
  }

  function cottage() {
    // little stone cottage, left side
    ctx.save(); ctx.translate(-40, 0);
    ctx.fillStyle = '#8a6f52'; ctx.fillRect(60, 380, 210, 130);
    ctx.fillStyle = '#6e4a35';
    ctx.beginPath(); ctx.moveTo(45, 385); ctx.lineTo(165, 300); ctx.lineTo(285, 385); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(150, 430, 34, 44); // lit window
    ctx.fillStyle = '#4a2f22'; ctx.fillRect(100, 440, 34, 70); // door
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(235, 320, 22, 60); // chimney
    ctx.fillStyle = '#ff9d5c'; ctx.beginPath(); ctx.arc(246, 312, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function well(state) {
    ctx.save(); ctx.translate(170, 0);
    ctx.fillStyle = '#7a6a58'; ctx.fillRect(130, 420, 110, 80);
    ctx.fillStyle = '#5d4f42'; ctx.fillRect(120, 405, 130, 18);
    ctx.fillStyle = '#4a2f22';
    ctx.fillRect(140, 320, 12, 95); ctx.fillRect(218, 320, 12, 95);
    ctx.fillStyle = '#8a3d2e';
    ctx.beginPath(); ctx.moveTo(128, 322); ctx.lineTo(185, 278); ctx.lineTo(242, 322); ctx.closePath(); ctx.fill();
    // bucket
    ctx.fillStyle = state.hasOil ? '#6b4a2a' : '#8a5a2a';
    ctx.fillRect(168, 380, 34, 26);
    ctx.strokeStyle = '#2f2018'; ctx.lineWidth = 2; ctx.strokeRect(168, 380, 34, 26);
    ctx.restore();
  }

  function flowerpot(state) {
    ctx.save(); ctx.translate(580, 0);
    ctx.fillStyle = '#b45a32';
    ctx.beginPath(); ctx.moveTo(310, 520); ctx.lineTo(390, 520); ctx.lineTo(380, 580); ctx.lineTo(320, 580); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c96a42'; ctx.fillRect(302, 508, 96, 16);
    ctx.fillStyle = '#3f7a35';
    ctx.beginPath(); ctx.arc(330, 500, 16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(360, 492, 18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(382, 502, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e86a9a';
    ctx.beginPath(); ctx.arc(330, 492, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(362, 484, 6, 0, Math.PI * 2); ctx.fill();
    if (!state.hasKey) {
      ctx.fillStyle = '#ffd97a';
      ctx.beginPath(); ctx.arc(398, 556, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function lanternPost(state) {
    // post
    ctx.fillStyle = '#3a2a1e'; ctx.fillRect(752, 300, 14, 200);
    ctx.fillStyle = '#2f2018'; ctx.fillRect(728, 288, 62, 12);
    // brass lantern hanging
    const cx = 759, cy = 330;
    ctx.strokeStyle = '#2f2018'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, 300); ctx.lineTo(cx, 312); ctx.stroke();
    if (state.lanternLit) {
      const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 130);
      glow.addColorStop(0, 'rgba(255, 214, 120, .85)');
      glow.addColorStop(0.5, 'rgba(255, 180, 80, .28)');
      glow.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, 130, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#8a6a2a'; ctx.fillRect(cx - 22, cy - 26, 44, 10); // cap
    ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#c9c2a8';
    ctx.fillRect(cx - 18, cy - 16, 36, 44); // glass
    ctx.strokeStyle = '#5d4517'; ctx.lineWidth = 3; ctx.strokeRect(cx - 18, cy - 16, 36, 44);
    ctx.fillStyle = '#8a6a2a'; ctx.fillRect(cx - 22, cy + 28, 44, 8); // base
    ctx.fillStyle = '#5d4517'; ctx.beginPath(); ctx.arc(cx, cy - 30, 6, 0, Math.PI * 2); ctx.fill();
    if (state.lanternOiled && !state.lanternLit) {
      ctx.fillStyle = '#7a5a1a'; ctx.fillRect(cx - 12, cy + 8, 24, 16);
    }
  }

  function gate(state) {
    ctx.fillStyle = '#4a2f22';
    ctx.fillRect(1070, 300, 14, 200); ctx.fillRect(1180, 300, 14, 200);
    ctx.fillStyle = '#5d3d28';
    for (let i = 0; i < 5; i++) ctx.fillRect(1084 + i * 20, 310, 12, 180);
    ctx.fillStyle = '#3a2418'; ctx.fillRect(1070, 330, 124, 10); ctx.fillRect(1070, 440, 124, 10);
    // lock
    if (!state.gateOpen) {
      ctx.fillStyle = '#d8b45a'; ctx.fillRect(1118, 385, 26, 30);
      ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(1131, 385, 11, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#2f2018'; ctx.beginPath(); ctx.arc(1131, 400, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      // open gate: right panel swung away
      ctx.fillStyle = '#5d3d28'; ctx.fillRect(1196, 330, 10, 160);
      ctx.fillStyle = 'rgba(255, 233, 168, .25)'; ctx.fillRect(1084, 310, 100, 180);
    }
    // moonlit lane beyond
    ctx.fillStyle = '#e8ddff';
    ctx.beginPath(); ctx.arc(1130, 250, 18, 0, Math.PI * 2); ctx.fill();
  }

  function wren(state) {
    // Wren, the young lantern-keeper, standing by the path
    const x = 540, y = 470;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.3)';
    ctx.beginPath(); ctx.ellipse(x, y + 78, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
    // cloak
    const cloak = ctx.createLinearGradient(x, y, x, y + 80);
    cloak.addColorStop(0, '#7a4a9a'); cloak.addColorStop(1, '#4a2a6a');
    ctx.fillStyle = cloak;
    ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.quadraticCurveTo(x - 26, y + 40, x - 20, y + 78);
    ctx.lineTo(x + 20, y + 78); ctx.quadraticCurveTo(x + 26, y + 40, x, y + 6); ctx.fill();
    // head + hair
    ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(x, y - 8, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a3a22';
    ctx.beginPath(); ctx.arc(x, y - 12, 15, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - 15, y - 14, 30, 8);
    // eyes
    ctx.fillStyle = '#2a1a3a';
    ctx.beginPath(); ctx.arc(x - 5, y - 8, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 8, 1.8, 0, Math.PI * 2); ctx.fill();
    // scarf
    ctx.fillStyle = '#ffd97a'; ctx.fillRect(x - 12, y + 6, 24, 7);
    // arm pointing toward the lantern
    ctx.strokeStyle = '#7a4a9a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + 8, y + 22); ctx.lineTo(x + 42, y + 2); ctx.stroke();
    ctx.fillStyle = '#f2c9a0'; ctx.beginPath(); ctx.arc(x + 44, y + 1, 5, 0, Math.PI * 2); ctx.fill();
    // little hand lantern
    ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#c9c2a8';
    ctx.fillRect(x - 34, y + 30, 14, 18);
    ctx.strokeStyle = '#5d4517'; ctx.lineWidth = 2; ctx.strokeRect(x - 34, y + 30, 14, 18);
  }

  function fireflies(state, t) {
    const n = state.lanternLit ? 26 : 12;
    for (let i = 0; i < n; i++) {
      const fx = 120 + ((i * 97 + Math.sin(t / 900 + i) * 40) % 1040 + 1040) % 1040;
      const fy = 300 + ((i * 53 + Math.cos(t / 700 + i * 2) * 26) % 260 + 260) % 260;
      const a = 0.35 + 0.35 * Math.sin(t / 300 + i * 1.7);
      ctx.fillStyle = `rgba(255, 230, 140, ${Math.max(0.1, a)})`;
      ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawPath() {
    ctx.fillStyle = '#b99a6a';
    ctx.beginPath(); ctx.moveTo(480, 720); ctx.quadraticCurveTo(560, 600, 620, 540);
    ctx.quadraticCurveTo(700, 470, 760, 500); ctx.quadraticCurveTo(820, 530, 900, 720);
    ctx.lineTo(480, 720); ctx.fill();
    ctx.fillStyle = '#a8855a';
    for (const [x, y] of [[560, 660], [620, 600], [700, 540], [780, 560], [830, 640]]) {
      ctx.beginPath(); ctx.ellipse(x, y, 26, 9, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function draw(state, t = 0) {
    sky();
    hills();
    tree(60, 330, 1.1); tree(1220, 320, 1.2); tree(980, 350, 0.9);
    cottage();
    drawPath();
    well(state);
    flowerpot(state);
    gate(state);
    lanternPost(state);
    wren(state);
    fireflies(state, t);
  }

  return { draw };
}
