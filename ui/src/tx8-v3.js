// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-TX8 plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js, sts-v3-synth.js), the DXV's language
// for four operators:
//   ALG  — the algorithm as a live diagram (each operator lit by its level × its envelope, each link as thick as the depth
//          it carries, OP4's feedback loop); drag an operator up or down for its LEVEL. Beside it the sound the four
//          operators make (solved like the engine) and its harmonics. The deck: the eight algorithms drawn, the voice
//          (feedback, DIRTY, the envelopes' reverb tail, the converter) and the four operators
//   OP   — the four envelopes in depth (attack, decay 1 to D1L, decay 2 while held, release, through the shift), the
//          selected one in front with its corners to drag; the level scaling beside them. The deck: the operator, all of it
//   MOD  — the LFO and the filter's envelope as cables to the pitch, the operators' level and the filter
//   PLAY — the eight voices with their four operators as the engine runs them; voices, portamento, output, effects
// Names start tx / v3.

// ---- ALG -------------------------------------------------------------------------------------------------------------------------
function txAlgPos(a, x, y, w, h, bw, bh) {
  var P = txLayout(a), o, minx = 0, maxx = 0, rows = 0;
  for (o = 1; o <= 4; o++) { minx = Math.min(minx, P[o][0]); maxx = Math.max(maxx, P[o][0]); rows = Math.max(rows, P[o][1]); }
  var col = Math.min(bw * 1.7, (w - bw) / Math.max(1, maxx - minx)), row = Math.min(bh * 1.35, (h - bh) / Math.max(1, rows)), Q = {}, cx = x + w / 2, base = y + h - bh / 2;
  for (o = 1; o <= 4; o++) Q[o] = [cx + P[o][0] * col, base - P[o][1] * row];
  return Q;
}
function txAlgScreen() {
  var x = V3X, y = V3Y, w = V3W, a = txAlg(), evs = txEvs(), W = txWave(evs), lv = leadVoice(), live = lv >= 0, o;
  v3ScreenHead('ALGORITHM ' + Math.round(vals.alg), a.out.length + (a.out.length > 1 ? ' CARRIERS' : ' CARRIER') + ' · FEEDBACK ' + Math.round(vals.fb) + (vals.fbdirty > 0.5 ? ' DIRTY' : '') + (vals.rvb > 0.5 ? ' · REVERB ' + Math.round(vals.rvb) : ''));
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var bw = 62, bh = 38, Q = txAlgPos(a, x + 40, y + 52, 500, 176, bw, bh), C = V3C.amber, S = V3C.cream;
  var depth = function (m) { return clamp01(Math.pow(W.amp[m], 0.5)); };
  a.m.forEach(function (e) {
    var s0 = Q[e[0]], t0 = Q[e[1]], d = depth(e[0]);
    g.new_path(); g.move_to(s0[0], s0[1] + bh / 2);
    if (Math.abs(s0[0] - t0[0]) < 1) g.line_to(t0[0], t0[1] - bh / 2); else { var my = t0[1] - bh / 2 - 7; g.line_to(s0[0], my); g.line_to(t0[0], my); g.line_to(t0[0], t0[1] - bh / 2); }
    if (live && d > 0.02) glowOn(V3C.cyan, 3 + 5 * d, 0.7);
    rgba(live && d > 0.02 ? V3C.cyan : S, 0.22 + 0.78 * d); g.set_line_width(1.2 + 4.2 * d); g.set_line_join('round'); g.stroke(); glowOff();
  });
  var cxs = a.out.map(function (c) { return Q[c][0]; }), by = Math.max.apply(null, a.out.map(function (c) { return Q[c][1]; })) + bh / 2 + 12;
  hline(Math.min.apply(null, cxs), Math.max.apply(null, cxs), by, C, 0.7);
  a.out.forEach(function (c) { vline(Q[c][0], Q[c][1] + bh / 2, by, C, 0.7); });
  var f4 = Q[4], fbv = vals.fb / 7, fx = f4[0] + bw / 2 + 10;   // OP4 feeds itself
  g.new_path(); g.move_to(f4[0] + bw / 2, f4[1]); g.line_to(fx, f4[1]); g.line_to(fx, f4[1] - bh / 2 - 10); g.line_to(f4[0], f4[1] - bh / 2 - 10); g.line_to(f4[0], f4[1] - bh / 2);
  if (fbv > 0) glowOn(S, 3, 0.6); rgba(S, fbv > 0 ? 0.35 + 0.65 * fbv : 0.15); g.set_line_width(1.2 + 2.4 * fbv); g.set_line_join('round'); g.stroke(); glowOff();
  for (o = 1; o <= 4; o++) {
    var q = Q[o], car = a.out.indexOf(o) >= 0, on = vals['o' + o + '_lvl'] > 0.5, d0 = depth(o), sel = o === opSel, id = 'aop:' + o, hv = Math.max(v3hov(id), drag && drag.id === 'aop' && drag.n === o ? 1 : 0), col = car ? C : S;
    R.push({ id: id, kind: 'aop', n: o, x: q[0] - bw / 2 - 4, y: q[1] - bh / 2 - 4, w: bw + 8, h: bh + 8 });
    fillBox(q[0] - bw / 2, q[1] - bh / 2, bw, bh, 3, BLACK, 1);
    if (on && d0 > 0.01) { if (live) glowOn(col, 4 + 8 * d0, 0.6); fillBox(q[0] - bw / 2, q[1] - bh / 2, bw, bh, 3, col, 0.12 + 0.75 * d0); glowOff(); }
    rr(q[0] - bw / 2 + 0.5, q[1] - bh / 2 + 0.5, bw - 1, bh - 1, 3); rgba(sel || hv > 0.5 ? V3C.white : col, sel || hv > 0.5 ? 1 : on ? 0.7 : 0.25); g.set_line_width(sel ? 2 : 1.2); g.stroke();
    var ink = on && d0 > 0.55 ? BLACK : col;
    text('' + o, q[0] - bw / 2 + 9, q[1] + 6, F3B, 17, ink, on ? 1 : 0.4, 0, 0);
    text(vals['o' + o + '_fix'] > 0.5 ? hz(fixHz(vals['o' + o + '_fhz'])).toUpperCase() : '×' + ratioText(vals['o' + o + '_crs']), q[0] + bw / 2 - 7, q[1] - 3, F3NM, 11, ink, on ? 0.95 : 0.4, 1, 0);
    text(on ? '' + Math.round(vals['o' + o + '_lvl']) : 'OFF', q[0] + bw / 2 - 7, q[1] + 12, F3NM, 11, ink, on ? 0.75 : 0.4, 1, 0);
  }
  var wx = x + 600, ww = w - 640, wy = y + 64, wh = 92, sc = 1 / Math.max(0.05, W.peak), pts = [], i;
  hline(wx, wx + ww, wy + wh / 2, C, 0.18);
  for (i = 0; i < V3N; i++) pts.push([wx + ww * i / (V3N - 1), wy + wh / 2 - (wh / 2 - 4) * W.wave[i] * sc]);
  v3path(pts); glowOn(live ? V3C.cyan : C, 6, 0.85); rgba(live ? V3C.cyan : C, 1); g.set_line_width(2); g.set_line_join('round'); g.stroke(); glowOff();
  var hy = y + 226, hh = 52, mx = 1e-6; W.mag.forEach(function (v) { mx = Math.max(mx, v); });
  for (i = 0; i < 64; i++) {
    var bx = wx + ww * (i + 0.5) / 64, db = 20 * Math.log(Math.max(1e-6, W.mag[i] / mx)) / Math.LN10, hgt = hh * clamp01(1 + db / 60);
    if (hgt > 0.5) { g.new_path(); g.rectangle(bx - 2, hy - hgt, 4, hgt); rgba(i % 2 ? C : S, i % 2 ? 0.85 : 0.6); g.fill(); }
  }
  [1, 8, 16, 32].forEach(function (hn) { text('' + hn, wx + ww * (2 * hn - 0.5) / 64, hy + 13, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
  if (live) { text(noteName(W.note), wx + ww, wy - 10, F3N, 14, V3C.cyan, 1, 1, 0); dirty = true; }
  g.restore();
}
function txAlgGlyph(a, x, y, w, h, col, al) {
  var Q = txAlgPos(a, x, y, w, h, 13, 13);
  a.m.forEach(function (e) { var s0 = Q[e[0]], t0 = Q[e[1]]; g.new_path(); g.move_to(s0[0], s0[1]); if (Math.abs(s0[0] - t0[0]) < 0.5) g.line_to(t0[0], t0[1]); else { g.line_to(s0[0], t0[1] - 5); g.line_to(t0[0], t0[1] - 5); g.line_to(t0[0], t0[1]); } rgba(col, 0.55 * al); g.set_line_width(1.2); g.stroke(); });
  for (var o = 1; o <= 4; o++) { var q = Q[o]; g.new_path(); g.rectangle(q[0] - 5.5, q[1] - 5.5, 11, 11); rgba(col, (a.out.indexOf(o) >= 0 ? 1 : 0.6) * al); g.fill(); }
}
function txAlgDeck() {
  var T0 = V3TOP, sel = Math.round(vals.alg), a0;
  // ALGORITHM: the eight, drawn
  v3title(24, 700, T0 + 12, 'ALGORITHM');
  var kw = (676 - 3 * 6) / 4, kh = 92;
  for (a0 = 1; a0 <= 8; a0++) {
    var kx = 24 + ((a0 - 1) % 4) * (kw + 6), ky = T0 + 26 + Math.floor((a0 - 1) / 4) * (kh + 8), on = a0 === sel;
    v3btn('alg:' + a0, kx, ky, kw, kh, '', on, { noLed: true, kind: 'algpick', extra: a0 });
    text('' + a0, kx + 12, ky + 20, F3N, 14, on ? V3C.btnInkOn : V3C.btnInk, 1, 0, 0);
    txAlgGlyph(txAlg(a0), kx + 34, ky + 10, kw - 56, kh - 22, on ? V3C.arc : V3C.ink, on ? 1 : 0.75);
  }
  // VOICE: the feedback (DIRTY: raw and stronger), the envelopes' reverb tail; the converter
  v3title(740, 1076, T0 + 12, 'VOICE');
  v3knob('fb', 790, T0 + 86, 26, 'FEEDBACK', T0 + 136); v3knob('rvb', 900, T0 + 86, 20, 'REVERB', T0 + 136);
  v3tog('fbdirty', 960, T0 + 66, 116, 30, 'DIRTY');
  v3title(740, 1076, T0 + 186, 'CONVERTER');
  v3tog('dac', 740, T0 + 196, 160, 30, 'VINTAGE');
  v3seg('sw:hq', 'hq', 916, T0 + 196, 160, 30, ['OS 2×', 'OS 4×'], 4, { noLed: true });
  // the four operators: wave, level, ratio, fine (a click on the name opens it on OP)
  var EY = V3EY, cw = 1052 / 4, a = txAlg();
  for (var o = 1; o <= 4; o++) {
    var x0 = 24 + (o - 1) * cw, cx = x0 + (cw - 24) / 2, car = a.out.indexOf(o) >= 0, K = 'o' + o + '_', fix = vals[K + 'fix'] > 0.5;
    v3title(x0, x0 + cw - 24, EY + 6, 'OP ' + o, car ? 'CARRIER' : 'MOD');
    R.push({ id: 'ope:' + o, kind: 'opedit', extra: o, x: x0, y: EY - 8, w: 46, h: 20 });
    var ml = clamp01(lit[o - 1]); fillBox(x0 + cw - 70, EY + 1, 46, 4, 2, V3C.track, 1); if (ml > 0.003) { fillBox(x0 + cw - 70, EY + 1, 46 * ml, 4, 2, car ? V3C.arc : V3C.dim, 1); dirty = true; }
    v3stepper('wv' + o, K + 'wav', x0, EY + 20, cw - 24, 28, TXWS, TXWAVES);
    v3knob(K + 'lvl', cx - 70, EY + 94, 20, 'LEVEL', EY + 130);
    v3knob(K + 'crs', cx, EY + 94, 17, fix ? 'FIXED' : 'RATIO', EY + 130, { dim: fix });
    v3knob(fix ? K + 'fhz' : K + 'fin', cx + 70, EY + 94, 15, fix ? 'FREQ' : 'FINE', EY + 130);
  }
}

// ---- OP --------------------------------------------------------------------------------------------------------------------------
function txOpScreen() {
  var x = V3X, y = V3Y, w = V3W, o = opSel, K = 'o' + o + '_', a = txAlg(), car = a.out.indexOf(o) >= 0, lv = leadVoice();
  v3ScreenHead('OP ' + o, (car ? 'CARRIER' : 'MODULATOR') + ' · ' + (vals[K + 'fix'] > 0.5 ? 'FIXED ' : 'RATIO ') + txFreqText(o).toUpperCase() + ' · ' + TXWAVES[Math.round(vals[K + 'wav'])] + (vals[K + 'sh'] > 0.5 ? ' · SHIFT ' + spec[K + 'sh'].e[Math.round(vals[K + 'sh'])].toUpperCase() : ''));
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var span = 0.01, i; for (i = 1; i <= 4; i++) span = Math.max(span, txEnvSpan(i));
  var x0 = x + 40, w0 = 560, b0 = y + 226, h0 = 120, dx = 36, dy = -22, u = w0 / span, ord = [];
  for (i = 1; i <= 4; i++) if (i !== o) ord.push(i);
  ord.push(o);
  ord.forEach(function (op, j) {
    var dep = 3 - j, bx = x0 + dep * dx, bb = b0 + dep * dy, Y = txDbY(bb - h0, h0), G = txEnvG(op, bx, u, Y), P = G.pts, front = op === o, col = a.out.indexOf(op) >= 0 ? V3C.amber : V3C.cream, on = vals['o' + op + '_lvl'] > 0.5, last = P[P.length - 1];
    v3path(P); g.line_to(last[0], bb); g.line_to(P[0][0], bb); g.close_path(); rgba(BLACK, 1); g.fill();
    if (front) { fillBox(G.sus[0], bb - h0, G.sus[1] - G.sus[0], h0, 0, V3C.cyan, 0.06); v3path(P); g.line_to(last[0], bb); g.line_to(P[0][0], bb); g.close_path(); vgrad(bb - h0, bb, [[0, col, 0.3], [1, col, 0.02]]); g.fill(); }
    hline(bx, bx + w0, bb, col, front ? 0.35 : 0.14);
    v3path(P); if (front) glowOn(col, 6, 0.8); rgba(col, front ? 1 : (on ? 0.25 + 0.1 * j : 0.1)); g.set_line_width(front ? 2.4 : 1.1); g.set_line_join('round'); g.stroke(); glowOff();
    var tx = bx + w0 + 10, id = 'ops:' + op; R.push({ id: id, kind: 'opsel', extra: op, x: tx - 4, y: bb - 16, w: 36, h: 18 });
    text('' + op, tx, bb - 3, F3B, 12, front ? V3C.white : col, front ? 1 : 0.35 + 0.65 * v3hov(id), 0, 0);
    if (lv >= 0 && lit[op - 1] > 0.001) { var ly = Y(20 * Math.log(lit[op - 1]) * txShp(op) / Math.LN10); g.new_path(); g.move_to(bx + w0, bb); g.line_to(bx + w0, ly); glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, front ? 1 : 0.55); g.set_line_width(front ? 3 : 2); g.stroke(); glowOff(); dirty = true; }
    if (front) {
      [[1, P[1]], [2, P[2]], [3, P[3]], [4, P[4]]].forEach(function (c) {
        var eid = 'txe:' + c[0], hc = Math.max(v3hov(eid), drag && drag.id === 'txenv' && drag.n === c[0] ? 1 : 0);
        R.push({ id: eid, kind: 'txenv', n: c[0], ph: h0, x: c[1][0] - 10, y: c[1][1] - 10, w: 20, h: 20 });
        v3circle(c[1][0], c[1][1], 4.5 + 1.5 * hc); rgba(BLACK, 1); g.fill_preserve(); rgba(hc > 0.5 ? V3C.white : V3C.cream, 1); g.set_line_width(1.8); g.stroke();
      });
    }
  });
  text('0 dB', x0 - 8, b0 - h0 + 4, F3NM, 11, V3C.amberText, 1, 1, 0); text('−96', x0 - 8, b0, F3NM, 11, V3C.amberText, 1, 1, 0);
  var rx = x + 770, rw = w - 792;
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('LEVEL', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(vals[K + 'lvl'] < 0.5 ? 'OFF' : Math.round(vals[K + 'lvl']) + ' ' + ((Math.round(vals[K + 'lvl']) - 99) * 0.75).toFixed(1) + 'dB', x + w - 22, y + 66, 32, V3C.amber, 1);
    g.restore();
  }
  text('LEVEL SCALING', rx, y + 112, F3B, 11, V3C.amber, 0.6, 0, 1.4);
  txScaleGraph(o, rx + 46, y + 124, rw - 46, 82, false);
  g.restore();
}
function txOpDeck() {
  var T0 = V3TOP, o = opSel, K = 'o' + o + '_', fix = vals[K + 'fix'] > 0.5, car = txAlg().out.indexOf(o) >= 0, i;
  // OPERATOR: which one, its wave (drawn), FIXED
  v3title(24, 330, T0 + 12, 'OPERATOR');
  for (i = 1; i <= 4; i++) {
    v3btn('opk:' + i, 24 + (i - 1) * 78, T0 + 26, 72, 32, '' + i, i === o, { noLed: true, kind: 'opsel', extra: i });
    var ml = clamp01(lit[i - 1]); if (ml > 0.003) { fillBox(24 + (i - 1) * 78 + 8, T0 + 52, 56 * ml, 2, 1, V3C.arc, 1); dirty = true; }
  }
  v3stepper('wv', K + 'wav', 24, T0 + 70, 306, 30, TXWAVES, TXWAVES);
  var lx = 24, ly = T0 + 110, lw = 306, lh = 54, pts = [], wv = Math.round(vals[K + 'wav']);
  v3lcd(lx, ly, lw, lh); hline(lx + 8, lx + lw - 8, ly + lh / 2, V3C.amber, 0.18);
  for (i = 0; i <= 160; i++) pts.push([lx + 12 + (lw - 24) * i / 160, ly + lh / 2 - (lh / 2 - 8) * txWv(2 * i / 160, wv)]);
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, 1); g.set_line_width(1.6); g.set_line_join('round'); g.stroke(); glowOff();
  v3tog(K + 'fix', 24, T0 + 176, 150, 30, 'FIXED'); v3tog(K + 'am', 180, T0 + 176, 150, 30, 'AMP MOD');

  // FREQUENCY: ratio, fine, detune, or the fixed frequency
  v3title(370, 700, T0 + 12, 'FREQUENCY', txFreqText(o).toUpperCase());
  v3knob(K + 'crs', 425, T0 + 104, 26, 'RATIO', T0 + 156, { dim: fix }); v3knob(K + 'fin', 510, T0 + 104, 18, 'FINE', T0 + 156, { dim: fix });
  v3knob(K + 'det', 580, T0 + 104, 15, 'DETUNE', T0 + 156, { dim: fix }); v3knob(K + 'fhz', 655, T0 + 104, 20, 'FIXED', T0 + 156, { dim: !fix });

  // LEVEL: output level, velocity, the shift
  v3title(740, 1076, T0 + 12, 'LEVEL', car ? 'CARRIER' : 'MODULATOR');
  v3knob(K + 'lvl', 800, T0 + 104, 28, 'LEVEL', T0 + 156); v3knob(K + 'vel', 900, T0 + 104, 18, 'VELOCITY', T0 + 156);
  v3seg('sw:' + K + 'sh', K + 'sh', 740, T0 + 196, 336, 30, ['NO SHIFT', '48 dB', '24 dB', '12 dB'], 4, { noLed: true });
  v3knob(K + 'ls', 1000, T0 + 104, 18, 'LEVEL KEY', T0 + 156);

  // ENVELOPE: attack, decay 1 to its level, decay 2, release (the screen draws it; its corners drag there), rate scaling
  var EY = V3EY;
  v3title(24, 1076, EY + 6, 'ENVELOPE', 'OP ' + o);
  [['ar', 'ATTACK'], ['d1r', 'DECAY 1'], ['d1l', 'D1 LEVEL'], ['d2r', 'DECAY 2'], ['rr', 'RELEASE'], ['rs', 'RATE KEY']].forEach(function (q, j) { v3knob(K + q[0], 24 + 1052 / 6 * (j + 0.5), EY + 80, j === 5 ? 18 : 22, q[1], EY + 122); });
}

// ---- MOD -------------------------------------------------------------------------------------------------------------------------
function txModScreen() {
  var x = V3X, y = V3Y, w = V3W, C = txCablesCfg(), nr = 0;
  for (var si = 0; si < 2; si++) for (var di = 0; di < 3; di++) { var q = txRoute(si, di); if (q && q.on) nr++; }
  v3ScreenHead(nr ? nr + (nr > 1 ? ' ROUTES' : ' ROUTE') : 'NO ROUTES', 'LFO ' + TXLFOW[Math.round(vals.lf_wav)] + (vals.lf_dly > 0.5 ? ' · DELAY ' + v3ProductVal('lf_dly').toUpperCase() : '') + (vals.lf_syn > 0.5 ? ' · KEY SYNC' : ''));
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('LFO', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(fmt('lf_spd', vals.lf_spd).toUpperCase(), x + w - 22, y + 62, 26, V3C.amber, 1);
    if (eng.active > 0 && vals.lf_dly > 0.5) { text('FADE IN ' + Math.round(clamp01(eng.lamt) * 100) + '%', x + w - 22, y + 84, F3NM, 12, V3C.cyan, 0.85, 1, 0); dirty = true; }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim)); v3cables(C); g.restore();
}
function txLfoShape(wv, p) { return wv === 0 ? 2 * p - 1 : wv === 1 ? (p < 0.5 ? 1 : -1) : wv === 2 ? 1 - 4 * Math.abs(p - 0.5) : [0.6, -0.3, 0.9, -0.8, 0.1, -0.5][Math.floor(p * 6) % 6]; }
function txModDeck() {
  var T0 = V3TOP, lfo = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo)) : null, la = eng.active > 0 ? clamp01(eng.lamt) : 1, wv = Math.round(vals.lf_wav), k;
  v3title(24, 520, T0 + 12, 'LFO');
  var lx = 24, lw = 240, ly = T0 + 26, lh = 170, mid = ly + lh / 2, pts = [], full = [];
  v3lcd(lx, ly, lw, lh); hline(lx + 8, lx + lw - 8, mid, V3C.amber, 0.18);
  for (k = 0; k <= 160; k++) { var p = k === 160 ? 0.9999 : (k / 160 * 2) % 1, sh = txLfoShape(wv, p), px = lx + 12 + (lw - 34) * k / 160; full.push([px, mid - (lh / 2 - 16) * sh]); pts.push([px, mid - (lh / 2 - 16) * la * sh]); }
  if (la < 0.99) { v3path(full); rgba(V3C.amber, 0.3); g.set_line_width(1.2); g.stroke(); }
  v3path(pts); glowOn(V3C.amber, 2.8, 0.85); rgba(V3C.amber, 1); g.set_line_width(1.6); g.set_line_join('round'); g.stroke(); glowOff();
  if (lfo !== null) { v3circle(lx + lw - 12, mid - (lh / 2 - 16) * lfo * la, 4); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
  v3seg('sw:lf_wav', 'lf_wav', 284, T0 + 26, 236, 30, ['SAW', 'SQR', 'TRI', 'S&H'], 4, { noLed: true });
  v3knob('lf_spd', 336, T0 + 112, 24, 'SPEED', T0 + 158); v3knob('lf_dly', 460, T0 + 112, 20, 'DELAY', T0 + 158);
  v3tog('lf_syn', 284, T0 + 188, 236, 28, 'KEY SYNC');
  // the depths and the sensitivities (AMP reaches the operators with AMP MOD on)
  v3title(560, 1076, T0 + 12, 'LFO DEPTH');
  [['lf_pmd', 'PITCH', 26], ['lf_pms', 'P SENS', 18], ['lf_amd', 'AMP', 26], ['lf_ams', 'A SENS', 18]].forEach(function (q, j) { v3knob(q[0], 560 + 516 / 4 * (j + 0.5), T0 + 112, q[2], q[1], T0 + 166); });
  // FILTER: off by default; its type, its knobs and its envelope
  var EY = V3EY, fon = vals.flt > 0.5, fx = 24, fw = 1052;
  v3title(fx, fx + fw, EY + 6, 'FILTER');
  v3seg('sw:flt', 'flt', fx, EY + 20, 500, 28, ['OFF', 'LP 12', 'LP 24', 'HP 12', 'BP 12'], 4, { noLed: true });
  [['fcut', 'CUTOFF'], ['fres', 'RESONANCE'], ['fenv', 'ENV'], ['fkbd', 'KEY'], ['fvel', 'VELOCITY'], ['fa', 'ATTACK'], ['fd', 'DECAY'], ['fsu', 'SUSTAIN'], ['fr', 'RELEASE']].forEach(function (q, j) {
    v3knob(q[0], fx + fw / 9 * (j + 0.5), EY + 96, j < 1 ? 20 : 16, q[1], EY + 132, { dim: !fon });
  });
}

