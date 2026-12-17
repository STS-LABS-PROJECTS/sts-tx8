// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// What the M4L STS-TX8's v8ui brain does that a plugin must do with its editor closed (ui/src/device.js — POLY 1,
// POLY 2, SOLO, UNISON, HOLD — and ui/src/device.js changed / midinote / bend / cc): the eight voices, the voice table and the
// mod wheel. The plugin has no sequencer: every key plays the synth. It owns the buffers the engine reads and writes
// (meter, voice table). One thread at a time.
#pragma once
#include "TX8Gen.h"
#include "TX8Params.h"

class TX8Brain
{
public:
  explicit TX8Brain(TX8Gen& e);
  /** the engine's state as when gen~ compiles, then the brain's bufnames(): every parameter, the voices */
  void reset(double fs);
  void setParam(int idx, double uiValue);         // UI units (key as in ui/params.json)
  void midinote(int n, int v);                    // v = 0: note off
  void bend(double c);                            // −1 … 1
  void cc(int n, int v);
  void allNotesOff();
  double val(int idx) const { return mVals[idx]; }
  const double* meter() const { return mMeter; }
private:
  struct Key { int n; double v; };
  struct Voice { int note = -1; double vel = 0; int gate = 0; double at = 0, off = 0; };
  void forward(int idx);
  void changed(int idx);
  // ui/src/device.js
  int vmode() const;
  void put(int v, bool attack);
  void start(int v, int note, double vel);
  void stop(int v);
  bool active(int v) const;
  void mode();
  const Key* lowest() const;
  int oldestHeld() const;
  void mono(const Key* k, bool strike);
  void poly1(int n, double vel);
  void poly2(int n, double vel);
  void polyOff(int n);
  void down(int n, double vel);
  void up(int n);
  void keyOn(int n, double vel);
  void keyOff(int n);
  void holdChanged();
  void brainReset();
  void allOff();
  void removeKey(int n);
  void setGen(int i, double v) { if (i >= 0) mE.setIndex(i, v); }
  TX8Gen& mE;
  double mVals[kNumParams];
  int mGen[kNumParams];
  int gBend = -1, gWheel = -1, gUdet = -1, gUgain = -1;
  Voice mV[kTX8Voices]; double mClock = 0;
  Key mKeys[128]; int mNKeys = 0;
  bool mPhys[128];
  double mMeter[kTX8MeterBuf] = {}, mVtab[kTX8VtabBuf] = {};
};
