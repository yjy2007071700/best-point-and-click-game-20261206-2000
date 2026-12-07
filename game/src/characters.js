// Lanternlight Garden — Lantern-keeper Wren controller, walk animation, and storybook rendering.

export const WREN_WAYPOINTS = {
  center: { x: 526, y: 516, facing: 1 },
  well: { x: 438, y: 506, facing: -1 },
  lantern: { x: 644, y: 512, facing: 1 },
  pot: { x: 822, y: 530, facing: 1 },
  gate: { x: 996, y: 506, facing: 1 },
  cottage: { x: 266, y: 506, facing: -1 },
};

export function createWrenController() {
  const start = WREN_WAYPOINTS.center;
  return {
    x: start.x,
    y: start.y,
    targetX: start.x,
    targetY: start.y,
    facing: start.facing,
    finalFacing: start.facing,
    walkPhase: 0,
    moving: false,
    actionTimer: 0,
    actionKind: 'idle',
    stepAccum: 0,
    onArrive: null,
  };
}

export function commandWrenWalk(wren, hotspotId, onArrive) {
  const wp = WREN_WAYPOINTS[hotspotId] ?? WREN_WAYPOINTS.center;
  wren.targetX = wp.x;
  wren.targetY = wp.y;
  wren.finalFacing = wp.facing;
  wren.onArrive = onArrive ?? null;

  const dist = Math.hypot(wp.x - wren.x, wp.y - wren.y);
  if (dist < 6) {
    wren.x = wp.x;
    wren.y = wp.y;
    wren.facing = wp.facing;
    wren.moving = false;
    wren.actionKind = hotspotId === 'pot' ? 'stoop' : 'reach';
    wren.actionTimer = 0.38;
    const cb = wren.onArrive;
    wren.onArrive = null;
    if (cb) cb();
    return;
  }
  wren.facing = wp.x >= wren.x ? 1 : -1;
  wren.moving = true;
}

export function snapWrenTo(wren, preset) {
  const wp = WREN_WAYPOINTS[preset] ?? WREN_WAYPOINTS.center;
  wren.x = wp.x;
  wren.y = wp.y;
  wren.targetX = wp.x;
  wren.targetY = wp.y;
  wren.facing = wp.facing;
  wren.finalFacing = wp.facing;
  wren.moving = false;
  wren.walkPhase = 0;
  wren.actionTimer = 0;
  wren.actionKind = 'idle';
  wren.onArrive = null;
}

export function updateWrenMotion(wren, dt, onStep) {
  if (wren.actionTimer > 0) {
    wren.actionTimer = Math.max(0, wren.actionTimer - dt);
    if (wren.actionTimer === 0) wren.actionKind = 'idle';
  }
  if (!wren.moving) return;

  const dx = wren.targetX - wren.x;
  const dy = wren.targetY - wren.y;
  const dist = Math.hypot(dx, dy);
  const speed = 380;

  if (dist <= speed * dt || dist < 4) {
    wren.x = wren.targetX;
    wren.y = wren.targetY;
    wren.facing = wren.finalFacing;
    wren.moving = false;
    wren.walkPhase = 0;
    wren.actionKind = 'reach';
    wren.actionTimer = 0.36;
    const cb = wren.onArrive;
    wren.onArrive = null;
    if (cb) cb();
    return;
  }

  wren.x += (dx / dist) * speed * dt;
  wren.y += (dy / dist) * speed * dt;
  wren.facing = dx >= 0 ? 1 : -1;
  wren.walkPhase += dt * 11.5;
  wren.stepAccum += dt;
  if (wren.stepAccum >= 0.24) {
    wren.stepAccum = 0;
    if (onStep) onStep();
  }
}