// ---- PLAY ------------------------------------------------------------------------------------------------------------------------
var TXMODES = ['POLY 1', 'POLY 2', 'SOLO', 'UNISON'];
function txSounding(v) { return eng.v[v].env > 0.003; }
function txPlayScreen() {
  var x = V3X, y = V3Y, w = V3W, md = Math.round(vals.vmode), act = 0, v, a = txAlg();
  for (v = 0; v < Q.VOICES; v++) if (txSounding(v)) act++;
  v3ScreenHead(TXMODES[md], (vals.hold > 0.5 ? 'HOLD · ' : '') + 'PORTA ' + fmt('glide', vals.glide).toUpperCase() + ' · DRIFT ' + fmt('drift', vals.drift));
  if (V3A.headA > 0.01) { glowOn(act ? V3C.cyan : V3C.amber, 3, 0.8); text(act + ' / 8', x + w - 104, y + 36, F3N, 20, act ? V3C.cyan : V3C.amber, V3A.headA, 1, 0); glowOff(); text('SOUNDING', x + w - 22, y + 35, F3B, 11, act ? V3C.cyan : V3C.amber, 0.6 * V3A.headA, 1, 1.2); }
  var gx = x + 22, gy = y + 52, gw = w - 44, gh = 186, cols = 4, gap = 12, cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap) / 2;
  for (v = 0; v < Q.VOICES; v++) {
    var e = eng.v[v], on = txSounding(v), cx = gx + (v % cols) * (cw + gap), cy = gy + Math.floor(v / cols) * (ch + gap), col = on ? V3C.cyan : V3C.amber;
    rr(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 3); rgba(col, on ? 0.55 : 0.14); g.set_line_width(1); g.stroke();
    text('VOICE ' + (v + 1), cx + 10, cy + 17, F3B, 11, V3C.amber, 0.6, 0, 1.2);
    if (on) { text(noteName(e.pitch), cx + cw - 10, cy + 18, F3N, 14, V3C.cyan, 1, 1, 0); dirty = true; } else text('IDLE', cx + cw - 10, cy + 17, F3B, 11, V3C.amber, 0.35, 1, 1.2);
    var bx0 = cx + 14, bw = (cw - 28) / 4, bb = cy + ch - 12, bh = ch - 40;
    for (var o = 1; o <= 4; o++) {
      var ev = e.op ? e.op[o - 1] : 0, lvl = ev > 0.0005 ? clamp01(1 + 20 * Math.log(ev) / Math.LN10 / 72) : 0, car = a.out.indexOf(o) >= 0, oc = car ? V3C.amber : V3C.cream;
      fillBox(bx0 + (o - 1) * bw + 4, bb - bh, bw - 8, bh, 1.5, oc, 0.08);
      if (lvl > 0.002) { if (on) glowOn(oc, 3, 0.6); fillBox(bx0 + (o - 1) * bw + 4, bb - bh * lvl, bw - 8, bh * lvl, 1.5, oc, on ? 0.9 : 0.4); glowOff(); }
      text('' + o, bx0 + (o - 1) * bw + bw / 2, bb + 10, F3NM, 11, oc, on ? 0.7 : 0.3, 0.5, 0);
    }
  }
}
function txPlayDeck() {
  var T0 = V3TOP, md = Math.round(vals.vmode), v;
  v3title(24, 520, T0 + 12, 'VOICES');
  v3seg('sw:vmode', 'vmode', 24, T0 + 26, 496, 30, TXMODES, 4);
  v3tog('hold', 24, T0 + 70, 110, 28, 'HOLD');
  for (v = 0; v < 8; v++) {
    var lx = 180 + v * 40, ly = T0 + 84, s = txSounding(v), lv0 = clamp01(eng.v[v].env * 1.6);
    v3circle(lx, ly, 5); rgba(V3C.ledOff, 1); g.fill();
    if (s) { glowOn(V3C.ledOn, 3 + 6 * lv0, 0.9); v3circle(lx, ly, 5); rgba(V3C.ledOn, 0.35 + 0.65 * lv0); g.fill(); glowOff(); dirty = true; }
    text('' + (v + 1), lx, ly + 22, F3N, 12, V3C.dim, 1, 0.5, 0);
  }
  v3knob('udet', 140, T0 + 160, 20, 'DETUNE', T0 + 196, { dim: md !== 3 }); v3knob('drift', 400, T0 + 160, 20, 'DRIFT', T0 + 196);
  v3title(560, 1076, T0 + 12, 'PITCH');
  v3knob('glide', 680, T0 + 112, 30, 'PORTA', T0 + 168); v3knob('bendv', 820, T0 + 112, 22, 'BEND', T0 + 168); v3knob('tune', 960, T0 + 112, 22, 'TUNE', T0 + 168);
  var EY = V3EY;
  v3title(24, 220, EY + 6, 'OUTPUT');
  [['vol', 'VOLUME'], ['spread', 'SPREAD']].forEach(function (q, j) { v3knob(q[0], 24 + 196 / 2 * (j + 0.5), EY + 92, j ? 16 : 22, q[1], EY + 134); });
  var cm = Math.round(vals.cho), cx0 = 260, cw0 = 260;
  v3title(cx0, cx0 + cw0, EY + 6, 'CHORUS');
  v3seg('sw:cho', 'cho', cx0, EY + 20, cw0, 30, ['OFF', 'I', 'II', 'I + II'], 4, { noLed: true });
  var dx0 = cx0 + 84, dw0 = cw0 - 84, dy0 = EY + 62, dh0 = 84;
  v3lcd(dx0, dy0, dw0, dh0);
  var tap = function (ms, row, col) { var tx = dx0 + 12 + (dw0 - 24) * clamp01((ms - 1) / 6), ty = dy0 + 24 + row * 36; hline(dx0 + 12, dx0 + dw0 - 12, ty, V3C.amber, 0.15); v3circle(tx, ty, 4); glowOn(col, 4, 0.9); rgba(col, 1); g.fill(); glowOff(); };
  if (cm) { tap(eng.cha || 3, 0, V3C.amber); tap(eng.chb || 3, 1, V3C.cream); if (eng.active > 0) dirty = true; }
  else text('OFF', dx0 + dw0 / 2, dy0 + dh0 / 2 + 5, F3B, 12, V3C.amber, 0.5, 0.5, 1.4);
  v3knob('chlvl', cx0 + 36, EY + 104, 16, 'LEVEL', EY + 138, { dim: !cm });
  var dx = 560, dw = 266, don = vals.dlyon > 0.5;
  v3title(dx, dx + dw, EY + 6, 'DELAY');
  v3tog('dlyon', dx, EY + 20, 56, 30, 'ON'); v3stepper('dlt', 'dlydiv', dx + 62, EY + 20, 110, 30, spec.dlydiv.e, spec.dlydiv.e); v3tog('dlypp', dx + 178, EY + 20, dw - 178, 30, 'PING-PONG');
  [['dlyfb', 'FEEDBACK'], ['dlymix', 'MIX'], ['dlytone', 'TONE']].forEach(function (q, j) { v3knob(q[0], dx + dw / 3 * (j + 0.5), EY + 104, 16, q[1], EY + 138, { dim: !don }); });
  var rx = 866, rw = 210, ron = vals.revon > 0.5;
  v3title(rx, rx + rw, EY + 6, 'REVERB');
  v3tog('revon', rx, EY + 20, 56, 30, 'ON');
  [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revmix', 'MIX']].forEach(function (q, j) { v3knob(q[0], rx + rw / 3 * (j + 0.5), EY + 104, 16, q[1], EY + 138, { dim: !ron }); });
}
