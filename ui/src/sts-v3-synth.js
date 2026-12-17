// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The STS line's v3 synth pieces (first made for STS-J8, J106 and AJ): what a
// subtractive synth's screen draws from the engine's own numbers, with the product's laws passed in —
//   · a sound's two cycles and their spectrum (radix-2 FFT), and the same sound through a filter response
//   · the phosphor surface: the wave at the cutoff the envelope gives further and further into the note
//   · a filter's response in a box (drag it: sideways CUTOFF, up / down RESONANCE) and as the touch overlay
//   · an envelope in a small display and as the touch overlay, from the product's geometry
//   · modulation cables: sources on the left, destinations on the right; drag one onto the other to connect it, click a
//     cable to cut it
//   · a voice's scope
// Appended after the kit (ui/src/sts-v3-kit.js), inside the same closure; names start with v3 / V3.

// ---- a sound's two cycles, its spectrum, the sound through a filter -------------------------------------------------------
var V3N = 256, V3SPEC = {};
function v3fft(re, im, inv) {
  var n = re.length, i, j = 0, k, len, t;
  for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (len = 2; len <= n; len <<= 1) {
    var ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang), h = len >> 1;
    for (i = 0; i < n; i += len) { var cr = 1, ci = 0; for (k = 0; k < h; k++) { var a = i + k, b = a + h, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
  }
  if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
/** two cycles of the sound at fa Hz: sample(t, i) for t in [0, 2) cycles; kept until key changes (slot: which sound) */
function v3spec(slot, key, fa, sample) {
  var S = V3SPEC[slot]; if (S && S.key === key) return S;
  var re = new Float64Array(V3N), im = new Float64Array(V3N), pk = 1e-6, i;
  for (i = 0; i < V3N; i++) { re[i] = sample(2 * i / V3N, i); pk = Math.max(pk, Math.abs(re[i])); }
  S = { key: key, wave: Float64Array.from(re), re: re, im: im, peak: pk, fa: fa }; v3fft(re, im, false); V3SPEC[slot] = S; return S;
}
/** the sound through a response h(f) → [re, im]: the time signal (two cycles, V3N points) */
function v3thru(S, h) {
  var re = new Float64Array(V3N), im = new Float64Array(V3N), half = V3N / 2;
  for (var k = 0; k < V3N; k++) {
    var kk = k <= half ? k : k - V3N, q = h(Math.abs(kk) * S.fa / 2), hi = kk < 0 ? -q[1] : q[1];
    re[k] = S.re[k] * q[0] - S.im[k] * hi; im[k] = S.re[k] * hi + S.im[k] * q[0];
  }
  v3fft(re, im, true); return re;
}
/** a seeded noise (the same picture every frame) */
function v3noiseAt(i) { var s = (i * 1103515245 + 12345) & 0x7fffffff; s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x3fffffff - 1; }

// ---- the surface: slices of the wave, front = the key goes down, each further in later in the note --------------------------
/** sl: the signals (front first), hot: the slice the lead voice is at (−1 none), T: the back slice's time (seconds) */
function v3surface(sl, hot, sc, T, o) {
  o = o || {}; var n = sl.length, x0 = o.x0 || V3X + 34, y0 = o.y0 || V3Y + 182, sw = o.sw || 404, dx = 8, dy = -5.6, amp = o.amp || 30, j, i;
  for (j = n - 1; j >= 0; j--) {
    var ys = sl[j], bx = x0 + j * dx, by = y0 + j * dy, pts = [];
    for (i = 0; i < V3N; i += 2) pts.push([bx + sw * i / (V3N - 2), by - amp * Math.max(-1.6, Math.min(1.6, ys[i] * sc))]);
    v3path(pts); g.line_to(pts[pts.length - 1][0], by + amp * 1.7); g.line_to(pts[0][0], by + amp * 1.7); g.close_path(); rgba(BLACK, 1); g.fill();
    v3path(pts);
    if (j === hot) { glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.set_line_width(2); }
    else if (j === 0) { glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.4); }
    else { rgba(V3C.amber, 0.12 + 0.5 * (1 - j / n)); g.set_line_width(0.9); }
    g.set_line_join('round'); g.stroke(); glowOff();
  }
  var ax0 = x0 + sw + 14, ay0 = y0 + 8, ax1 = ax0 + (n - 1) * dx, ay1 = ay0 + (n - 1) * dy;
  g.new_path(); g.move_to(ax0, ay0); g.line_to(ax1, ay1); rgba(V3C.amber, 0.3); g.set_line_width(1); g.stroke();
  [[ax0, ay0], [ax1, ay1]].forEach(function (q) { g.new_path(); g.move_to(q[0], q[1]); g.line_to(q[0] + 5, q[1]); g.stroke(); });
  text('0', ax0 + 9, ay0 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text(secs(T), ax1 + 9, ay1 + 4, F3NM, 11, V3C.amberText, 1, 0, 0);
}
/** which slice a cutoff is nearest to (the lead voice's) */
function v3nearest(fcs, fc) { var best = 1e9, hot = -1; fcs.forEach(function (f, j) { var d = Math.abs(Math.log(f / fc)); if (d < best) { best = d; hot = j; } }); return hot; }

// ---- a filter's response ------------------------------------------------------------------------------------------------------
/** in a box on the screen: db(f, fc) the product's law; fc0 the set cutoff, reach where its envelope takes it (null: none),
 *  lead the lead voice's cutoff (null: none); o.drag registers the 'fscr' region; o.small draws no scale */
function v3fgraph(gx, gy, gw, gh, db, fc0, reach, lead, o) {
  o = o || {}; var i, X = function (f) { return gx + gw * Math.log(Math.max(20, Math.min(20000, f)) / 20) / Math.log(1000); }, Y = function (d) { return gy + gh * (24 - Math.max(-48, Math.min(24, d))) / 72; }, fp = [], N = o.small ? 60 : 120;
  if (o.drag) {
    var hv = Math.max(v3hov('fscr'), drag && drag.id === 'fscr' ? 1 : 0);
    R.push({ id: 'fscr', kind: 'fscr', x: gx - 8, y: gy - 8, w: gw + 16, h: gh + 22, horiz: true });
    if (hv > 0.01) { rr(gx - 7.5, gy - 7.5, gw + 15, gh + 15, 3); rgba(V3C.amber, 0.4 * hv); g.set_line_width(1); g.stroke(); }
  }
  if (!o.small) {
    hline(gx, gx + gw, Y(0), V3C.amber, 0.12);
    [100, 1000, 10000].forEach(function (f) { vline(X(f), gy, gy + gh, V3C.amber, 0.08); text(f >= 1000 ? f / 1000 + 'k' : '' + f, X(f), gy + gh + 15, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
    if (reach !== null && Math.abs(Math.log(reach / fc0)) > 0.02) { var ra = X(fc0), rb = X(reach); fillBox(Math.min(ra, rb), gy + gh - 4, Math.max(2, Math.abs(rb - ra)), 3, 1, V3C.cyan, 0.45); }
  }
  for (i = 0; i <= N; i++) { var f = 20 * Math.pow(1000, i / N); fp.push([X(f), Y(db(f, fc0))]); }
  if (!o.small) { v3path(fp); g.line_to(gx + gw, gy + gh); g.line_to(gx, gy + gh); g.close_path(); vgrad(gy, gy + gh, [[0, V3C.amber, 0.26], [1, V3C.amber, 0]]); g.fill(); }
  v3path(fp); glowOn(V3C.amber, o.small ? 2.8 : 4, 0.8); rgba(V3C.amber, 1); g.set_line_width(o.small ? 1.4 : 2); g.set_line_join('round'); g.stroke(); glowOff();
  var dot = function (f0, col, r0) { v3circle(X(f0), Y(db(f0, f0)), r0); };
  dot(fc0, V3C.amber, o.small ? 2.6 : 4.5); if (o.small) { rgba(V3C.amber, 1); g.fill(); } else { rgba(BLACK, 1); g.fill_preserve(); glowOn(V3C.amber, 3, 0.9); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); glowOff(); }
  if (lead !== null && lead !== undefined) {
    if (!o.small) { var lp = []; for (i = 0; i <= N; i++) { var f2 = 20 * Math.pow(1000, i / N); lp.push([X(f2), Y(db(f2, lead))]); } v3path(lp); rgba(V3C.cyan, 0.7); g.set_line_width(1.2); g.stroke(); }
    dot(lead, V3C.cyan, o.small ? 2.6 : 3.6); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true;
  }
}
/** the filter as the touch overlay (H from the kit's v3Touch); items: the legend [key, short, value] */
function v3ftouch(H, db, fc0, reach, lead, title, items) {
  var x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 62, h = 112, i, pts = [];
  var Y = function (d) { return y + h * (24 - Math.max(-48, Math.min(24, d))) / 72; }, X = function (f) { return x + w * Math.log(Math.max(20, Math.min(20000, f)) / 20) / Math.log(1000); };
  [0, -24].forEach(function (d) { hline(x, x + w, Y(d), V3C.amber, 0.12); text(d + ' dB', x - 8, Y(d) + 4, F3NM, 11, V3C.amberText, 1, 1, 0); });
  [100, 1000, 10000].forEach(function (f) { vline(X(f), y, y + h, V3C.amber, 0.08); text(f >= 1000 ? f / 1000 + 'k' : '' + f, X(f), y + h + 16, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
  if (reach !== null && Math.abs(Math.log(reach / fc0)) > 0.02) {   // how far the envelope takes it
    var xa = X(fc0), xb = X(reach); fillBox(Math.min(xa, xb), y + h - 6, Math.max(2, Math.abs(xb - xa)), 4, 1, V3C.cyan, 0.5);
    var right = xb > x + w - 120; text('ENV › ' + hz(reach).toUpperCase(), right ? xb - 8 : xb + 8, y + h - 10, F3NM, 11, V3C.cyan, 0.85, right ? 1 : 0, 0);
  }
  for (i = 0; i <= 200; i++) { var f = 20 * Math.pow(1000, i / 200); pts.push([X(f), Y(db(f, fc0))]); }
  v3path(pts); g.line_to(x + w, y + h); g.line_to(x, y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.3], [1, V3C.amber, 0]]); g.fill();
  v3path(pts); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.6); g.set_line_join('round'); g.stroke(); glowOff();
  var xc = X(fc0); for (var dy = y; dy < y + h; dy += 7) vline(xc, dy, Math.min(y + h, dy + 3), V3C.amber, 0.5);
  v3circle(xc, Y(db(fc0, fc0)), 5); rgba(BLACK, 1); g.fill_preserve(); glowOn(V3C.amber, 3, 0.9); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); glowOff();
  if (lead !== null && lead !== undefined) {
    var lp = []; for (i = 0; i <= 200; i++) { var f3 = 20 * Math.pow(1000, i / 200); lp.push([X(f3), Y(db(f3, lead))]); }
    v3path(lp); rgba(V3C.cyan, 0.75); g.set_line_width(1.4); g.stroke();
    v3circle(X(lead), Y(db(lead, lead)), 4); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true;
  }
  H.head(title); H.legend(items);
}
/** the drag on the screen's filter: sideways the cutoff, up / down the resonance (keys of the shown sound) */
function v3fscrClick(x, y, r, cutK, resK) { gestureStart(); drag = { id: 'fscr', x: x, y: y, c: vals[cutK], e: vals[resK], w: r.w, ck: cutK, rk: resK }; v3ShowTouch(cutK); return true; }
function v3fscrDrag(x, y, but, sh) {
  if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
  var pc = spec[drag.ck], pr = spec[drag.rk];
  setVal(drag.ck, Math.max(pc.min, Math.min(pc.max, drag.c + (x - drag.x) / drag.w * (pc.max - pc.min) / (sh ? 6 : 1))));
  setVal(drag.rk, Math.max(pr.min, Math.min(pr.max, drag.e + (drag.y - y) * (sh ? 0.1 : 0.6) * (pr.max - pr.min) / 100)));
  v3ShowTouch(Math.abs(x - drag.x) >= Math.abs(y - drag.y) ? drag.ck : drag.rk); return true;
}

// ---- envelopes: the product gives the geometry, G = { pts, nodes, sus: [x0, x1] | null, seg: { stage: [i0, i1] } } ------------
/** in a small display; now: the amplifier's level now (cyan dot at the right edge) or null */
function v3envLcd(G, x, y, w, h, now0) {
  if (G.sus) fillBox(G.sus[0], y + 2, G.sus[1] - G.sus[0], h - 4, 2, V3C.cyan, 0.09);
  var P = G.pts, last = P[P.length - 1];
  v3path(P); g.line_to(last[0], y + h); g.line_to(P[0][0], y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.32], [1, V3C.amber, 0.02]]); g.fill();
  v3path(P); glowOn(V3C.amber, 2.8, 0.8); rgba(V3C.amber, 1); g.set_line_width(1.8); g.set_line_join('round'); g.stroke(); glowOff();
  G.nodes.forEach(function (q) { v3circle(q[0], q[1], 2.4); rgba(V3C.lcd, 1); g.fill_preserve(); rgba(V3C.amber, 1); g.set_line_width(1.3); g.stroke(); });
  if (now0 !== null && now0 !== undefined && now0 > 0.003) { v3circle(x + w + 4, y + h - 2 - (h - 4) * clamp01(now0), 3); glowOn(V3C.cyan, 3, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true; }
}
/** as the touch overlay: the stage touched lit; lab: where its value goes [x, y, align] */
function v3envTouch(H, G, st, lab, now0, title, items) {
  var y = H.y0 + 68, h = 108, P = G.pts, last = P[P.length - 1], seg = G.seg[st] || [0, 1];
  if (G.sus) { fillBox(G.sus[0], y, G.sus[1] - G.sus[0], h, 2, V3C.cyan, 0.07); text('SUSTAIN', (G.sus[0] + G.sus[1]) / 2, y + h - 10, F3B, 11, V3C.cyan, 0.7, 0.5, 1.2); }
  v3path(P); g.line_to(last[0], y + h); g.line_to(P[0][0], y + h); g.close_path(); vgrad(y, y + h, [[0, V3C.amber, 0.32], [1, V3C.amber, 0.02]]); g.fill();
  v3path(P); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.6); g.set_line_join('round'); g.stroke(); glowOff();
  v3path(P.slice(seg[0], seg[1] + 1)); glowOn(V3C.cream, 3, 0.8); rgba(V3C.cream, 1); g.set_line_width(3.2); g.set_line_cap('round'); g.stroke(); glowOff();
  G.nodes.forEach(function (q) { v3circle(q[0], q[1], 4.2); rgba(BLACK, 1); g.fill_preserve(); rgba(V3C.amber, 1); g.set_line_width(2); g.stroke(); });
  if (lab) H.hotLab(lab[0], lab[1], H.val, lab[2]);
  if (now0 !== null && now0 !== undefined && now0 > 0.003) { v3circle(H.x0 + H.w0 - 62, y + h - 3 - (h - 6) * clamp01(now0), 3.5); rgba(V3C.cyan, 1); g.fill(); dirty = true; }
  H.head(title); H.legend(items);
}
/** an ADSR on one honest time axis (decay and release to −60 dB, the sustain a band of fixed width) from its times in
 *  seconds; att(u) / fall(u) the shapes for u in 0…1 (the product's laws); Y maps a level */
function v3adsrGeom(e, x, w, Y, att, fall) {
  var SUS = 0.16, tot = Math.max(1e-4, e.a + e.d + e.r), W = w * (1 - SUS), xa = x + W * e.a / tot, xd = xa + W * e.d / tot, xk = xd + w * SUS, xr = xk + W * e.r / tot, pts = [], i;
  for (i = 0; i <= 16; i++) pts.push([x + (xa - x) * i / 16, Y(att(i / 16))]);
  for (i = 1; i <= 24; i++) pts.push([xa + (xd - xa) * i / 24, Y(e.s + (1 - e.s) * fall(i / 24))]);
  pts.push([xk, Y(e.s)]);
  for (i = 1; i <= 24; i++) pts.push([xk + (xr - xk) * i / 24, Y(e.s * fall(i / 24))]);
  return { pts: pts, nodes: [[xa, Y(1)], [xd, Y(e.s)], [xk, Y(e.s)], [xr, Y(0)]], sus: [xd, xk], seg: { a: [0, 16], d: [16, 40], s: [40, 41], r: [41, 65] }, xa: xa, xd: xd, xk: xk, xr: xr, e: e };
}
/** where an ADSR stage's value goes in the overlay */
function v3adsrLab(G, st, Y, x) {
  return st === 'a' ? (G.xa - x > 90 ? [G.xa - 12, Y(1) - 2, 1] : [G.xa + 12, Y(1) + 14, 0]) : st === 'd' ? [G.xd + 12, Y(G.e.s) - 12, 0] : st === 's' ? [(G.xd + G.xk) / 2, Y(G.e.s) - 12, 0.5] : [G.xr - 12, Y(0) - 12, 1];
}
function v3expFall(u) { return Math.exp(-6.9 * u); }

// ---- modulation cables -----------------------------------------------------------------------------------------------------------
// C = { src: [[label, sub, live]] (live: −1…1 now, or null), dst: [label], route(si, di) → null (no such route) |
//       { amt 0…1, on }, link(si, di) → the words for the toast, cut(si, di), why(si) → why a route can't be }
var V3CAB = null;
function v3cableGeom(C) {
  var x = V3X, y = V3Y, w = V3W, ns = C.src.length, nd = C.dst.length, sp = Math.min(31, (V3GH - 76) / Math.max(1, nd - 1)), d0 = y + 62 + ((V3GH - 76) - sp * (nd - 1)) / 2;
  return { xs: x + 250, xd: x + w - 330, YS: function (i) { return ns > 3 ? y + 58 + (V3H - 70) * (i + 0.5) / ns : y + 64 + (V3GH - 84) * (i + 0.5) / ns; }, YD: function (j) { return d0 + j * sp; } };
}
function v3cables(C) {
  V3CAB = C; var G = v3cableGeom(C), xs = G.xs, xd = G.xd, rts = [], si, di;
  for (si = 0; si < C.src.length; si++) for (di = 0; di < C.dst.length; di++) { var q = C.route(si, di); if (q && q.on) rts.push([si, di, q.amt]); }
  var hk = hover && hover.indexOf('mc:') === 0 ? hover : null, lk = drag && drag.id === 'mlink' ? drag : null;
  rts.forEach(function (rt) {
    var s0 = rt[0], d0 = rt[1], a = rt[2], x1 = xs + 7, y1 = G.YS(s0), x2 = xd - 7, y2 = G.YD(d0), c1 = x1 + (x2 - x1) * 0.42, c2 = x2 - (x2 - x1) * 0.42, pts = [], k, id = 'mc:' + s0 + ':' + d0, isF = hk === id;
    for (k = 0; k <= 40; k++) { var t = k / 40, mt = 1 - t; pts.push([mt * mt * mt * x1 + 3 * mt * mt * t * c1 + 3 * mt * t * t * c2 + t * t * t * x2, mt * mt * mt * y1 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y2]); }
    var back = hk && !isF ? 0.35 : 1;
    if (isF) glowOn(V3C.cream, 6, 0.8); else glowOn(V3C.cyan, 4, 0.6);
    rgba(isF ? V3C.cream : V3C.cyan, (0.35 + 0.65 * Math.max(0.15, a)) * back); g.set_line_width(1.2 + 4.5 * Math.max(0.1, a)); g.set_line_cap('round');
    if (a < 0.005) { for (k = 0; k < 40; k += 2) { g.new_path(); g.move_to(pts[k][0], pts[k][1]); g.line_to(pts[k + 1][0], pts[k + 1][1]); g.stroke(); } }
    else { v3path(pts); g.stroke(); }
    glowOff();
    var mp = pts[Math.round(40 * (0.3 + 0.4 * d0 / Math.max(1, C.dst.length - 1)))]; R.push({ id: id, kind: 'mcable', si: s0, di: d0, x: mp[0] - 14, y: mp[1] - 12, w: 28, h: 24 });   // the handles of one source's cables spread along them
    v3circle(mp[0], mp[1], isF ? 6 : 4); rgba(BLACK, 1); g.fill_preserve(); rgba(isF ? V3C.cream : V3C.cyan, 1); g.set_line_width(1.5); g.stroke();
    if (isF) { g.new_path(); g.move_to(mp[0] - 2.5, mp[1] - 2.5); g.line_to(mp[0] + 2.5, mp[1] + 2.5); g.move_to(mp[0] + 2.5, mp[1] - 2.5); g.line_to(mp[0] - 2.5, mp[1] + 2.5); rgba(V3C.cream, 1); g.set_line_width(1.4); g.stroke(); }
  });
  if (lk) {
    var fx0 = lk.side === 's' ? xs : xd, fy0 = lk.side === 's' ? G.YS(lk.i) : G.YD(lk.i);
    g.new_path(); g.move_to(fx0, fy0); g.curve_to(fx0 + (lk.x - fx0) * 0.42, fy0, lk.x - (lk.x - fx0) * 0.42, lk.y, lk.x, lk.y); glowOn(V3C.cream, 6, 0.8); rgba(V3C.cream, 0.9); g.set_line_width(2); g.set_line_cap('round'); g.stroke(); glowOff();
    v3circle(lk.x, lk.y, 4); rgba(V3C.cream, 1); g.fill(); dirty = true;
  }
  C.src.forEach(function (s, i) {
    var ys = G.YS(i); R.push({ id: 'mn:s:' + i, kind: 'mnode', side: 's', i: i, x: xs - 150, y: ys - 22, w: 162, h: 44 });
    var can = lk && lk.side === 'd' && C.route(i, lk.i), hvn = Math.max(v3hov('mn:s:' + i), lk && lk.side === 's' && lk.i === i ? 1 : 0, can ? 0.35 : 0);
    if (hvn > 0.01) { v3circle(xs, ys, 9); rgba(V3C.cream, 0.35 * hvn); g.set_line_width(2); g.stroke(); }
    var act = rts.some(function (r) { return r[0] === i; }), live = s[2], r0 = 4 + (live !== null && live !== undefined ? 2.5 * Math.abs(live) : 0);
    text(s[0], xs - 16, ys + 2, F3B, 12, V3C.amber, act ? 1 : 0.5, 1, 1.4);
    if (s[1]) text(s[1], xs - 16, ys + 18, F3NM, 11, V3C.amberText, 1, 1, 0);
    v3circle(xs, ys, r0); if (act) { glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, 1); g.fill(); glowOff(); } else { rgba(V3C.amber, 0.45); g.set_line_width(1.2); g.stroke(); }
    if (live !== null && live !== undefined) dirty = true;
  });
  C.dst.forEach(function (d, j) {
    var yd = G.YD(j); R.push({ id: 'mn:d:' + j, kind: 'mnode', side: 'd', i: j, x: xd - 12, y: yd - 13, w: 130, h: 26 });
    var can = !lk || lk.side === 'd' || C.route(lk.i, j), hvd = Math.max(v3hov('mn:d:' + j), lk && lk.side === 'd' && lk.i === j ? 1 : 0, lk && lk.side === 's' && can ? 0.35 : 0);
    if (hvd > 0.01) { v3circle(xd, yd, 9); rgba(V3C.cream, 0.35 * hvd); g.set_line_width(2); g.stroke(); }
    var act = rts.some(function (r) { return r[1] === j; });
    v3circle(xd, yd, 4); if (act) { glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, 1); g.fill(); glowOff(); } else { rgba(V3C.amber, can ? 0.45 : 0.15); g.set_line_width(1.2); g.stroke(); }
    text(d, xd + 16, yd + 4, F3B, 12, V3C.amber, act ? 1 : can ? 0.5 : 0.2, 0, 1.4);
  });
  if (!rts.length && !lk) {
    text('NO ROUTES', (xs + xd) / 2, V3Y + 128, F3B, 16, V3C.amber, 0.85, 0.5, 2);
    text('Drag a source onto a destination', (xs + xd) / 2, V3Y + 150, F3S, 12, V3C.amberText, 1, 0.5, 0.4);
  }
  return rts.length;
}
function v3cableClick(r, x, y) {
  if (!V3CAB) return false;
  if (r.kind === 'mnode') { gestureStart(); drag = { id: 'mlink', side: r.side, i: r.i, x: x, y: y }; dirty = true; return true; }
  if (r.kind === 'mcable') { gestureStart(); V3CAB.cut(r.si, r.di); gestureEnd(); showOverlay('ROUTE OFF', V3CAB.src[r.si][0] + ' → ' + V3CAB.dst[r.di]); dirty = true; return true; }
  return false;
}
function v3cableDrag(x, y, but) {
  if (!drag || drag.id !== 'mlink') return false;
  if (but) { drag.x = x; drag.y = y; dirty = true; return true; }
  var tr = hit(x, y), lk = drag; drag = null;
  if (tr && tr.kind === 'mnode' && tr.side !== lk.side) {
    var si = lk.side === 's' ? lk.i : tr.i, di = lk.side === 's' ? tr.i : lk.i;
    if (V3CAB.route(si, di)) { var said = V3CAB.link(si, di); showOverlay('ROUTE', said || V3CAB.src[si][0] + ' → ' + V3CAB.dst[di]); }
    else showOverlay(V3CAB.src[si][0], V3CAB.why(si));
  }
  gestureEnd(); dirty = true; return true;
}
function v3cableTip(id) {
  if (!V3CAB) return undefined;
  if (id.indexOf('mn:') === 0) { var s = id.charAt(3) === 's', i = +id.slice(5); return [s ? V3CAB.src[i][0] : V3CAB.dst[i], s ? 'Drag it onto a destination to connect it' : 'Drag it onto a source to connect it']; }
  if (id.indexOf('mc:') === 0) { var q = id.slice(3).split(':'); return [V3CAB.src[+q[0]][0] + ' → ' + V3CAB.dst[+q[1]], 'Click to cut this route'] ; }
  return undefined;
}

