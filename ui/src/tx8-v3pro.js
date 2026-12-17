// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-TX8 plugin face, v3 — the TX8's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (LCD green
// on the screen, mint for the modulators, gold for what the engine does now), its Quick Controls, the engine's own
// numbers for what the screen draws (the four operators solved like the engine solves them — the algorithm's pairs, the
// feedback on OP4 averaged over two samples or raw with DIRTY, the level in 0.75 dB steps, 12 rad of depth at 99 — the
// envelopes with their attack, two decays and release in dB a second, the shift, the level scaling), the modulation as
// cables, the overlays that follow the touch, and its hooks. The pages are ui/src/tx8-v3.js. ui/build.mjs appends
// this file after the device's code (ui/src/device.js) and sts-pro.js.
var V3P = { name: 'TX8', screen: '#5cedb3', deep: '#1f7a5a', light: '#bdf7de', dim: '#3f9f7c', led: '#2fd99a', dimAcid: '#2a6e55', light2: '#bdf7de', now: '#ffcf70' };
var V3PAGES = [['ALG', 0], ['OP', 1], ['MOD', 2], ['PLAY', 3]], PAGES = V3PAGES;

// ---- the Quick Controls ---------------------------------------------------------------------------------------------------------
var QC_DEFAULT = ['alg', 'fb', 'o2_lvl', 'lf_spd', 'vol'], QC = QC_DEFAULT.slice();
var QC_NAMES = { alg: 'Algorithm', fb: 'Feedback', rvb: 'Reverb', glide: 'Portamento', drift: 'Drift', udet: 'Unison detune', spread: 'Spread', tune: 'Tune', vol: 'Volume',
  lf_spd: 'LFO speed', lf_dly: 'LFO delay', lf_pmd: 'LFO pitch depth', lf_amd: 'LFO amp depth', fcut: 'Filter cutoff', fres: 'Filter resonance', fenv: 'Filter env amount' };
var V3QCLAB = { alg: 'ALGORITHM', fb: 'FEEDBACK', rvb: 'REVERB', glide: 'PORTA', drift: 'DRIFT', udet: 'DETUNE', spread: 'SPREAD', tune: 'TUNE', vol: 'VOLUME',
  lf_spd: 'LFO SPEED', lf_dly: 'LFO DELAY', lf_pmd: 'LFO › PITCH', lf_amd: 'LFO › AMP', fcut: 'CUTOFF', fres: 'RESONANCE', fenv: 'FILTER ENV' };
var QC_GROUPS = [['Voice', ['alg', 'fb', 'rvb', 'glide', 'drift', 'udet', 'spread', 'tune', 'vol']]];
[['lvl', 'Levels', 'level', 'LEVEL'], ['crs', 'Ratios', 'ratio', 'RATIO'], ['ar', 'Attack', 'attack', 'AR'], ['d1r', 'Decay', 'decay 1', 'D1R'], ['rr', 'Release', 'release', 'RR']].forEach(function (q) {
  var ks = []; for (var o = 1; o <= 4; o++) { var k = 'o' + o + '_' + q[0]; ks.push(k); QC_NAMES[k] = 'OP ' + o + ' ' + q[2]; V3QCLAB[k] = 'OP' + o + ' ' + q[3]; }
  QC_GROUPS.push([q[1], ks]);
});
QC_GROUPS.push(['Mod', ['lf_spd', 'lf_dly', 'lf_pmd', 'lf_amd', 'fcut', 'fres', 'fenv']]);
var QC_CHOICES = []; QC_GROUPS.forEach(function (gq) { QC_CHOICES = QC_CHOICES.concat(gq[1]); });

