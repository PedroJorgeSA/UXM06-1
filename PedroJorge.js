// Frame 1 – p5.js
// Cores dos retângulos mudam (rotação de hue) apenas quando o mouse está sobre eles.
// Fora dos retângulos → cores originais, com transição suave.

const rectsData = [
  // [x, y, w, h, ânguloRetângulo, hexColor]

  // --- Canto superior direito (45°) ---
  [350.963,  48.321, 36, 214,  45, '#E8BA5C'],
  [351.670,  98.525, 36, 179,  45, '#68B278'],
  [350.963, 150.144, 36, 142,  45, '#6C92EA'],
  [351.670, 200.349, 36, 107,  45, '#6564BE'],
  [350.963, 251.968, 36,  70,  45, '#845A9E'],
  [351.670, 302.172, 34,  35,  45, '#B75187'],

  // --- Canto inferior esquerdo (-135°) ---
  [48.321,  350.963, 36, 214, -135, '#845A9E'],
  [47.614,  300.758, 36, 179, -135, '#B75187'],
  [48.321,  249.139, 36, 142, -135, '#CB5B53'],
  [47.614,  198.935, 36, 107, -135, '#D78554'],
  [48.321,  147.316, 36,  70, -135, '#E8BA5C'],
  [47.614,   97.111, 34,  35, -135, '#68B278'],

  // --- Canto superior esquerdo (-45°) ---
  [ 48.321,  48.321, 36, 214, -45, '#6C92EA'],
  [ 98.525,  47.614, 36, 179, -45, '#7071C9'],
  [150.144,  48.321, 36, 142, -45, '#845A9E'],
  [200.349,  47.614, 36, 107, -45, '#B75187'],
  [251.968,  48.321, 36,  70, -45, '#CB5B53'],
  [302.172,  47.614, 34,  35, -45, '#D78554'],

  // --- Canto inferior direito (135°) ---
  [350.963, 350.963, 36, 214, 135, '#CB5B53'],
  [300.758, 351.670, 36, 179, 135, '#D78554'],
  [249.139, 350.963, 36, 142, 135, '#E8BA5C'],
  [198.935, 351.670, 36, 107, 135, '#68B278'],
  [147.316, 350.963, 36,  70, 135, '#6C92EA'],
  [ 97.111, 351.670, 34,  35, 135, '#6C6CC1'],
];

// Converte hex → [hue(0-360), sat(0-100), bri(0-100)]
function hexToHSB(hex) {
  hex = hex.replace('#', '');
  let r = parseInt(hex.substring(0, 2), 16) / 255;
  let g = parseInt(hex.substring(2, 4), 16) / 255;
  let b = parseInt(hex.substring(4, 6), 16) / 255;

  let max = Math.max(r, g, b);
  let min = Math.min(r, g, b);
  let diff = max - min;

  let h = 0;
  let s = max === 0 ? 0 : (diff / max) * 100;
  let v = max * 100;

  if (diff !== 0) {
    if (max === r)      h = ((g - b) / diff) % 6;
    else if (max === g) h = (b - r) / diff + 2;
    else                h = (r - g) / diff + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, s, v];
}

// Verifica se o ponto (px, py) está dentro de um retângulo rotacionado.
// O retângulo está transladado para (rx, ry) e rotacionado por angDeg graus,
// com dimensões w x h a partir da origem local (0,0).
function pointInRotatedRect(px, py, rx, ry, w, h, angDeg) {
  let angRad = radians(angDeg);

  // Leva o ponto para o espaço local do retângulo
  let dx = px - rx;
  let dy = py - ry;

  let cosA =  Math.cos(-angRad);
  let sinA =  Math.sin(-angRad);

  let localX = dx * cosA - dy * sinA;
  let localY = dx * sinA + dy * cosA;

  return localX >= 0 && localX <= w && localY >= 0 && localY <= h;
}

let rectsHSB  = [];
let smoothShift = 0;  // deslocamento de hue atual (suavizado)
let rawShift    = 0;  // ângulo bruto acumulado

function setup() {
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100);

  for (let [x, y, w, h, ang, hex] of rectsData) {
    let [hue, sat, bri] = hexToHSB(hex);
    rectsHSB.push({ x, y, w, h, ang, hue, sat, bri });
  }
}

function draw() {
  background(0, 0, 100); // fundo branco

  // ── Verifica se o mouse está sobre algum retângulo ──────────────────────────
  let overAny = false;
  for (let { x, y, w, h, ang } of rectsHSB) {
    if (pointInRotatedRect(mouseX, mouseY, x, y, w, h, ang)) {
      overAny = true;
      break;
    }
  }

  // ── Atualiza o deslocamento de hue ──────────────────────────────────────────
  if (overAny) {
    // Calcula ângulo do mouse em relação ao centro do canvas
    let cx = width / 2;
    let cy = height / 2;
    let targetAngle = degrees(atan2(mouseY - cy, mouseX - cx));
    if (targetAngle < 0) targetAngle += 360;

    // Lerp suave sem quebrar no wraparound 0°↔360°
    let delta = targetAngle - rawShift;
    if (delta >  180) delta -= 360;
    if (delta < -180) delta += 360;
    rawShift    = (rawShift + delta * 0.1 + 360) % 360;
    smoothShift = rawShift;
  } else {
    // Volta suavemente para 0 (cores originais)
    let delta = -smoothShift;
    if (delta >  180) delta -= 360;
    if (delta < -180) delta += 360;
    smoothShift = (smoothShift + delta * 0.08 + 360) % 360;
    rawShift    = smoothShift;
  }

  // ── Desenha os retângulos com hue deslocado ─────────────────────────────────
  noStroke();
  for (let { x, y, w, h, ang, hue, sat, bri } of rectsHSB) {
    let newHue = (hue + smoothShift) % 360;
    fill(newHue, sat, bri);
    push();
    translate(x, y);
    rotate(radians(ang));
    rect(0, 0, w, h);
    pop();
  }
}
