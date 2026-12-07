// Lanternlight Garden — layered storybook Canvas scene renderer, lighting, and fireflies.
// Static background elements are pre-painted onto an offscreen canvas for crisp 60fps rendering.

import { drawLanternKeeperWren } from './characters.js';
import {
  drawBrassLantern,
  drawClayFlowerpot,
  drawGardenGate,
  drawHotspotBeacons,
  drawStoneWell,
} from './props.js';

const W = 1280;
const H = 720;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawTwilightSky(ctx) {
  // Deep indigo twilight zenith melting into dusty violet and warm dusk rose-amber horizon
  const sky = ctx.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, '#0c1028');
  sky.addColorStop(0.36, '#1f1c45');
  sky.addColorStop(0.68, '#4e335c');
  sky.addColorStop(0.9, '#93545a');
  sky.addColorStop(1, '#c97e5e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 440);

  // Subtle warm afterglow behind far-left hills (dusk just faded past horizon)
  const duskGlow = ctx.createRadialGradient(440, 395, 20, 440, 395, 420);
  duskGlow.addColorStop(0, 'rgba(240, 152, 98, 0.34)');
  duskGlow.addColorStop(0.5, 'rgba(186, 98, 108, 0.14)');
  duskGlow.addColorStop(1, 'rgba(120, 62, 110, 0)');
  ctx.fillStyle = duskGlow;
  ctx.fillRect(0, 0, W, 440);

  // Crisp ivory-silver crescent moon nestled cleanly in upper-right twilight sky
  const mx = 1020;
  const my = 122;
  const halo = ctx.createRadialGradient(mx, my, 16, mx, my, 155);
  halo.addColorStop(0, 'rgba(246, 240, 222, 0.42)');
  halo.addColorStop(0.4, 'rgba(186, 198, 238, 0.16)');
  halo.addColorStop(1, 'rgba(140, 160, 220, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(mx, my, 155, 0, Math.PI * 2);
  ctx.fill();

  // Draw clean crescent moon using temporary offscreen mask so sky shines cleanly through shadow side
  const moonBuf = document.createElement('canvas');
  moonBuf.width = 96;
  moonBuf.height = 96;
  const mctx = moonBuf.getContext('2d');
  mctx.fillStyle = '#fbf4df';
  mctx.beginPath();
  mctx.arc(48, 48, 30, 0, Math.PI * 2);
  mctx.fill();
  mctx.globalCompositeOperation = 'destination-out';
  mctx.beginPath();
  mctx.arc(60, 41, 26, 0, Math.PI * 2);
  mctx.fill();
  ctx.drawImage(moonBuf, mx - 48, my - 48);

  // Soft feathered twilight cloud wisps (radial gradients avoid hard ellipse edges)
  const clouds = [
    [235, 134, 175, 24, 'rgba(148, 108, 168, 0.22)'],
    [540, 176, 220, 26, 'rgba(178, 112, 142, 0.2)'],
    [870, 196, 185, 22, 'rgba(176, 150, 202, 0.18)'],
    [1140, 154, 150, 20, 'rgba(170, 166, 214, 0.16)'],
  ];
  for (const [cx, cy, rx, ry, col] of clouds) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const cg = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    cg.addColorStop(0, col);
    cg.addColorStop(1, 'rgba(120, 90, 150, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawDistantHillsAndTrees(ctx, rand) {
  // Far misty mountain ridge
  ctx.fillStyle = '#252148';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(210, 270, 460, 326);
  ctx.quadraticCurveTo(730, 380, 980, 300);
  ctx.quadraticCurveTo(1140, 258, W, 312);
  ctx.lineTo(W, 470);
  ctx.lineTo(0, 470);
  ctx.closePath();
  ctx.fill();

  // Twilight mist layer between ridges
  const mist = ctx.createLinearGradient(0, 290, 0, 410);
  mist.addColorStop(0, 'rgba(182, 146, 196, 0)');
  mist.addColorStop(0.5, 'rgba(176, 148, 202, 0.19)');
  mist.addColorStop(1, 'rgba(128, 114, 174, 0)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 290, W, 120);

  // Mid-ground rolling treeline ridge
  ctx.fillStyle = '#1f2342';
  ctx.beginPath();
  ctx.moveTo(0, 386);
  ctx.quadraticCurveTo(300, 336, 620, 378);
  ctx.quadraticCurveTo(920, 412, W, 356);
  ctx.lineTo(W, 475);
  ctx.lineTo(0, 475);
  ctx.closePath();
  ctx.fill();

  // Tall cypresses & orchard canopies firmly rooted BEHIND the garden stone wall (zero floating trunks!)
  const drawCypress = (x, baseY, h, w, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.quadraticCurveTo(x + w, baseY - h * 0.42, x + w * 0.55, baseY);
    ctx.lineTo(x - w * 0.55, baseY);
    ctx.quadraticCurveTo(x - w, baseY - h * 0.42, x, baseY - h);
    ctx.closePath();
    ctx.fill();
  };
  drawCypress(252, 412, 134, 28, '#1a2740');
  drawCypress(286, 415, 108, 24, '#1e3048');
  drawCypress(602, 412, 120, 26, '#1a2842');
  drawCypress(636, 414, 96, 22, '#21334a');
  drawCypress(964, 410, 146, 30, '#19263e');
  drawCypress(1002, 412, 116, 25, '#20314b');
  drawCypress(1238, 410, 152, 34, '#18243b');

  // Lush rounded garden trees behind the wall (trunks extend all the way behind wall!)
  const drawBackTree = (x, crownY, r, trunkCol, darkLeaf, lightLeaf) => {
    ctx.fillStyle = trunkCol;
    ctx.fillRect(x - 10, crownY + r * 0.4, 20, 430 - (crownY + r * 0.4));
    ctx.fillStyle = darkLeaf;
    ctx.beginPath();
    ctx.arc(x, crownY, r, 0, Math.PI * 2);
    ctx.arc(x - r * 0.68, crownY + r * 0.28, r * 0.68, 0, Math.PI * 2);
    ctx.arc(x + r * 0.7, crownY + r * 0.25, r * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lightLeaf;
    ctx.beginPath();
    ctx.arc(x - r * 0.2, crownY - r * 0.22, r * 0.62, 0, Math.PI * 2);
    ctx.arc(x + r * 0.45, crownY + r * 0.05, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
    // Subtle twilight blossom dots
    ctx.fillStyle = 'rgba(235, 192, 214, 0.55)';
    for (let i = 0; i < 6; i++) {
      const a = rand() * Math.PI * 2;
      const d = rand() * r * 0.72;
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * d, crownY + Math.sin(a) * d * 0.7, 2.8 + rand() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawBackTree(66, 280, 64, '#2a1d1c', '#1c3b34', '#295345');
  drawBackTree(494, 326, 52, '#2a1d1c', '#1b3636', '#264b46');
  drawBackTree(862, 316, 58, '#281c1c', '#1a3634', '#284f46');
  drawBackTree(1246, 302, 58, '#281c1c', '#193232', '#264844');
}

function drawGardenStoneWall(ctx, rand) {
  // Continuous weathered stone garden wall from cottage to gate piers (grounds entire mid-scene!)
  const wallTop = 382;
  const wallBot = 460;
  const drawWallSpan = (x1, x2) => {
    const wg = ctx.createLinearGradient(0, wallTop, 0, wallBot);
    wg.addColorStop(0, '#5f5c72');
    wg.addColorStop(0.5, '#47455c');
    wg.addColorStop(1, '#302f44');
    ctx.fillStyle = wg;
    ctx.fillRect(x1, wallTop, x2 - x1, wallBot - wallTop);

    // Individual hand-laid weathered stone courses
    const rowH = 18;
    for (let r = 0; r < 4; r++) {
      const y = wallTop + 6 + r * rowH;
      let sx = x1 + (r % 2) * 14;
      while (sx < x2 - 6) {
        const sw = 24 + Math.floor(rand() * 24);
        const w = Math.min(sw, x2 - sx - 2);
        const shade = (rand() - 0.5) * 18;
        ctx.fillStyle = `rgb(${Math.round(80 + shade)}, ${Math.round(77 + shade)}, ${Math.round(98 + shade)})`;
        ctx.strokeStyle = 'rgba(20, 18, 34, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(sx + 1, y, Math.max(8, w - 2), rowH - 2.5, 3);
        ctx.fill();
        ctx.stroke();
        sx += sw;
      }
    }

    // Flat coping stones on top of wall
    ctx.fillStyle = '#736f86';
    ctx.strokeStyle = '#1b182a';
    ctx.lineWidth = 1.5;
    ctx.fillRect(x1, wallTop - 4, x2 - x1, 9);
    ctx.strokeRect(x1, wallTop - 4, x2 - x1, 9);

    // Trailing dark-emerald ivy & moss drapes along top of wall
    for (let ix = x1 + 26; ix < x2 - 20; ix += 68) {
      ctx.fillStyle = 'rgba(44, 86, 62, 0.85)';
      ctx.beginPath();
      ctx.ellipse(ix, wallTop + 3, 18, 6, 0.1, 0, Math.PI * 2);
      ctx.ellipse(ix + 12, wallTop + 14, 7, 13, 0.25, 0, Math.PI * 2);
      ctx.ellipse(ix - 8, wallTop + 12, 6, 10, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  drawWallSpan(190, 1046);
  drawWallSpan(1200, W);
}

function drawStoneCottage(ctx) {
  ctx.save();
  // Soft ground shadow
  ctx.fillStyle = 'rgba(10, 8, 22, 0.48)';
  ctx.beginPath();
  ctx.ellipse(110, 494, 136, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stone chimney behind roof slope
  const chGrad = ctx.createLinearGradient(178, 240, 206, 330);
  chGrad.addColorStop(0, '#6e6878');
  chGrad.addColorStop(1, '#444052');
  ctx.fillStyle = chGrad;
  ctx.strokeStyle = '#191522';
  ctx.lineWidth = 1.8;
  ctx.fillRect(178, 244, 28, 86);
  ctx.strokeRect(178, 244, 28, 86);
  ctx.fillStyle = '#80798b';
  ctx.fillRect(174, 238, 36, 8);
  ctx.strokeRect(174, 238, 36, 8);

  // Cottage plaster & stone base walls
  const wallGrad = ctx.createLinearGradient(14, 344, 224, 492);
  wallGrad.addColorStop(0, '#8d796a');
  wallGrad.addColorStop(0.55, '#726056');
  wallGrad.addColorStop(1, '#524542');
  ctx.fillStyle = wallGrad;
  ctx.strokeStyle = '#1b1416';
  ctx.lineWidth = 2;
  ctx.fillRect(14, 344, 210, 148);
  ctx.strokeRect(14, 344, 210, 148);

  // Cobblestone lower foundation band
  ctx.fillStyle = '#534f60';
  ctx.fillRect(14, 456, 210, 36);
  ctx.strokeStyle = 'rgba(20, 16, 26, 0.5)';
  ctx.lineWidth = 1.4;
  for (let x = 20; x < 218; x += 26) {
    ctx.strokeRect(x, 458, 24, 16);
    ctx.strokeRect(x - 10, 474, 24, 16);
  }

  // Half-timber dark oak beams
  ctx.fillStyle = '#38241b';
  ctx.fillRect(14, 344, 210, 9);
  ctx.fillRect(14, 450, 210, 8);
  ctx.fillRect(20, 344, 10, 114);
  ctx.fillRect(114, 344, 9, 114);
  ctx.fillRect(208, 344, 10, 114);

  // Arched plank cottage door
  ctx.fillStyle = '#472c1e';
  ctx.strokeStyle = '#1b100b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(46, 492);
  ctx.lineTo(46, 418);
  ctx.arc(68, 418, 22, Math.PI, 0);
  ctx.lineTo(90, 492);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#2b1911';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(61, 398); ctx.lineTo(61, 492);
  ctx.moveTo(75, 398); ctx.lineTo(75, 492);
  ctx.stroke();
  ctx.fillStyle = '#d4a64a';
  ctx.beginPath();
  ctx.arc(82, 448, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Warm hearth-lit arched mullioned window + amber window light spill!
  const winGlow = ctx.createRadialGradient(162, 414, 8, 162, 418, 92);
  winGlow.addColorStop(0, 'rgba(255, 206, 110, 0.56)');
  winGlow.addColorStop(0.55, 'rgba(242, 152, 68, 0.18)');
  winGlow.addColorStop(1, 'rgba(242, 152, 68, 0)');
  ctx.fillStyle = winGlow;
  ctx.beginPath();
  ctx.arc(162, 418, 92, 0, Math.PI * 2);
  ctx.fill();

  const paneGrad = ctx.createRadialGradient(162, 412, 4, 162, 412, 34);
  paneGrad.addColorStop(0, '#fff4c6');
  paneGrad.addColorStop(0.6, '#f6be58');
  paneGrad.addColorStop(1, '#c97b2c');
  ctx.fillStyle = paneGrad;
  ctx.strokeStyle = '#2d1c14';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(140, 438);
  ctx.lineTo(140, 404);
  ctx.arc(162, 404, 22, Math.PI, 0);
  ctx.lineTo(184, 438);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Window mullions & wooden sill
  ctx.beginPath();
  ctx.moveTo(162, 382); ctx.lineTo(162, 438);
  ctx.moveTo(140, 412); ctx.lineTo(184, 412);
  ctx.stroke();
  ctx.fillStyle = '#472c1e';
  ctx.fillRect(134, 437, 56, 7);

  // Steep mossy pitched shingled roof with overhanging eaves
  const roofGrad = ctx.createLinearGradient(118, 250, 118, 354);
  roofGrad.addColorStop(0, '#784133');
  roofGrad.addColorStop(0.55, '#592e27');
  roofGrad.addColorStop(1, '#3d1e1c');
  ctx.fillStyle = roofGrad;
  ctx.strokeStyle = '#180d0d';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-6, 354);
  ctx.lineTo(118, 256);
  ctx.lineTo(242, 354);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Layered roof shingle lines
  ctx.strokeStyle = 'rgba(24, 10, 12, 0.45)';
  ctx.lineWidth = 1.5;
  for (let ry = 278; ry <= 342; ry += 16) {
    const frac = (ry - 256) / 98;
    ctx.beginPath();
    ctx.moveTo(118 - frac * 120, ry);
    ctx.lineTo(118 + frac * 120, ry);
    ctx.stroke();
  }
  // Climbing ivy vines along right cottage edge
  ctx.fillStyle = 'rgba(46, 90, 62, 0.85)';
  for (const [vx, vy, r] of [[212, 362, 10], [218, 382, 11], [208, 404, 10], [216, 426, 9], [206, 448, 10]]) {
    ctx.beginPath();
    ctx.arc(vx, vy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawGardenGroundAndPath(ctx, rand) {
  // Deep lush mossy garden meadow with gentle horizon-to-foreground depth gradient
  const lawn = ctx.createLinearGradient(0, 448, 0, H);
  lawn.addColorStop(0, '#2d473a');
  lawn.addColorStop(0.4, '#243c32');
  lawn.addColorStop(1, '#152522');
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 452, W, H - 452);

  // Soft undulating mossy turf patches
  const patches = [
    [160, 518, 180, 34, 'rgba(54, 88, 66, 0.45)'],
    [540, 496, 220, 32, 'rgba(60, 96, 70, 0.36)'],
    [980, 514, 210, 36, 'rgba(52, 86, 66, 0.42)'],
    [320, 558, 260, 40, 'rgba(30, 54, 44, 0.45)'],
  ];
  for (const [px, py, rx, ry, col] of patches) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Winding earthen garden path connecting foreground -> Wren -> well -> lantern -> gate
  ctx.fillStyle = '#3c363e';
  ctx.beginPath();
  ctx.moveTo(410, H);
  ctx.quadraticCurveTo(475, 550, 560, 515);
  ctx.quadraticCurveTo(680, 472, 860, 488);
  ctx.quadraticCurveTo(1000, 498, 1085, 474);
  ctx.lineTo(1165, 476);
  ctx.quadraticCurveTo(1060, 526, 885, 536);
  ctx.quadraticCurveTo(745, 544, 705, H);
  ctx.closePath();
  ctx.fill();

  // Branch path toward the stone well
  ctx.beginPath();
  ctx.ellipse(438, 502, 74, 22, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Individual hand-laid mossy flagstones along the curving path
  const stones = [
    [492, 570, 46, 15, -0.06],
    [576, 562, 42, 14, 0.05],
    [526, 534, 48, 14, -0.08],
    [612, 524, 44, 13, 0.04],
    [452, 506, 36, 11, 0.08],
    [688, 510, 46, 13, -0.04],
    [768, 506, 44, 12, 0.06],
    [846, 510, 40, 12, -0.03],
    [942, 508, 42, 12, -0.08],
    [1028, 498, 40, 11, -0.12],
    [1112, 484, 38, 10, -0.05],
    [634, 554, 42, 13, 0.09],
  ];
  for (const [sx, sy, rx, ry, rot] of stones) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(rot);
    const sg = ctx.createLinearGradient(0, -ry, 0, ry);
    sg.addColorStop(0, '#787282');
    sg.addColorStop(1, '#524e60');
    ctx.fillStyle = sg;
    ctx.strokeStyle = '#252630';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Subtle top stone highlight
    ctx.strokeStyle = 'rgba(210, 212, 232, 0.24)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 1, rx * 0.72, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.restore();
  }

  // Scattered tiny meadow wildflowers & grass tufts (low-contrast so they add life without noise)
  for (let i = 0; i < 36; i++) {
    const gx = 30 + rand() * (W - 60);
    const gy = 468 + rand() * 88;
    ctx.strokeStyle = 'rgba(72, 118, 82, 0.52)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 3, gy - 8 - rand() * 5);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 3, gy - 7 - rand() * 5);
    ctx.stroke();
    if (i % 4 === 0) {
      ctx.fillStyle = i % 8 === 0 ? 'rgba(238, 224, 184, 0.55)' : 'rgba(220, 174, 214, 0.52)';
      ctx.beginPath();
      ctx.arc(gx, gy - 9, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawForegroundFraming(ctx) {
  // Subtle dark botanical corner framing silhouettes (adds strong foreground depth without blocking hotspots)
  const drawFernCluster = (baseX, baseY, flip) => {
    ctx.save();
    ctx.translate(baseX, baseY);
    ctx.scale(flip, 1);
    ctx.fillStyle = '#0f1b1f';
    ctx.beginPath();
    ctx.arc(10, 18, 64, Math.PI, 0);
    ctx.arc(68, 24, 52, Math.PI, 0);
    ctx.arc(118, 34, 42, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#182d2d';
    ctx.beginPath();
    ctx.arc(24, 22, 46, Math.PI, 0);
    ctx.arc(82, 28, 38, Math.PI, 0);
    ctx.fill();
    // Delicate night-blooming silhouette fronds
    ctx.strokeStyle = '#1f3a36';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (const [tx, ty] of [[42, -54], [88, -38], [130, -18]]) {
      ctx.beginPath();
      ctx.moveTo(16, 12);
      ctx.quadraticCurveTo(tx * 0.5, ty * 0.4, tx, ty);
      ctx.stroke();
    }
    ctx.restore();
  };
  drawFernCluster(0, 566, 1);
  drawFernCluster(W, 566, -1);
}

export function drawFireflies(ctx, state, t) {
  const time = t * 0.001;
  const count = state.lanternLit ? 38 : 14;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  for (let i = 0; i < count; i++) {
    const seed = i * 1.6180339;
    let fx;
    let fy;
    if (state.lanternLit && i >= 14) {
      // Newly awakened fireflies orbit warmly around the glowing brass lantern and open gate
      const anchorX = state.gateOpen && i % 3 === 0 ? 1118 : 720;
      const anchorY = state.gateOpen && i % 3 === 0 ? 375 : 310;
      const orbitR = 46 + ((i * 29) % 185);
      const ang = time * (0.42 + (i % 5) * 0.09) + seed * 3.1;
      fx = anchorX + Math.cos(ang) * orbitR * 1.25;
      fy = anchorY + Math.sin(ang * 1.15) * orbitR * 0.65;
    } else {
      fx = 120 + ((i * 89 + Math.sin(time * 0.7 + seed * 2) * 52) % 1040 + 1040) % 1040;
      fy = 235 + ((i * 47 + Math.cos(time * 0.62 + seed * 3) * 34) % 275 + 275) % 275;
    }
    const glowPhase = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * (2.2 + (i % 4) * 0.5) + seed * 5));
    const coreR = state.lanternLit ? 2.6 : 2.1;
    const haloR = state.lanternLit ? 15 * glowPhase + 5 : 10 * glowPhase + 4;

    const g = ctx.createRadialGradient(fx, fy, 0.5, fx, fy, haloR);
    g.addColorStop(0, `rgba(255, 248, 196, ${0.95 * glowPhase})`);
    g.addColorStop(0.35, `rgba(255, 206, 94, ${0.45 * glowPhase})`);
    g.addColorStop(1, 'rgba(255, 180, 60, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(fx, fy, haloR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 252, 224, ${glowPhase})`;
    ctx.beginPath();
    ctx.arc(fx, fy, coreR, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function createSceneRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const particles = [];

  // Pre-render static twilight backdrop onto an offscreen canvas
  const backdrop = document.createElement('canvas');
  backdrop.width = W;
  backdrop.height = H;
  const bctx = backdrop.getContext('2d');
  const rand = mulberry32(20261207);
  drawTwilightSky(bctx);
  drawDistantHillsAndTrees(bctx, rand);
  drawGardenStoneWall(bctx, rand);
  drawGardenGroundAndPath(bctx, rand);
  drawStoneCottage(bctx);

  // Deterministic twinkling star list
  const stars = [];
  for (let i = 0; i < 42; i++) {
    const sx = 28 + rand() * (W - 56);
    const sy = 48 + rand() * 210;
    if (Math.hypot(sx - 1020, sy - 122) < 58) continue; // Keep moon halo clean
    stars.push({
      x: sx,
      y: sy,
      r: 0.9 + rand() * 1.4,
      phase: rand() * Math.PI * 2,
      speed: 1.2 + rand() * 2.1,
      bright: i < 9,
    });
  }

  function spawnBurst(x, y, color, count = 18, speed = 95) {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const spd = speed * (0.45 + Math.random() * 0.75);
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 24,
        life: 0.65 + Math.random() * 0.45,
        maxLife: 1.1,
        r: 2.2 + Math.random() * 2.6,
        color,
      });
    }
  }

  function drawTwinklingStars(t) {
    const time = t * 0.001;
    for (const s of stars) {
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
      ctx.fillStyle = `rgba(248, 244, 232, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.bright && alpha > 0.7) {
        ctx.strokeStyle = `rgba(255, 248, 224, ${(alpha - 0.5) * 0.8})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.x - 5, s.y); ctx.lineTo(s.x + 5, s.y);
        ctx.moveTo(s.x, s.y - 5); ctx.lineTo(s.x, s.y + 5);
        ctx.stroke();
      }
    }
  }

  function drawChimneySmoke(t) {
    const time = t * 0.00055;
    for (let i = 0; i < 6; i++) {
      const p = (time + i / 6) % 1;
      const sx = 192 + Math.sin(p * 4.5 + i) * 14 + p * 28;
      const sy = 236 - p * 86;
      const r = 7 + p * 18;
      const a = Math.sin(p * Math.PI) * 0.24;
      ctx.fillStyle = `rgba(206, 200, 226, ${a})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLightingMood(state, t) {
    const time = t * 0.001;
    if (!state.lanternLit) {
      // Subtle cool twilight mood wash (keeps rich dusk depth without muddying detail)
      const cool = ctx.createLinearGradient(0, 0, 0, H);
      cool.addColorStop(0, 'rgba(18, 22, 54, 0.14)');
      cool.addColorStop(1, 'rgba(12, 16, 40, 0.22)');
      ctx.fillStyle = cool;
      ctx.fillRect(0, 0, W, H);
      return;
    }

    // Dramatic warm golden-amber light sea radiating from the lit brass lantern!
    const flicker = 1 + 0.035 * Math.sin(time * 9.1);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Wide warm ambient bath across the entire garden mid-ground (rich dusk-to-gold reversal!)
    const bath = ctx.createRadialGradient(720, 310, 28, 720, 360, 560 * flicker);
    bath.addColorStop(0, 'rgba(255, 226, 134, 0.5)');
    bath.addColorStop(0.38, 'rgba(248, 172, 76, 0.28)');
    bath.addColorStop(0.72, 'rgba(212, 114, 48, 0.11)');
    bath.addColorStop(1, 'rgba(180, 90, 40, 0)');
    ctx.fillStyle = bath;
    ctx.fillRect(0, 0, W, H);

    // Warm golden reflection pool on the flagstone path beneath the lantern
    const pool = ctx.createRadialGradient(720, 494, 18, 720, 502, 260 * flicker);
    pool.addColorStop(0, 'rgba(255, 218, 122, 0.52)');
    pool.addColorStop(0.55, 'rgba(242, 162, 68, 0.22)');
    pool.addColorStop(1, 'rgba(240, 158, 66, 0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(720, 502, 260 * flicker, 74 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function updateAndDrawParticles(dt) {
    if (particles.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 42 * dt;
      const a = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.fillStyle = p.color.replace('ALPHA', a.toFixed(2));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * a + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawVignette() {
    const vig = ctx.createRadialGradient(W * 0.5, H * 0.46, 360, W * 0.5, H * 0.5, 760);
    vig.addColorStop(0, 'rgba(8, 6, 18, 0)');
    vig.addColorStop(1, 'rgba(8, 6, 18, 0.44)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function draw(state, wren, t = 0, dt = 0.016, focusedHotspot = null) {
    ctx.drawImage(backdrop, 0, 0);
    drawTwinklingStars(t);
    drawChimneySmoke(t);

    // Interactive props ordered back-to-front
    drawGardenGate(ctx, state, t);
    drawStoneWell(ctx, state, t);
    drawBrassLantern(ctx, state, t);
    drawClayFlowerpot(ctx, state, t);

    // Protagonist Wren
    drawLanternKeeperWren(ctx, wren, state, t);

    // Foreground framing silhouettes & atmospheric lighting
    drawForegroundFraming(ctx);
    drawLightingMood(state, t);
    drawFireflies(ctx, state, t);
    drawHotspotBeacons(ctx, state, t, focusedHotspot);
    updateAndDrawParticles(dt);
    drawVignette();
  }

  return { draw, spawnBurst };
}