/** what the engine plays now (the cyan arc): an operator's level with its envelope (0.75 dB a step), from the lead voice */
function modNow(k) {
  var m = /^o(\d)_lvl$/.exec(k); if (!m || leadVoice() < 0 || vals[k] < 0.5) return null;
  var ev = lit[+m[1] - 1]; if (!(ev > 0.0005)) return 0;
  return Math.max(0, Math.min(99, vals[k] + 20 * Math.log(ev) / Math.LN10 / 0.75));
}
/** the values the deck shows its own way: short enough for the narrow rows */
function v3ProductVal(k) {
  var m = /^o(\d)_(\w+)$/.exec(k), s = m ? m[2] : null, v = Math.round(vals[k]);
  if (s === 'lvl') return v < 1 ? 'OFF' : '' + v;
  if (s === 'ar') return v < 1 ? 'OFF' : secs(attackT(v));
  if (s === 'd1r' || s === 'd2r') return v < 1 ? 'HOLD' : secs(fallT(v));
  if (s === 'rr') return secs(fallT(2 * v + 1));
  if (s === 'd1l') return v > 14.5 ? 'TOP' : v < 1 ? 'OFF' : '−' + (15 - v) * 3 + ' dB';
  if (s === 'crs') return vals['o' + m[1] + '_fix'] > 0.5 ? '—' : fmt(k, vals[k]);
  if (k === 'lf_dly') { var d = vals[k] / 99; return d < 0.005 ? 'OFF' : secs(3 * d * d); }
  return null;
}

