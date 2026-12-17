// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kO1Wav = 0, kO1Crs, kO1Fin, kO1Det, kO1Fix, kO1Fhz, kO1Lvl, kO1Vel, kO1Ar, kO1D1r, kO1D1l, kO1D2r, kO1Rr, kO1Sh, kO1Rs, kO1Ls, kO1Am, kO2Wav, kO2Crs, kO2Fin, kO2Det, kO2Fix, kO2Fhz, kO2Lvl, kO2Vel, kO2Ar, kO2D1r, kO2D1l, kO2D2r, kO2Rr, kO2Sh, kO2Rs, kO2Ls, kO2Am, kO3Wav, kO3Crs, kO3Fin, kO3Det, kO3Fix, kO3Fhz, kO3Lvl, kO3Vel, kO3Ar, kO3D1r, kO3D1l, kO3D2r, kO3Rr, kO3Sh, kO3Rs, kO3Ls, kO3Am, kO4Wav, kO4Crs, kO4Fin, kO4Det, kO4Fix, kO4Fhz, kO4Lvl, kO4Vel, kO4Ar, kO4D1r, kO4D1l, kO4D2r, kO4Rr, kO4Sh, kO4Rs, kO4Ls, kO4Am, kAlg, kFb, kFbdirty, kRvb, kLfWav, kLfSpd, kLfDly, kLfSyn, kLfPmd, kLfAmd, kLfPms, kLfAms, kFlt, kFcut, kFres, kFenv, kFkbd, kFvel, kFa, kFd, kFsu, kFr, kDac, kHq, kGlide, kDrift, kVmode, kUdet, kHold, kSpread, kVol, kTune, kBendv, kCho, kChlvl, kDlyon, kDlydiv, kDlyfb, kDlymix, kDlytone, kDlypp, kRevon, kRevsize, kRevdamp, kRevmix,
  kNumParams
};

struct TX8ParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale, off; };

static const char* const kE0[] = { "Sine", "Sine²", "Half", "Half²", "Double", "Double²", "Bump", "Bump²" };
static const char* const kE1[] = { "Off", "On" };
static const char* const kE2[] = { "Off", "48 dB", "24 dB", "12 dB" };
static const char* const kE3[] = { "Saw Up", "Square", "Triangle", "S&H" };
static const char* const kE4[] = { "Off", "LP 12", "LP 24", "HP 12", "BP 12" };
static const char* const kE5[] = { "2×", "4×" };
static const char* const kE6[] = { "Poly 1", "Poly 2", "Solo", "Unison" };
static const char* const kE7[] = { "Off", "I", "II", "I+II" };
static const char* const kE8[] = { "1/16", "1/8T", "1/8", "1/4T", "1/8D", "1/4", "1/4D", "1/2" };