export function drawLanternKeeperWren(ctx, wren, state, t) {
  const time = t * 0.001;
  const stride = wren.moving ? Math.sin(wren.walkPhase) : 0;
  const bob = wren.moving ? Math.abs(Math.cos(wren.walkPhase)) * -3.5 : Math.sin(time * 2.1) * 1.3;
  const reach = wren.actionTimer > 0 ? Math.sin((wren.actionTimer / 0.38) * Math.PI) : 0;
  const sway = Math.sin(time * 2.4) * 3.5 + stride * 4;
  const blink = (time % 4.4) > 4.24;

  // Compute warm rim-light strength from the central brass lantern (720, 292)
  const distToLantern = Math.hypot(720 - wren.x, 340 - wren.y);
  const warmIntensity = state.lanternLit
    ? Math.max(0.35, Math.min(1, 1.15 - distToLantern / 540))
    : 0;
  const lanternOnRight = 720 >= wren.x;

  ctx.save();
  ctx.translate(wren.x, wren.y);

  // Ground contact shadow (elongates slightly opposite the lit lantern)
  const shadowShift = state.lanternLit ? (lanternOnRight ? -10 : 10) : 0;
  const shadowGrad = ctx.createRadialGradient(shadowShift, 4, 4, shadowShift, 4, 42);
  shadowGrad.addColorStop(0, 'rgba(8, 5, 18, 0.56)');
  shadowGrad.addColorStop(1, 'rgba(8, 5, 18, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(shadowShift, 4, 40, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm puddle of light on flagstones around Wren when holding lit hand-lantern
  if (state.lanternLit) {
    const aura = ctx.createRadialGradient(0, -48, 8, 0, -34, 92);
    aura.addColorStop(0, `rgba(255, 206, 108, ${0.26 * warmIntensity})`);
    aura.addColorStop(1, 'rgba(255, 180, 70, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -42, 92, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.scale(wren.facing * 1.09, 1.09);
  ctx.translate(0, bob);

  // Back boot & front boot
  const drawBoot = (bx, by, tilt) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(tilt);
    ctx.fillStyle = '#2d1c16';
    ctx.strokeStyle = '#140c0a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-5, -14);
    ctx.lineTo(5, -14);
    ctx.lineTo(6, -2);
    ctx.quadraticCurveTo(13, -1, 13, 4);
    ctx.lineTo(-6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  drawBoot(-8 - stride * 9, -2, -stride * 0.2);
  drawBoot(8 + stride * 9, -2, stride * 0.2);

  // Back fluttering golden-ochre scarf tail
  ctx.save();
  ctx.fillStyle = '#c8892a';
  ctx.strokeStyle = '#3a220b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-10, -78);
  ctx.quadraticCurveTo(-24 - sway * 0.8, -62, -32 - sway * 1.4, -44);
  ctx.quadraticCurveTo(-25 - sway, -40, -18 - sway * 0.6, -45);
  ctx.quadraticCurveTo(-14, -58, -4, -74);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Hand-lantern held on trailing/back side
  const handLanternX = -30 - stride * 3;
  const handLanternY = -44 + Math.sin(time * 3) * 1.2;
  ctx.strokeStyle = '#3f2e66';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, -68);
  ctx.quadraticCurveTo(-22, -58, handLanternX + 2, handLanternY - 12);
  ctx.stroke();
  // Mini brass hand-lantern
  if (state.lanternLit) {
    const lg = ctx.createRadialGradient(handLanternX, handLanternY, 2, handLanternX, handLanternY, 34);
    lg.addColorStop(0, 'rgba(255, 226, 134, 0.88)');
    lg.addColorStop(0.5, 'rgba(255, 178, 72, 0.32)');
    lg.addColorStop(1, 'rgba(255, 178, 72, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(handLanternX, handLanternY, 34, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8b6324';
  ctx.strokeStyle = '#1f150a';
  ctx.lineWidth = 1.4;
  ctx.fillRect(handLanternX - 7, handLanternY - 11, 14, 4);
  ctx.fillStyle = state.lanternLit ? '#ffebad' : '#96a5ba';
  ctx.fillRect(handLanternX - 6, handLanternY - 7, 12, 15);
  ctx.strokeRect(handLanternX - 6, handLanternY - 7, 12, 15);
  ctx.fillStyle = '#8b6324';
  ctx.fillRect(handLanternX - 7.5, handLanternY + 8, 15, 3.5);

  // Main hooded cloak body (rich layered storybook silhouette)
  const cloakGrad = ctx.createLinearGradient(-22, -82, 26, -8);
  cloakGrad.addColorStop(0, '#5a3f88');
  cloakGrad.addColorStop(0.55, '#3b2862');
  cloakGrad.addColorStop(1, '#23163f');
  ctx.fillStyle = cloakGrad;
  ctx.strokeStyle = '#150d28';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -80);
  ctx.quadraticCurveTo(-28 - stride * 2, -46, -26 - stride * 3, -10);
  ctx.quadraticCurveTo(0, -4, 27 + stride * 3, -10);
  ctx.quadraticCurveTo(24 + stride * 2, -46, 14, -80);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden embroidered cloak hem trim
  ctx.strokeStyle = state.lanternLit ? '#ffd87a' : '#cfa048';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-24 - stride * 2.5, -14);
  ctx.quadraticCurveTo(0, -8, 25 + stride * 2.5, -14);
  ctx.stroke();

  // Soft vertical cloak fold shading
  ctx.strokeStyle = 'rgba(18, 10, 36, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -64);
  ctx.quadraticCurveTo(-11, -36, -12, -13);
  ctx.moveTo(8, -64);
  ctx.quadraticCurveTo(11, -36, 12, -13);
  ctx.stroke();

  // Cross-body leather satchel strap + brass-buckled pouch on hip
  ctx.strokeStyle = '#6c3e20';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(10, -76);
  ctx.quadraticCurveTo(2, -56, -14, -36);
  ctx.stroke();
  ctx.fillStyle = '#7e4824';
  ctx.strokeStyle = '#2a1609';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-21, -40, 15, 14, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f2c45a';
  ctx.fillRect(-15, -34, 4, 4);

  // Upper shoulder mantle / capelet
  const mantleGrad = ctx.createLinearGradient(-16, -82, 18, -56);
  mantleGrad.addColorStop(0, '#6e4fa0');
  mantleGrad.addColorStop(1, '#442e70');
  ctx.fillStyle = mantleGrad;
  ctx.strokeStyle = '#180f2e';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-14, -80);
  ctx.quadraticCurveTo(-24, -64, -18, -56);
  ctx.quadraticCurveTo(0, -50, 20, -57);
  ctx.quadraticCurveTo(22, -66, 14, -80);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Draped hood back behind head
  ctx.fillStyle = '#473073';
  ctx.strokeStyle = '#180f2e';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(-2, -96, 19, Math.PI * 0.65, Math.PI * 2.02);
  ctx.quadraticCurveTo(-24, -86, -16, -77);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Head & expressive storybook face
  ctx.fillStyle = state.lanternLit ? '#f9d7b0' : '#ebd0b3';
  ctx.strokeStyle = '#2c1914';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(3, -95, 14.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft warm cheek blush
  ctx.fillStyle = 'rgba(232, 126, 114, 0.36)';
  ctx.beginPath();
  ctx.ellipse(9, -91, 3.6, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tousled chestnut hair bangs peeking under hood
  ctx.fillStyle = '#5a3420';
  ctx.beginPath();
  ctx.arc(1, -99, 14.5, Math.PI * 0.92, Math.PI * 1.98);
  ctx.quadraticCurveTo(10, -101, 4, -96);
  ctx.quadraticCurveTo(-2, -101, -9, -92);
  ctx.closePath();
  ctx.fill();

  // Hood crown rim framing hair
  ctx.strokeStyle = state.lanternLit ? '#ffd87a' : '#d2a34c';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(1, -96, 16.5, Math.PI * 0.88, Math.PI * 1.88);
  ctx.stroke();

  // Eyes (natural periodic blink)
  ctx.fillStyle = '#1e142e';
  if (blink) {
    ctx.strokeStyle = '#1e142e';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(4, -95); ctx.lineTo(8, -95);
    ctx.moveTo(11, -95); ctx.lineTo(14.5, -95);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(6.2, -95, 2.0, 0, Math.PI * 2);
    ctx.arc(12.6, -95, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9e8';
    ctx.beginPath();
    ctx.arc(6.8, -95.7, 0.7, 0, Math.PI * 2);
    ctx.arc(13.1, -95.7, 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gentle smile
  ctx.strokeStyle = '#6c3c2e';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(9.5, -89.8, 2.6, 0.15, Math.PI * 0.85);
  ctx.stroke();

  // Cozy golden-ochre woven scarf collar + front tail
  const scarfGrad = ctx.createLinearGradient(-12, -83, 16, -72);
  scarfGrad.addColorStop(0, '#f5c962');
  scarfGrad.addColorStop(1, '#d38f2c');
  ctx.fillStyle = scarfGrad;
  ctx.strokeStyle = '#3b220a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-12, -82, 26, 10, 5);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, -74);
  ctx.quadraticCurveTo(10 + sway * 0.3, -62, 7 + sway * 0.5, -51);
  ctx.lineTo(14 + sway * 0.5, -53);
  ctx.quadraticCurveTo(16 + sway * 0.3, -64, 12, -74);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Front arm (gesturing naturally toward the lantern or reaching on interact)
  const reachX = 28 + reach * 12;
  const reachY = wren.actionKind === 'stoop' ? -44 + reach * 16 : -66 - reach * 10;
  ctx.strokeStyle = '#52387d';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(10, -68);
  ctx.quadraticCurveTo(20, -64, reachX, reachY);
  ctx.stroke();
  ctx.fillStyle = state.lanternLit ? '#f9d7b0' : '#ebd0b3';
  ctx.strokeStyle = '#2c1914';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(reachX + 2, reachY, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm golden Rim-Light along Wren's lantern-facing silhouette when lantern is lit!
  if (state.lanternLit) {
    const rimSide = (lanternOnRight ? 1 : -1) * wren.facing;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 224, 130, ${0.88 * warmIntensity})`;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 196, 84, 0.9)';
    ctx.shadowBlur = 10;
    if (rimSide >= 0) {
      ctx.beginPath();
      ctx.arc(3, -95, 14.5, -Math.PI * 0.38, Math.PI * 0.32);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(15, -78);
      ctx.quadraticCurveTo(25, -48, 26, -12);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(1, -96, 17, Math.PI * 0.72, Math.PI * 1.38);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-14, -78);
      ctx.quadraticCurveTo(-26, -48, -25, -12);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

export const drawWren = drawLanternKeeperWren;
