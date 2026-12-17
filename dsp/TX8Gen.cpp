// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/tx8-render.cpp renders it without a host (see the README).
#include "TX8Gen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_wv(double v_p, double v_w)
{
  double v_s1 = 0, v_r = 0, v_h = 0, v_s2 = 0;
v_s1 = std::sin(((2.0 * 3.141592653589793) * v_p));
v_r = v_s1;
if ((((v_w) > ((0.5))) ? 1.0 : 0.0)) {
v_h = (((((v_p) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
if ((((v_w) < ((3.5))) ? 1.0 : 0.0)) {
v_r = (((((v_w) < ((1.5))) ? 1.0 : 0.0)) ? ((v_s1 * std::fabs(v_s1))) : (((((((v_w) < ((2.5))) ? 1.0 : 0.0)) ? ((v_s1 * v_h)) : (((v_s1 * std::fabs(v_s1)) * v_h))))));
} else {
v_s2 = std::sin((((2.0 * 3.141592653589793) * (2.0)) * v_p));
v_r = (((((v_w) < ((4.5))) ? 1.0 : 0.0)) ? ((v_s2 * v_h)) : (((((((v_w) < ((5.5))) ? 1.0 : 0.0)) ? (((v_s2 * std::fabs(v_s2)) * v_h)) : (((((((v_w) < ((6.5))) ? 1.0 : 0.0)) ? ((std::fabs(v_s2) * v_h)) : (((v_s2 * v_s2) * v_h)))))))));
}
}
return v_r;
return 0;
}

static double f_selv(double v_i, double v_a, double v_b, double v_c, double v_d, double v_e2, double v_f, double v_g, double v_hh)
{
return (((((v_i) < ((0.5))) ? 1.0 : 0.0)) ? (v_a) : (((((((v_i) < ((1.5))) ? 1.0 : 0.0)) ? (v_b) : (((((((v_i) < ((2.5))) ? 1.0 : 0.0)) ? (v_c) : (((((((v_i) < ((3.5))) ? 1.0 : 0.0)) ? (v_d) : (((((((v_i) < ((4.5))) ? 1.0 : 0.0)) ? (v_e2) : (((((((v_i) < ((5.5))) ? 1.0 : 0.0)) ? (v_f) : (((((((v_i) < ((6.5))) ? 1.0 : 0.0)) ? (v_g) : (v_hh))))))))))))))))))));
return 0;
}

static double f_softlim(double v_x)
{
  double v_a = 0;
v_a = std::fabs(v_x);
return (((((v_a) <= ((0.7))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_a - (0.7))) / (0.3)))))))));
return 0;
}

static double f_tri(double v_p)
{
return ((1.0) - ((4.0) * std::fabs((v_p - (0.5)))));
return 0;
}

static const char* const kParamNames[116] = { "o1_wav", "o1_crs", "o1_fin", "o1_det", "o1_fix", "o1_fhz", "o1_lvl", "o1_vel", "o1_ar", "o1_d1r", "o1_d1l", "o1_d2r", "o1_rr", "o1_sh", "o1_rs", "o1_ls", "o1_am", "o2_wav", "o2_crs", "o2_fin", "o2_det", "o2_fix", "o2_fhz", "o2_lvl", "o2_vel", "o2_ar", "o2_d1r", "o2_d1l", "o2_d2r", "o2_rr", "o2_sh", "o2_rs", "o2_ls", "o2_am", "o3_wav", "o3_crs", "o3_fin", "o3_det", "o3_fix", "o3_fhz", "o3_lvl", "o3_vel", "o3_ar", "o3_d1r", "o3_d1l", "o3_d2r", "o3_rr", "o3_sh", "o3_rs", "o3_ls", "o3_am", "o4_wav", "o4_crs", "o4_fin", "o4_det", "o4_fix", "o4_fhz", "o4_lvl", "o4_vel", "o4_ar", "o4_d1r", "o4_d1l", "o4_d2r", "o4_rr", "o4_sh", "o4_rs", "o4_ls", "o4_am", "alg", "fb", "fbdirty", "rvb", "lf_wav", "lf_spd", "lf_dly", "lf_syn", "lf_pmd", "lf_amd", "lf_pms", "lf_ams", "glide", "drift", "flt", "fcut", "fres", "fenv", "fkbd", "fvel", "fa", "fd", "fsu", "fr", "dac", "hq", "tune", "bend", "bendv", "wheel", "udet", "ugain", "spread", "vol", "voices", "cho", "chlvl", "tempo", "dlyon", "dlydiv", "dlyfb", "dlymix", "dlytone", "dlypp", "revon", "revsize", "revdamp", "revmix" };
static const double kParamMin[116] = { 0.0, 0.0, 0.0, -3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -3, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, -1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 20.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 };
static const double kParamMax[116] = { 7.0, 63.0, 1.0, 3.0, 1.0, 1.0, 99.0, 7.0, 31.0, 31.0, 15.0, 31.0, 15.0, 3.0, 3.0, 99.0, 1.0, 7.0, 63.0, 1.0, 3.0, 1.0, 1.0, 99.0, 7.0, 31.0, 31.0, 15.0, 31.0, 15.0, 3.0, 3.0, 99.0, 1.0, 7.0, 63.0, 1.0, 3.0, 1.0, 1.0, 99.0, 7.0, 31.0, 31.0, 15.0, 31.0, 15.0, 3.0, 3.0, 99.0, 1.0, 7.0, 63.0, 1.0, 3.0, 1.0, 1.0, 99.0, 7.0, 31.0, 31.0, 15.0, 31.0, 15.0, 3.0, 3.0, 99.0, 1.0, 7.0, 7.0, 1.0, 7.0, 3.0, 99.0, 99.0, 1.0, 99.0, 99.0, 7.0, 3.0, 1.0, 1.0, 4.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 12.0, 1.0, 1.0, 1.0, 1.0, 4.0, 8.0, 3.0, 1.0, 999.0, 1.0, 7.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0 };

TX8Gen::TX8Gen()
{
  s_vs.assign((size_t) 224 * 1, 0.0); b_vs.data = s_vs.data(); b_vs.len = 224; b_vs.ch = 1;
  s_rat.assign((size_t) 64 * 1, 0.0); b_rat.data = s_rat.data(); b_rat.len = 64; b_rat.ch = 1;
  s_firl.assign((size_t) 94 * 1, 0.0); b_firl.data = s_firl.data(); b_firl.len = 94; b_firl.ch = 1;
  s_firr.assign((size_t) 94 * 1, 0.0); b_firr.data = s_firr.data(); b_firr.len = 94; b_firr.ch = 1;
  s_fqal.assign((size_t) 30 * 1, 0.0); b_fqal.data = s_fqal.data(); b_fqal.len = 30; b_fqal.ch = 1;
  s_fqar.assign((size_t) 30 * 1, 0.0); b_fqar.data = s_fqar.data(); b_fqar.len = 30; b_fqar.ch = 1;
  s_chb.assign((size_t) 8192 * 1, 0.0); b_chb.data = s_chb.data(); b_chb.len = 8192; b_chb.ch = 1;
  s_dyl.assign((size_t) 192000 * 1, 0.0); b_dyl.data = s_dyl.data(); b_dyl.len = 192000; b_dyl.ch = 1;
  s_dyr.assign((size_t) 192000 * 1, 0.0); b_dyr.data = s_dyr.data(); b_dyr.len = 192000; b_dyr.ch = 1;
  s_rv0.assign((size_t) 8192 * 1, 0.0); b_rv0.data = s_rv0.data(); b_rv0.len = 8192; b_rv0.ch = 1;
  s_rv1.assign((size_t) 8192 * 1, 0.0); b_rv1.data = s_rv1.data(); b_rv1.len = 8192; b_rv1.ch = 1;
  s_rv2.assign((size_t) 8192 * 1, 0.0); b_rv2.data = s_rv2.data(); b_rv2.len = 8192; b_rv2.ch = 1;
  s_rv3.assign((size_t) 8192 * 1, 0.0); b_rv3.data = s_rv3.data(); b_rv3.len = 8192; b_rv3.ch = 1;
  s_apa.assign((size_t) 2048 * 1, 0.0); b_apa.data = s_apa.data(); b_apa.len = 2048; b_apa.ch = 1;
  s_apb.assign((size_t) 2048 * 1, 0.0); b_apb.data = s_apb.data(); b_apb.len = 2048; b_apb.ch = 1;
}

void TX8Gen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_o1_wav = 0.0;
  g_o1_crs = 4.0;
  g_o1_fin = 0.0;
  g_o1_det = 0.0;
  g_o1_fix = 0.0;
  g_o1_fhz = 0.5;
  g_o1_lvl = 99.0;
  g_o1_vel = 0.0;
  g_o1_ar = 31.0;
  g_o1_d1r = 0.0;
  g_o1_d1l = 15.0;
  g_o1_d2r = 0.0;
  g_o1_rr = 8.0;
  g_o1_sh = 0.0;
  g_o1_rs = 0.0;
  g_o1_ls = 0.0;
  g_o1_am = 0.0;
  g_o2_wav = 0.0;
  g_o2_crs = 4.0;
  g_o2_fin = 0.0;
  g_o2_det = 0.0;
  g_o2_fix = 0.0;
  g_o2_fhz = 0.5;
  g_o2_lvl = 0.0;
  g_o2_vel = 0.0;
  g_o2_ar = 31.0;
  g_o2_d1r = 0.0;
  g_o2_d1l = 15.0;
  g_o2_d2r = 0.0;
  g_o2_rr = 8.0;
  g_o2_sh = 0.0;
  g_o2_rs = 0.0;
  g_o2_ls = 0.0;
  g_o2_am = 0.0;
  g_o3_wav = 0.0;
  g_o3_crs = 4.0;
  g_o3_fin = 0.0;
  g_o3_det = 0.0;
  g_o3_fix = 0.0;
  g_o3_fhz = 0.5;
  g_o3_lvl = 0.0;
  g_o3_vel = 0.0;
  g_o3_ar = 31.0;
  g_o3_d1r = 0.0;
  g_o3_d1l = 15.0;
  g_o3_d2r = 0.0;
  g_o3_rr = 8.0;
  g_o3_sh = 0.0;
  g_o3_rs = 0.0;
  g_o3_ls = 0.0;
  g_o3_am = 0.0;
  g_o4_wav = 0.0;
  g_o4_crs = 4.0;
  g_o4_fin = 0.0;
  g_o4_det = 0.0;
  g_o4_fix = 0.0;
  g_o4_fhz = 0.5;
  g_o4_lvl = 0.0;
  g_o4_vel = 0.0;
  g_o4_ar = 31.0;
  g_o4_d1r = 0.0;
  g_o4_d1l = 15.0;
  g_o4_d2r = 0.0;
  g_o4_rr = 8.0;
  g_o4_sh = 0.0;
  g_o4_rs = 0.0;
  g_o4_ls = 0.0;
  g_o4_am = 0.0;
  g_alg = 0.0;
  g_fb = 0.0;
  g_fbdirty = 0.0;
  g_rvb = 0.0;
  g_lf_wav = 2.0;
  g_lf_spd = 35.0;
  g_lf_dly = 0.0;
  g_lf_syn = 0.0;
  g_lf_pmd = 0.0;
  g_lf_amd = 0.0;
  g_lf_pms = 3.0;
  g_lf_ams = 0.0;
  g_glide = 0.0;
  g_drift = 0.15;
  g_flt = 0.0;
  g_fcut = 1.0;
  g_fres = 0.0;
  g_fenv = 0.0;
  g_fkbd = 0.0;
  g_fvel = 0.0;
  g_fa = 0.0;
  g_fd = 0.4;
  g_fsu = 1.0;
  g_fr = 0.3;
  g_dac = 1.0;
  g_hq = 1.0;
  g_tune = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_wheel = 0.0;
  g_udet = 0.0;
  g_ugain = 1.0;
  g_spread = 0.2;
  g_vol = 1.0;
  g_voices = 8.0;
  g_cho = 0.0;
  g_chlvl = 1.0;
  g_tempo = 120.0;
  g_dlyon = 0.0;
  g_dlydiv = 4.0;
  g_dlyfb = 0.35;
  g_dlymix = 0.25;
  g_dlytone = 0.55;
  g_dlypp = 1.0;
  g_revon = 0.0;
  g_revsize = 0.45;
  g_revdamp = 0.5;
  g_revmix = 0.22;
  g_cwi = 0.0;
  g_cph = 0.0;
  g_cin = 0.0;
  g_cwa = 0.0;
  g_cwb = 0.0;
  g_chs = 0.0;
  g_dwi = 0.0;
  g_dtime = 24000.0;
  g_dlpl = 0.0;
  g_dlpr = 0.0;
  g_rwi = 0.0;
  g_awi = 0.0;
  g_rl0 = 0.0;
  g_rl1 = 0.0;
  g_rl2 = 0.0;
  g_rl3 = 0.0;
  g_alive = 0.0;
  g_scpos = 0.0;
  g_inited = 0.0;
  g_firp = 0.0;
  g_fqp = 0.0;
  g_lfph = 0.0;
  g_ldt = 0.0;
  g_anyg = 0.0;
  g_lsh = 0.0;
  g_dcxl = 0.0;
  g_dcyl = 0.0;
  g_dcxr = 0.0;
  g_dcyr = 0.0;
  g_dal = 0.0;
  g_dbl = 0.0;
  g_dar = 0.0;
  g_dbr = 0.0;
  std::fill(s_vs.begin(), s_vs.end(), 0.0);
  std::fill(s_rat.begin(), s_rat.end(), 0.0);
  std::fill(s_firl.begin(), s_firl.end(), 0.0);
  std::fill(s_firr.begin(), s_firr.end(), 0.0);
  std::fill(s_fqal.begin(), s_fqal.end(), 0.0);
  std::fill(s_fqar.begin(), s_fqar.end(), 0.0);
  std::fill(s_chb.begin(), s_chb.end(), 0.0);
  std::fill(s_dyl.begin(), s_dyl.end(), 0.0);
  std::fill(s_dyr.begin(), s_dyr.end(), 0.0);
  std::fill(s_rv0.begin(), s_rv0.end(), 0.0);
  std::fill(s_rv1.begin(), s_rv1.end(), 0.0);
  std::fill(s_rv2.begin(), s_rv2.end(), 0.0);
  std::fill(s_rv3.begin(), s_rv3.end(), 0.0);
  std::fill(s_apa.begin(), s_apa.end(), 0.0);
  std::fill(s_apb.begin(), s_apb.end(), 0.0);
}