static const TX8ParamSpec kTX8Params[kNumParams] = {
  { "o1_wav", "Op 1 Wave", "1 Wave", 0.0, 7.0, 0.0, 8, kE0, "enum", "o1_wav", 1.0, 0.0 },
  { "o1_crs", "Op 1 Ratio", "1 Ratio", 0.0, 63.0, 4.0, 0, nullptr, "int", "o1_crs", 1.0, 0.0 },
  { "o1_fin", "Op 1 Fine", "1 Fine", 0.0, 100.0, 0.0, 0, nullptr, "pct", "o1_fin", 0.01, 0.0 },
  { "o1_det", "Op 1 Detune", "1 Detune", -3.0, 3.0, 0.0, 0, nullptr, "int", "o1_det", 1.0, 0.0 },
  { "o1_fix", "Op 1 Fixed", "1 Fixed", 0.0, 1.0, 0.0, 2, kE1, "enum", "o1_fix", 1.0, 0.0 },
  { "o1_fhz", "Op 1 Fixed Freq", "1 Fix Hz", 0.0, 100.0, 50.0, 0, nullptr, "pct", "o1_fhz", 0.01, 0.0 },
  { "o1_lvl", "Op 1 Level", "1 Level", 0.0, 99.0, 99.0, 0, nullptr, "int", "o1_lvl", 1.0, 0.0 },
  { "o1_vel", "Op 1 Velocity", "1 Vel", 0.0, 7.0, 0.0, 0, nullptr, "int", "o1_vel", 1.0, 0.0 },
  { "o1_ar", "Op 1 Attack Rate", "1 AR", 0.0, 31.0, 31.0, 0, nullptr, "int", "o1_ar", 1.0, 0.0 },
  { "o1_d1r", "Op 1 Decay 1 Rate", "1 D1R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o1_d1r", 1.0, 0.0 },
  { "o1_d1l", "Op 1 Decay 1 Level", "1 D1L", 0.0, 15.0, 15.0, 0, nullptr, "int", "o1_d1l", 1.0, 0.0 },
  { "o1_d2r", "Op 1 Decay 2 Rate", "1 D2R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o1_d2r", 1.0, 0.0 },
  { "o1_rr", "Op 1 Release Rate", "1 RR", 1.0, 15.0, 8.0, 0, nullptr, "int", "o1_rr", 1.0, 0.0 },
  { "o1_sh", "Op 1 EG Shift", "1 Shift", 0.0, 3.0, 0.0, 4, kE2, "enum", "o1_sh", 1.0, 0.0 },
  { "o1_rs", "Op 1 Rate Scaling", "1 Rate Sc", 0.0, 3.0, 0.0, 0, nullptr, "int", "o1_rs", 1.0, 0.0 },
  { "o1_ls", "Op 1 Level Scaling", "1 Lvl Sc", 0.0, 99.0, 0.0, 0, nullptr, "int", "o1_ls", 1.0, 0.0 },
  { "o1_am", "Op 1 AM", "1 AM", 0.0, 1.0, 0.0, 2, kE1, "enum", "o1_am", 1.0, 0.0 },
  { "o2_wav", "Op 2 Wave", "2 Wave", 0.0, 7.0, 0.0, 8, kE0, "enum", "o2_wav", 1.0, 0.0 },
  { "o2_crs", "Op 2 Ratio", "2 Ratio", 0.0, 63.0, 4.0, 0, nullptr, "int", "o2_crs", 1.0, 0.0 },
  { "o2_fin", "Op 2 Fine", "2 Fine", 0.0, 100.0, 0.0, 0, nullptr, "pct", "o2_fin", 0.01, 0.0 },
  { "o2_det", "Op 2 Detune", "2 Detune", -3.0, 3.0, 0.0, 0, nullptr, "int", "o2_det", 1.0, 0.0 },
  { "o2_fix", "Op 2 Fixed", "2 Fixed", 0.0, 1.0, 0.0, 2, kE1, "enum", "o2_fix", 1.0, 0.0 },
  { "o2_fhz", "Op 2 Fixed Freq", "2 Fix Hz", 0.0, 100.0, 50.0, 0, nullptr, "pct", "o2_fhz", 0.01, 0.0 },
  { "o2_lvl", "Op 2 Level", "2 Level", 0.0, 99.0, 0.0, 0, nullptr, "int", "o2_lvl", 1.0, 0.0 },
  { "o2_vel", "Op 2 Velocity", "2 Vel", 0.0, 7.0, 0.0, 0, nullptr, "int", "o2_vel", 1.0, 0.0 },
  { "o2_ar", "Op 2 Attack Rate", "2 AR", 0.0, 31.0, 31.0, 0, nullptr, "int", "o2_ar", 1.0, 0.0 },
  { "o2_d1r", "Op 2 Decay 1 Rate", "2 D1R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o2_d1r", 1.0, 0.0 },
  { "o2_d1l", "Op 2 Decay 1 Level", "2 D1L", 0.0, 15.0, 15.0, 0, nullptr, "int", "o2_d1l", 1.0, 0.0 },
  { "o2_d2r", "Op 2 Decay 2 Rate", "2 D2R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o2_d2r", 1.0, 0.0 },
  { "o2_rr", "Op 2 Release Rate", "2 RR", 1.0, 15.0, 8.0, 0, nullptr, "int", "o2_rr", 1.0, 0.0 },
  { "o2_sh", "Op 2 EG Shift", "2 Shift", 0.0, 3.0, 0.0, 4, kE2, "enum", "o2_sh", 1.0, 0.0 },
  { "o2_rs", "Op 2 Rate Scaling", "2 Rate Sc", 0.0, 3.0, 0.0, 0, nullptr, "int", "o2_rs", 1.0, 0.0 },
  { "o2_ls", "Op 2 Level Scaling", "2 Lvl Sc", 0.0, 99.0, 0.0, 0, nullptr, "int", "o2_ls", 1.0, 0.0 },
  { "o2_am", "Op 2 AM", "2 AM", 0.0, 1.0, 0.0, 2, kE1, "enum", "o2_am", 1.0, 0.0 },
  { "o3_wav", "Op 3 Wave", "3 Wave", 0.0, 7.0, 0.0, 8, kE0, "enum", "o3_wav", 1.0, 0.0 },
  { "o3_crs", "Op 3 Ratio", "3 Ratio", 0.0, 63.0, 4.0, 0, nullptr, "int", "o3_crs", 1.0, 0.0 },
  { "o3_fin", "Op 3 Fine", "3 Fine", 0.0, 100.0, 0.0, 0, nullptr, "pct", "o3_fin", 0.01, 0.0 },
  { "o3_det", "Op 3 Detune", "3 Detune", -3.0, 3.0, 0.0, 0, nullptr, "int", "o3_det", 1.0, 0.0 },
  { "o3_fix", "Op 3 Fixed", "3 Fixed", 0.0, 1.0, 0.0, 2, kE1, "enum", "o3_fix", 1.0, 0.0 },
  { "o3_fhz", "Op 3 Fixed Freq", "3 Fix Hz", 0.0, 100.0, 50.0, 0, nullptr, "pct", "o3_fhz", 0.01, 0.0 },
  { "o3_lvl", "Op 3 Level", "3 Level", 0.0, 99.0, 0.0, 0, nullptr, "int", "o3_lvl", 1.0, 0.0 },
  { "o3_vel", "Op 3 Velocity", "3 Vel", 0.0, 7.0, 0.0, 0, nullptr, "int", "o3_vel", 1.0, 0.0 },
  { "o3_ar", "Op 3 Attack Rate", "3 AR", 0.0, 31.0, 31.0, 0, nullptr, "int", "o3_ar", 1.0, 0.0 },
  { "o3_d1r", "Op 3 Decay 1 Rate", "3 D1R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o3_d1r", 1.0, 0.0 },
  { "o3_d1l", "Op 3 Decay 1 Level", "3 D1L", 0.0, 15.0, 15.0, 0, nullptr, "int", "o3_d1l", 1.0, 0.0 },
  { "o3_d2r", "Op 3 Decay 2 Rate", "3 D2R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o3_d2r", 1.0, 0.0 },
  { "o3_rr", "Op 3 Release Rate", "3 RR", 1.0, 15.0, 8.0, 0, nullptr, "int", "o3_rr", 1.0, 0.0 },
  { "o3_sh", "Op 3 EG Shift", "3 Shift", 0.0, 3.0, 0.0, 4, kE2, "enum", "o3_sh", 1.0, 0.0 },
  { "o3_rs", "Op 3 Rate Scaling", "3 Rate Sc", 0.0, 3.0, 0.0, 0, nullptr, "int", "o3_rs", 1.0, 0.0 },
  { "o3_ls", "Op 3 Level Scaling", "3 Lvl Sc", 0.0, 99.0, 0.0, 0, nullptr, "int", "o3_ls", 1.0, 0.0 },
  { "o3_am", "Op 3 AM", "3 AM", 0.0, 1.0, 0.0, 2, kE1, "enum", "o3_am", 1.0, 0.0 },
  { "o4_wav", "Op 4 Wave", "4 Wave", 0.0, 7.0, 0.0, 8, kE0, "enum", "o4_wav", 1.0, 0.0 },
  { "o4_crs", "Op 4 Ratio", "4 Ratio", 0.0, 63.0, 4.0, 0, nullptr, "int", "o4_crs", 1.0, 0.0 },
  { "o4_fin", "Op 4 Fine", "4 Fine", 0.0, 100.0, 0.0, 0, nullptr, "pct", "o4_fin", 0.01, 0.0 },
  { "o4_det", "Op 4 Detune", "4 Detune", -3.0, 3.0, 0.0, 0, nullptr, "int", "o4_det", 1.0, 0.0 },
  { "o4_fix", "Op 4 Fixed", "4 Fixed", 0.0, 1.0, 0.0, 2, kE1, "enum", "o4_fix", 1.0, 0.0 },
  { "o4_fhz", "Op 4 Fixed Freq", "4 Fix Hz", 0.0, 100.0, 50.0, 0, nullptr, "pct", "o4_fhz", 0.01, 0.0 },
  { "o4_lvl", "Op 4 Level", "4 Level", 0.0, 99.0, 0.0, 0, nullptr, "int", "o4_lvl", 1.0, 0.0 },
  { "o4_vel", "Op 4 Velocity", "4 Vel", 0.0, 7.0, 0.0, 0, nullptr, "int", "o4_vel", 1.0, 0.0 },
  { "o4_ar", "Op 4 Attack Rate", "4 AR", 0.0, 31.0, 31.0, 0, nullptr, "int", "o4_ar", 1.0, 0.0 },
  { "o4_d1r", "Op 4 Decay 1 Rate", "4 D1R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o4_d1r", 1.0, 0.0 },
  { "o4_d1l", "Op 4 Decay 1 Level", "4 D1L", 0.0, 15.0, 15.0, 0, nullptr, "int", "o4_d1l", 1.0, 0.0 },
  { "o4_d2r", "Op 4 Decay 2 Rate", "4 D2R", 0.0, 31.0, 0.0, 0, nullptr, "int", "o4_d2r", 1.0, 0.0 },
  { "o4_rr", "Op 4 Release Rate", "4 RR", 1.0, 15.0, 8.0, 0, nullptr, "int", "o4_rr", 1.0, 0.0 },
  { "o4_sh", "Op 4 EG Shift", "4 Shift", 0.0, 3.0, 0.0, 4, kE2, "enum", "o4_sh", 1.0, 0.0 },
  { "o4_rs", "Op 4 Rate Scaling", "4 Rate Sc", 0.0, 3.0, 0.0, 0, nullptr, "int", "o4_rs", 1.0, 0.0 },
  { "o4_ls", "Op 4 Level Scaling", "4 Lvl Sc", 0.0, 99.0, 0.0, 0, nullptr, "int", "o4_ls", 1.0, 0.0 },
  { "o4_am", "Op 4 AM", "4 AM", 0.0, 1.0, 0.0, 2, kE1, "enum", "o4_am", 1.0, 0.0 },
  { "alg", "Algorithm", "Algorithm", 1.0, 8.0, 1.0, 0, nullptr, "int", "alg", 1.0, -1.0 },
  { "fb", "Feedback", "Feedback", 0.0, 7.0, 0.0, 0, nullptr, "int", "fb", 1.0, 0.0 },
  { "fbdirty", "Dirty Feedback", "Dirty", 0.0, 1.0, 0.0, 2, kE1, "enum", "fbdirty", 1.0, 0.0 },
  { "rvb", "Reverb Rate", "Rev Rate", 0.0, 7.0, 0.0, 0, nullptr, "int", "rvb", 1.0, 0.0 },
  { "lf_wav", "LFO Wave", "LFO Wave", 0.0, 3.0, 2.0, 4, kE3, "enum", "lf_wav", 1.0, 0.0 },
  { "lf_spd", "LFO Speed", "LFO Speed", 0.0, 99.0, 35.0, 0, nullptr, "int", "lf_spd", 1.0, 0.0 },
  { "lf_dly", "LFO Delay", "LFO Delay", 0.0, 99.0, 0.0, 0, nullptr, "int", "lf_dly", 1.0, 0.0 },
  { "lf_syn", "LFO Sync", "LFO Sync", 0.0, 1.0, 0.0, 2, kE1, "enum", "lf_syn", 1.0, 0.0 },
  { "lf_pmd", "Pitch Mod Depth", "PMD", 0.0, 99.0, 0.0, 0, nullptr, "int", "lf_pmd", 1.0, 0.0 },
  { "lf_amd", "Amp Mod Depth", "AMD", 0.0, 99.0, 0.0, 0, nullptr, "int", "lf_amd", 1.0, 0.0 },
  { "lf_pms", "Pitch Mod Sens", "PMS", 0.0, 7.0, 3.0, 0, nullptr, "int", "lf_pms", 1.0, 0.0 },
  { "lf_ams", "Amp Mod Sens", "AMS", 0.0, 3.0, 0.0, 0, nullptr, "int", "lf_ams", 1.0, 0.0 },
  { "flt", "Filter", "Filter", 0.0, 4.0, 0.0, 5, kE4, "enum", "flt", 1.0, 0.0 },
  { "fcut", "Filter Cutoff", "Cutoff", 0.0, 100.0, 100.0, 0, nullptr, "pct", "fcut", 0.01, 0.0 },
  { "fres", "Filter Resonance", "Reso", 0.0, 100.0, 0.0, 0, nullptr, "pct", "fres", 0.01, 0.0 },
  { "fenv", "Filter Env", "F Env", -100.0, 100.0, 0.0, 0, nullptr, "pct", "fenv", 0.01, 0.0 },
  { "fkbd", "Filter Key Follow", "F Key", 0.0, 100.0, 0.0, 0, nullptr, "pct", "fkbd", 0.01, 0.0 },
  { "fvel", "Filter Velocity", "F Vel", 0.0, 100.0, 0.0, 0, nullptr, "pct", "fvel", 0.01, 0.0 },
  { "fa", "Filter Attack", "F Att", 0.0, 100.0, 0.0, 0, nullptr, "pct", "fa", 0.01, 0.0 },
  { "fd", "Filter Decay", "F Dec", 0.0, 100.0, 40.0, 0, nullptr, "pct", "fd", 0.01, 0.0 },
  { "fsu", "Filter Sustain", "F Sus", 0.0, 100.0, 100.0, 0, nullptr, "pct", "fsu", 0.01, 0.0 },
  { "fr", "Filter Release", "F Rel", 0.0, 100.0, 30.0, 0, nullptr, "pct", "fr", 0.01, 0.0 },
  { "dac", "DAC Stage", "DAC", 0.0, 1.0, 1.0, 2, kE1, "enum", "dac", 1.0, 0.0 },
  { "hq", "Oversampling", "Quality", 0.0, 1.0, 1.0, 2, kE5, "enum", "hq", 1.0, 0.0 },
  { "glide", "Portamento", "Porta", 0.0, 100.0, 0.0, 0, nullptr, "pct", "glide", 0.01, 0.0 },
  { "drift", "Drift", "Drift", 0.0, 100.0, 15.0, 0, nullptr, "pct", "drift", 0.01, 0.0 },
  { "vmode", "Voice Mode", "Mode", 0.0, 3.0, 0.0, 4, kE6, "enum", nullptr, 1.0, 0.0 },
  { "udet", "Unison Detune", "Uni Det", 0.0, 100.0, 35.0, 0, nullptr, "pct", nullptr, 0.01, 0.0 },
  { "hold", "Hold", "Hold", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0, 0.0 },
  { "spread", "Spread", "Spread", 0.0, 100.0, 20.0, 0, nullptr, "pct", "spread", 0.01, 0.0 },
  { "vol", "Volume", "Volume", 0.0, 100.0, 25.0, 0, nullptr, "pct", "vol", 0.04, 0.0 },
  { "tune", "Master Tune", "Tune", -100.0, 100.0, 0.0, 0, nullptr, "pct", "tune", 0.01, 0.0 },
  { "bendv", "Bend Range", "Bend", 0.0, 12.0, 2.0, 0, nullptr, "int", "bendv", 1.0, 0.0 },
  { "cho", "Chorus", "Chorus", 0.0, 3.0, 0.0, 4, kE7, "enum", "cho", 1.0, 0.0 },
  { "chlvl", "Chorus Level", "Cho Lvl", 0.0, 100.0, 100.0, 0, nullptr, "pct", "chlvl", 0.01, 0.0 },
  { "dlyon", "Delay On", "Delay On", 0.0, 1.0, 0.0, 2, kE1, "enum", "dlyon", 1.0, 0.0 },
  { "dlydiv", "Delay Time", "Dly Time", 0.0, 7.0, 4.0, 8, kE8, "enum", "dlydiv", 1.0, 0.0 },
  { "dlyfb", "Delay Feedback", "Dly Fb", 0.0, 100.0, 35.0, 0, nullptr, "pct", "dlyfb", 0.01, 0.0 },
  { "dlymix", "Delay Mix", "Dly Mix", 0.0, 100.0, 25.0, 0, nullptr, "pct", "dlymix", 0.01, 0.0 },
  { "dlytone", "Delay Tone", "Dly Tone", 0.0, 100.0, 55.0, 0, nullptr, "pct", "dlytone", 0.01, 0.0 },
  { "dlypp", "Ping-Pong", "Ping-Pong", 0.0, 1.0, 1.0, 2, kE1, "enum", "dlypp", 1.0, 0.0 },
  { "revon", "Reverb On", "Reverb On", 0.0, 1.0, 0.0, 2, kE1, "enum", "revon", 1.0, 0.0 },
  { "revsize", "Reverb Size", "Rev Size", 0.0, 100.0, 45.0, 0, nullptr, "pct", "revsize", 0.01, 0.0 },
  { "revdamp", "Reverb Damp", "Rev Damp", 0.0, 100.0, 50.0, 0, nullptr, "pct", "revdamp", 0.01, 0.0 },
  { "revmix", "Reverb Mix", "Rev Mix", 0.0, 100.0, 22.0, 0, nullptr, "pct", "revmix", 0.01, 0.0 },
};

// the older plugin (with the sequencer): its parameter count, and where each of its parameters is now (−1: gone)
constexpr int kTX8LegacyParams = 203;
static const int kTX8LegacyMap[kTX8LegacyParams] = { 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1 };

constexpr int kTX8MeterLen = 576;
constexpr int kTX8Voices = 8, kTX8VtStride = 5, kTX8MVoice = 0, kTX8MVStride = 6;
constexpr int kTX8MeterBuf = 1024, kTX8VtabBuf = 64;
