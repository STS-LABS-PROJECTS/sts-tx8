// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/tx8-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class TX8Gen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 116;
  TX8Gen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_o1_wav = 0.0;
  double g_o1_crs = 4.0;
  double g_o1_fin = 0.0;
  double g_o1_det = 0.0;
  double g_o1_fix = 0.0;
  double g_o1_fhz = 0.5;
  double g_o1_lvl = 99.0;
  double g_o1_vel = 0.0;
  double g_o1_ar = 31.0;
  double g_o1_d1r = 0.0;
  double g_o1_d1l = 15.0;
  double g_o1_d2r = 0.0;
  double g_o1_rr = 8.0;
  double g_o1_sh = 0.0;
  double g_o1_rs = 0.0;
  double g_o1_ls = 0.0;
  double g_o1_am = 0.0;
  double g_o2_wav = 0.0;
  double g_o2_crs = 4.0;
  double g_o2_fin = 0.0;
  double g_o2_det = 0.0;
  double g_o2_fix = 0.0;
  double g_o2_fhz = 0.5;
  double g_o2_lvl = 0.0;
  double g_o2_vel = 0.0;
  double g_o2_ar = 31.0;
  double g_o2_d1r = 0.0;
  double g_o2_d1l = 15.0;
  double g_o2_d2r = 0.0;
  double g_o2_rr = 8.0;
  double g_o2_sh = 0.0;
  double g_o2_rs = 0.0;
  double g_o2_ls = 0.0;
  double g_o2_am = 0.0;
  double g_o3_wav = 0.0;
  double g_o3_crs = 4.0;
  double g_o3_fin = 0.0;
  double g_o3_det = 0.0;
  double g_o3_fix = 0.0;
  double g_o3_fhz = 0.5;
  double g_o3_lvl = 0.0;
  double g_o3_vel = 0.0;
  double g_o3_ar = 31.0;
  double g_o3_d1r = 0.0;
  double g_o3_d1l = 15.0;
  double g_o3_d2r = 0.0;
  double g_o3_rr = 8.0;
  double g_o3_sh = 0.0;
  double g_o3_rs = 0.0;
  double g_o3_ls = 0.0;
  double g_o3_am = 0.0;
  double g_o4_wav = 0.0;
  double g_o4_crs = 4.0;
  double g_o4_fin = 0.0;
  double g_o4_det = 0.0;
  double g_o4_fix = 0.0;
  double g_o4_fhz = 0.5;
  double g_o4_lvl = 0.0;
  double g_o4_vel = 0.0;
  double g_o4_ar = 31.0;
  double g_o4_d1r = 0.0;
  double g_o4_d1l = 15.0;
  double g_o4_d2r = 0.0;
  double g_o4_rr = 8.0;
  double g_o4_sh = 0.0;
  double g_o4_rs = 0.0;
  double g_o4_ls = 0.0;
  double g_o4_am = 0.0;
  double g_alg = 0.0;
  double g_fb = 0.0;
  double g_fbdirty = 0.0;
  double g_rvb = 0.0;
  double g_lf_wav = 2.0;
  double g_lf_spd = 35.0;
  double g_lf_dly = 0.0;
  double g_lf_syn = 0.0;
  double g_lf_pmd = 0.0;
  double g_lf_amd = 0.0;
  double g_lf_pms = 3.0;
  double g_lf_ams = 0.0;
  double g_glide = 0.0;
  double g_drift = 0.15;
  double g_flt = 0.0;
  double g_fcut = 1.0;
  double g_fres = 0.0;
  double g_fenv = 0.0;
  double g_fkbd = 0.0;
  double g_fvel = 0.0;
  double g_fa = 0.0;
  double g_fd = 0.4;
  double g_fsu = 1.0;
  double g_fr = 0.3;
  double g_dac = 1.0;
  double g_hq = 1.0;
  double g_tune = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_wheel = 0.0;
  double g_udet = 0.0;
  double g_ugain = 1.0;
  double g_spread = 0.2;
  double g_vol = 1.0;
  double g_voices = 8.0;
  double g_cho = 0.0;
  double g_chlvl = 1.0;
  double g_tempo = 120.0;
  double g_dlyon = 0.0;
  double g_dlydiv = 4.0;
  double g_dlyfb = 0.35;
  double g_dlymix = 0.25;
  double g_dlytone = 0.55;
  double g_dlypp = 1.0;
  double g_revon = 0.0;
  double g_revsize = 0.45;
  double g_revdamp = 0.5;
  double g_revmix = 0.22;
  double g_cwi = 0.0;
  double g_cph = 0.0;
  double g_cin = 0.0;
  double g_cwa = 0.0;
  double g_cwb = 0.0;
  double g_chs = 0.0;
  double g_dwi = 0.0;
  double g_dtime = 24000.0;
  double g_dlpl = 0.0;
  double g_dlpr = 0.0;
  double g_rwi = 0.0;
  double g_awi = 0.0;
  double g_rl0 = 0.0;
  double g_rl1 = 0.0;
  double g_rl2 = 0.0;
  double g_rl3 = 0.0;
  double g_alive = 0.0;
  double g_scpos = 0.0;
  double g_inited = 0.0;
  double g_firp = 0.0;
  double g_fqp = 0.0;
  double g_lfph = 0.0;
  double g_ldt = 0.0;
  double g_anyg = 0.0;
  double g_lsh = 0.0;
  double g_dcxl = 0.0;
  double g_dcyl = 0.0;
  double g_dcxr = 0.0;
  double g_dcyr = 0.0;
  double g_dal = 0.0;
  double g_dbl = 0.0;
  double g_dar = 0.0;
  double g_dbr = 0.0;
  std::vector<double> s_vs; GxBuf b_vs;
  std::vector<double> s_rat; GxBuf b_rat;
  std::vector<double> s_firl; GxBuf b_firl;
  std::vector<double> s_firr; GxBuf b_firr;
  std::vector<double> s_fqal; GxBuf b_fqal;
  std::vector<double> s_fqar; GxBuf b_fqar;
  std::vector<double> s_chb; GxBuf b_chb;
  std::vector<double> s_dyl; GxBuf b_dyl;
  std::vector<double> s_dyr; GxBuf b_dyr;
  std::vector<double> s_rv0; GxBuf b_rv0;
  std::vector<double> s_rv1; GxBuf b_rv1;
  std::vector<double> s_rv2; GxBuf b_rv2;
  std::vector<double> s_rv3; GxBuf b_rv3;
  std::vector<double> s_apa; GxBuf b_apa;
  std::vector<double> s_apb; GxBuf b_apb;
  GxBuf b_meter;
  GxBuf b_vtab;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