const char* TX8Gen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int TX8Gen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void TX8Gen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_o1_wav = v; break; case 1: g_o1_crs = v; break; case 2: g_o1_fin = v; break; case 3: g_o1_det = v; break; case 4: g_o1_fix = v; break; case 5: g_o1_fhz = v; break; case 6: g_o1_lvl = v; break; case 7: g_o1_vel = v; break; case 8: g_o1_ar = v; break; case 9: g_o1_d1r = v; break; case 10: g_o1_d1l = v; break; case 11: g_o1_d2r = v; break; case 12: g_o1_rr = v; break; case 13: g_o1_sh = v; break; case 14: g_o1_rs = v; break; case 15: g_o1_ls = v; break; case 16: g_o1_am = v; break; case 17: g_o2_wav = v; break; case 18: g_o2_crs = v; break; case 19: g_o2_fin = v; break; case 20: g_o2_det = v; break; case 21: g_o2_fix = v; break; case 22: g_o2_fhz = v; break; case 23: g_o2_lvl = v; break; case 24: g_o2_vel = v; break; case 25: g_o2_ar = v; break; case 26: g_o2_d1r = v; break; case 27: g_o2_d1l = v; break; case 28: g_o2_d2r = v; break; case 29: g_o2_rr = v; break; case 30: g_o2_sh = v; break; case 31: g_o2_rs = v; break; case 32: g_o2_ls = v; break; case 33: g_o2_am = v; break; case 34: g_o3_wav = v; break; case 35: g_o3_crs = v; break; case 36: g_o3_fin = v; break; case 37: g_o3_det = v; break; case 38: g_o3_fix = v; break; case 39: g_o3_fhz = v; break; case 40: g_o3_lvl = v; break; case 41: g_o3_vel = v; break; case 42: g_o3_ar = v; break; case 43: g_o3_d1r = v; break; case 44: g_o3_d1l = v; break; case 45: g_o3_d2r = v; break; case 46: g_o3_rr = v; break; case 47: g_o3_sh = v; break; case 48: g_o3_rs = v; break; case 49: g_o3_ls = v; break; case 50: g_o3_am = v; break; case 51: g_o4_wav = v; break; case 52: g_o4_crs = v; break; case 53: g_o4_fin = v; break; case 54: g_o4_det = v; break; case 55: g_o4_fix = v; break; case 56: g_o4_fhz = v; break; case 57: g_o4_lvl = v; break; case 58: g_o4_vel = v; break; case 59: g_o4_ar = v; break; case 60: g_o4_d1r = v; break; case 61: g_o4_d1l = v; break; case 62: g_o4_d2r = v; break; case 63: g_o4_rr = v; break; case 64: g_o4_sh = v; break; case 65: g_o4_rs = v; break; case 66: g_o4_ls = v; break; case 67: g_o4_am = v; break; case 68: g_alg = v; break; case 69: g_fb = v; break; case 70: g_fbdirty = v; break; case 71: g_rvb = v; break; case 72: g_lf_wav = v; break; case 73: g_lf_spd = v; break; case 74: g_lf_dly = v; break; case 75: g_lf_syn = v; break; case 76: g_lf_pmd = v; break; case 77: g_lf_amd = v; break; case 78: g_lf_pms = v; break; case 79: g_lf_ams = v; break; case 80: g_glide = v; break; case 81: g_drift = v; break; case 82: g_flt = v; break; case 83: g_fcut = v; break; case 84: g_fres = v; break; case 85: g_fenv = v; break; case 86: g_fkbd = v; break; case 87: g_fvel = v; break; case 88: g_fa = v; break; case 89: g_fd = v; break; case 90: g_fsu = v; break; case 91: g_fr = v; break; case 92: g_dac = v; break; case 93: g_hq = v; break; case 94: g_tune = v; break; case 95: g_bend = v; break; case 96: g_bendv = v; break; case 97: g_wheel = v; break; case 98: g_udet = v; break; case 99: g_ugain = v; break; case 100: g_spread = v; break; case 101: g_vol = v; break; case 102: g_voices = v; break; case 103: g_cho = v; break; case 104: g_chlvl = v; break; case 105: g_tempo = v; break; case 106: g_dlyon = v; break; case 107: g_dlydiv = v; break; case 108: g_dlyfb = v; break; case 109: g_dlymix = v; break; case 110: g_dlytone = v; break; case 111: g_dlypp = v; break; case 112: g_revon = v; break; case 113: g_revsize = v; break; case 114: g_revdamp = v; break; case 115: g_revmix = v; break; default: break; }
}
double TX8Gen::getIndex(int i) const { switch (i) { case 0: return g_o1_wav; case 1: return g_o1_crs; case 2: return g_o1_fin; case 3: return g_o1_det; case 4: return g_o1_fix; case 5: return g_o1_fhz; case 6: return g_o1_lvl; case 7: return g_o1_vel; case 8: return g_o1_ar; case 9: return g_o1_d1r; case 10: return g_o1_d1l; case 11: return g_o1_d2r; case 12: return g_o1_rr; case 13: return g_o1_sh; case 14: return g_o1_rs; case 15: return g_o1_ls; case 16: return g_o1_am; case 17: return g_o2_wav; case 18: return g_o2_crs; case 19: return g_o2_fin; case 20: return g_o2_det; case 21: return g_o2_fix; case 22: return g_o2_fhz; case 23: return g_o2_lvl; case 24: return g_o2_vel; case 25: return g_o2_ar; case 26: return g_o2_d1r; case 27: return g_o2_d1l; case 28: return g_o2_d2r; case 29: return g_o2_rr; case 30: return g_o2_sh; case 31: return g_o2_rs; case 32: return g_o2_ls; case 33: return g_o2_am; case 34: return g_o3_wav; case 35: return g_o3_crs; case 36: return g_o3_fin; case 37: return g_o3_det; case 38: return g_o3_fix; case 39: return g_o3_fhz; case 40: return g_o3_lvl; case 41: return g_o3_vel; case 42: return g_o3_ar; case 43: return g_o3_d1r; case 44: return g_o3_d1l; case 45: return g_o3_d2r; case 46: return g_o3_rr; case 47: return g_o3_sh; case 48: return g_o3_rs; case 49: return g_o3_ls; case 50: return g_o3_am; case 51: return g_o4_wav; case 52: return g_o4_crs; case 53: return g_o4_fin; case 54: return g_o4_det; case 55: return g_o4_fix; case 56: return g_o4_fhz; case 57: return g_o4_lvl; case 58: return g_o4_vel; case 59: return g_o4_ar; case 60: return g_o4_d1r; case 61: return g_o4_d1l; case 62: return g_o4_d2r; case 63: return g_o4_rr; case 64: return g_o4_sh; case 65: return g_o4_rs; case 66: return g_o4_ls; case 67: return g_o4_am; case 68: return g_alg; case 69: return g_fb; case 70: return g_fbdirty; case 71: return g_rvb; case 72: return g_lf_wav; case 73: return g_lf_spd; case 74: return g_lf_dly; case 75: return g_lf_syn; case 76: return g_lf_pmd; case 77: return g_lf_amd; case 78: return g_lf_pms; case 79: return g_lf_ams; case 80: return g_glide; case 81: return g_drift; case 82: return g_flt; case 83: return g_fcut; case 84: return g_fres; case 85: return g_fenv; case 86: return g_fkbd; case 87: return g_fvel; case 88: return g_fa; case 89: return g_fd; case 90: return g_fsu; case 91: return g_fr; case 92: return g_dac; case 93: return g_hq; case 94: return g_tune; case 95: return g_bend; case 96: return g_bendv; case 97: return g_wheel; case 98: return g_udet; case 99: return g_ugain; case 100: return g_spread; case 101: return g_vol; case 102: return g_voices; case 103: return g_cho; case 104: return g_chlvl; case 105: return g_tempo; case 106: return g_dlyon; case 107: return g_dlydiv; case 108: return g_dlyfb; case 109: return g_dlymix; case 110: return g_dlytone; case 111: return g_dlypp; case 112: return g_revon; case 113: return g_revsize; case 114: return g_revdamp; case 115: return g_revmix; default: return 0; } }
bool TX8Gen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool TX8Gen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  return false;
}
GxBuf* TX8Gen::data(const char* name)
{
  if (!std::strcmp(name, "vs")) return &b_vs;
  if (!std::strcmp(name, "rat")) return &b_rat;
  if (!std::strcmp(name, "firl")) return &b_firl;
  if (!std::strcmp(name, "firr")) return &b_firr;
  if (!std::strcmp(name, "fqal")) return &b_fqal;
  if (!std::strcmp(name, "fqar")) return &b_fqar;
  if (!std::strcmp(name, "chb")) return &b_chb;
  if (!std::strcmp(name, "dyl")) return &b_dyl;
  if (!std::strcmp(name, "dyr")) return &b_dyr;
  if (!std::strcmp(name, "rv0")) return &b_rv0;
  if (!std::strcmp(name, "rv1")) return &b_rv1;
  if (!std::strcmp(name, "rv2")) return &b_rv2;
  if (!std::strcmp(name, "rv3")) return &b_rv3;
  if (!std::strcmp(name, "apa")) return &b_apa;
  if (!std::strcmp(name, "apb")) return &b_apb;
  return nullptr;
}

