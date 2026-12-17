// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-TX8 v8ui brain (see TX8Brain.h). Names follow ui/src/device.js, line by line.
#include "TX8Brain.h"
#include <algorithm>
#include <cmath>
#include <cstring>

static int jsRound(double x) { return (int) std::floor(x + 0.5); }   // Math.round

TX8Brain::TX8Brain(TX8Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kTX8Params[i].init; mGen[i] = kTX8Params[i].gen ? mE.paramIndex(kTX8Params[i].gen) : -1; }
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gUdet = mE.paramIndex("udet"); gUgain = mE.paramIndex("ugain");
  mE.bind("meter", mMeter, kTX8MeterBuf); mE.bind("vtab", mVtab, kTX8VtabBuf);
  std::memset(mPhys, 0, sizeof mPhys);
}

void TX8Brain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab);
  for (int i = 0; i < kTX8Voices; i++) { mV[i] = Voice(); mVtab[i * kTX8VtStride] = 60; }
  mClock = 0; mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys);
  for (int i = 0; i < kNumParams; i++) forward(i);
  brainReset();
}

void TX8Brain::forward(int idx) { const TX8ParamSpec& p = kTX8Params[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void TX8Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  const double was = mVals[idx]; mVals[idx] = v; forward(idx);
  if (was != v) changed(idx);
}
// ui/src/device.js changed()
void TX8Brain::changed(int k)
{
  if (k == kVmode) brainReset();
  else if (k == kHold) holdChanged();
  else if (k == kUdet) mode();
}

// ---- ui/src/device.js ------------------------------------------------------------------------------------------
int TX8Brain::vmode() const { return jsRound(mVals[kVmode]); }
bool TX8Brain::active(int v) const { return mMeter[kTX8MVoice + v * kTX8MVStride] > 0.00001; }
void TX8Brain::put(int v, bool attack)
{
  const Voice& x = mV[v]; double* r = mVtab + v * kTX8VtStride;
  r[0] = x.note < 0 ? 60 : x.note; r[1] = x.vel; r[2] = x.gate; r[4] = 0;
  if (attack) r[3] = (double) ((int) r[3] + 1);
}
void TX8Brain::start(int v, int note, double vel) { mV[v].note = note; mV[v].vel = vel; mV[v].gate = 1; mV[v].at = ++mClock; put(v, true); }
void TX8Brain::stop(int v) { if (mV[v].gate) { mV[v].gate = 0; mV[v].off = ++mClock; put(v, false); } }
void TX8Brain::mode() { const bool u = vmode() == 3; setGen(gUdet, u ? mVals[kUdet] / 100 : 0); setGen(gUgain, u ? std::pow((double) kTX8Voices, -0.3) : 1); }
const TX8Brain::Key* TX8Brain::lowest() const { const Key* k = &mKeys[0]; for (int j = 1; j < mNKeys; j++) if (mKeys[j].n < k->n) k = &mKeys[j]; return k; }
// SOLO / UNISON: k the key to sound (null: release); strike = a new attack
void TX8Brain::mono(const Key* k, bool strike)
{
  const int n = vmode() == 3 ? kTX8Voices : 1;
  for (int j = 0; j < n; j++) { if (!k) stop(j); else if (!strike && mV[j].gate) { mV[j].note = k->n; put(j, false); } else start(j, k->n, k->v); }
}
int TX8Brain::oldestHeld() const { int v = 0; for (int j = 1; j < kTX8Voices; j++) if (mV[j].at < mV[v].at) v = j; return v; }
void TX8Brain::poly1(int n, double vel)
{
  int v = -1, j;
  for (j = 0; j < kTX8Voices && v < 0; j++) if (mV[j].note == n && (mV[j].gate || active(j))) v = j;   // the same key again
  if (v < 0) { for (j = 0; j < kTX8Voices; j++) if (!mV[j].gate && (v < 0 || mV[j].off < mV[v].off)) v = j; }   // the voice let go the longest ago
  if (v < 0) v = oldestHeld();
  start(v, n, vel);
}
void TX8Brain::poly2(int n, double vel)
{
  int v = -1;
  for (int j = 0; j < kTX8Voices && v < 0; j++) if (!mV[j].gate) v = j;   // the first free voice in order, ringing or not
  if (v < 0) v = oldestHeld();
  start(v, n, vel);
}
void TX8Brain::polyOff(int n) { for (int j = 0; j < kTX8Voices; j++) if (mV[j].gate && mV[j].note == n) stop(j); }
void TX8Brain::removeKey(int n) { int w = 0; for (int i = 0; i < mNKeys; i++) if (mKeys[i].n != n) mKeys[w++] = mKeys[i]; mNKeys = w; }
void TX8Brain::down(int n, double vel)
{
  const int m = vmode();
  removeKey(n); if (mNKeys < 128) mKeys[mNKeys++] = Key { n, vel };
  if (m == 0) poly1(n, vel); else if (m == 1) poly2(n, vel); else mono(&mKeys[mNKeys - 1], true);
}
void TX8Brain::up(int n)
{
  const int m = vmode(); int sounding = -1;
  for (int j = 0; j < kTX8Voices; j++) if (mV[j].gate) { sounding = mV[j].note; break; }
  removeKey(n);
  if (m < 2) polyOff(n);
  else if (!mNKeys) mono(nullptr, false);
  else if (sounding == n) mono(lowest(), true);   // the sounding key let go: the lowest key still held strikes
}
void TX8Brain::keyOn(int n, double vel) { mode(); mPhys[n] = true; down(n, vel); }
void TX8Brain::keyOff(int n) { if (!mPhys[n]) return; mPhys[n] = false; if (mVals[kHold] > 0.5) return; up(n); }
void TX8Brain::holdChanged()
{
  if (mVals[kHold] > 0.5) return;
  Key copy[128]; const int n = mNKeys; std::memcpy(copy, mKeys, sizeof(Key) * n);
  for (int i = 0; i < n; i++) if (!mPhys[copy[i].n]) up(copy[i].n);
}
void TX8Brain::brainReset() { allOff(); mode(); }
void TX8Brain::allOff() { mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys); for (int j = 0; j < kTX8Voices; j++) stop(j); }

// ---- the keys (ui/src/device.js) ---------------------------------------------------------------------------------
void TX8Brain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0) keyOn(n, v / 127.0); else keyOff(n);
}
void TX8Brain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void TX8Brain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  else if ((n == 123 || n == 120) && v == 0) allOff();
}
void TX8Brain::allNotesOff() { allOff(); }