// ---- the engine's numbers, for drawing only ------------------------------------------------------------
var TX_MK = 12 / (2 * Math.PI), TX_FB = 1.6 / (2 * Math.PI), TX_DIRTY = 2.3, TX_LS = 30;
var TXWAVES = ['SINE', 'SINE²', 'HALF SINE', 'HALF SINE²', 'DOUBLE', 'DOUBLE²', 'BUMP', 'BUMP²'], TXWS = ['SINE', 'SINE²', 'HALF', 'HALF²', 'DBL', 'DBL²', 'BUMP', 'BUMP²'];
var TXPAIRS = [[4, 3], [3, 2], [4, 2], [2, 1], [3, 1], [4, 1]];   // the engine's weights: m3_4, m2_3, m2_4, m1_2, m1_3, m1_4
/** an algorithm as { m: [modulator, carrier] pairs, out: the operators heard, fb: [4, 4] } */
function txAlg(a0) { var r = ALGS[Math.max(0, Math.min(7, (a0 === undefined ? Math.round(vals.alg) : a0) - 1))], m = [], out = [], i; for (i = 0; i < 6; i++) if (r[i] > 0.5) m.push(TXPAIRS[i]); for (i = 1; i <= 4; i++) if (r[5 + i] > 0.5) out.push(i); return { m: m, out: out, fb: [4, 4] }; }
/** where the operators sit (carriers on the bottom line; a modulator above the one it feeds) */
function txLayout(a) {
  var tg = {}, md = {}, pos = {}, o;
  for (o = 1; o <= 4; o++) { tg[o] = []; md[o] = []; }
  a.m.forEach(function (e) { tg[e[0]].push(e[1]); md[e[1]].push(e[0]); });
  var single = function (op) { return md[op].filter(function (m) { return tg[m].length === 1; }).sort(function (p, q) { return q - p; }); };
  var width = function (op) { var s = single(op), ws = 0; s.forEach(function (m) { ws += width(m); }); return Math.max(1, ws); };
  var place = function (op, x0, row) { pos[op] = [x0 + (width(op) - 1) / 2, row]; var x = x0; single(op).forEach(function (m) { place(m, x, row + 1); x += width(m); }); };
  var x = 0; a.out.slice().sort(function (p, q) { return p - q; }).forEach(function (c) { place(c, x, 0); x += width(c); });
  for (o = 4; o >= 1; o--) if (!pos[o] && tg[o].length) { var xs = 0, rw = 0; tg[o].forEach(function (t) { xs += pos[t][0]; rw = Math.max(rw, pos[t][1] + 1); }); pos[o] = [xs / tg[o].length, rw]; }
  var minx = 1e9, maxx = -1e9; for (o = 1; o <= 4; o++) { if (!pos[o]) pos[o] = [x++, 0]; minx = Math.min(minx, pos[o][0]); maxx = Math.max(maxx, pos[o][0]); }
  for (o = 1; o <= 4; o++) pos[o][0] -= (minx + maxx) / 2;
  return pos;
}
function txNote() { var lv = leadVoice(); return lv >= 0 ? eng.v[lv].pitch : 60; }
function txHz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
function txRatioOf(o) { var K = 'o' + o + '_'; return RATIOS[Math.max(0, Math.min(63, Math.round(vals[K + 'crs'])))] * (1 + vals[K + 'fin'] / 100); }
function txFreqText(o) { return vals['o' + o + '_fix'] > 0.5 ? hz(fixHz(vals['o' + o + '_fhz'])) : '×' + ratioText(vals['o' + o + '_crs']) + (vals['o' + o + '_fin'] > 0.5 ? ' +' + Math.round(vals['o' + o + '_fin']) + '%' : ''); }
function txRatio(o, f0) { var K = 'o' + o + '_'; return vals[K + 'fix'] > 0.5 ? fixHz(vals[K + 'fhz']) / f0 : txRatioOf(o) * Math.pow(2, vals[K + 'det'] * 1.6 / 1200); }
function txGain(o) { var l = vals['o' + o + '_lvl']; return l < 0.5 ? 0 : Math.pow(10, (l - 99) * 0.75 / 20); }
function txShp(o) { var s = Math.round(vals['o' + o + '_sh']); return s === 0 ? 1 : s === 1 ? 0.5 : s === 2 ? 0.25 : 0.125; }
/** each operator's envelope now (the lead voice's, through its shift), or at the top of its attack when nothing sounds */
function txEvs() { var lv = leadVoice(), e = []; for (var o = 1; o <= 4; o++) { var l = lv >= 0 ? clamp01(lit[o - 1]) : (vals['o' + o + '_ar'] > 0.5 ? 1 : 0), sp = txShp(o); e.push(sp > 0.99 ? l : Math.pow(Math.max(l, 0.0000158), sp)); } return e; }
function txWv(p, w) {
  p -= Math.floor(p); var s1 = Math.sin(2 * Math.PI * p); if (w < 0.5) return s1;
  var h = p < 0.5 ? 1 : 0; if (w < 3.5) return w < 1.5 ? s1 * Math.abs(s1) : w < 2.5 ? s1 * h : s1 * Math.abs(s1) * h;
  var s2 = Math.sin(4 * Math.PI * p); return w < 4.5 ? s2 * h : w < 5.5 ? s2 * Math.abs(s2) * h : w < 6.5 ? Math.abs(s2) * h : s2 * s2 * h;
}
/** the four operators solved as the engine solves them over two cycles of the note: the carriers' sum, its peak, the
 *  harmonics (½ … 32) and each operator's depth */