void TX8Gen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_osn = 0, v_fos = 0, v_q = 0, v_nv = 0, v_gany = 0, v_newn = 0, v_k = 0, v_vb = 0, v_tb = 0, v_gk = 0, v_tk = 0, v_lk = 0, v_p_ldt = 0, v_p_lph = 0, v_p_lsh = 0, v_lnew = 0, v_lwr = 0, v_rnd = 0, v_lfov = 0, v_dlyv = 0, v_lhold = 0, v_lfade = 0, v_lamt = 0, v_lfsig = 0, v_pmc = 0, v_amdb = 0, v_amg = 0, v_pmf = 0, v_al0 = 0, v_m3_4 = 0, v_m2_3 = 0, v_m2_4 = 0, v_m1_2 = 0, v_m1_3 = 0, v_m1_4 = 0, v_c1 = 0, v_c2 = 0, v_c3 = 0, v_c4 = 0, v_ncar = 0, v_cgain = 0, v_lvlg1 = 0, v_rt1 = 0, v_lvlg2 = 0, v_rt2 = 0, v_lvlg3 = 0, v_rt3 = 0, v_lvlg4 = 0, v_rt4 = 0, v_mk = 0, v_fbk = 0, v_rvthr = 0, v_rvsl = 0, v_fq0 = 0, v_ml0 = 0, v_mr0 = 0, v_ml1 = 0, v_mr1 = 0, v_ml2 = 0, v_mr2 = 0, v_ml3 = 0, v_mr3 = 0, v_nact = 0, v_vnote = 0, v_vvel = 0, v_vgate = 0, v_vtrig = 0, v_ltr0 = 0, v_gon0 = 0, v_lsum = 0, v_pv0 = 0, v_gon1 = 0, v_gv1 = 0, v_lsum1 = 0, v_act = 0, v_cenv = 0, v_ev1 = 0, v_ev2 = 0, v_ev3 = 0, v_ev4 = 0, v_cpn = 0, v_cun = 0, v_vtg = 0, v_vpit = 0, v_vvl = 0, v_gsec = 0, v_gstp = 0, v_dr0 = 0, v_poff0 = 0, v_gvv = 0, v_ptot = 0, v_fbase = 0, v_a1 = 0, v_a2 = 0, v_a3 = 0, v_a4 = 0, v_fo1 = 0, v_fo2 = 0, v_fo3 = 0, v_fo4 = 0, v_dt1 = 0, v_dt2 = 0, v_dt3 = 0, v_dt4 = 0, v_st_1 = 0, v_lv_1 = 0, v_rsh_1 = 0, v_ka_1 = 0, v_dr1_1 = 0, v_dr2_1 = 0, v_drr_1 = 0, v_tdb_1 = 0, v_tgt_1 = 0, v_shp_1 = 0, v_lsa_1 = 0, v_st_2 = 0, v_lv_2 = 0, v_rsh_2 = 0, v_ka_2 = 0, v_dr1_2 = 0, v_dr2_2 = 0, v_drr_2 = 0, v_tdb_2 = 0, v_tgt_2 = 0, v_shp_2 = 0, v_lsa_2 = 0, v_st_3 = 0, v_lv_3 = 0, v_rsh_3 = 0, v_ka_3 = 0, v_dr1_3 = 0, v_dr2_3 = 0, v_drr_3 = 0, v_tdb_3 = 0, v_tgt_3 = 0, v_shp_3 = 0, v_lsa_3 = 0, v_st_4 = 0, v_lv_4 = 0, v_rsh_4 = 0, v_ka_4 = 0, v_dr1_4 = 0, v_dr2_4 = 0, v_drr_4 = 0, v_tdb_4 = 0, v_tgt_4 = 0, v_shp_4 = 0, v_lsa_4 = 0, v_fes0 = 0, v_fev0 = 0, v_xd = 0, v_xr = 0, v_fcx = 0, v_ftg = 0, v_fa1 = 0, v_fa2 = 0, v_fa3 = 0, v_amp = 0, v_pnv = 0, v_gl = 0, v_gr = 0, v_p1 = 0, v_p2 = 0, v_p3 = 0, v_p4 = 0, v_y1 = 0, v_y2 = 0, v_z0 = 0, v_z1 = 0, v_z2 = 0, v_z3 = 0, v_ya = 0, v_yb = 0, v_yc = 0, v_yd = 0, v_os = 0, v_fbs = 0, v_u4 = 0, v_u3 = 0, v_u2 = 0, v_u1 = 0, v_xo = 0, v_v3 = 0, v_v1 = 0, v_v2 = 0, v_w3 = 0, v_w1 = 0, v_w2 = 0, v_yf = 0, v_mb = 0, v_qa = 0, v_qs = 0, v_hl0 = 0, v_hr0 = 0, v_qs2 = 0, v_hl1 = 0, v_hr1 = 0, v_s0l = 0, v_s0r = 0, v_s1l = 0, v_s1r = 0, v_pa = 0, v_start = 0, v_sql = 0, v_sqr = 0, v_hg = 0, v_ha1 = 0, v_ha2 = 0, v_ha3 = 0, v_hv3 = 0, v_hv1 = 0, v_hv2 = 0, v_hw3 = 0, v_hw1 = 0, v_hw2 = 0, v_dith = 0, v_eql = 0, v_stl = 0, v_eqr = 0, v_str2 = 0, v_dql = 0, v_dqr = 0, v_dcc = 0, v_qal = 0, v_qbl = 0, v_qar = 0, v_qbr = 0, v_x_cwi = 0, v_x_cph = 0, v_x_cin = 0, v_x_cwa = 0, v_x_cwb = 0, v_x_chs = 0, v_x_dwi = 0, v_x_dtime = 0, v_x_dlpl = 0, v_x_dlpr = 0, v_x_rwi = 0, v_x_awi = 0, v_x_rl0 = 0, v_x_rl1 = 0, v_x_rl2 = 0, v_x_rl3 = 0, v_fxl = 0, v_fxr = 0, v_cic = 0, v_cxi = 0, v_hz = 0, v_cw = 0, v_crt = 0, v_clo = 0, v_chi = 0, v_cp = 0, v_ta = 0, v_tb2 = 0, v_dla = 0, v_dlb = 0, v_crl = 0, v_ci0 = 0, v_cf0 = 0, v_cwl = 0, v_crr = 0, v_ci1 = 0, v_cf1 = 0, v_cwr = 0, v_coc = 0, v_cmx = 0, v_dbeats = 0, v_dtgt = 0, v_dtm2 = 0, v_dw = 0, v_drd = 0, v_di0 = 0, v_df0 = 0, v_di1 = 0, v_dol2 = 0, v_dor2 = 0, v_dtc = 0, v_dfb = 0, v_din = 0, v_wdl = 0, v_wdr = 0, v_rsc = 0, v_rin = 0, v_aw = 0, v_la = 0, v_va = 0, v_yra = 0, v_lbb = 0, v_vb2 = 0, v_yrb = 0, v_rw = 0, v_n0 = 0, v_n1 = 0, v_n2 = 0, v_n3 = 0, v_q0 = 0, v_qq1 = 0, v_qq2 = 0, v_q3 = 0, v_rdc = 0, v_rtime = 0, v_g0 = 0, v_gr1 = 0, v_gr2 = 0, v_g3 = 0, v_hs = 0, v_rdry = 0, v_p_sc = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_osn = (((((g_hq) > ((0.5))) ? 1.0 : 0.0)) ? ((4.0)) : ((2.0)));
v_fos = (v_fs * v_osn);
if ((((g_inited) < ((0.5))) ? 1.0 : 0.0)) {
for (v_q = (0.0); (((v_q) < ((8.0))) ? 1.0 : 0.0); v_q += (1.0)) {
gx_poke(b_vs, (4.0), ((v_q * (28.0)) + (20.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (28.0)) + (21.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (28.0)) + (22.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (28.0)) + (23.0)), (0.0));
gx_poke(b_vs, (4.0), ((v_q * (28.0)) + (8.0)), (0.0));
}
gx_poke(b_rat, (0.50000000000000000), (0.0), (0.0));
gx_poke(b_rat, (0.70710678118654757), (1.0), (0.0));
gx_poke(b_rat, (0.78539816339744828), (2.0), (0.0));
gx_poke(b_rat, (0.86602540378443860), (3.0), (0.0));
gx_poke(b_rat, (1.0000000000000000), (4.0), (0.0));
gx_poke(b_rat, (1.4142135623730951), (5.0), (0.0));
gx_poke(b_rat, (1.5707963267948966), (6.0), (0.0));
gx_poke(b_rat, (1.7320508075688772), (7.0), (0.0));
gx_poke(b_rat, (2.0000000000000000), (8.0), (0.0));
gx_poke(b_rat, (2.8284271247461903), (9.0), (0.0));
gx_poke(b_rat, (3.0000000000000000), (10.0), (0.0));
gx_poke(b_rat, (3.1415926535897931), (11.0), (0.0));
gx_poke(b_rat, (3.4641016151377544), (12.0), (0.0));
gx_poke(b_rat, (4.0000000000000000), (13.0), (0.0));
gx_poke(b_rat, (4.2426406871192857), (14.0), (0.0));
gx_poke(b_rat, (4.7123889803846897), (15.0), (0.0));
gx_poke(b_rat, (5.0000000000000000), (16.0), (0.0));
gx_poke(b_rat, (5.1961524227066320), (17.0), (0.0));
gx_poke(b_rat, (5.6568542494923806), (18.0), (0.0));
gx_poke(b_rat, (6.0000000000000000), (19.0), (0.0));
gx_poke(b_rat, (6.2831853071795862), (20.0), (0.0));
gx_poke(b_rat, (6.9282032302755088), (21.0), (0.0));
gx_poke(b_rat, (7.0000000000000000), (22.0), (0.0));
gx_poke(b_rat, (7.0710678118654755), (23.0), (0.0));
gx_poke(b_rat, (7.8539816339744828), (24.0), (0.0));
gx_poke(b_rat, (8.0000000000000000), (25.0), (0.0));
gx_poke(b_rat, (8.4852813742385713), (26.0), (0.0));
gx_poke(b_rat, (8.6602540378443855), (27.0), (0.0));
gx_poke(b_rat, (9.0000000000000000), (28.0), (0.0));
gx_poke(b_rat, (9.4247779607693793), (29.0), (0.0));
gx_poke(b_rat, (9.8994949366116654), (30.0), (0.0));
gx_poke(b_rat, (10.000000000000000), (31.0), (0.0));
gx_poke(b_rat, (10.392304845413264), (32.0), (0.0));
gx_poke(b_rat, (10.995574287564276), (33.0), (0.0));
gx_poke(b_rat, (11.000000000000000), (34.0), (0.0));
gx_poke(b_rat, (11.313708498984761), (35.0), (0.0));
gx_poke(b_rat, (12.000000000000000), (36.0), (0.0));
gx_poke(b_rat, (12.124355652982141), (37.0), (0.0));
gx_poke(b_rat, (12.566370614359172), (38.0), (0.0));
gx_poke(b_rat, (12.727922061357857), (39.0), (0.0));
gx_poke(b_rat, (13.000000000000000), (40.0), (0.0));
gx_poke(b_rat, (13.856406460551018), (41.0), (0.0));
gx_poke(b_rat, (14.000000000000000), (42.0), (0.0));
gx_poke(b_rat, (14.137166941154069), (43.0), (0.0));
gx_poke(b_rat, (14.142135623730951), (44.0), (0.0));
gx_poke(b_rat, (15.000000000000000), (45.0), (0.0));
gx_poke(b_rat, (15.556349186104047), (46.0), (0.0));
gx_poke(b_rat, (15.588457268119894), (47.0), (0.0));
gx_poke(b_rat, (15.707963267948966), (48.0), (0.0));
gx_poke(b_rat, (16.970562748477143), (49.0), (0.0));
gx_poke(b_rat, (17.278759594743860), (50.0), (0.0));
gx_poke(b_rat, (17.320508075688771), (51.0), (0.0));
gx_poke(b_rat, (18.384776310850238), (52.0), (0.0));
gx_poke(b_rat, (18.849555921538759), (53.0), (0.0));
gx_poke(b_rat, (19.052558883257650), (54.0), (0.0));
gx_poke(b_rat, (19.798989873223331), (55.0), (0.0));
gx_poke(b_rat, (20.420352248333657), (56.0), (0.0));
gx_poke(b_rat, (20.784609690826528), (57.0), (0.0));
gx_poke(b_rat, (21.213203435596427), (58.0), (0.0));
gx_poke(b_rat, (21.991148575128552), (59.0), (0.0));
gx_poke(b_rat, (22.516660498395403), (60.0), (0.0));
gx_poke(b_rat, (23.561944901923447), (61.0), (0.0));
gx_poke(b_rat, (24.248711305964282), (62.0), (0.0));
gx_poke(b_rat, (25.980762113533157), (63.0), (0.0));
g_inited = (1.0);
}
v_nv = gx_clamp(std::floor((g_voices + (0.5))), (1.0), (8.0));
v_gany = (0.0);
v_newn = (0.0);
for (v_k = (0.0); (((v_k) < ((8.0))) ? 1.0 : 0.0); v_k += (1.0)) {
v_vb = (v_k * (28.0));
v_tb = (v_k * (5.0));
v_gk = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_tk = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_lk = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
if ((((v_k) < (v_nv)) ? 1.0 : 0.0)) {
v_gany = (v_gany + ((((((v_gk) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)))));
v_newn = (v_newn + ((((((v_tk) != (v_lk)) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)))));
}
}
v_p_ldt = g_ldt;
v_p_lph = g_lfph;
v_p_lsh = g_lsh;
if (((((((v_gany) > ((0.5))) ? 1.0 : 0.0)) && ((((g_anyg) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_ldt = (0.0);
}
if (((((((v_newn) > ((0.5))) ? 1.0 : 0.0)) && ((((g_lf_syn) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_p_lph = (0.0);
}
g_anyg = (((((v_gany) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_p_ldt = (v_p_ldt + ((1.0) / v_fs));
v_lnew = (v_p_lph + (((0.05) * std::pow((2.0), (g_lf_spd / (9.9)))) / v_fs));
v_lwr = (((((v_lnew) >= ((1.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_p_lph = (v_lnew - std::floor(v_lnew));
v_rnd = noise_();
v_p_lsh = (((((v_lwr) > ((0.5))) ? 1.0 : 0.0)) ? (v_rnd) : (v_p_lsh));
v_lfov = (((((g_lf_wav) < ((0.5))) ? 1.0 : 0.0)) ? ((((2.0) * v_p_lph) - (1.0))) : (((((((g_lf_wav) < ((1.5))) ? 1.0 : 0.0)) ? (((((((v_p_lph) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))) : (((((((g_lf_wav) < ((2.5))) ? 1.0 : 0.0)) ? (f_tri(v_p_lph)) : (v_p_lsh))))))));
v_dlyv = (g_lf_dly / (99.0));
v_lhold = (((3.0) * v_dlyv) * v_dlyv);
v_lfade = ((0.05) + ((1.95) * v_dlyv));
v_lamt = (((((g_lf_dly) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (gx_clamp((((v_p_ldt - v_lhold)) / v_lfade), (0.0), (1.0))));
v_lfsig = (v_lfov * v_lamt);
g_lfph = v_p_lph;
g_ldt = gx_min(v_p_ldt, (100.0));
g_lsh = v_p_lsh;
v_pmc = ((gx_clamp(((g_lf_pmd / (99.0)) + g_wheel), (0.0), (1.0)) * f_selv(g_lf_pms, (0.0), (6.0), (12.0), (25.0), (50.0), (100.0), (400.0), (700.0))) * v_lfsig);
v_amdb = ((g_lf_amd / (99.0)) * ((((((g_lf_ams) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_lf_ams) < ((1.5))) ? 1.0 : 0.0)) ? ((4.0)) : (((((((g_lf_ams) < ((2.5))) ? 1.0 : 0.0)) ? ((10.0)) : ((24.0)))))))))));
v_amg = std::pow((10.0), ((0.0) - ((v_amdb * (((0.5) + (((0.5) * v_lfov) * v_lamt)))) / (20.0))));
v_pmf = std::pow((2.0), (v_pmc / (1200.0)));
v_al0 = std::floor((g_alg + (0.5)));
v_m3_4 = f_selv(v_al0, (1.0), (0.0), (0.0), (1.0), (1.0), (1.0), (1.0), (0.0));
v_m2_3 = f_selv(v_al0, (1.0), (1.0), (1.0), (0.0), (0.0), (0.0), (0.0), (0.0));
v_m2_4 = f_selv(v_al0, (0.0), (1.0), (0.0), (0.0), (0.0), (1.0), (0.0), (0.0));
v_m1_2 = f_selv(v_al0, (1.0), (1.0), (1.0), (1.0), (1.0), (0.0), (0.0), (0.0));
v_m1_3 = f_selv(v_al0, (0.0), (0.0), (0.0), (1.0), (0.0), (0.0), (0.0), (0.0));
v_m1_4 = f_selv(v_al0, (0.0), (0.0), (1.0), (0.0), (0.0), (1.0), (0.0), (0.0));
v_c1 = f_selv(v_al0, (1.0), (1.0), (1.0), (1.0), (1.0), (1.0), (1.0), (1.0));
v_c2 = f_selv(v_al0, (0.0), (0.0), (0.0), (0.0), (0.0), (1.0), (1.0), (1.0));
v_c3 = f_selv(v_al0, (0.0), (0.0), (0.0), (0.0), (1.0), (1.0), (1.0), (1.0));
v_c4 = f_selv(v_al0, (0.0), (0.0), (0.0), (0.0), (0.0), (0.0), (0.0), (1.0));
v_ncar = (((v_c1 + v_c2) + v_c3) + v_c4);
v_cgain = ((1.0) / std::sqrt(v_ncar));
v_lvlg1 = (((((g_o1_lvl) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (std::pow((10.0), ((0.0) - (((((99.0) - g_o1_lvl)) * (0.75)) / (20.0))))));
v_rt1 = gx_peek(b_rat, gx_clamp(std::floor((g_o1_crs + (0.5))), (0.0), (63.0)), (0.0));
v_lvlg2 = (((((g_o2_lvl) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (std::pow((10.0), ((0.0) - (((((99.0) - g_o2_lvl)) * (0.75)) / (20.0))))));
v_rt2 = gx_peek(b_rat, gx_clamp(std::floor((g_o2_crs + (0.5))), (0.0), (63.0)), (0.0));
v_lvlg3 = (((((g_o3_lvl) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (std::pow((10.0), ((0.0) - (((((99.0) - g_o3_lvl)) * (0.75)) / (20.0))))));
v_rt3 = gx_peek(b_rat, gx_clamp(std::floor((g_o3_crs + (0.5))), (0.0), (63.0)), (0.0));
v_lvlg4 = (((((g_o4_lvl) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (std::pow((10.0), ((0.0) - (((((99.0) - g_o4_lvl)) * (0.75)) / (20.0))))));
v_rt4 = gx_peek(b_rat, gx_clamp(std::floor((g_o4_crs + (0.5))), (0.0), (63.0)), (0.0));
v_mk = (1.9098593171027440);
v_fbk = (((((g_fb) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : ((((0.25464790894703254) * std::pow((2.0), (((g_fb - (7.0))) * (0.85)))) * ((((((g_fbdirty) > ((0.5))) ? 1.0 : 0.0)) ? ((2.3)) : ((1.0)))))));
v_rvthr = (0.10000000000000001);
v_rvsl = (((1.5) * std::pow((2.0), (g_rvb - (1.0)))) / v_fs);
v_fq0 = ((2.0) - ((1.96) * g_fres));
v_ml0 = (0.0);
v_mr0 = (0.0);
v_ml1 = (0.0);
v_mr1 = (0.0);
v_ml2 = (0.0);
v_mr2 = (0.0);
v_ml3 = (0.0);
v_mr3 = (0.0);
v_nact = (0.0);
for (v_k = (0.0); (((v_k) < ((8.0))) ? 1.0 : 0.0); v_k += (1.0)) {
v_vb = (v_k * (28.0));
v_tb = (v_k * (5.0));
v_vnote = gx_peek(b_vtab, v_tb, (0.0));
v_vvel = gx_peek(b_vtab, (v_tb + (1.0)), (0.0));
v_vgate = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_vtrig = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_ltr0 = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
v_gon0 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_lsum = (((gx_peek(b_vs, (v_vb + (16.0)), (0.0)) + gx_peek(b_vs, (v_vb + (17.0)), (0.0))) + gx_peek(b_vs, (v_vb + (18.0)), (0.0))) + gx_peek(b_vs, (v_vb + (19.0)), (0.0)));
if ((((v_k) < (v_nv)) ? 1.0 : 0.0)) {
if ((((v_vtrig) != (v_ltr0)) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vtrig, (v_vb + (1.0)), (0.0));
gx_poke(b_vs, v_vvel, (v_vb + (4.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
v_pv0 = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
if (((((((g_glide) <= ((0.0))) ? 1.0 : 0.0)) || ((((v_pv0) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (3.0)), (0.0));
}
if ((((v_lsum) < ((0.0001))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (12.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (13.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (14.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (15.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (10.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (11.0)), (0.0));
}
gx_poke(b_vs, (0.0), (v_vb + (20.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (21.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (22.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (23.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (8.0)), (0.0));
gx_poke(b_vs, (noise_() * (9.0)), (v_vb + (6.0)), (0.0));
} else if (((((((v_vgate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (20.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (21.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (22.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (23.0)), (0.0));
gx_poke(b_vs, (3.0), (v_vb + (8.0)), (0.0));
} else if (((((((v_vgate) > ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
}
}
v_gon1 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_gv1 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_lsum1 = (((gx_peek(b_vs, (v_vb + (16.0)), (0.0)) + gx_peek(b_vs, (v_vb + (17.0)), (0.0))) + gx_peek(b_vs, (v_vb + (18.0)), (0.0))) + gx_peek(b_vs, (v_vb + (19.0)), (0.0)));
v_act = (((((((((v_gon1) > ((0.5))) ? 1.0 : 0.0)) || ((((v_lsum1) > ((0.0000001))) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? ((1.0)) : ((0.0)));
v_cenv = (0.0);
v_ev1 = (0.0);
v_ev2 = (0.0);
v_ev3 = (0.0);
v_ev4 = (0.0);
if ((((v_act) > ((0.5))) ? 1.0 : 0.0)) {
v_nact = (v_nact + (1.0));
v_cpn = f_selv(v_k, (0.0), (0.5), (-(0.5)), (0.25), (-(0.25)), (0.75), (-(0.75)), (0.1));
v_cun = f_selv(v_k, (-(1.0)), (1.0), (-(0.5)), (0.5), (-(0.25)), (0.25), (-(0.75)), (0.75));
v_vtg = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
v_vpit = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
v_vvl = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_gsec = (((2.0) * g_glide) * g_glide);
v_gstp = ((12.0) / ((gx_max(v_gsec, (0.0005)) * v_fs)));
v_vpit = (((((v_gsec) <= ((0.0005))) ? 1.0 : 0.0)) ? (v_vtg) : (((((((std::fabs((v_vtg - v_vpit))) <= (v_gstp)) ? 1.0 : 0.0)) ? (v_vtg) : ((v_vpit + ((((((v_vtg) > (v_vpit)) ? 1.0 : 0.0)) ? (v_gstp) : (((0.0) - v_gstp))))))))));
gx_poke(b_vs, v_vpit, (v_vb + (3.0)), (0.0));
v_dr0 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
v_dr0 = ((v_dr0 + (noise_() * std::sqrt(((2.0) / (((3.0) * v_fs)))))) - (v_dr0 / (((3.0) * v_fs))));
gx_poke(b_vs, v_dr0, (v_vb + (5.0)), (0.0));
v_poff0 = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_gvv = (v_gv1 + (((((((((v_gon1) > ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)))) - v_gv1)) * (((1.0) - std::exp(((-(1.0)) / (((0.0015) * v_fs))))))));
gx_poke(b_vs, v_gvv, (v_vb + (9.0)), (0.0));
v_ptot = ((((v_vpit + g_tune) + (g_bend * g_bendv)) + (g_drift * (((v_dr0 * (0.06)) + (v_poff0 * (0.01)))))) + (((g_udet * g_udet) * (0.4)) * v_cun));
v_fbase = (((440.0) * std::pow((2.0), (((v_ptot - (69.0))) / (12.0)))) * v_pmf);
v_a1 = (0.0);
v_a2 = (0.0);
v_a3 = (0.0);
v_a4 = (0.0);
v_fo1 = (0.0);
v_fo2 = (0.0);
v_fo3 = (0.0);
v_fo4 = (0.0);
v_dt1 = (0.0);
v_dt2 = (0.0);
v_dt3 = (0.0);
v_dt4 = (0.0);
v_st_1 = gx_peek(b_vs, (v_vb + (23.0)), (0.0));
v_lv_1 = gx_peek(b_vs, (v_vb + (19.0)), (0.0));
v_rsh_1 = ((g_o4_rs * gx_max((0.0), (v_vpit - (36.0)))) / (16.0));
v_ka_1 = ((2.233) / ((gx_max(((15.0) * std::pow((2.0), (((((1.0) - g_o4_ar) - v_rsh_1)) / (2.3)))), (0.001)) * v_fs)));
v_dr1_1 = (((((g_o4_d1r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o4_d1r) - v_rsh_1)) / (2.4)))), (0.003)) * v_fs)))));
v_dr2_1 = (((((g_o4_d2r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o4_d2r) - v_rsh_1)) / (2.4)))), (0.003)) * v_fs)))));
v_drr_1 = ((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - ((((2.0) * g_o4_rr) + (1.0)))) - v_rsh_1)) / (2.4)))), (0.003)) * v_fs)));
v_drr_1 = (((((((((g_rvb) > ((0.5))) ? 1.0 : 0.0)) && ((((v_lv_1) < (v_rvthr)) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? (gx_min(v_drr_1, v_rvsl)) : (v_drr_1));
v_tdb_1 = (((((g_o4_d1l) > ((14.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_o4_d1l) < ((0.5))) ? 1.0 : 0.0)) ? ((120.0)) : (((((15.0) - g_o4_d1l)) * (3.0)))))));
v_tgt_1 = std::pow((10.0), ((0.0) - (v_tdb_1 / (20.0))));
if ((((v_st_1) < ((0.5))) ? 1.0 : 0.0)) {
if ((((g_o4_ar) > ((0.5))) ? 1.0 : 0.0)) {
v_lv_1 = (v_lv_1 + ((((1.12) - v_lv_1)) * v_ka_1));
}
if ((((v_lv_1) >= ((1.0))) ? 1.0 : 0.0)) {
v_lv_1 = (1.0);
v_st_1 = (1.0);
}
} else if ((((v_st_1) < ((1.5))) ? 1.0 : 0.0)) {
v_lv_1 = (v_lv_1 * std::pow((10.0), ((0.0) - (v_dr1_1 / (20.0)))));
if ((((v_lv_1) <= (v_tgt_1)) ? 1.0 : 0.0)) {
v_lv_1 = v_tgt_1;
v_st_1 = (2.0);
}
} else if ((((v_st_1) < ((2.5))) ? 1.0 : 0.0)) {
v_lv_1 = (v_lv_1 * std::pow((10.0), ((0.0) - (v_dr2_1 / (20.0)))));
if ((((v_lv_1) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_1 = (0.0);
}
} else if ((((v_st_1) < ((3.5))) ? 1.0 : 0.0)) {
v_lv_1 = (v_lv_1 * std::pow((10.0), ((0.0) - (v_drr_1 / (20.0)))));
if ((((v_lv_1) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_1 = (0.0);
v_st_1 = (4.0);
}
}
gx_poke(b_vs, v_st_1, (v_vb + (23.0)), (0.0));
gx_poke(b_vs, v_lv_1, (v_vb + (19.0)), (0.0));
v_ev4 = v_lv_1;
v_shp_1 = (((((g_o4_sh) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_o4_sh) < ((1.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_o4_sh) < ((2.5))) ? 1.0 : 0.0)) ? ((0.25)) : ((0.125)))))))));
v_lsa_1 = ((g_o4_ls * (0.30303030303030304)) * gx_max((0.0), (((v_vpit - (48.0))) / (48.0))));
v_a4 = (((v_lvlg4 * ((((((v_shp_1) > ((0.99))) ? 1.0 : 0.0)) ? (v_lv_1) : (std::pow(gx_max(v_lv_1, (0.0000158)), v_shp_1))))) * std::pow((10.0), ((0.0) - ((((((g_o4_vel / (7.0)) * (30.0)) * (((1.0) - v_vvl))) + v_lsa_1)) / (20.0))))) * ((((((g_o4_am) > ((0.5))) ? 1.0 : 0.0)) ? (v_amg) : ((1.0)))));
v_fo4 = (((((g_o4_fix) > ((0.5))) ? 1.0 : 0.0)) ? ((std::pow((10000.0), g_o4_fhz) * v_pmf)) : ((((v_fbase * v_rt4) * (((1.0) + g_o4_fin))) * std::pow((2.0), ((g_o4_det * (1.6)) / (1200.0))))));
v_dt4 = gx_clamp((v_fo4 / v_fos), (0.0), (0.49));
v_st_2 = gx_peek(b_vs, (v_vb + (22.0)), (0.0));
v_lv_2 = gx_peek(b_vs, (v_vb + (18.0)), (0.0));
v_rsh_2 = ((g_o3_rs * gx_max((0.0), (v_vpit - (36.0)))) / (16.0));
v_ka_2 = ((2.233) / ((gx_max(((15.0) * std::pow((2.0), (((((1.0) - g_o3_ar) - v_rsh_2)) / (2.3)))), (0.001)) * v_fs)));
v_dr1_2 = (((((g_o3_d1r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o3_d1r) - v_rsh_2)) / (2.4)))), (0.003)) * v_fs)))));
v_dr2_2 = (((((g_o3_d2r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o3_d2r) - v_rsh_2)) / (2.4)))), (0.003)) * v_fs)))));
v_drr_2 = ((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - ((((2.0) * g_o3_rr) + (1.0)))) - v_rsh_2)) / (2.4)))), (0.003)) * v_fs)));
v_drr_2 = (((((((((g_rvb) > ((0.5))) ? 1.0 : 0.0)) && ((((v_lv_2) < (v_rvthr)) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? (gx_min(v_drr_2, v_rvsl)) : (v_drr_2));
v_tdb_2 = (((((g_o3_d1l) > ((14.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_o3_d1l) < ((0.5))) ? 1.0 : 0.0)) ? ((120.0)) : (((((15.0) - g_o3_d1l)) * (3.0)))))));
v_tgt_2 = std::pow((10.0), ((0.0) - (v_tdb_2 / (20.0))));
if ((((v_st_2) < ((0.5))) ? 1.0 : 0.0)) {
if ((((g_o3_ar) > ((0.5))) ? 1.0 : 0.0)) {
v_lv_2 = (v_lv_2 + ((((1.12) - v_lv_2)) * v_ka_2));
}
if ((((v_lv_2) >= ((1.0))) ? 1.0 : 0.0)) {
v_lv_2 = (1.0);
v_st_2 = (1.0);
}
} else if ((((v_st_2) < ((1.5))) ? 1.0 : 0.0)) {
v_lv_2 = (v_lv_2 * std::pow((10.0), ((0.0) - (v_dr1_2 / (20.0)))));
if ((((v_lv_2) <= (v_tgt_2)) ? 1.0 : 0.0)) {
v_lv_2 = v_tgt_2;
v_st_2 = (2.0);
}
} else if ((((v_st_2) < ((2.5))) ? 1.0 : 0.0)) {
v_lv_2 = (v_lv_2 * std::pow((10.0), ((0.0) - (v_dr2_2 / (20.0)))));
if ((((v_lv_2) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_2 = (0.0);
}
} else if ((((v_st_2) < ((3.5))) ? 1.0 : 0.0)) {
v_lv_2 = (v_lv_2 * std::pow((10.0), ((0.0) - (v_drr_2 / (20.0)))));
if ((((v_lv_2) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_2 = (0.0);
v_st_2 = (4.0);
}
}
gx_poke(b_vs, v_st_2, (v_vb + (22.0)), (0.0));
gx_poke(b_vs, v_lv_2, (v_vb + (18.0)), (0.0));
v_ev3 = v_lv_2;
v_shp_2 = (((((g_o3_sh) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_o3_sh) < ((1.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_o3_sh) < ((2.5))) ? 1.0 : 0.0)) ? ((0.25)) : ((0.125)))))))));
v_lsa_2 = ((g_o3_ls * (0.30303030303030304)) * gx_max((0.0), (((v_vpit - (48.0))) / (48.0))));
v_a3 = (((v_lvlg3 * ((((((v_shp_2) > ((0.99))) ? 1.0 : 0.0)) ? (v_lv_2) : (std::pow(gx_max(v_lv_2, (0.0000158)), v_shp_2))))) * std::pow((10.0), ((0.0) - ((((((g_o3_vel / (7.0)) * (30.0)) * (((1.0) - v_vvl))) + v_lsa_2)) / (20.0))))) * ((((((g_o3_am) > ((0.5))) ? 1.0 : 0.0)) ? (v_amg) : ((1.0)))));
v_fo3 = (((((g_o3_fix) > ((0.5))) ? 1.0 : 0.0)) ? ((std::pow((10000.0), g_o3_fhz) * v_pmf)) : ((((v_fbase * v_rt3) * (((1.0) + g_o3_fin))) * std::pow((2.0), ((g_o3_det * (1.6)) / (1200.0))))));
v_dt3 = gx_clamp((v_fo3 / v_fos), (0.0), (0.49));
v_st_3 = gx_peek(b_vs, (v_vb + (21.0)), (0.0));
v_lv_3 = gx_peek(b_vs, (v_vb + (17.0)), (0.0));
v_rsh_3 = ((g_o2_rs * gx_max((0.0), (v_vpit - (36.0)))) / (16.0));
v_ka_3 = ((2.233) / ((gx_max(((15.0) * std::pow((2.0), (((((1.0) - g_o2_ar) - v_rsh_3)) / (2.3)))), (0.001)) * v_fs)));
v_dr1_3 = (((((g_o2_d1r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o2_d1r) - v_rsh_3)) / (2.4)))), (0.003)) * v_fs)))));
v_dr2_3 = (((((g_o2_d2r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o2_d2r) - v_rsh_3)) / (2.4)))), (0.003)) * v_fs)))));
v_drr_3 = ((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - ((((2.0) * g_o2_rr) + (1.0)))) - v_rsh_3)) / (2.4)))), (0.003)) * v_fs)));
v_drr_3 = (((((((((g_rvb) > ((0.5))) ? 1.0 : 0.0)) && ((((v_lv_3) < (v_rvthr)) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? (gx_min(v_drr_3, v_rvsl)) : (v_drr_3));
v_tdb_3 = (((((g_o2_d1l) > ((14.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_o2_d1l) < ((0.5))) ? 1.0 : 0.0)) ? ((120.0)) : (((((15.0) - g_o2_d1l)) * (3.0)))))));
v_tgt_3 = std::pow((10.0), ((0.0) - (v_tdb_3 / (20.0))));
if ((((v_st_3) < ((0.5))) ? 1.0 : 0.0)) {
if ((((g_o2_ar) > ((0.5))) ? 1.0 : 0.0)) {
v_lv_3 = (v_lv_3 + ((((1.12) - v_lv_3)) * v_ka_3));
}
if ((((v_lv_3) >= ((1.0))) ? 1.0 : 0.0)) {
v_lv_3 = (1.0);
v_st_3 = (1.0);
}
} else if ((((v_st_3) < ((1.5))) ? 1.0 : 0.0)) {
v_lv_3 = (v_lv_3 * std::pow((10.0), ((0.0) - (v_dr1_3 / (20.0)))));
if ((((v_lv_3) <= (v_tgt_3)) ? 1.0 : 0.0)) {
v_lv_3 = v_tgt_3;
v_st_3 = (2.0);
}
} else if ((((v_st_3) < ((2.5))) ? 1.0 : 0.0)) {
v_lv_3 = (v_lv_3 * std::pow((10.0), ((0.0) - (v_dr2_3 / (20.0)))));
if ((((v_lv_3) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_3 = (0.0);
}
} else if ((((v_st_3) < ((3.5))) ? 1.0 : 0.0)) {
v_lv_3 = (v_lv_3 * std::pow((10.0), ((0.0) - (v_drr_3 / (20.0)))));
if ((((v_lv_3) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_3 = (0.0);
v_st_3 = (4.0);
}
}
gx_poke(b_vs, v_st_3, (v_vb + (21.0)), (0.0));
gx_poke(b_vs, v_lv_3, (v_vb + (17.0)), (0.0));
v_ev2 = v_lv_3;
v_shp_3 = (((((g_o2_sh) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_o2_sh) < ((1.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_o2_sh) < ((2.5))) ? 1.0 : 0.0)) ? ((0.25)) : ((0.125)))))))));
v_lsa_3 = ((g_o2_ls * (0.30303030303030304)) * gx_max((0.0), (((v_vpit - (48.0))) / (48.0))));
v_a2 = (((v_lvlg2 * ((((((v_shp_3) > ((0.99))) ? 1.0 : 0.0)) ? (v_lv_3) : (std::pow(gx_max(v_lv_3, (0.0000158)), v_shp_3))))) * std::pow((10.0), ((0.0) - ((((((g_o2_vel / (7.0)) * (30.0)) * (((1.0) - v_vvl))) + v_lsa_3)) / (20.0))))) * ((((((g_o2_am) > ((0.5))) ? 1.0 : 0.0)) ? (v_amg) : ((1.0)))));
v_fo2 = (((((g_o2_fix) > ((0.5))) ? 1.0 : 0.0)) ? ((std::pow((10000.0), g_o2_fhz) * v_pmf)) : ((((v_fbase * v_rt2) * (((1.0) + g_o2_fin))) * std::pow((2.0), ((g_o2_det * (1.6)) / (1200.0))))));
v_dt2 = gx_clamp((v_fo2 / v_fos), (0.0), (0.49));
v_st_4 = gx_peek(b_vs, (v_vb + (20.0)), (0.0));
v_lv_4 = gx_peek(b_vs, (v_vb + (16.0)), (0.0));
v_rsh_4 = ((g_o1_rs * gx_max((0.0), (v_vpit - (36.0)))) / (16.0));
v_ka_4 = ((2.233) / ((gx_max(((15.0) * std::pow((2.0), (((((1.0) - g_o1_ar) - v_rsh_4)) / (2.3)))), (0.001)) * v_fs)));
v_dr1_4 = (((((g_o1_d1r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o1_d1r) - v_rsh_4)) / (2.4)))), (0.003)) * v_fs)))));
v_dr2_4 = (((((g_o1_d2r) < ((0.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - g_o1_d2r) - v_rsh_4)) / (2.4)))), (0.003)) * v_fs)))));
v_drr_4 = ((96.0) / ((gx_max(((30.0) * std::pow((2.0), (((((1.0) - ((((2.0) * g_o1_rr) + (1.0)))) - v_rsh_4)) / (2.4)))), (0.003)) * v_fs)));
v_drr_4 = (((((((((g_rvb) > ((0.5))) ? 1.0 : 0.0)) && ((((v_lv_4) < (v_rvthr)) ? 1.0 : 0.0))) ? 1.0 : 0.0))) ? (gx_min(v_drr_4, v_rvsl)) : (v_drr_4));
v_tdb_4 = (((((g_o1_d1l) > ((14.5))) ? 1.0 : 0.0)) ? ((0.0)) : (((((((g_o1_d1l) < ((0.5))) ? 1.0 : 0.0)) ? ((120.0)) : (((((15.0) - g_o1_d1l)) * (3.0)))))));
v_tgt_4 = std::pow((10.0), ((0.0) - (v_tdb_4 / (20.0))));
if ((((v_st_4) < ((0.5))) ? 1.0 : 0.0)) {
if ((((g_o1_ar) > ((0.5))) ? 1.0 : 0.0)) {
v_lv_4 = (v_lv_4 + ((((1.12) - v_lv_4)) * v_ka_4));
}
if ((((v_lv_4) >= ((1.0))) ? 1.0 : 0.0)) {
v_lv_4 = (1.0);
v_st_4 = (1.0);
}
} else if ((((v_st_4) < ((1.5))) ? 1.0 : 0.0)) {
v_lv_4 = (v_lv_4 * std::pow((10.0), ((0.0) - (v_dr1_4 / (20.0)))));
if ((((v_lv_4) <= (v_tgt_4)) ? 1.0 : 0.0)) {
v_lv_4 = v_tgt_4;
v_st_4 = (2.0);
}
} else if ((((v_st_4) < ((2.5))) ? 1.0 : 0.0)) {
v_lv_4 = (v_lv_4 * std::pow((10.0), ((0.0) - (v_dr2_4 / (20.0)))));
if ((((v_lv_4) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_4 = (0.0);
}
} else if ((((v_st_4) < ((3.5))) ? 1.0 : 0.0)) {
v_lv_4 = (v_lv_4 * std::pow((10.0), ((0.0) - (v_drr_4 / (20.0)))));
if ((((v_lv_4) < ((0.0000158))) ? 1.0 : 0.0)) {
v_lv_4 = (0.0);
v_st_4 = (4.0);
}
}
gx_poke(b_vs, v_st_4, (v_vb + (20.0)), (0.0));
gx_poke(b_vs, v_lv_4, (v_vb + (16.0)), (0.0));
v_ev1 = v_lv_4;
v_shp_4 = (((((g_o1_sh) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_o1_sh) < ((1.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_o1_sh) < ((2.5))) ? 1.0 : 0.0)) ? ((0.25)) : ((0.125)))))))));
v_lsa_4 = ((g_o1_ls * (0.30303030303030304)) * gx_max((0.0), (((v_vpit - (48.0))) / (48.0))));
v_a1 = (((v_lvlg1 * ((((((v_shp_4) > ((0.99))) ? 1.0 : 0.0)) ? (v_lv_4) : (std::pow(gx_max(v_lv_4, (0.0000158)), v_shp_4))))) * std::pow((10.0), ((0.0) - ((((((g_o1_vel / (7.0)) * (30.0)) * (((1.0) - v_vvl))) + v_lsa_4)) / (20.0))))) * ((((((g_o1_am) > ((0.5))) ? 1.0 : 0.0)) ? (v_amg) : ((1.0)))));
v_fo1 = (((((g_o1_fix) > ((0.5))) ? 1.0 : 0.0)) ? ((std::pow((10000.0), g_o1_fhz) * v_pmf)) : ((((v_fbase * v_rt1) * (((1.0) + g_o1_fin))) * std::pow((2.0), ((g_o1_det * (1.6)) / (1200.0))))));
v_dt1 = gx_clamp((v_fo1 / v_fos), (0.0), (0.49));
v_cenv = gx_max(gx_max((v_c1 * v_ev1), (v_c2 * v_ev2)), gx_max((v_c3 * v_ev3), (v_c4 * v_ev4)));
v_fes0 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_fev0 = gx_peek(b_vs, (v_vb + (7.0)), (0.0));
if ((((v_fes0) < ((0.5))) ? 1.0 : 0.0)) {
v_fev0 = (v_fev0 + ((1.0) / ((((0.0006) * std::pow((6500.0), g_fa)) * v_fs))));
if ((((v_fev0) >= ((1.0))) ? 1.0 : 0.0)) {
v_fev0 = (1.0);
v_fes0 = (1.0);
}
} else if ((((v_fes0) < ((2.5))) ? 1.0 : 0.0)) {
v_xd = ((6.9) / ((((0.004) * std::pow((3500.0), g_fd)) * v_fs)));
v_fev0 = (v_fev0 + ((((g_fsu - v_fev0)) * v_xd) / (((1.0) + v_xd))));
} else if ((((v_fes0) < ((3.5))) ? 1.0 : 0.0)) {
v_xr = ((6.9) / ((((0.004) * std::pow((3500.0), g_fr)) * v_fs)));
v_fev0 = (v_fev0 - ((v_fev0 * v_xr) / (((1.0) + v_xr))));
if ((((v_fev0) < ((0.00002))) ? 1.0 : 0.0)) {
v_fev0 = (0.0);
v_fes0 = (4.0);
}
}
gx_poke(b_vs, v_fes0, (v_vb + (8.0)), (0.0));
gx_poke(b_vs, v_fev0, (v_vb + (7.0)), (0.0));
v_fcx = gx_min(((20.0) * std::pow((2.0), gx_clamp(((((g_fcut * (10.0)) + ((g_fenv * (7.0)) * v_fev0)) + ((g_fkbd * ((v_vpit - (60.0)))) / (12.0))) + ((g_fvel * (3.0)) * ((v_vvl - (0.5))))), (0.0), (10.2)))), ((0.44) * v_fos));
v_ftg = std::tan(((3.141592653589793 * v_fcx) / v_fos));
v_fa1 = ((1.0) / (((1.0) + (v_ftg * ((v_ftg + v_fq0))))));
v_fa2 = (v_ftg * v_fa1);
v_fa3 = (v_ftg * v_fa2);
v_amp = (((0.18) * v_cgain) * g_ugain);
v_pnv = gx_clamp((g_spread * v_cpn), (-(1.0)), (1.0));
v_gl = (v_amp * std::sqrt(((0.5) * (((1.0) - v_pnv)))));
v_gr = (v_amp * std::sqrt(((0.5) * (((1.0) + v_pnv)))));
v_p1 = gx_peek(b_vs, (v_vb + (12.0)), (0.0));
v_p2 = gx_peek(b_vs, (v_vb + (13.0)), (0.0));
v_p3 = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
v_p4 = gx_peek(b_vs, (v_vb + (15.0)), (0.0));
v_y1 = gx_peek(b_vs, (v_vb + (10.0)), (0.0));
v_y2 = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
v_z0 = gx_peek(b_vs, (v_vb + (24.0)), (0.0));
v_z1 = gx_peek(b_vs, (v_vb + (25.0)), (0.0));
v_z2 = gx_peek(b_vs, (v_vb + (26.0)), (0.0));
v_z3 = gx_peek(b_vs, (v_vb + (27.0)), (0.0));
v_ya = (0.0);
v_yb = (0.0);
v_yc = (0.0);
v_yd = (0.0);
for (v_os = (0.0); (((v_os) < (v_osn)) ? 1.0 : 0.0); v_os += (1.0)) {
v_p1 = (v_p1 + v_dt1);
v_p1 = (v_p1 - std::floor(v_p1));
v_p2 = (v_p2 + v_dt2);
v_p2 = (v_p2 - std::floor(v_p2));
v_p3 = (v_p3 + v_dt3);
v_p3 = (v_p3 - std::floor(v_p3));
v_p4 = (v_p4 + v_dt4);
v_p4 = (v_p4 - std::floor(v_p4));
v_fbs = (((((g_fbdirty) > ((0.5))) ? 1.0 : 0.0)) ? (v_y1) : (((0.5) * ((v_y1 + v_y2)))));
v_u4 = (f_wv(gx_fract((v_p4 + (v_fbk * v_fbs))), g_o4_wav) * v_a4);
v_y2 = v_y1;
v_y1 = v_u4;
v_u3 = (f_wv(gx_fract((v_p3 + ((v_mk * v_m3_4) * v_u4))), g_o3_wav) * v_a3);
v_u2 = (f_wv(gx_fract((v_p2 + (v_mk * (((v_m2_3 * v_u3) + (v_m2_4 * v_u4)))))), g_o2_wav) * v_a2);
v_u1 = (f_wv(gx_fract((v_p1 + (v_mk * ((((v_m1_2 * v_u2) + (v_m1_3 * v_u3)) + (v_m1_4 * v_u4)))))), g_o1_wav) * v_a1);
v_xo = ((((v_c1 * v_u1) + (v_c2 * v_u2)) + (v_c3 * v_u3)) + (v_c4 * v_u4));
v_v3 = (v_xo - v_z1);
v_v1 = ((v_fa1 * v_z0) + (v_fa2 * v_v3));
v_v2 = ((v_z1 + (v_fa2 * v_z0)) + (v_fa3 * v_v3));
v_z0 = (((2.0) * v_v1) - v_z0);
v_z1 = (((2.0) * v_v2) - v_z1);
v_w3 = (v_v2 - v_z3);
v_w1 = ((v_fa1 * v_z2) + (v_fa2 * v_w3));
v_w2 = ((v_z3 + (v_fa2 * v_z2)) + (v_fa3 * v_w3));
v_z2 = (((2.0) * v_w1) - v_z2);
v_z3 = (((2.0) * v_w2) - v_z3);
v_yf = (((((g_flt) < ((0.5))) ? 1.0 : 0.0)) ? (v_xo) : (((((((g_flt) < ((1.5))) ? 1.0 : 0.0)) ? (v_v2) : (((((((g_flt) < ((2.5))) ? 1.0 : 0.0)) ? (v_w2) : (((((((g_flt) < ((3.5))) ? 1.0 : 0.0)) ? (((v_xo - (v_fq0 * v_v1)) - v_v2)) : ((v_v1 * v_fq0))))))))))));
if ((((v_os) < ((0.5))) ? 1.0 : 0.0)) {
v_ya = v_yf;
} else if ((((v_os) < ((1.5))) ? 1.0 : 0.0)) {
v_yb = v_yf;
} else if ((((v_os) < ((2.5))) ? 1.0 : 0.0)) {
v_yc = v_yf;
} else {
v_yd = v_yf;
}
}
gx_poke(b_vs, v_p1, (v_vb + (12.0)), (0.0));
gx_poke(b_vs, v_p2, (v_vb + (13.0)), (0.0));
gx_poke(b_vs, v_p3, (v_vb + (14.0)), (0.0));
gx_poke(b_vs, v_p4, (v_vb + (15.0)), (0.0));
gx_poke(b_vs, v_y1, (v_vb + (10.0)), (0.0));
gx_poke(b_vs, v_y2, (v_vb + (11.0)), (0.0));
gx_poke(b_vs, v_z0, (v_vb + (24.0)), (0.0));
gx_poke(b_vs, v_z1, (v_vb + (25.0)), (0.0));
gx_poke(b_vs, v_z2, (v_vb + (26.0)), (0.0));
gx_poke(b_vs, v_z3, (v_vb + (27.0)), (0.0));
v_ml0 = (v_ml0 + (v_ya * v_gl));
v_mr0 = (v_mr0 + (v_ya * v_gr));
v_ml1 = (v_ml1 + (v_yb * v_gl));
v_mr1 = (v_mr1 + (v_yb * v_gr));
v_ml2 = (v_ml2 + (v_yc * v_gl));
v_mr2 = (v_mr2 + (v_yc * v_gr));
v_ml3 = (v_ml3 + (v_yd * v_gl));
v_mr3 = (v_mr3 + (v_yd * v_gr));
} else {
gx_poke(b_vs, (0.0), (v_vb + (9.0)), (0.0));
}
v_mb = ((0.0) + (v_k * (6.0)));
gx_poke(b_meter, v_cenv, v_mb, (0.0));
gx_poke(b_meter, gx_peek(b_vs, (v_vb + (3.0)), (0.0)), (v_mb + (1.0)), (0.0));
gx_poke(b_meter, v_ev1, (v_mb + (2.0)), (0.0));
gx_poke(b_meter, v_ev2, (v_mb + (3.0)), (0.0));
gx_poke(b_meter, v_ev3, (v_mb + (4.0)), (0.0));
gx_poke(b_meter, v_ev4, (v_mb + (5.0)), (0.0));
}
v_qa = std::fmod(((g_fqp + (1.0))), (15.0));
gx_poke(b_fqal, v_ml0, v_qa, (0.0));
gx_poke(b_fqal, v_ml0, (v_qa + (15.0)), (0.0));
gx_poke(b_fqar, v_mr0, v_qa, (0.0));
gx_poke(b_fqar, v_mr0, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_ml1, v_qa, (0.0));
gx_poke(b_fqal, v_ml1, (v_qa + (15.0)), (0.0));
gx_poke(b_fqar, v_mr1, v_qa, (0.0));
gx_poke(b_fqar, v_mr1, (v_qa + (15.0)), (0.0));
v_qs = (v_qa + (1.0));
v_hl0 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs + (12.0)), (0.0)))));
v_hr0 = (((((((((0.0057584616084250233) * gx_peek(b_fqar, (v_qs + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqar, (v_qs + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqar, (v_qs + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqar, (v_qs + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqar, (v_qs + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqar, (v_qs + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqar, (v_qs + (12.0)), (0.0)))));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_ml2, v_qa, (0.0));
gx_poke(b_fqal, v_ml2, (v_qa + (15.0)), (0.0));
gx_poke(b_fqar, v_mr2, v_qa, (0.0));
gx_poke(b_fqar, v_mr2, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_ml3, v_qa, (0.0));
gx_poke(b_fqal, v_ml3, (v_qa + (15.0)), (0.0));
gx_poke(b_fqar, v_mr3, v_qa, (0.0));
gx_poke(b_fqar, v_mr3, (v_qa + (15.0)), (0.0));
v_qs2 = (v_qa + (1.0));
v_hl1 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs2 + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs2 + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs2 + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs2 + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs2 + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs2 + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs2 + (12.0)), (0.0)))));
v_hr1 = (((((((((0.0057584616084250233) * gx_peek(b_fqar, (v_qs2 + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqar, (v_qs2 + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqar, (v_qs2 + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqar, (v_qs2 + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqar, (v_qs2 + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqar, (v_qs2 + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqar, (v_qs2 + (12.0)), (0.0)))));
g_fqp = v_qa;
v_s0l = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_hl0) : (v_ml0));
v_s0r = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_hr0) : (v_mr0));
v_s1l = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_hl1) : (v_ml1));
v_s1r = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_hr1) : (v_mr1));
v_pa = std::fmod(((g_firp + (1.0))), (47.0));
gx_poke(b_firl, v_s0l, v_pa, (0.0));
gx_poke(b_firl, v_s0l, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_s0r, v_pa, (0.0));
gx_poke(b_firr, v_s0r, (v_pa + (47.0)), (0.0));
v_pa = std::fmod(((v_pa + (1.0))), (47.0));
gx_poke(b_firl, v_s1l, v_pa, (0.0));
gx_poke(b_firl, v_s1l, (v_pa + (47.0)), (0.0));
gx_poke(b_firr, v_s1r, v_pa, (0.0));
gx_poke(b_firr, v_s1r, (v_pa + (47.0)), (0.0));
g_firp = v_pa;
v_start = (v_pa + (1.0));
v_sql = (((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firl, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firl, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firl, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firl, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firl, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firl, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firl, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firl, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firl, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firl, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firl, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firl, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firl, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firl, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firl, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firl, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firl, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firl, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firl, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol);
v_sqr = (((((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firr, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firr, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firr, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firr, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firr, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firr, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firr, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firr, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firr, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firr, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firr, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firr, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firr, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firr, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firr, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firr, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firr, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firr, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firr, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firr, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firr, (v_start + (44.0)), (0.0))))) * g_vol) * g_vol);
v_hg = std::tan(((3.141592653589793 * (18.0)) / v_fs));
v_ha1 = ((1.0) / (((1.0) + (v_hg * ((v_hg + 1.4142135623730951))))));
v_ha2 = (v_hg * v_ha1);
v_ha3 = (v_hg * v_ha2);
v_hv3 = (v_sql - g_dcyl);
v_hv1 = ((v_ha1 * g_dcxl) + (v_ha2 * v_hv3));
v_hv2 = ((g_dcyl + (v_ha2 * g_dcxl)) + (v_ha3 * v_hv3));
g_dcxl = (((2.0) * v_hv1) - g_dcxl);
g_dcyl = (((2.0) * v_hv2) - g_dcyl);
v_sql = ((v_sql - (1.4142135623730951 * v_hv1)) - v_hv2);
v_hw3 = (v_sqr - g_dcyr);
v_hw1 = ((v_ha1 * g_dcxr) + (v_ha2 * v_hw3));
v_hw2 = ((g_dcyr + (v_ha2 * g_dcxr)) + (v_ha3 * v_hw3));
g_dcxr = (((2.0) * v_hw1) - g_dcxr);
g_dcyr = (((2.0) * v_hw2) - g_dcyr);
v_sqr = ((v_sqr - (1.4142135623730951 * v_hw1)) - v_hw2);
v_dith = (noise_() * (0.5));
v_eql = gx_clamp(std::floor(((0.0) - std::log2(gx_max(std::fabs(v_sql), (0.000001))))), (0.0), (6.0));
v_stl = (std::pow((2.0), ((0.0) - v_eql)) / (256.0));
v_eqr = gx_clamp(std::floor(((0.0) - std::log2(gx_max(std::fabs(v_sqr), (0.000001))))), (0.0), (6.0));
v_str2 = (std::pow((2.0), ((0.0) - v_eqr)) / (256.0));
v_dql = (std::floor((((v_sql / v_stl) + (0.5)) + (v_dith * (0.5)))) * v_stl);
v_dqr = (std::floor((((v_sqr / v_str2) + (0.5)) + (v_dith * (0.5)))) * v_str2);
v_dcc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (9000.0)))) / v_fs)));
v_qal = (g_dal + (((v_dql - g_dal)) * v_dcc));
v_qbl = (g_dbl + (((v_qal - g_dbl)) * v_dcc));
v_qar = (g_dar + (((v_dqr - g_dar)) * v_dcc));
v_qbr = (g_dbr + (((v_qar - g_dbr)) * v_dcc));
g_dal = v_qal;
g_dbl = v_qbl;
g_dar = v_qar;
g_dbr = v_qbr;
if ((((g_dac) > ((0.5))) ? 1.0 : 0.0)) {
v_sql = v_qbl;
v_sqr = v_qbr;
}
v_x_cwi = g_cwi;
v_x_cph = g_cph;
v_x_cin = g_cin;
v_x_cwa = g_cwa;
v_x_cwb = g_cwb;
v_x_chs = g_chs;
v_x_dwi = g_dwi;
v_x_dtime = g_dtime;
v_x_dlpl = g_dlpl;
v_x_dlpr = g_dlpr;
v_x_rwi = g_rwi;
v_x_awi = g_awi;
v_x_rl0 = g_rl0;
v_x_rl1 = g_rl1;
v_x_rl2 = g_rl2;
v_x_rl3 = g_rl3;
v_fxl = v_sql;
v_fxr = v_sqr;
v_cic = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (11000.0)))) / v_fs)));
v_cxi = (v_x_cin + ((((((v_fxl + v_fxr)) * (0.5)) - v_x_cin)) * v_cic));
v_x_cin = v_cxi;
v_hz = (v_x_chs + (((noise_() - v_x_chs)) * (0.25)));
v_x_chs = v_hz;
v_cw = std::fmod(((v_x_cwi + (1.0))), (8192.0));
v_x_cwi = v_cw;
gx_poke(b_chb, (v_cxi + (v_hz * (0.00005))), v_cw, (0.0));
v_crt = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.42)) : (((((((g_cho) < ((2.5))) ? 1.0 : 0.0)) ? ((0.9)) : ((5.5))))));
v_clo = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.0022)) : (((((((g_cho) < ((2.5))) ? 1.0 : 0.0)) ? ((0.0017)) : ((0.0034))))));
v_chi = (((((g_cho) < ((1.5))) ? 1.0 : 0.0)) ? ((0.0068)) : (((((((g_cho) < ((2.5))) ? 1.0 : 0.0)) ? ((0.0052)) : ((0.0042))))));
v_cp = (v_x_cph + (v_crt / v_fs));
v_cp = (v_cp - std::floor(v_cp));
v_x_cph = v_cp;
v_ta = ((0.5) + ((0.5) * f_tri(v_cp)));
v_tb2 = ((1.0) - v_ta);
v_dla = (((v_clo + (((v_chi - v_clo)) * v_ta))) * v_fs);
v_dlb = (((v_clo + (((v_chi - v_clo)) * v_tb2))) * v_fs);
v_crl = (v_cw - v_dla);
if ((((v_crl) < ((0.0))) ? 1.0 : 0.0)) {
v_crl = (v_crl + (8192.0));
}
v_ci0 = std::floor(v_crl);
v_cf0 = (v_crl - v_ci0);
v_cwl = ((gx_peek(b_chb, v_ci0, (0.0)) * (((1.0) - v_cf0))) + (gx_peek(b_chb, std::fmod(((v_ci0 + (1.0))), (8192.0)), (0.0)) * v_cf0));
v_crr = (v_cw - v_dlb);
if ((((v_crr) < ((0.0))) ? 1.0 : 0.0)) {
v_crr = (v_crr + (8192.0));
}
v_ci1 = std::floor(v_crr);
v_cf1 = (v_crr - v_ci1);
v_cwr = ((gx_peek(b_chb, v_ci1, (0.0)) * (((1.0) - v_cf1))) + (gx_peek(b_chb, std::fmod(((v_ci1 + (1.0))), (8192.0)), (0.0)) * v_cf1));
v_coc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (9000.0)))) / v_fs)));
v_x_cwa = (v_x_cwa + (((v_cwl - v_x_cwa)) * v_coc));
v_x_cwb = (v_x_cwb + (((v_cwr - v_x_cwb)) * v_coc));
if ((((g_cho) > ((0.5))) ? 1.0 : 0.0)) {
v_cmx = (g_chlvl * (0.8));
v_fxl = ((v_fxl * (((1.0) - ((0.3) * g_chlvl)))) + (v_x_cwa * v_cmx));
v_fxr = ((v_fxr * (((1.0) - ((0.3) * g_chlvl)))) + (v_x_cwb * v_cmx));
}
gx_poke(b_meter, ((v_dla / v_fs) * (1000.0)), (53.0), (0.0));
gx_poke(b_meter, ((v_dlb / v_fs) * (1000.0)), (57.0), (0.0));
v_dbeats = (((((g_dlydiv) < ((0.5))) ? 1.0 : 0.0)) ? ((0.25)) : (((((((g_dlydiv) < ((1.5))) ? 1.0 : 0.0)) ? (((1.0) / (3.0))) : (((((((g_dlydiv) < ((2.5))) ? 1.0 : 0.0)) ? ((0.5)) : (((((((g_dlydiv) < ((3.5))) ? 1.0 : 0.0)) ? (((2.0) / (3.0))) : (((((((g_dlydiv) < ((4.5))) ? 1.0 : 0.0)) ? ((0.75)) : (((((((g_dlydiv) < ((5.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((((((g_dlydiv) < ((6.5))) ? 1.0 : 0.0)) ? ((1.5)) : ((2.0)))))))))))))))))))));
v_dtgt = gx_min((((v_dbeats * (60.0)) / gx_max(g_tempo, (20.0))) * v_fs), (191000.0));
v_dtm2 = (v_x_dtime + (((v_dtgt - v_x_dtime)) * (0.0003)));
v_x_dtime = v_dtm2;
v_dw = std::fmod(((v_x_dwi + (1.0))), (192000.0));
v_x_dwi = v_dw;
v_drd = (v_dw - v_dtm2);
if ((((v_drd) < ((0.0))) ? 1.0 : 0.0)) {
v_drd = (v_drd + (192000.0));
}
v_di0 = std::floor(v_drd);
v_df0 = (v_drd - v_di0);
v_di1 = std::fmod(((v_di0 + (1.0))), (192000.0));
v_dol2 = ((gx_peek(b_dyl, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyl, v_di1, (0.0)) * v_df0));
v_dor2 = ((gx_peek(b_dyr, v_di0, (0.0)) * (((1.0) - v_df0))) + (gx_peek(b_dyr, v_di1, (0.0)) * v_df0));
v_dtc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((1200.0) + (((13000.0) * g_dlytone) * g_dlytone)))))) / v_fs)));
v_x_dlpl = (v_x_dlpl + (((v_dol2 - v_x_dlpl)) * v_dtc));
v_x_dlpr = (v_x_dlpr + (((v_dor2 - v_x_dlpr)) * v_dtc));
v_dfb = (g_dlyfb * (0.93));
v_din = (((((g_dlyon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.5))) : ((0.0)));
v_wdl = (0.0);
v_wdr = (0.0);
if ((((g_dlypp) > ((0.5))) ? 1.0 : 0.0)) {
v_wdl = (v_din + (v_dfb * v_x_dlpr));
v_wdr = (v_dfb * v_x_dlpl);
} else {
v_wdl = (v_din + (v_dfb * v_x_dlpl));
v_wdr = (v_din + (v_dfb * v_x_dlpr));
}
gx_poke(b_dyl, std::tanh(v_wdl), v_dw, (0.0));
gx_poke(b_dyr, std::tanh(v_wdr), v_dw, (0.0));
v_fxl = (v_fxl + ((g_dlymix * (1.2)) * v_x_dlpl));
v_fxr = (v_fxr + ((g_dlymix * (1.2)) * v_x_dlpr));
v_rsc = (v_fs / (48000.0));
v_rin = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? ((((v_fxl + v_fxr)) * (0.35))) : ((0.0)));
v_aw = std::fmod(((v_x_awi + (1.0))), (2048.0));
v_x_awi = v_aw;
v_la = std::floor(((142.0) * v_rsc));
v_va = gx_peek(b_apa, std::fmod((((v_aw - v_la) + (2048.0))), (2048.0)), (0.0));
v_yra = (v_va - ((0.6) * v_rin));
gx_poke(b_apa, (v_rin + ((0.6) * v_yra)), v_aw, (0.0));
v_lbb = std::floor(((379.0) * v_rsc));
v_vb2 = gx_peek(b_apb, std::fmod((((v_aw - v_lbb) + (2048.0))), (2048.0)), (0.0));
v_yrb = (v_vb2 - ((0.6) * v_yra));
gx_poke(b_apb, (v_yra + ((0.6) * v_yrb)), v_aw, (0.0));
v_rw = std::fmod(((v_x_rwi + (1.0))), (8192.0));
v_x_rwi = v_rw;
v_n0 = std::floor(((1687.0) * v_rsc));
v_n1 = std::floor(((1999.0) * v_rsc));
v_n2 = std::floor(((2371.0) * v_rsc));
v_n3 = std::floor(((2753.0) * v_rsc));
v_q0 = gx_peek(b_rv0, std::fmod((((v_rw - v_n0) + (8192.0))), (8192.0)), (0.0));
v_qq1 = gx_peek(b_rv1, std::fmod((((v_rw - v_n1) + (8192.0))), (8192.0)), (0.0));
v_qq2 = gx_peek(b_rv2, std::fmod((((v_rw - v_n2) + (8192.0))), (8192.0)), (0.0));
v_q3 = gx_peek(b_rv3, std::fmod((((v_rw - v_n3) + (8192.0))), (8192.0)), (0.0));
v_rdc = ((1.0) - std::exp(((((0.0) - ((2.0 * 3.141592653589793) * (((16000.0) - ((14500.0) * g_revdamp)))))) / v_fs)));
v_x_rl0 = (v_x_rl0 + (((v_q0 - v_x_rl0)) * v_rdc));
v_x_rl1 = (v_x_rl1 + (((v_qq1 - v_x_rl1)) * v_rdc));
v_x_rl2 = (v_x_rl2 + (((v_qq2 - v_x_rl2)) * v_rdc));
v_x_rl3 = (v_x_rl3 + (((v_q3 - v_x_rl3)) * v_rdc));
v_rtime = ((0.35) + (((7.65) * g_revsize) * g_revsize));
v_g0 = (v_x_rl0 * std::pow((10.0), (((((0.0) - (3.0))) * v_n0) / ((v_fs * v_rtime)))));
v_gr1 = (v_x_rl1 * std::pow((10.0), (((((0.0) - (3.0))) * v_n1) / ((v_fs * v_rtime)))));
v_gr2 = (v_x_rl2 * std::pow((10.0), (((((0.0) - (3.0))) * v_n2) / ((v_fs * v_rtime)))));
v_g3 = (v_x_rl3 * std::pow((10.0), (((((0.0) - (3.0))) * v_n3) / ((v_fs * v_rtime)))));
v_hs = (((((v_g0 + v_gr1) + v_gr2) + v_g3)) * (0.5));
gx_poke(b_rv0, ((v_yrb + v_g0) - v_hs), v_rw, (0.0));
gx_poke(b_rv1, ((v_yrb + v_gr1) - v_hs), v_rw, (0.0));
gx_poke(b_rv2, ((v_yrb + v_gr2) - v_hs), v_rw, (0.0));
gx_poke(b_rv3, ((v_yrb + v_g3) - v_hs), v_rw, (0.0));
v_rdry = (((((g_revon) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((0.25) * g_revmix))) : ((1.0)));
v_fxl = ((v_fxl * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl0 + v_x_rl2))));
v_fxr = ((v_fxr * v_rdry) + ((g_revmix * (0.9)) * ((v_x_rl1 + v_x_rl3))));
g_cwi = v_x_cwi;
g_cph = v_x_cph;
g_cin = v_x_cin;
g_cwa = v_x_cwa;
g_cwb = v_x_cwb;
g_chs = v_x_chs;
g_dwi = v_x_dwi;
g_dtime = v_x_dtime;
g_dlpl = v_x_dlpl;
g_dlpr = v_x_dlpr;
g_rwi = v_x_rwi;
g_awi = v_x_awi;
g_rl0 = v_x_rl0;
g_rl1 = v_x_rl1;
g_rl2 = v_x_rl2;
g_rl3 = v_x_rl3;
out_[0] = f_softlim(v_fxl);
out_[1] = f_softlim(v_fxr);
v_p_sc = std::fmod(((g_scpos + (1.0))), (512.0));
g_scpos = v_p_sc;
gx_poke(b_meter, (((v_sql + v_sqr)) * (0.5)), ((64.0) + v_p_sc), (0.0));
gx_poke(b_meter, v_p_sc, (56.0), (0.0));
gx_poke(b_meter, v_fs, (50.0), (0.0));
gx_poke(b_meter, v_nact, (51.0), (0.0));
gx_poke(b_meter, v_lfov, (52.0), (0.0));
gx_poke(b_meter, v_lamt, (58.0), (0.0));
g_alive = (0.0);
}
}
