// Lanternlight Garden — hand-painted interactive props (well, flowerpot, brass lantern, wrought-iron gate).

export function drawStoneWell(ctx, state, t) {
  const cx = 349;
  const time = t * 0.001;
  ctx.save();

  // Ground shadow under stone well base
  ctx.fillStyle = 'rgba(10, 8, 22, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx + 4, 480, 74, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Back roof timber posts with diagonal knee-braces
  const drawPost = (px) => {
    const g = ctx.createLinearGradient(px, 0, px + 14, 0);
    g.addColorStop(0, '#5a3a28');
    g.addColorStop(0.6, '#3f2619');
    g.addColorStop(1, '#26150e');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#180d09';
    ctx.lineWidth = 1.6;
    ctx.fillRect(px, 314, 13, 86);
    ctx.strokeRect(px, 314, 13, 86);
  };
  drawPost(294);
  drawPost(391);

  // Diagonal timber knee-braces
  ctx.strokeStyle = '#3d2518';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(306, 336); ctx.lineTo(324, 318);
  ctx.moveTo(392, 336); ctx.lineTo(374, 318);
  ctx.stroke();

  // Wooden windlass roller + coiled hemp rope + forged iron crank
  ctx.fillStyle = '#6c4930';
  ctx.strokeStyle = '#1d110b';
  ctx.lineWidth = 1.5;
  ctx.fillRect(306, 332, 86, 10);
  ctx.strokeRect(306, 332, 86, 10);
  // Coiled rope wraps on windlass
  ctx.strokeStyle = '#c8a978';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(337 + i * 4.5, 331);
    ctx.lineTo(339 + i * 4.5, 343);
    ctx.stroke();
  }
  // Iron crank handle on right post
  ctx.strokeStyle = '#2d2c3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(404, 337);
  ctx.lineTo(414, 337);
  ctx.lineTo(414, 350);
  ctx.lineTo(421, 350);
  ctx.stroke();
  // Vertical hemp rope into bucket
  ctx.strokeStyle = '#bfa06e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx, 342);
  ctx.lineTo(cx, 366);
  ctx.stroke();

  // Shingled pitched cedar well roof with moss patches
  const roofGrad = ctx.createLinearGradient(cx, 266, cx, 322);
  roofGrad.addColorStop(0, '#8e4532');
  roofGrad.addColorStop(0.55, '#683024');
  roofGrad.addColorStop(1, '#441e18');
  ctx.fillStyle = roofGrad;
  ctx.strokeStyle = '#1d0d0b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(272, 322);
  ctx.lineTo(cx, 268);
  ctx.lineTo(426, 322);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Roof shingle rows & ridge beam
  ctx.strokeStyle = 'rgba(26, 11, 10, 0.45)';
  ctx.lineWidth = 1.4;
  for (const ry of [284, 297, 310]) {
    const span = ((ry - 268) / 54) * 74;
    ctx.beginPath();
    ctx.moveTo(cx - span, ry);
    ctx.lineTo(cx + span, ry);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2217';
  ctx.fillRect(274, 318, 150, 7);
  // Subtle roof moss tufts
  ctx.fillStyle = 'rgba(72, 118, 72, 0.72)';
  ctx.beginPath();
  ctx.ellipse(314, 304, 14, 5, -0.35, 0, Math.PI * 2);
  ctx.ellipse(382, 310, 12, 4.5, 0.35, 0, Math.PI * 2);
  ctx.fill();

  // Dark inner well opening (visible behind stone coping rim)
  ctx.fillStyle = '#131526';
  ctx.beginPath();
  ctx.ellipse(cx, 396, 54, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Oak bucket resting on well rim (with linen-wrapped amber oil flask before pickup)
  ctx.save();
  const bucketTilt = state.hasOil ? 0.08 : 0;
  ctx.translate(cx, 376);
  ctx.rotate(bucketTilt);
  // Iron handle arc
  ctx.strokeStyle = '#2d2c38';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -10, 16, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  // Linen cloth bundle + glowing amber flask neck peeking from bucket before oil pickup
  if (!state.hasOil) {
    ctx.fillStyle = '#e7dcc2';
    ctx.strokeStyle = '#6c5c44';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(-4, -12, 12, 7.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Amber glass neck & golden glint
    ctx.fillStyle = '#f2a83c';
    ctx.strokeStyle = '#472409';
    ctx.beginPath();
    ctx.roundRect(4, -22, 8, 13, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#a46a3a';
    ctx.fillRect(5.5, -25, 5, 4);
    const pulse = 0.55 + 0.45 * Math.sin(time * 3.4);
    ctx.fillStyle = `rgba(255, 240, 178, ${pulse})`;
    ctx.beginPath();
    ctx.arc(8, -16, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Oak bucket body
  const bGrad = ctx.createLinearGradient(-18, 0, 18, 0);
  bGrad.addColorStop(0, '#8d5b32');
  bGrad.addColorStop(0.5, '#6c4222');
  bGrad.addColorStop(1, '#472a15');
  ctx.fillStyle = bGrad;
  ctx.strokeStyle = '#1f1209';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-18, -10);
  ctx.lineTo(18, -10);
  ctx.lineTo(15, 16);
  ctx.lineTo(-15, 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Iron hoops
  ctx.fillStyle = '#2c2b38';
  ctx.fillRect(-17, -4, 34, 3.5);
  ctx.fillRect(-16, 8, 32, 3.5);
  ctx.restore();

  // Curved ashlar stone masonry base
  const wallGrad = ctx.createLinearGradient(288, 396, 412, 478);
  wallGrad.addColorStop(0, '#7a7582');
  wallGrad.addColorStop(0.55, '#595566');
  wallGrad.addColorStop(1, '#3b384a');
  ctx.fillStyle = wallGrad;
  ctx.strokeStyle = '#1b1826';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(288, 398);
  ctx.lineTo(410, 398);
  ctx.lineTo(414, 474);
  ctx.quadraticCurveTo(cx, 486, 284, 474);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Individual masonry mortar lines & beveled stone highlights
  ctx.strokeStyle = 'rgba(22, 18, 34, 0.55)';
  ctx.lineWidth = 1.5;
  const rows = [416, 434, 452, 468];
  rows.forEach((ry, idx) => {
    ctx.beginPath();
    ctx.moveTo(287, ry);
    ctx.quadraticCurveTo(cx, ry + 5, 411, ry);
    ctx.stroke();
    const offset = idx % 2 === 0 ? 16 : 0;
    for (let sx = 304 + offset; sx < 404; sx += 30) {
      ctx.beginPath();
      ctx.moveTo(sx, ry - 18);
      ctx.lineTo(sx, ry);
      ctx.stroke();
    }
  });

  // Heavy coping stone rim
  const rimGrad = ctx.createLinearGradient(278, 386, 420, 404);
  rimGrad.addColorStop(0, '#96909e');
  rimGrad.addColorStop(0.6, '#6f6a7d');
  rimGrad.addColorStop(1, '#4b475a');
  ctx.fillStyle = rimGrad;
  ctx.strokeStyle = '#1b1826';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(278, 388, 142, 15, 5);
  ctx.fill();
  ctx.stroke();

  // Trailing moss on well stonework
  ctx.fillStyle = 'rgba(67, 114, 70, 0.8)';
  ctx.beginPath();
  ctx.ellipse(298, 404, 15, 6, 0.25, 0, Math.PI * 2);
  ctx.ellipse(394, 468, 18, 7, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Soft warm light wash on right face of well when lantern is lit
  if (state.lanternLit) {
    const wGlow = ctx.createRadialGradient(418, 434, 4, 418, 434, 58);
    wGlow.addColorStop(0, 'rgba(255, 206, 108, 0.36)');
    wGlow.addColorStop(1, 'rgba(255, 180, 72, 0)');
    ctx.fillStyle = wGlow;
    ctx.fillRect(360, 392, 56, 84);
  }

  ctx.restore();
}

export function drawClayFlowerpot(ctx, state, t) {
  const cx = 904;
  const baseY = 532;
  const time = t * 0.001;
  ctx.save();

  // Ground shadow
  ctx.fillStyle = 'rgba(10, 8, 22, 0.48)';
  ctx.beginPath();
  ctx.ellipse(cx + 4, baseY + 2, 50, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted antique brass key peeking cleanly beneath right edge before pickup!
  if (!state.hasKey) {
    ctx.save();
    ctx.translate(cx + 34, baseY - 2);
    ctx.rotate(0.22);
    const pulse = 0.65 + 0.35 * Math.sin(time * 4.2);
    // Subtle golden glint halo
    const kg = ctx.createRadialGradient(14, 0, 2, 14, 0, 22);
    kg.addColorStop(0, `rgba(255, 232, 134, ${0.75 * pulse})`);
    kg.addColorStop(1, 'rgba(255, 210, 90, 0)');
    ctx.fillStyle = kg;
    ctx.beginPath();
    ctx.arc(14, 0, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f0be52';
    ctx.strokeStyle = '#331d08';
    ctx.lineWidth = 1.6;
    // Key shaft & teeth
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.lineTo(12, -2);
    ctx.lineTo(12, 2);
    ctx.lineTo(-12, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Ornate bow ring on right
    ctx.beginPath();
    ctx.arc(17, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2d402f';
    ctx.beginPath();
    ctx.arc(17, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    // Tiny star glint
    ctx.strokeStyle = `rgba(255, 250, 218, ${pulse})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(19, -10); ctx.lineTo(19, -2);
    ctx.moveTo(15, -6); ctx.lineTo(23, -6);
    ctx.stroke();
    ctx.restore();
  } else {
    // Damp earth mark where pot was nudged
    ctx.fillStyle = 'rgba(34, 24, 20, 0.42)';
    ctx.beginPath();
    ctx.ellipse(cx + 34, baseY, 16, 5, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Slight natural tilt when pot has been nudged
  ctx.translate(cx, baseY);
  if (state.hasKey) ctx.rotate(-0.04);

  // Terracotta pot body
  const potGrad = ctx.createLinearGradient(-40, -64, 40, 0);
  potGrad.addColorStop(0, state.lanternLit ? '#df7f4c' : '#c66840');
  potGrad.addColorStop(0.55, '#9d492c');
  potGrad.addColorStop(1, '#682c1c');
  ctx.fillStyle = potGrad;
  ctx.strokeStyle = '#29120c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-39, -56);
  ctx.lineTo(39, -56);
  ctx.lineTo(29, 0);
  ctx.quadraticCurveTo(0, 6, -29, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Rolled terracotta rim
  const rimGrad = ctx.createLinearGradient(-46, -68, 46, -54);
  rimGrad.addColorStop(0, state.lanternLit ? '#ea8f58' : '#d6784c');
  rimGrad.addColorStop(0.65, '#a85131');
  rimGrad.addColorStop(1, '#71301e');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.roundRect(-45, -69, 90, 15, 5);
  ctx.fill();
  ctx.stroke();

  // Rich soil oval
  ctx.fillStyle = '#2b1b15';
  ctx.beginPath();
  ctx.ellipse(0, -69, 38, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layered lush botanical foliage
  const leaves = [
    [-26, -78, 18, 12, -0.4, '#245238'],
    [24, -77, 17, 11, 0.35, '#204833'],
    [-12, -88, 22, 14, -0.15, '#2f6b47'],
    [14, -86, 20, 13, 0.2, '#2a5f40'],
    [0, -95, 22, 15, 0, '#3a7c52'],
    [-28, -70, 13, 8, -0.5, '#3b7b50'],
    [29, -68, 12, 8, 0.45, '#336b46'],
  ];
  for (const [lx, ly, rx, ry, rot, col] of leaves) {
    ctx.fillStyle = col;
    ctx.strokeStyle = '#13281d';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(lx, ly, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Twilight rose-pink & moon-cream blossoms
  const blossoms = [
    [-18, -88, 7.5, '#f08db0', '#fff0c2'],
    [2, -101, 8.5, '#f6a2be', '#fff3c9'],
    [21, -86, 7.0, '#e67da4', '#fff0c2'],
    [-4, -80, 6.2, '#f5d2e4', '#ffd87a'],
    [13, -76, 5.8, '#f08db0', '#fff0c2'],
  ];
  for (const [bx, by, r, petal, center] of blossoms) {
    ctx.fillStyle = petal;
    for (let p = 0; p < 5; p++) {
      const ang = (p / 5) * Math.PI * 2 + 0.2;
      ctx.beginPath();
      ctx.arc(bx + Math.cos(ang) * r * 0.55, by + Math.sin(ang) * r * 0.55, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(bx, by, r * 0.34, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawBrassLantern(ctx, state, t) {
  const cx = 720;
  const glassY = 290;
  const time = t * 0.001;
  const flicker = state.lanternLit
    ? 1 + 0.045 * Math.sin(time * 9.5) + 0.025 * Math.cos(time * 17.3)
    : 1;

  ctx.save();

  // Carved octagonal mossy stone plinth at post base
  ctx.fillStyle = 'rgba(10, 8, 22, 0.5)';
  ctx.beginPath();
  ctx.ellipse(cx, 480, 44, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  const plinthGrad = ctx.createLinearGradient(cx - 28, 448, cx + 28, 480);
  plinthGrad.addColorStop(0, state.lanternLit ? '#9b8d7a' : '#7b7688');
  plinthGrad.addColorStop(0.6, '#585466');
  plinthGrad.addColorStop(1, '#363244');
  ctx.fillStyle = plinthGrad;
  ctx.strokeStyle = '#181424';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - 24, 452);
  ctx.lineTo(cx + 24, 452);
  ctx.lineTo(cx + 30, 476);
  ctx.lineTo(cx - 30, 476);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(cx - 27, 446, 54, 7);
  ctx.strokeRect(cx - 27, 446, 54, 7);

  // Fluted wrought-iron lamppost column
  const postGrad = ctx.createLinearGradient(cx - 8, 0, cx + 8, 0);
  postGrad.addColorStop(0, state.lanternLit ? '#685950' : '#4a475c');
  postGrad.addColorStop(0.45, '#2b2838');
  postGrad.addColorStop(1, '#151320');
  ctx.fillStyle = postGrad;
  ctx.strokeStyle = '#0e0c18';
  ctx.lineWidth = 1.6;
  ctx.fillRect(cx - 7, 336, 14, 112);
  ctx.strokeRect(cx - 7, 336, 14, 112);

  // Decorative cast-iron collar rings & scroll arms supporting lantern cradle
  ctx.fillStyle = '#383447';
  ctx.beginPath();
  ctx.roundRect(cx - 14, 334, 28, 8, 3);
  ctx.roundRect(cx - 12, 434, 24, 8, 3);
  ctx.fill();
  ctx.stroke();

  // Ornate wrought-iron S-scroll side brackets
  ctx.strokeStyle = '#252233';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 7, 356);
  ctx.bezierCurveTo(cx - 30, 354, cx - 32, 334, cx - 18, 334);
  ctx.moveTo(cx + 7, 356);
  ctx.bezierCurveTo(cx + 30, 354, cx + 32, 334, cx + 18, 334);
  ctx.stroke();

  // Multi-layered volumetric warm glow BEHIND lantern when lit
  if (state.lanternLit) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const bigGlow = ctx.createRadialGradient(cx, glassY, 12, cx, glassY, 270 * flicker);
    bigGlow.addColorStop(0, 'rgba(255, 240, 175, 0.92)');
    bigGlow.addColorStop(0.24, 'rgba(255, 198, 92, 0.54)');
    bigGlow.addColorStop(0.55, 'rgba(235, 134, 52, 0.22)');
    bigGlow.addColorStop(1, 'rgba(220, 110, 40, 0)');
    ctx.fillStyle = bigGlow;
    ctx.beginPath();
    ctx.arc(cx, glassY, 270 * flicker, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Hexagonal antique brass lantern base plate
  const brassGrad = ctx.createLinearGradient(cx - 32, 0, cx + 32, 0);
  brassGrad.addColorStop(0, state.lanternLit ? '#ffd87a' : '#c9a04e');
  brassGrad.addColorStop(0.45, state.lanternLit ? '#e4a73d' : '#967130');
  brassGrad.addColorStop(1, '#573d14');

  ctx.fillStyle = brassGrad;
  ctx.strokeStyle = '#211508';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - 28, 326);
  ctx.lineTo(cx + 28, 326);
  ctx.lineTo(cx + 20, 336);
  ctx.lineTo(cx - 20, 336);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lantern beveled glass chamber
  const glassGrad = ctx.createLinearGradient(cx - 26, 254, cx + 26, 326);
  if (state.lanternLit) {
    glassGrad.addColorStop(0, '#fff9dc');
    glassGrad.addColorStop(0.5, '#ffd876');
    glassGrad.addColorStop(1, '#f09e38');
  } else if (state.lanternOiled) {
    glassGrad.addColorStop(0, '#7286a6');
    glassGrad.addColorStop(0.55, '#8e8a7d');
    glassGrad.addColorStop(1, '#c89242');
  } else {
    glassGrad.addColorStop(0, '#8ba0bf');
    glassGrad.addColorStop(0.5, '#627392');
    glassGrad.addColorStop(1, '#44506b');
  }
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 28, 256);
  ctx.lineTo(cx + 28, 256);
  ctx.lineTo(cx + 22, 326);
  ctx.lineTo(cx - 22, 326);
  ctx.closePath();
  ctx.fill();

  // Internal oil basin & wick
  ctx.fillStyle = state.lanternOiled || state.lanternLit ? '#d98c24' : '#3a332a';
  ctx.beginPath();
  ctx.roundRect(cx - 15, 306, 30, 18, 4);
  ctx.fill();
  if (state.lanternOiled && !state.lanternLit) {
    // Shimmering amber oil meniscus ready for a spark
    const oilGlow = ctx.createRadialGradient(cx, 312, 2, cx, 312, 22);
    oilGlow.addColorStop(0, 'rgba(255, 224, 128, 0.85)');
    oilGlow.addColorStop(1, 'rgba(240, 150, 42, 0)');
    ctx.fillStyle = oilGlow;
    ctx.beginPath();
    ctx.arc(cx, 312, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  // Wick stem
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, 306);
  ctx.lineTo(cx, 297);
  ctx.stroke();

  // Animated 3-layer flame when lit
  if (state.lanternLit) {
    const sway = Math.sin(time * 11.2) * 2.2;
    // Outer amber flame
    ctx.fillStyle = 'rgba(255, 152, 38, 0.92)';
    ctx.beginPath();
    ctx.moveTo(cx, 301);
    ctx.bezierCurveTo(cx - 14, 292, cx - 9 + sway, 272, cx + sway, 263);
    ctx.bezierCurveTo(cx + 9 + sway, 272, cx + 14, 292, cx, 301);
    ctx.fill();
    // Mid golden flame
    ctx.fillStyle = '#ffe278';
    ctx.beginPath();
    ctx.moveTo(cx, 299);
    ctx.bezierCurveTo(cx - 8, 292, cx - 6 + sway * 0.7, 278, cx + sway * 0.7, 271);
    ctx.bezierCurveTo(cx + 6 + sway * 0.7, 278, cx + 8, 292, cx, 299);
    ctx.fill();
    // White-hot core
    ctx.fillStyle = '#fffef0';
    ctx.beginPath();
    ctx.ellipse(cx + sway * 0.3, 289, 3.6, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Cool silver moon reflection on unlit glass pane
    ctx.fillStyle = 'rgba(220, 236, 255, 0.28)';
    ctx.beginPath();
    ctx.moveTo(cx - 20, 262);
    ctx.lineTo(cx - 10, 262);
    ctx.lineTo(cx - 14, 318);
    ctx.lineTo(cx - 19, 318);
    ctx.closePath();
    ctx.fill();
  }

  // Brass glass frame mullions (front vertical ribs + outline)
  ctx.strokeStyle = '#3c290f';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 28, 256); ctx.lineTo(cx - 22, 326);
  ctx.moveTo(cx + 28, 256); ctx.lineTo(cx + 22, 326);
  ctx.moveTo(cx - 10, 256); ctx.lineTo(cx - 8, 326);
  ctx.moveTo(cx + 10, 256); ctx.lineTo(cx + 8, 326);
  ctx.stroke();

  // Domed antique brass cupola roof + hanging finial ring
  ctx.fillStyle = brassGrad;
  ctx.strokeStyle = '#211508';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - 34, 257);
  ctx.quadraticCurveTo(cx - 26, 232, cx, 224);
  ctx.quadraticCurveTo(cx + 26, 232, cx + 34, 257);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Finial spire & hanging ring
  ctx.beginPath();
  ctx.arc(cx, 217, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#c89e4b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, 206, 7, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

export function drawGardenGate(ctx, state, t) {
  const leftPierX = 1044;
  const rightPierX = 1172;
  const centerX = 1123;
  const time = t * 0.001;
  ctx.save();

  // Silver moonlit cobbled lane visible through/beyond archway!
  ctx.save();
  ctx.beginPath();
  ctx.rect(leftPierX + 28, 252, rightPierX - (leftPierX + 28), 226);
  ctx.clip();

  // Misty silver-blue backdrop beyond the garden wall
  const laneBg = ctx.createLinearGradient(centerX, 260, centerX, 478);
  laneBg.addColorStop(0, state.gateOpen ? '#34416d' : '#222244');
  laneBg.addColorStop(0.55, state.gateOpen ? '#4c5f8f' : '#2f3258');
  laneBg.addColorStop(1, state.gateOpen ? '#7b8eb8' : '#3d4568');
  ctx.fillStyle = laneBg;
  ctx.fillRect(leftPierX + 28, 252, 102, 226);

  // Soft silver moonbeam corridor when gate stands open
  if (state.gateOpen) {
    const moonBeam = ctx.createRadialGradient(centerX, 340, 8, centerX, 380, 96);
    moonBeam.addColorStop(0, 'rgba(232, 240, 255, 0.72)');
    moonBeam.addColorStop(0.5, 'rgba(182, 206, 245, 0.28)');
    moonBeam.addColorStop(1, 'rgba(150, 178, 232, 0)');
    ctx.fillStyle = moonBeam;
    ctx.beginPath();
    ctx.arc(centerX, 365, 96, 0, Math.PI * 2);
    ctx.fill();
  }

  // Winding moonlit lane disappearing into distant twilight trees
  ctx.fillStyle = state.gateOpen ? '#a9bad6' : '#58617d';
  ctx.beginPath();
  ctx.moveTo(centerX - 38, 478);
  ctx.quadraticCurveTo(centerX - 18, 415, centerX - 6, 368);
  ctx.lineTo(centerX + 8, 368);
  ctx.quadraticCurveTo(centerX + 22, 415, centerX + 44, 478);
  ctx.closePath();
  ctx.fill();

  // Graceful tapering cypress tree silhouettes flanking the moonlit lane
  ctx.fillStyle = state.gateOpen ? '#242e52' : '#1b203d';
  const drawLaneCypress = (tx, baseY, h, w) => {
    ctx.beginPath();
    ctx.moveTo(tx, baseY - h);
    ctx.quadraticCurveTo(tx + w, baseY - h * 0.42, tx + w * 0.55, baseY);
    ctx.lineTo(tx - w * 0.55, baseY);
    ctx.quadraticCurveTo(tx - w, baseY - h * 0.42, tx, baseY - h);
    ctx.closePath();
    ctx.fill();
  };
  drawLaneCypress(centerX - 38, 412, 96, 18);
  drawLaneCypress(centerX + 38, 414, 90, 17);
  drawLaneCypress(centerX - 24, 386, 56, 12);
  drawLaneCypress(centerX + 25, 388, 52, 11);
  if (state.gateOpen) {
    // Silver mist glow hovering above the distant moonlit lane
    const laneMist = ctx.createRadialGradient(centerX, 395, 6, centerX, 395, 52);
    laneMist.addColorStop(0, 'rgba(235, 244, 255, 0.45)');
    laneMist.addColorStop(1, 'rgba(190, 212, 248, 0)');
    ctx.fillStyle = laneMist;
    ctx.beginPath();
    ctx.arc(centerX, 395, 52, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Ornate arched wrought-iron transom spanning above piers
  ctx.strokeStyle = '#1a1926';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.arc(centerX, 294, 52, Math.PI, 0);
  ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(centerX, 294, 42, Math.PI, 0);
  ctx.stroke();
  // Scrollwork inside arch
  for (let i = -2; i <= 2; i++) {
    const ang = -Math.PI / 2 + i * 0.42;
    ctx.beginPath();
    ctx.arc(centerX + Math.cos(ang) * 47, 294 + Math.sin(ang) * 47, 4.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Wrought-iron double gate leaves: firmly shut when locked, swung open in perspective when unlocked!
  if (!state.gateOpen) {
    // Closed double gate
    const gateLeft = leftPierX + 29;
    const gateRight = rightPierX - 1;
    const gateW = gateRight - gateLeft;
    ctx.strokeStyle = '#1d1c2b';
    ctx.lineWidth = 3.2;
    ctx.strokeRect(gateLeft + 2, 300, gateW / 2 - 3, 172);
    ctx.strokeRect(centerX + 1, 300, gateW / 2 - 3, 172);

    // Vertical wrought-iron bars with spear finials
    for (let i = 1; i < 8; i++) {
      if (i === 4) continue;
      const bx = gateLeft + (gateW * i) / 8;
      ctx.beginPath();
      ctx.moveTo(bx, 296);
      ctx.lineTo(bx, 472);
      ctx.stroke();
      ctx.fillStyle = '#252436';
      ctx.beginPath();
      ctx.moveTo(bx, 289);
      ctx.lineTo(bx - 3.5, 298);
      ctx.lineTo(bx + 3.5, 298);
      ctx.closePath();
      ctx.fill();
    }
    // Horizontal crossrails + decorative iron scroll curves
    ctx.fillStyle = '#1d1c2b';
    ctx.fillRect(gateLeft, 332, gateW, 6);
    ctx.fillRect(gateLeft, 434, gateW, 6);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX - 24, 384, 15, 0, Math.PI * 2);
    ctx.arc(centerX + 24, 384, 15, 0, Math.PI * 2);
    ctx.stroke();

    // Riveted antique brass padlock in center
    const pulse = 0.7 + 0.3 * Math.sin(time * 3.1);
    ctx.strokeStyle = '#d4aa52';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(centerX, 372, 10, Math.PI, 0);
    ctx.stroke();

    const lockGrad = ctx.createLinearGradient(centerX - 14, 372, centerX + 14, 404);
    lockGrad.addColorStop(0, '#fce08b');
    lockGrad.addColorStop(0.55, '#c99335');
    lockGrad.addColorStop(1, '#785014');
    ctx.fillStyle = lockGrad;
    ctx.strokeStyle = '#261708';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(centerX - 13, 372, 26, 30, 5);
    ctx.fill();
    ctx.stroke();
    // Keyhole
    ctx.fillStyle = '#211408';
    ctx.beginPath();
    ctx.arc(centerX, 384, 3.6, 0, Math.PI * 2);
    ctx.moveTo(centerX - 2.4, 386);
    ctx.lineTo(centerX + 2.4, 386);
    ctx.lineTo(centerX + 3.4, 396);
    ctx.lineTo(centerX - 3.4, 396);
    ctx.closePath();
    ctx.fill();
    // Subtle moon/lantern glint on padlock corner
    ctx.fillStyle = `rgba(255, 248, 210, ${0.7 * pulse})`;
    ctx.beginPath();
    ctx.arc(centerX - 7, 378, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Open double gate: both wrought-iron leaves foreshortened swinging inward!
    const drawOpenLeaf = (hingeX, dir) => {
      const tipX = hingeX + dir * 24;
      ctx.strokeStyle = '#1b1a29';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(hingeX, 300);
      ctx.lineTo(tipX, 314);
      ctx.lineTo(tipX, 456);
      ctx.lineTo(hingeX, 472);
      ctx.closePath();
      ctx.stroke();
      for (const f of [0.33, 0.66]) {
        const bx = hingeX + (tipX - hingeX) * f;
        const topY = 300 + 14 * f;
        const botY = 472 - 16 * f;
        ctx.beginPath();
        ctx.moveTo(bx, topY);
        ctx.lineTo(bx, botY);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(hingeX, 336); ctx.lineTo(tipX, 346);
      ctx.moveTo(hingeX, 434); ctx.lineTo(tipX, 424);
      ctx.stroke();
    };
    drawOpenLeaf(leftPierX + 30, 1);
    drawOpenLeaf(rightPierX - 2, -1);
  }

  // Twin mossy stone gate piers with carved finial spheres
  const drawPier = (px) => {
    const pGrad = ctx.createLinearGradient(px, 286, px + 30, 476);
    pGrad.addColorStop(0, state.lanternLit ? '#948988' : '#7b788e');
    pGrad.addColorStop(0.6, '#56546a');
    pGrad.addColorStop(1, '#363448');
    ctx.fillStyle = pGrad;
    ctx.strokeStyle = '#181626';
    ctx.lineWidth = 1.8;
    ctx.fillRect(px, 292, 30, 186);
    ctx.strokeRect(px, 292, 30, 186);

    // Ashlar stone joint lines
    ctx.strokeStyle = 'rgba(20, 18, 34, 0.5)';
    ctx.lineWidth = 1.3;
    for (let y = 316; y < 470; y += 26) {
      ctx.beginPath();
      ctx.moveTo(px, y);
      ctx.lineTo(px + 30, y);
      ctx.stroke();
    }
    // Pier cap & carved stone finial sphere
    ctx.fillStyle = '#8b879c';
    ctx.strokeStyle = '#181626';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(px - 4, 284, 38, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px + 15, 273, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Moss patches on stone pier
    ctx.fillStyle = 'rgba(65, 112, 72, 0.72)';
    ctx.beginPath();
    ctx.ellipse(px + 8, 296, 9, 4, 0.2, 0, Math.PI * 2);
    ctx.ellipse(px + 22, 466, 10, 5, -0.1, 0, Math.PI * 2);
    ctx.fill();
  };

  drawPier(leftPierX);
  drawPier(rightPierX);

  ctx.restore();
}

export function drawHotspotBeacons(ctx, state, t, focusedId) {
  const time = t * 0.001;
  const beacons = [
    { id: 'well', x: 349, y: 364, active: !state.hasOil },
    { id: 'lantern', x: 720, y: 290, active: !state.lanternLit },
    { id: 'pot', x: 924, y: 516, active: !state.hasKey },
    { id: 'gate', x: 1123, y: 382, active: !state.gateOpen },
  ];

  for (const b of beacons) {
    const isFocused = focusedId === b.id;
    if (!b.active && !isFocused) continue;
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.8 + b.x * 0.02);
    const radius = isFocused ? 22 + pulse * 4 : 13 + pulse * 3.5;
    const alpha = isFocused ? 0.92 : 0.42 + pulse * 0.34;

    ctx.save();
    // Soft warm halo ring
    ctx.strokeStyle = `rgba(255, 224, 134, ${alpha})`;
    ctx.lineWidth = isFocused ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Delicate 4-point brass diamond glint
    const starR = isFocused ? 8.5 : 5.5 + pulse * 1.5;
    ctx.fillStyle = `rgba(255, 244, 198, ${Math.min(1, alpha + 0.15)})`;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y - starR);
    ctx.lineTo(b.x + starR * 0.28, b.y - starR * 0.28);
    ctx.lineTo(b.x + starR, b.y);
    ctx.lineTo(b.x + starR * 0.28, b.y + starR * 0.28);
    ctx.lineTo(b.x, b.y + starR);
    ctx.lineTo(b.x - starR * 0.28, b.y + starR * 0.28);
    ctx.lineTo(b.x - starR, b.y);
    ctx.lineTo(b.x - starR * 0.28, b.y - starR * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