var TXW = { key: null };
function txWave(evs) {
  var note = Math.round(txNote()), a = txAlg(), f0 = txHz(note), amp = [0], rat = [0], wv = [0], o, i, m;
  for (o = 1; o <= 4; o++) { amp.push(txGain(o) * evs[o - 1]); rat.push(txRatio(o, f0)); wv.push(Math.round(vals['o' + o + '_wav'])); }
  var dirtyFb = vals.fbdirty > 0.5, key = [Math.round(vals.alg), Math.round(vals.fb), dirtyFb ? 1 : 0, note].concat(amp.slice(1).map(function (x) { return Math.round(x * 500); }), rat.slice(1).map(function (x) { return Math.round(x * 2000); }), wv.slice(1)).join(',');
  if (TXW.key === key) return TXW;
  var N = 1024, mods = [[], [], [], [], []], fbk = vals.fb < 0.5 ? 0 : TX_FB * Math.pow(2, (vals.fb - 7) * 0.85) * (dirtyFb ? TX_DIRTY : 1), y1 = 0, y2 = 0, u = [0, 0, 0, 0, 0];
  a.m.forEach(function (e) { mods[e[1]].push(e[0]); });
  var re = new Float64Array(N), im = new Float64Array(N), pk = 1e-6, gc = 1 / Math.sqrt(Math.max(1, a.out.length));
  for (var pass = 0; pass < 2; pass++) for (i = 0; i < N; i++) {
    var t = 2 * i / N;
    for (o = 4; o >= 1; o--) { var md = 0; for (m = 0; m < mods[o].length; m++) md += u[mods[o][m]]; u[o] = txWv(rat[o] * t + TX_MK * md + (o === 4 ? fbk * (dirtyFb ? y1 : 0.5 * (y1 + y2)) : 0), wv[o]) * amp[o]; }
    y2 = y1; y1 = u[4];
    if (pass) { var s = 0; for (m = 0; m < a.out.length; m++) s += u[a.out[m]]; re[i] = s * gc; pk = Math.max(pk, Math.abs(re[i])); }
  }
  var wave = new Float64Array(V3N); for (i = 0; i < V3N; i++) wave[i] = re[i * N / V3N];
  v3fft(re, im, false);
  var mag = []; for (i = 1; i <= 64; i++) mag.push(2 * Math.sqrt(re[i] * re[i] + im[i] * im[i]) / N);
  TXW = { key: key, wave: wave, peak: pk, mag: mag, amp: amp, note: note };
  return TXW;
}
/** an operator's envelope as the engine runs it, in dB through its shift: the attack to the top, D1 down to D1L, D2 on
 *  while the key is held (one second shown), the release to silence */
var TX_HOLD = 1;
function txEnvT(o) {
  var K = function (s) { return Math.round(vals['o' + o + '_' + s]); }, sp = txShp(o);
  var tA = K('ar') < 1 ? 20 : attackT(K('ar')), d1 = K('d1l') > 14 ? 0 : K('d1l') < 1 ? 96 : (15 - K('d1l')) * 3;
  var t1 = K('d1r') < 1 ? 0 : fallT(K('d1r')) * d1 / 96, l1 = K('d1r') < 1 ? 0 : -d1;
  var l2 = K('d2r') < 1 ? l1 : Math.max(-96, l1 - 96 * TX_HOLD / fallT(K('d2r'))), tR = fallT(2 * K('rr') + 1) * (96 + l2) / 96;
  return { db: [-96 * sp, 0, l1 * sp, l2 * sp, -96 * sp], tt: [tA, t1, TX_HOLD, tR] };
}
function txSx(t) { return Math.sqrt(Math.min(t, 20)); }
function txEnvSpan(o) { var E = txEnvT(o); return txSx(E.tt[0]) + txSx(E.tt[1]) + txSx(E.tt[2]) + txSx(E.tt[3]); }
function txEnvG(o, x, u, Y) {
  var E = txEnvT(o), xs = [x], acc = x;
  E.tt.forEach(function (t) { acc += txSx(t) * u; xs.push(acc); });
  var pts = E.db.map(function (d, i) { return [xs[i], Y(d)]; });
  return { pts: pts, nodes: [pts[1], pts[2], pts[3], pts[4]], sus: [xs[2], xs[3]], seg: { ar: [0, 1], d1r: [1, 2], d1l: [1, 2], d2r: [2, 3], rr: [3, 4] }, u: u, E: E };
}
function txDbY(y, h) { return function (d) { return y + h - h * Math.max(0, 1 + Math.max(d, -96) / 96); }; }
/** the keyboard's level scaling (dB) at a note: down from C3 up */
function txScale(o, note) { return -vals['o' + o + '_ls'] * TX_LS / 99 * Math.max(0, (note - 48) / 48); }