// ---- a voice's scope (PLAY) ----------------------------------------------------------------------------------------------------
/** ys: the wave it plays (null: idle), sc its scale; o = { label, over, note, level, fc, col } */
function v3scope(x, y, w, h, ys, sc, o) {
  var on = !!o.on, col = o.col || V3C.cyan;
  rr(x + 0.5, y + 0.5, w - 1, h - 1, 3); rgba(on ? col : V3C.amber, on ? 0.55 : 0.14); g.set_line_width(1); g.stroke();
  text(o.label, x + 10, y + 17, F3B, 11, V3C.amber, o.over ? 0.25 : 0.6, 0, 1.2);
  if (o.over) { text('OFF', x + w - 10, y + 17, F3B, 11, V3C.amber, 0.25, 1, 1.2); return; }
  if (ys) {
    var mid = y + h / 2 + 4, amp = h / 2 - 22, pts = [];
    for (var i = 0; i < V3N; i += 2) pts.push([x + 10 + (w - 20) * i / (V3N - 2), mid - amp * Math.max(-1.4, Math.min(1.4, ys[i] * sc))]);
    v3path(pts); if (on) glowOn(col, 4, 0.8); rgba(on ? col : V3C.amber, on ? 1 : 0.18); g.set_line_width(on ? 1.8 : 1.2); g.set_line_join('round'); g.stroke(); glowOff();
  }
  if (!on) { text('IDLE', x + w - 10, y + 17, F3B, 11, V3C.amber, 0.35, 1, 1.2); return; }
  dirty = true;
  text(o.note, x + w - 10, y + 18, F3N, 14, col, 1, 1, 0);
  fillBox(x + 10, y + h - 9, (w - 90) * clamp01(o.level), 3, 1, col, 1);
  if (o.fc) text(o.fc, x + w - 10, y + h - 6, F3NM, 11, col, 0.8, 1, 0);
}
/** a value big with its unit small after it, right-aligned at xr (the screen's readouts) */
function v3big(s, xr, y, size, col, a) {
  var parts = String(s).split(' '), u = parts.length > 1 ? parts.pop() : '', num = parts.join(' '); font(F3NM, 14); var uw = u ? g.text_measure(u)[0] + 6 : 0;
  if (u) text(u, xr, y, F3NM, 14, col, 0.55 * a, 1, 0);
  glowOn(col, 8, 0.9); text(num, xr - uw, y, F3N, size, col, a, 1, 0); glowOff();
}
/** a key for a switch parameter */
function v3tog(k, x, y, w, h, label) { v3btn('sw:' + k, x, y, w, h, label, vals[k] > 0.5, { kind: 'toggle', extra: k }); }