// ---- the modulation: two sources, three destinations ---------------------------------------------------------------------------
var TXDST = ['PITCH', 'AMP', 'FILTER'], TXSRC = ['LFO', 'FILTER ENV'], TXLFOW = ['SAW UP', 'SQUARE', 'TRIANGLE', 'S&H'];
function txRoute(si, di) {
  if (si === 0) return di === 0 ? { amt: vals.lf_pmd / 99, on: vals.lf_pmd > 0.5 } : di === 1 ? { amt: vals.lf_amd / 99, on: vals.lf_amd > 0.5 } : null;
  return di === 2 ? { amt: Math.abs(vals.fenv) / 100, on: Math.abs(vals.fenv) > 0.5 && vals.flt > 0.5 } : null;
}
function txEnsure(k, v) { if (Math.abs(vals[k]) < 0.5) setVal(k, v); }
function txLink(si, di) {
  if (si === 0 && di === 0) { txEnsure('lf_pmd', 20); if (vals.lf_pms < 0.5) setVal('lf_pms', 3); return null; }
  if (si === 0) {   // the amplitude needs an operator that listens (AMP MOD) and a sensitivity
    txEnsure('lf_amd', 40); var said = []; if (vals.lf_ams < 0.5) { setVal('lf_ams', 2); said.push('AMP SENS 2'); }
    var any = false; for (var o = 1; o <= 4; o++) if (vals['o' + o + '_am'] > 0.5) any = true;
    if (!any) { txAlg().out.forEach(function (c) { setVal('o' + c + '_am', 1); }); said.push('carriers AMP MOD on'); }
    return said.length ? 'LFO → AMP · ' + said.join(' · ') : null;
  }
  if (vals.flt < 0.5) setVal('flt', 2); txEnsure('fenv', 40); return null;
}
function txCut(si, di) { if (si === 0) setVal(di === 0 ? 'lf_pmd' : 'lf_amd', 0); else setVal('fenv', 0); }
function txWhy(si) { return si === 0 ? 'reaches the pitch and the operators’ level' : 'reaches the filter'; }
function txCablesCfg() {
  var lv = eng.active > 0 ? Math.max(-1, Math.min(1, eng.lfo * eng.lamt)) : null;
  return { src: [['LFO', TXLFOW[Math.round(vals.lf_wav)] + ' · ' + fmt('lf_spd', vals.lf_spd), lv], ['FILTER ENV', vals.flt > 0.5 ? spec.flt.e[Math.round(vals.flt)].toUpperCase() : 'FILTER OFF', null]],
    dst: TXDST, route: txRoute, link: txLink, cut: txCut, why: txWhy };
}

// ---- the overlays that follow the touch ---------------------------------------------------------------------------------------
function v3ProductTouchKind(k) {
  if (/^o\d_(ar|d1r|d1l|d2r|rr|sh)$/.test(k)) return 'openv';
  if (/^o\d_ls$/.test(k)) return 'scale';
  if (k === 'alg' || k === 'fb' || /^o\d_(lvl|crs|fin|det|wav|fhz)$/.test(k)) return page === 0 ? 'route' : 'readout';
  return 'readout';
}
function v3RouteText(k) { var nm = QC_NAMES[k] || (spec[k] ? spec[k].n : k); return nm.toUpperCase() + '  ' + fmt(k, vals[k]); }
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, m = /^o(\d)_(\w+)$/.exec(k), o = m ? +m[1] : opSel, lv = leadVoice(), P = 'o' + o + '_';
  if (kind === 'openv') {
    var x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = txDbY(y, h), G = txEnvG(o, x, w / Math.max(0.01, txEnvSpan(o)), Y), st = m[2] === 'sh' ? 'd2r' : m[2];
    var nd = G.nodes[{ ar: 0, d1r: 1, d1l: 1, d2r: 2, rr: 3 }[st]], now0 = lv >= 0 && lit[o - 1] > 0.001 ? Math.max(0, 1 + 20 * Math.log(lit[o - 1]) * txShp(o) / Math.LN10 / 96) : null;
    v3envTouch(H, G, st, [nd[0] + (st === 'rr' ? -12 : 12), nd[1] - 10, st === 'rr' ? 1 : 0], now0, 'OP ' + o + ' ENVELOPE',
      [['ar', 'AR'], ['d1r', 'D1R'], ['d1l', 'D1L'], ['d2r', 'D2R'], ['rr', 'RR'], ['sh', 'SHIFT']].map(function (q) { return [P + q[0], q[1], v3ProductVal(P + q[0]) || fmt(P + q[0], vals[P + q[0]])]; }));
    return true;
  }
  if (kind === 'scale') {
    txScaleGraph(o, H.x0 + 90, H.y0 + 64, H.w0 - 180, 116, true);
    H.head('OP ' + o + ' LEVEL SCALING'); H.legend([[P + 'ls', 'LEVEL KEY', fmt(P + 'ls', vals[P + 'ls'])], [P + 'rs', 'RATE KEY', fmt(P + 'rs', vals[P + 'rs'])]]);
    return true;
  }
  return false;
}
/** the level scaling across the keyboard (A-1 … C8), the lead voice's key */
function txScaleGraph(o, x, y, w, h, big) {
  var pts = [], i, n0 = 21, n1 = 120, mx = Math.max(6, Math.ceil(Math.abs(txScale(o, n1)) / 6) * 6);
  var X = function (n) { return x + w * (n - n0) / (n1 - n0); }, Y = function (d) { return y + 4 + (h - 8) * (-d / mx); };
  hline(x, x + w, Y(0), V3C.amber, 0.22);
  for (var c = 24; c <= 120; c += 12) { var cx = X(c); vline(cx, y + h - 5, y + h, V3C.amber, 0.3); if (big || c % 24 === 0) text('C' + (c / 12 - 1), cx, y + h + 13, F3NM, 11, V3C.amberText, 1, 0.5, 0); }
  for (i = n0; i <= n1; i++) pts.push([X(i), Y(txScale(o, i))]);
  v3path(pts); glowOn(V3C.amber, big ? 6 : 3, 0.8); rgba(V3C.amber, 1); g.set_line_width(big ? 2.4 : 1.6); g.set_line_join('round'); g.stroke(); glowOff();
  text('0 dB', x - 8, y + 10, F3NM, 11, V3C.amberText, 1, 1, 0); text('−' + mx + ' dB', x - 8, y + h - 2, F3NM, 11, V3C.amberText, 1, 1, 0);
  var lv = leadVoice(); if (lv >= 0) { var ln = eng.v[lv].pitch; v3circle(X(ln), Y(txScale(o, ln)), big ? 4.5 : 3.5); glowOn(V3C.cyan, 4, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
}

// ---- the TX8's hooks into the line's plugin layer (ui/src/sts-pro.js) ---------------------------------------------------------
function productPage() { if (page === 0) v3Page(txAlgScreen, txAlgDeck); else if (page === 1) v3Page(txOpScreen, txOpDeck); else if (page === 2) v3Page(txModScreen, txModDeck); else v3Page(txPlayScreen, txPlayDeck); }
function productPanelOpen() { return false; }
function productUiGet(o) { o.opSel = opSel; }
function productUiSet(o) { if (o.opSel >= 1 && o.opSel <= 4) opSel = o.opSel | 0; }
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'algpick') { gestureStart(); setVal('alg', r.extra); gestureEnd(); v3ShowTouch('alg'); v3EndTouch(); dirty = true; return true; }
  if (r.kind === 'aop') { gestureStart(); drag = { id: 'aop', n: r.n, y: y, v: vals['o' + r.n + '_lvl'], moved: false }; dirty = true; return true; }
  if (r.kind === 'opsel') { opSel = r.extra; dirty = true; return true; }
  if (r.kind === 'txenv') { gestureStart(); var P = 'o' + opSel + '_'; drag = { id: 'txenv', n: r.n, x: x, y: y, ar: vals[P + 'ar'], d1r: vals[P + 'd1r'], d1l: vals[P + 'd1l'], d2r: vals[P + 'd2r'], rr: vals[P + 'rr'], ph: r.ph }; v3ShowTouch(P + ['ar', 'd1r', 'd2r', 'rr'][r.n - 1]); return true; }
  if (r.kind === 'mnode' || r.kind === 'mcable') return v3cableClick(r, x, y);
  return false;
}
function productDrag(x, y, but, cmd, sh) {
  if (drag.id === 'mlink') return v3cableDrag(x, y, but);
  if (drag.id === 'aop') {   // an operator dragged up or down: its LEVEL
    var k = 'o' + drag.n + '_lvl';
    if (!but) { if (!drag.moved) opSel = drag.n; else v3EndTouch(); drag = null; gestureEnd(); dirty = true; return true; }
    if (!drag.moved && Math.abs(y - drag.y) < 3) return true;
    drag.moved = true; drag.v = Math.max(0, Math.min(99, drag.v + (drag.y - y) * (sh ? 0.05 : 0.4))); drag.y = y;
    setVal(k, Math.round(drag.v)); v3ShowTouch(k); return true;
  }
  if (drag.id === 'txenv') {   // the envelope's corners: sideways the rate (right = slower), up and down D1L (corner 2) or D2R (corner 3)
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    var P = 'o' + opSel + '_', f = sh ? 6 : 1, dx = (x - drag.x) / f, dy = (drag.y - y) / f, rk = function (kk, d) { setVal(P + kk, Math.max(spec[P + kk].min, Math.min(spec[P + kk].max, Math.round(d)))); };
    if (drag.n === 1) { rk('ar', drag.ar - dx * 0.12); v3ShowTouch(P + 'ar'); }
    else if (drag.n === 2) { rk('d1r', drag.d1r - dx * 0.12); rk('d1l', drag.d1l + dy / drag.ph * 15); v3ShowTouch(Math.abs(dx) > Math.abs(dy) ? P + 'd1r' : P + 'd1l'); }
    else if (drag.n === 3) { rk('d2r', drag.d2r - dy * 0.15); v3ShowTouch(P + 'd2r'); }
    else { rk('rr', drag.rr - dx * 0.06); v3ShowTouch(P + 'rr'); }
    return true;
  }
  return false;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'ALG', 1: 'OP', 2: 'MOD', 3: 'PLAY' }[+id.slice(3)], { 0: 'The algorithm, the feedback and the four operators’ levels and ratios', 1: 'One operator: its frequency, level, envelope and scaling', 2: 'The LFO and the filter: drag a source onto a destination on the screen', 3: 'The voices, the portamento, the output and the effects' }[+id.slice(3)]];
  if (id.indexOf('aop:') === 0) { var n = +id.slice(4); return ['OP ' + n + (carrier(n) ? ' · carrier' : ' · modulator'), 'Drag up or down for its LEVEL; click to select it']; }
  if (id.indexOf('alg:') === 0) return ['Algorithm ' + id.slice(4), 'Which operators modulate which, and which ones you hear'];
  if (id.indexOf('ops:') === 0) return ['OP ' + id.slice(4), 'Select this operator'];
  if (id.indexOf('txe:') === 0) return ['Envelope corner', ['Drag sideways for the attack rate', 'Drag sideways for D1R, up or down for D1L', 'Drag up or down for D2R (the fall while the key is held)', 'Drag sideways for the release rate'][+id.slice(4) - 1] + ' (Shift: finer)'];
  var ct = v3cableTip(id); if (ct !== undefined) return ct;
  return undefined;
}
