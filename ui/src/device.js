// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-TX8 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var Q = {"VOICES":8,"VT_STRIDE":5,"M_VOICE":0,"M_VSTRIDE":6,"M_FS":50,"M_ACTIVE":51,"M_LFO":52,"M_CHA":53,"METER_STEP":54,"M_STEPN":55,"M_SCPOS":56,"M_CHB":57,"M_LFOAMT":58,"PAT_STRIDE":5,"ARP":100,"SCOPE":64,"SCOPE_LEN":512};
var PARAMS = [{"k":"o1_wav","n":"Op 1 Wave","s":"1 Wave","type":"enum","e":["Sine","Sine²","Half","Half²","Double","Double²","Bump","Bump²"],"init":0,"gen":"o1_wav"},{"k":"o1_crs","n":"Op 1 Ratio","s":"1 Ratio","type":"float","min":0,"max":63,"init":4,"gen":"o1_crs","scale":1,"unit":"int"},{"k":"o1_fin","n":"Op 1 Fine","s":"1 Fine","type":"float","min":0,"max":100,"init":0,"gen":"o1_fin","scale":0.01,"unit":"pct"},{"k":"o1_det","n":"Op 1 Detune","s":"1 Detune","type":"float","min":-3,"max":3,"init":0,"gen":"o1_det","scale":1,"unit":"int"},{"k":"o1_fix","n":"Op 1 Fixed","s":"1 Fixed","type":"enum","e":["Off","On"],"init":0,"gen":"o1_fix"},{"k":"o1_fhz","n":"Op 1 Fixed Freq","s":"1 Fix Hz","type":"float","min":0,"max":100,"init":50,"gen":"o1_fhz","scale":0.01,"unit":"pct"},{"k":"o1_lvl","n":"Op 1 Level","s":"1 Level","type":"float","min":0,"max":99,"init":99,"gen":"o1_lvl","scale":1,"unit":"int"},{"k":"o1_vel","n":"Op 1 Velocity","s":"1 Vel","type":"float","min":0,"max":7,"init":0,"gen":"o1_vel","scale":1,"unit":"int"},{"k":"o1_ar","n":"Op 1 Attack Rate","s":"1 AR","type":"float","min":0,"max":31,"init":31,"gen":"o1_ar","scale":1,"unit":"int"},{"k":"o1_d1r","n":"Op 1 Decay 1 Rate","s":"1 D1R","type":"float","min":0,"max":31,"init":0,"gen":"o1_d1r","scale":1,"unit":"int"},{"k":"o1_d1l","n":"Op 1 Decay 1 Level","s":"1 D1L","type":"float","min":0,"max":15,"init":15,"gen":"o1_d1l","scale":1,"unit":"int"},{"k":"o1_d2r","n":"Op 1 Decay 2 Rate","s":"1 D2R","type":"float","min":0,"max":31,"init":0,"gen":"o1_d2r","scale":1,"unit":"int"},{"k":"o1_rr","n":"Op 1 Release Rate","s":"1 RR","type":"float","min":1,"max":15,"init":8,"gen":"o1_rr","scale":1,"unit":"int"},{"k":"o1_sh","n":"Op 1 EG Shift","s":"1 Shift","type":"enum","e":["Off","48 dB","24 dB","12 dB"],"init":0,"gen":"o1_sh"},{"k":"o1_rs","n":"Op 1 Rate Scaling","s":"1 Rate Sc","type":"float","min":0,"max":3,"init":0,"gen":"o1_rs","scale":1,"unit":"int"},{"k":"o1_ls","n":"Op 1 Level Scaling","s":"1 Lvl Sc","type":"float","min":0,"max":99,"init":0,"gen":"o1_ls","scale":1,"unit":"int"},{"k":"o1_am","n":"Op 1 AM","s":"1 AM","type":"enum","e":["Off","On"],"init":0,"gen":"o1_am"},{"k":"o2_wav","n":"Op 2 Wave","s":"2 Wave","type":"enum","e":["Sine","Sine²","Half","Half²","Double","Double²","Bump","Bump²"],"init":0,"gen":"o2_wav"},{"k":"o2_crs","n":"Op 2 Ratio","s":"2 Ratio","type":"float","min":0,"max":63,"init":4,"gen":"o2_crs","scale":1,"unit":"int"},{"k":"o2_fin","n":"Op 2 Fine","s":"2 Fine","type":"float","min":0,"max":100,"init":0,"gen":"o2_fin","scale":0.01,"unit":"pct"},{"k":"o2_det","n":"Op 2 Detune","s":"2 Detune","type":"float","min":-3,"max":3,"init":0,"gen":"o2_det","scale":1,"unit":"int"},{"k":"o2_fix","n":"Op 2 Fixed","s":"2 Fixed","type":"enum","e":["Off","On"],"init":0,"gen":"o2_fix"},{"k":"o2_fhz","n":"Op 2 Fixed Freq","s":"2 Fix Hz","type":"float","min":0,"max":100,"init":50,"gen":"o2_fhz","scale":0.01,"unit":"pct"},{"k":"o2_lvl","n":"Op 2 Level","s":"2 Level","type":"float","min":0,"max":99,"init":0,"gen":"o2_lvl","scale":1,"unit":"int"},{"k":"o2_vel","n":"Op 2 Velocity","s":"2 Vel","type":"float","min":0,"max":7,"init":0,"gen":"o2_vel","scale":1,"unit":"int"},{"k":"o2_ar","n":"Op 2 Attack Rate","s":"2 AR","type":"float","min":0,"max":31,"init":31,"gen":"o2_ar","scale":1,"unit":"int"},{"k":"o2_d1r","n":"Op 2 Decay 1 Rate","s":"2 D1R","type":"float","min":0,"max":31,"init":0,"gen":"o2_d1r","scale":1,"unit":"int"},{"k":"o2_d1l","n":"Op 2 Decay 1 Level","s":"2 D1L","type":"float","min":0,"max":15,"init":15,"gen":"o2_d1l","scale":1,"unit":"int"},{"k":"o2_d2r","n":"Op 2 Decay 2 Rate","s":"2 D2R","type":"float","min":0,"max":31,"init":0,"gen":"o2_d2r","scale":1,"unit":"int"},{"k":"o2_rr","n":"Op 2 Release Rate","s":"2 RR","type":"float","min":1,"max":15,"init":8,"gen":"o2_rr","scale":1,"unit":"int"},{"k":"o2_sh","n":"Op 2 EG Shift","s":"2 Shift","type":"enum","e":["Off","48 dB","24 dB","12 dB"],"init":0,"gen":"o2_sh"},{"k":"o2_rs","n":"Op 2 Rate Scaling","s":"2 Rate Sc","type":"float","min":0,"max":3,"init":0,"gen":"o2_rs","scale":1,"unit":"int"},{"k":"o2_ls","n":"Op 2 Level Scaling","s":"2 Lvl Sc","type":"float","min":0,"max":99,"init":0,"gen":"o2_ls","scale":1,"unit":"int"},{"k":"o2_am","n":"Op 2 AM","s":"2 AM","type":"enum","e":["Off","On"],"init":0,"gen":"o2_am"},{"k":"o3_wav","n":"Op 3 Wave","s":"3 Wave","type":"enum","e":["Sine","Sine²","Half","Half²","Double","Double²","Bump","Bump²"],"init":0,"gen":"o3_wav"},{"k":"o3_crs","n":"Op 3 Ratio","s":"3 Ratio","type":"float","min":0,"max":63,"init":4,"gen":"o3_crs","scale":1,"unit":"int"},{"k":"o3_fin","n":"Op 3 Fine","s":"3 Fine","type":"float","min":0,"max":100,"init":0,"gen":"o3_fin","scale":0.01,"unit":"pct"},{"k":"o3_det","n":"Op 3 Detune","s":"3 Detune","type":"float","min":-3,"max":3,"init":0,"gen":"o3_det","scale":1,"unit":"int"},{"k":"o3_fix","n":"Op 3 Fixed","s":"3 Fixed","type":"enum","e":["Off","On"],"init":0,"gen":"o3_fix"},{"k":"o3_fhz","n":"Op 3 Fixed Freq","s":"3 Fix Hz","type":"float","min":0,"max":100,"init":50,"gen":"o3_fhz","scale":0.01,"unit":"pct"},{"k":"o3_lvl","n":"Op 3 Level","s":"3 Level","type":"float","min":0,"max":99,"init":0,"gen":"o3_lvl","scale":1,"unit":"int"},{"k":"o3_vel","n":"Op 3 Velocity","s":"3 Vel","type":"float","min":0,"max":7,"init":0,"gen":"o3_vel","scale":1,"unit":"int"},{"k":"o3_ar","n":"Op 3 Attack Rate","s":"3 AR","type":"float","min":0,"max":31,"init":31,"gen":"o3_ar","scale":1,"unit":"int"},{"k":"o3_d1r","n":"Op 3 Decay 1 Rate","s":"3 D1R","type":"float","min":0,"max":31,"init":0,"gen":"o3_d1r","scale":1,"unit":"int"},{"k":"o3_d1l","n":"Op 3 Decay 1 Level","s":"3 D1L","type":"float","min":0,"max":15,"init":15,"gen":"o3_d1l","scale":1,"unit":"int"},{"k":"o3_d2r","n":"Op 3 Decay 2 Rate","s":"3 D2R","type":"float","min":0,"max":31,"init":0,"gen":"o3_d2r","scale":1,"unit":"int"},{"k":"o3_rr","n":"Op 3 Release Rate","s":"3 RR","type":"float","min":1,"max":15,"init":8,"gen":"o3_rr","scale":1,"unit":"int"},{"k":"o3_sh","n":"Op 3 EG Shift","s":"3 Shift","type":"enum","e":["Off","48 dB","24 dB","12 dB"],"init":0,"gen":"o3_sh"},{"k":"o3_rs","n":"Op 3 Rate Scaling","s":"3 Rate Sc","type":"float","min":0,"max":3,"init":0,"gen":"o3_rs","scale":1,"unit":"int"},{"k":"o3_ls","n":"Op 3 Level Scaling","s":"3 Lvl Sc","type":"float","min":0,"max":99,"init":0,"gen":"o3_ls","scale":1,"unit":"int"},{"k":"o3_am","n":"Op 3 AM","s":"3 AM","type":"enum","e":["Off","On"],"init":0,"gen":"o3_am"},{"k":"o4_wav","n":"Op 4 Wave","s":"4 Wave","type":"enum","e":["Sine","Sine²","Half","Half²","Double","Double²","Bump","Bump²"],"init":0,"gen":"o4_wav"},{"k":"o4_crs","n":"Op 4 Ratio","s":"4 Ratio","type":"float","min":0,"max":63,"init":4,"gen":"o4_crs","scale":1,"unit":"int"},{"k":"o4_fin","n":"Op 4 Fine","s":"4 Fine","type":"float","min":0,"max":100,"init":0,"gen":"o4_fin","scale":0.01,"unit":"pct"},{"k":"o4_det","n":"Op 4 Detune","s":"4 Detune","type":"float","min":-3,"max":3,"init":0,"gen":"o4_det","scale":1,"unit":"int"},{"k":"o4_fix","n":"Op 4 Fixed","s":"4 Fixed","type":"enum","e":["Off","On"],"init":0,"gen":"o4_fix"},{"k":"o4_fhz","n":"Op 4 Fixed Freq","s":"4 Fix Hz","type":"float","min":0,"max":100,"init":50,"gen":"o4_fhz","scale":0.01,"unit":"pct"},{"k":"o4_lvl","n":"Op 4 Level","s":"4 Level","type":"float","min":0,"max":99,"init":0,"gen":"o4_lvl","scale":1,"unit":"int"},{"k":"o4_vel","n":"Op 4 Velocity","s":"4 Vel","type":"float","min":0,"max":7,"init":0,"gen":"o4_vel","scale":1,"unit":"int"},{"k":"o4_ar","n":"Op 4 Attack Rate","s":"4 AR","type":"float","min":0,"max":31,"init":31,"gen":"o4_ar","scale":1,"unit":"int"},{"k":"o4_d1r","n":"Op 4 Decay 1 Rate","s":"4 D1R","type":"float","min":0,"max":31,"init":0,"gen":"o4_d1r","scale":1,"unit":"int"},{"k":"o4_d1l","n":"Op 4 Decay 1 Level","s":"4 D1L","type":"float","min":0,"max":15,"init":15,"gen":"o4_d1l","scale":1,"unit":"int"},{"k":"o4_d2r","n":"Op 4 Decay 2 Rate","s":"4 D2R","type":"float","min":0,"max":31,"init":0,"gen":"o4_d2r","scale":1,"unit":"int"},{"k":"o4_rr","n":"Op 4 Release Rate","s":"4 RR","type":"float","min":1,"max":15,"init":8,"gen":"o4_rr","scale":1,"unit":"int"},{"k":"o4_sh","n":"Op 4 EG Shift","s":"4 Shift","type":"enum","e":["Off","48 dB","24 dB","12 dB"],"init":0,"gen":"o4_sh"},{"k":"o4_rs","n":"Op 4 Rate Scaling","s":"4 Rate Sc","type":"float","min":0,"max":3,"init":0,"gen":"o4_rs","scale":1,"unit":"int"},{"k":"o4_ls","n":"Op 4 Level Scaling","s":"4 Lvl Sc","type":"float","min":0,"max":99,"init":0,"gen":"o4_ls","scale":1,"unit":"int"},{"k":"o4_am","n":"Op 4 AM","s":"4 AM","type":"enum","e":["Off","On"],"init":0,"gen":"o4_am"},{"k":"alg","n":"Algorithm","s":"Algorithm","type":"float","min":1,"max":8,"init":1,"gen":"alg","scale":1,"unit":"int","off":-1},{"k":"fb","n":"Feedback","s":"Feedback","type":"float","min":0,"max":7,"init":0,"gen":"fb","scale":1,"unit":"int"},{"k":"fbdirty","n":"Dirty Feedback","s":"Dirty","type":"enum","e":["Off","On"],"init":0,"gen":"fbdirty"},{"k":"rvb","n":"Reverb Rate","s":"Rev Rate","type":"float","min":0,"max":7,"init":0,"gen":"rvb","scale":1,"unit":"int"},{"k":"lf_wav","n":"LFO Wave","s":"LFO Wave","type":"enum","e":["Saw Up","Square","Triangle","S&H"],"init":2,"gen":"lf_wav"},{"k":"lf_spd","n":"LFO Speed","s":"LFO Speed","type":"float","min":0,"max":99,"init":35,"gen":"lf_spd","scale":1,"unit":"int"},{"k":"lf_dly","n":"LFO Delay","s":"LFO Delay","type":"float","min":0,"max":99,"init":0,"gen":"lf_dly","scale":1,"unit":"int"},{"k":"lf_syn","n":"LFO Sync","s":"LFO Sync","type":"enum","e":["Off","On"],"init":0,"gen":"lf_syn"},{"k":"lf_pmd","n":"Pitch Mod Depth","s":"PMD","type":"float","min":0,"max":99,"init":0,"gen":"lf_pmd","scale":1,"unit":"int"},{"k":"lf_amd","n":"Amp Mod Depth","s":"AMD","type":"float","min":0,"max":99,"init":0,"gen":"lf_amd","scale":1,"unit":"int"},{"k":"lf_pms","n":"Pitch Mod Sens","s":"PMS","type":"float","min":0,"max":7,"init":3,"gen":"lf_pms","scale":1,"unit":"int"},{"k":"lf_ams","n":"Amp Mod Sens","s":"AMS","type":"float","min":0,"max":3,"init":0,"gen":"lf_ams","scale":1,"unit":"int"},{"k":"flt","n":"Filter","s":"Filter","type":"enum","e":["Off","LP 12","LP 24","HP 12","BP 12"],"init":0,"gen":"flt"},{"k":"fcut","n":"Filter Cutoff","s":"Cutoff","type":"float","min":0,"max":100,"init":100,"gen":"fcut","scale":0.01,"unit":"pct"},{"k":"fres","n":"Filter Resonance","s":"Reso","type":"float","min":0,"max":100,"init":0,"gen":"fres","scale":0.01,"unit":"pct"},{"k":"fenv","n":"Filter Env","s":"F Env","type":"float","min":-100,"max":100,"init":0,"gen":"fenv","scale":0.01,"unit":"pct"},{"k":"fkbd","n":"Filter Key Follow","s":"F Key","type":"float","min":0,"max":100,"init":0,"gen":"fkbd","scale":0.01,"unit":"pct"},{"k":"fvel","n":"Filter Velocity","s":"F Vel","type":"float","min":0,"max":100,"init":0,"gen":"fvel","scale":0.01,"unit":"pct"},{"k":"fa","n":"Filter Attack","s":"F Att","type":"float","min":0,"max":100,"init":0,"gen":"fa","scale":0.01,"unit":"pct"},{"k":"fd","n":"Filter Decay","s":"F Dec","type":"float","min":0,"max":100,"init":40,"gen":"fd","scale":0.01,"unit":"pct"},{"k":"fsu","n":"Filter Sustain","s":"F Sus","type":"float","min":0,"max":100,"init":100,"gen":"fsu","scale":0.01,"unit":"pct"},{"k":"fr","n":"Filter Release","s":"F Rel","type":"float","min":0,"max":100,"init":30,"gen":"fr","scale":0.01,"unit":"pct"},{"k":"dac","n":"DAC Stage","s":"DAC","type":"enum","e":["Off","On"],"init":1,"gen":"dac"},{"k":"hq","n":"Oversampling","s":"Quality","type":"enum","e":["2×","4×"],"init":1,"gen":"hq"},{"k":"glide","n":"Portamento","s":"Porta","type":"float","min":0,"max":100,"init":0,"gen":"glide","scale":0.01,"unit":"pct"},{"k":"drift","n":"Drift","s":"Drift","type":"float","min":0,"max":100,"init":15,"gen":"drift","scale":0.01,"unit":"pct"},{"k":"vmode","n":"Voice Mode","s":"Mode","type":"enum","e":["Poly 1","Poly 2","Solo","Unison"],"init":0,"gen":null},{"k":"udet","n":"Unison Detune","s":"Uni Det","type":"float","min":0,"max":100,"init":35,"gen":null,"scale":0.01,"unit":"pct"},{"k":"hold","n":"Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"spread","n":"Spread","s":"Spread","type":"float","min":0,"max":100,"init":20,"gen":"spread","scale":0.01,"unit":"pct"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":25,"gen":"vol","scale":0.04,"unit":"pct"},{"k":"tune","n":"Master Tune","s":"Tune","type":"float","min":-100,"max":100,"init":0,"gen":"tune","scale":0.01,"unit":"pct"},{"k":"bendv","n":"Bend Range","s":"Bend","type":"float","min":0,"max":12,"init":2,"gen":"bendv","scale":1,"unit":"int"},{"k":"cho","n":"Chorus","s":"Chorus","type":"enum","e":["Off","I","II","I+II"],"init":0,"gen":"cho"},{"k":"chlvl","n":"Chorus Level","s":"Cho Lvl","type":"float","min":0,"max":100,"init":100,"gen":"chlvl","scale":0.01,"unit":"pct"},{"k":"dlyon","n":"Delay On","s":"Delay On","type":"enum","e":["Off","On"],"init":0,"gen":"dlyon"},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"gen":"dlyfb","scale":0.01,"unit":"pct"},{"k":"dlymix","n":"Delay Mix","s":"Dly Mix","type":"float","min":0,"max":100,"init":25,"gen":"dlymix","scale":0.01,"unit":"pct"},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"gen":"dlytone","scale":0.01,"unit":"pct"},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revon","n":"Reverb On","s":"Reverb On","type":"enum","e":["Off","On"],"init":0,"gen":"revon"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":45,"gen":"revsize","scale":0.01,"unit":"pct"},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"gen":"revdamp","scale":0.01,"unit":"pct"},{"k":"revmix","n":"Reverb Mix","s":"Rev Mix","type":"float","min":0,"max":100,"init":22,"gen":"revmix","scale":0.01,"unit":"pct"}];
var RATIOS = [0.5,0.7071067811865476,0.7853981633974483,0.8660254037844386,1,1.4142135623730951,1.5707963267948966,1.7320508075688772,2,2.8284271247461903,3,3.141592653589793,3.4641016151377544,4,4.242640687119286,4.71238898038469,5,5.196152422706632,5.656854249492381,6,6.283185307179586,6.928203230275509,7,7.0710678118654755,7.853981633974483,8,8.485281374238571,8.660254037844386,9,9.42477796076938,9.899494936611665,10,10.392304845413264,10.995574287564276,11,11.313708498984761,12,12.12435565298214,12.566370614359172,12.727922061357857,13,13.856406460551018,14,14.137166941154069,14.142135623730951,15,15.556349186104047,15.588457268119894,15.707963267948966,16.970562748477143,17.27875959474386,17.32050807568877,18.38477631085024,18.84955592153876,19.05255888325765,19.79898987322333,20.420352248333657,20.784609690826528,21.213203435596427,21.991148575128552,22.516660498395403,23.561944901923447,24.24871130596428,25.980762113533157];
var ALGS = [[1,1,0,1,0,0,1,0,0,0],[0,1,1,1,0,0,1,0,0,0],[0,1,0,1,0,1,1,0,0,0],[1,0,0,1,1,0,1,0,0,0],[1,0,0,1,0,0,1,0,1,0],[1,0,1,0,0,1,1,1,1,0],[1,0,0,0,0,0,1,1,1,0],[0,0,0,0,0,0,1,1,1,1]];
var FACTORY = [{"name":"Bass, Leads & Plucks","presets":[{"n":"Init","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":8,"o1_sh":0,"o1_rs":0,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":0,"o2_vel":0,"o2_ar":31,"o2_d1r":0,"o2_d1l":15,"o2_d2r":0,"o2_rr":8,"o2_sh":0,"o2_rs":0,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":0,"o3_vel":0,"o3_ar":31,"o3_d1r":0,"o3_d1l":15,"o3_d2r":0,"o3_rr":8,"o3_sh":0,"o3_rs":0,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":0,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":8,"o4_sh":0,"o4_rs":0,"o4_ls":0,"o4_am":0,"alg":1,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":20,"vol":25,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Rubber Sub","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":1,"o1_ar":31,"o1_d1r":9,"o1_d1l":12,"o1_d2r":0,"o1_rr":10,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":79,"o2_vel":4,"o2_ar":31,"o2_d1r":14,"o2_d1l":7,"o2_d2r":0,"o2_rr":10,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":62,"o3_vel":0,"o3_ar":31,"o3_d1r":16,"o3_d1l":0,"o3_d2r":0,"o3_rr":10,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":0,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":8,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":48.93,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Solid Pluck","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":8,"o1_d1l":13,"o1_d2r":0,"o1_rr":9,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":76,"o2_vel":3,"o2_ar":31,"o2_d1r":13,"o2_d1l":9,"o2_d2r":0,"o2_rr":9,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":4,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":70,"o3_vel":0,"o3_ar":31,"o3_d1r":15,"o3_d1l":4,"o3_d2r":0,"o3_rr":9,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":8,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":55,"o4_vel":0,"o4_ar":31,"o4_d1r":17,"o4_d1l":0,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":2,"fb":3,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":46.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Wood Slap","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":12,"o1_d1l":10,"o1_d2r":0,"o1_rr":11,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":10,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":72,"o2_vel":5,"o2_ar":31,"o2_d1r":19,"o2_d1l":0,"o2_d2r":0,"o2_rr":11,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":82,"o3_vel":0,"o3_ar":31,"o3_d1r":10,"o3_d1l":11,"o3_d2r":0,"o3_rr":11,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":64,"o4_vel":0,"o4_ar":31,"o4_d1r":14,"o4_d1l":6,"o4_d2r":0,"o4_rr":11,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":4,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":52.23,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Steel Growl","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":6,"o1_d1l":13,"o1_d2r":0,"o1_rr":10,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":0,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":72,"o2_vel":0,"o2_ar":31,"o2_d1r":8,"o2_d1l":11,"o2_d2r":0,"o2_rr":10,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":8,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":64,"o3_vel":0,"o3_ar":31,"o3_d1r":12,"o3_d1l":8,"o3_d2r":0,"o3_rr":10,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":70,"o4_vel":0,"o4_ar":31,"o4_d1r":6,"o4_d1l":12,"o4_d2r":0,"o4_rr":10,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":3,"fb":6,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":8,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":42.05,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Glass Lead","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":-2,"o1_fix":0,"o1_fhz":50,"o1_lvl":86,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":9,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":8,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":74,"o2_vel":0,"o2_ar":31,"o2_d1r":0,"o2_d1l":15,"o2_d2r":0,"o2_rr":9,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":99,"o3_vel":0,"o3_ar":31,"o3_d1r":4,"o3_d1l":13,"o3_d2r":0,"o3_rr":9,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":72,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":7,"fb":6,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":55,"lf_dly":40,"lf_syn":0,"lf_pmd":30,"lf_amd":0,"lf_pms":4,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":15,"drift":25,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":62.1,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Square Reed","s":{"o1_wav":1,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":9,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":60,"o2_vel":0,"o2_ar":20,"o2_d1r":0,"o2_d1l":13,"o2_d2r":0,"o2_rr":9,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":1,"o3_crs":8,"o3_fin":0,"o3_det":3,"o3_fix":0,"o3_fhz":50,"o3_lvl":70,"o3_vel":0,"o3_ar":31,"o3_d1r":0,"o3_d1l":15,"o3_d2r":0,"o3_rr":9,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":8,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":52,"o4_vel":0,"o4_ar":20,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":52,"lf_dly":45,"lf_syn":0,"lf_pmd":22,"lf_amd":0,"lf_pms":4,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":10,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":48.93,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Chrome Scream","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":3,"o1_d1l":13,"o1_d2r":0,"o1_rr":10,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":8,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":78,"o2_vel":0,"o2_ar":31,"o2_d1r":5,"o2_d1l":12,"o2_d2r":0,"o2_rr":10,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":10,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":64,"o3_vel":0,"o3_ar":31,"o3_d1r":6,"o3_d1l":11,"o3_d2r":0,"o3_rr":10,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":70,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":10,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":7,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":58,"lf_dly":30,"lf_syn":0,"lf_pmd":30,"lf_amd":0,"lf_pms":4,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":6,"drift":15,"vmode":2,"udet":35,"hold":0,"spread":25,"vol":42.05,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Kalimba Drop","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":13,"o1_d1l":0,"o1_d2r":0,"o1_rr":11,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":22,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":66,"o2_vel":3,"o2_ar":31,"o2_d1r":20,"o2_d1l":0,"o2_d2r":0,"o2_rr":11,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":8,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":80,"o3_vel":0,"o3_ar":31,"o3_d1r":14,"o3_d1l":0,"o3_d2r":0,"o3_rr":11,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":31,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":52,"o4_vel":0,"o4_ar":31,"o4_d1r":22,"o4_d1l":0,"o4_d2r":0,"o4_rr":12,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":40,"vol":67.72,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Digital Harp","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":11,"o1_d1l":0,"o1_d2r":0,"o1_rr":9,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":8,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":84,"o2_vel":0,"o2_ar":31,"o2_d1r":12,"o2_d1l":0,"o2_d2r":0,"o2_rr":9,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":13,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":72,"o3_vel":0,"o3_ar":31,"o3_d1r":14,"o3_d1l":0,"o3_d2r":0,"o3_rr":9,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":70,"o4_vel":0,"o4_ar":31,"o4_d1r":15,"o4_d1l":0,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":6,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":50,"vol":64.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Keys, Organs & Bells","presets":[{"n":"Tine Piano","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":2,"o1_ar":31,"o1_d1r":8,"o1_d1l":0,"o1_d2r":0,"o1_rr":7,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":72,"o2_vel":5,"o2_ar":31,"o2_d1r":9,"o2_d1l":0,"o2_d2r":0,"o2_rr":7,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":86,"o3_vel":2,"o3_ar":31,"o3_d1r":9,"o3_d1l":0,"o3_d2r":0,"o3_rr":7,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":42,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":64,"o4_vel":4,"o4_ar":31,"o4_d1r":15,"o4_d1l":0,"o4_d2r":0,"o4_rr":8,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":40,"vol":52.23,"tune":0,"bendv":2,"cho":1,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Bark Piano","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":2,"o1_ar":31,"o1_d1r":9,"o1_d1l":0,"o1_d2r":0,"o1_rr":8,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":78,"o2_vel":6,"o2_ar":31,"o2_d1r":10,"o2_d1l":0,"o2_d2r":0,"o2_rr":8,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":90,"o3_vel":2,"o3_ar":31,"o3_d1r":10,"o3_d1l":0,"o3_d2r":0,"o3_rr":8,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":42,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":70,"o4_vel":6,"o4_ar":31,"o4_d1r":16,"o4_d1l":0,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":2,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":30,"vol":46.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Clav Snap","s":{"o1_wav":2,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":13,"o1_d1l":6,"o1_d2r":0,"o1_rr":13,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":10,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":74,"o2_vel":4,"o2_ar":31,"o2_d1r":15,"o2_d1l":5,"o2_d2r":0,"o2_rr":13,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":58,"o3_vel":0,"o3_ar":31,"o3_d1r":18,"o3_d1l":0,"o3_d2r":0,"o3_rr":13,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":0,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":8,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":20,"vol":73.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Drawbar Pop","s":{"o1_wav":0,"o1_crs":0,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":93,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":12,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":96,"o2_vel":0,"o2_ar":31,"o2_d1r":0,"o2_d1l":15,"o2_d2r":0,"o2_rr":12,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":8,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":90,"o3_vel":0,"o3_ar":31,"o3_d1r":0,"o3_d1l":15,"o3_d2r":0,"o3_rr":12,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":10,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":86,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":12,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":8,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":30,"vol":36.13,"tune":0,"bendv":2,"cho":2,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Click Organ","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":96,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":13,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":1,"o2_wav":0,"o2_crs":8,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":90,"o2_vel":0,"o2_ar":31,"o2_d1r":0,"o2_d1l":15,"o2_d2r":0,"o2_rr":13,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":1,"o3_wav":0,"o3_crs":10,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":82,"o3_vel":0,"o3_ar":31,"o3_d1r":0,"o3_d1l":15,"o3_d2r":0,"o3_rr":13,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":13,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":84,"o4_vel":0,"o4_ar":31,"o4_d1r":15,"o4_d1l":0,"o4_d2r":0,"o4_rr":13,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":8,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":45,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":45,"lf_pms":3,"lf_ams":1,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":30,"vol":43.9,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Crystal Bell","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":5,"o1_d1l":0,"o1_d2r":0,"o1_rr":4,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":12,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":78,"o2_vel":0,"o2_ar":31,"o2_d1r":6,"o2_d1l":0,"o2_d2r":0,"o2_rr":4,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":2,"o3_fix":0,"o3_fhz":50,"o3_lvl":88,"o3_vel":0,"o3_ar":31,"o3_d1r":6,"o3_d1l":0,"o3_d2r":0,"o3_rr":4,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":23,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":68,"o4_vel":0,"o4_ar":31,"o4_d1r":8,"o4_d1l":0,"o4_d2r":0,"o4_rr":5,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":3,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":50,"vol":63.45,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Tubular","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":4,"o1_d1l":0,"o1_d2r":0,"o1_rr":3,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":5,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":80,"o2_vel":0,"o2_ar":31,"o2_d1r":5,"o2_d1l":0,"o2_d2r":0,"o2_rr":3,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":9,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":86,"o3_vel":0,"o3_ar":31,"o3_d1r":5,"o3_d1l":0,"o3_d2r":0,"o3_rr":3,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":12,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":68,"o4_vel":0,"o4_ar":31,"o4_d1r":7,"o4_d1l":0,"o4_d2r":0,"o4_rr":4,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":2,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":40,"vol":64.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Toy Marimba","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":12,"o1_d1l":0,"o1_d2r":0,"o1_rr":10,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":13,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":78,"o2_vel":3,"o2_ar":31,"o2_d1r":18,"o2_d1l":0,"o2_d2r":0,"o2_rr":10,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":80,"o3_vel":0,"o3_ar":31,"o3_d1r":13,"o3_d1l":0,"o3_d2r":0,"o3_rr":10,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":31,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":58,"o4_vel":0,"o4_ar":31,"o4_d1r":21,"o4_d1l":0,"o4_d2r":0,"o4_rr":12,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":40,"vol":58.18,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]},{"name":"Brass, Pads & More","presets":[{"n":"Glass Pad","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":-2,"o1_fix":0,"o1_fhz":50,"o1_lvl":95,"o1_vel":0,"o1_ar":14,"o1_d1r":4,"o1_d1l":12,"o1_d2r":0,"o1_rr":6,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":2,"o2_fix":0,"o2_fhz":50,"o2_lvl":92,"o2_vel":0,"o2_ar":14,"o2_d1r":4,"o2_d1l":12,"o2_d2r":0,"o2_rr":6,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":8,"o3_fin":0,"o3_det":1,"o3_fix":0,"o3_fhz":50,"o3_lvl":84,"o3_vel":0,"o3_ar":12,"o3_d1r":4,"o3_d1l":12,"o3_d2r":0,"o3_rr":6,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":72,"o4_vel":0,"o4_ar":10,"o4_d1r":3,"o4_d1l":11,"o4_d2r":0,"o4_rr":6,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":6,"fb":3,"fbdirty":0,"rvb":3,"lf_wav":2,"lf_spd":40,"lf_dly":0,"lf_syn":0,"lf_pmd":12,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":60,"vol":52.23,"tune":0,"bendv":2,"cho":2,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Choir Vowel","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":-2,"o1_fix":0,"o1_fhz":50,"o1_lvl":92,"o1_vel":0,"o1_ar":13,"o1_d1r":3,"o1_d1l":13,"o1_d2r":0,"o1_rr":6,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":2,"o2_fix":0,"o2_fhz":50,"o2_lvl":88,"o2_vel":0,"o2_ar":13,"o2_d1r":3,"o2_d1l":13,"o2_d2r":0,"o2_rr":6,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":1,"o3_fhz":73,"o3_lvl":76,"o3_vel":0,"o3_ar":12,"o3_d1r":3,"o3_d1l":12,"o3_d2r":0,"o3_rr":6,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":64,"o4_vel":0,"o4_ar":12,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":6,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":7,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":48,"lf_dly":0,"lf_syn":0,"lf_pmd":14,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":30,"vmode":0,"udet":35,"hold":0,"spread":60,"vol":52.23,"tune":0,"bendv":2,"cho":2,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Stab Brass","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":22,"o1_d1r":6,"o1_d1l":13,"o1_d2r":0,"o1_rr":9,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":82,"o2_vel":3,"o2_ar":18,"o2_d1r":8,"o2_d1l":11,"o2_d2r":0,"o2_rr":9,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":70,"o3_vel":0,"o3_ar":19,"o3_d1r":8,"o3_d1l":11,"o3_d2r":0,"o3_rr":9,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":68,"o4_vel":0,"o4_ar":20,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":9,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":5,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":52,"lf_dly":45,"lf_syn":0,"lf_pmd":25,"lf_amd":0,"lf_pms":4,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":40,"vol":37.72,"tune":0,"bendv":2,"cho":1,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Velvet Horns","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":18,"o1_d1r":4,"o1_d1l":13,"o1_d2r":0,"o1_rr":8,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":4,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":74,"o2_vel":3,"o2_ar":16,"o2_d1r":6,"o2_d1l":11,"o2_d2r":0,"o2_rr":8,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":2,"o3_fix":0,"o3_fhz":50,"o3_lvl":95,"o3_vel":0,"o3_ar":18,"o3_d1r":4,"o3_d1l":13,"o3_d2r":0,"o3_rr":8,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":70,"o4_vel":0,"o4_ar":17,"o4_d1r":6,"o4_d1l":11,"o4_d2r":0,"o4_rr":8,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":3,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":50,"lf_dly":55,"lf_syn":0,"lf_pmd":20,"lf_amd":0,"lf_pms":4,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":50,"vol":36.93,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Metal Hit","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":17,"o1_d1l":0,"o1_d2r":0,"o1_rr":13,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":5,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":90,"o2_vel":0,"o2_ar":31,"o2_d1r":18,"o2_d1l":0,"o2_d2r":0,"o2_rr":13,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":1,"o3_fhz":68,"o3_lvl":84,"o3_vel":0,"o3_ar":31,"o3_d1r":20,"o3_d1l":0,"o3_d2r":0,"o3_rr":13,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":23,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":76,"o4_vel":0,"o4_ar":31,"o4_d1r":19,"o4_d1l":0,"o4_d2r":0,"o4_rr":13,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":7,"fbdirty":1,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":30,"vol":64.85,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Log Drum","s":{"o1_wav":0,"o1_crs":0,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":15,"o1_d1l":0,"o1_d2r":0,"o1_rr":14,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":5,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":74,"o2_vel":0,"o2_ar":31,"o2_d1r":21,"o2_d1l":0,"o2_d2r":0,"o2_rr":14,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":4,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":86,"o3_vel":0,"o3_ar":31,"o3_d1r":16,"o3_d1l":0,"o3_d2r":0,"o3_rr":14,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":9,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":58,"o4_vel":0,"o4_ar":31,"o4_d1r":22,"o4_d1l":0,"o4_d2r":0,"o4_rr":14,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":5,"fb":0,"fbdirty":0,"rvb":0,"lf_wav":2,"lf_spd":35,"lf_dly":0,"lf_syn":0,"lf_pmd":0,"lf_amd":0,"lf_pms":3,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":20,"vol":70.7,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}},{"n":"Data Stream","s":{"o1_wav":0,"o1_crs":4,"o1_fin":0,"o1_det":0,"o1_fix":0,"o1_fhz":50,"o1_lvl":99,"o1_vel":0,"o1_ar":31,"o1_d1r":0,"o1_d1l":15,"o1_d2r":0,"o1_rr":10,"o1_sh":0,"o1_rs":1,"o1_ls":0,"o1_am":0,"o2_wav":0,"o2_crs":10,"o2_fin":0,"o2_det":0,"o2_fix":0,"o2_fhz":50,"o2_lvl":76,"o2_vel":0,"o2_ar":31,"o2_d1r":0,"o2_d1l":15,"o2_d2r":0,"o2_rr":10,"o2_sh":0,"o2_rs":1,"o2_ls":0,"o2_am":0,"o3_wav":0,"o3_crs":5,"o3_fin":0,"o3_det":0,"o3_fix":0,"o3_fhz":50,"o3_lvl":60,"o3_vel":0,"o3_ar":31,"o3_d1r":0,"o3_d1l":15,"o3_d2r":0,"o3_rr":10,"o3_sh":0,"o3_rs":1,"o3_ls":0,"o3_am":0,"o4_wav":0,"o4_crs":4,"o4_fin":0,"o4_det":0,"o4_fix":0,"o4_fhz":50,"o4_lvl":64,"o4_vel":0,"o4_ar":31,"o4_d1r":0,"o4_d1l":15,"o4_d2r":0,"o4_rr":10,"o4_sh":0,"o4_rs":1,"o4_ls":0,"o4_am":0,"alg":1,"fb":5,"fbdirty":0,"rvb":0,"lf_wav":3,"lf_spd":68,"lf_dly":0,"lf_syn":0,"lf_pmd":99,"lf_amd":0,"lf_pms":6,"lf_ams":0,"flt":0,"fcut":100,"fres":0,"fenv":0,"fkbd":0,"fvel":0,"fa":0,"fd":40,"fsu":100,"fr":30,"dac":1,"hq":1,"glide":0,"drift":15,"vmode":0,"udet":35,"hold":0,"spread":30,"vol":38.55,"tune":0,"bendv":2,"cho":0,"chlvl":100,"dlyon":0,"dlydiv":4,"dlyfb":35,"dlymix":25,"dlytone":55,"dlypp":1,"revon":0,"revsize":45,"revdamp":50,"revmix":22}}]}];
var SOUND_KEYS = ["o1_wav","o1_crs","o1_fin","o1_det","o1_fix","o1_fhz","o1_lvl","o1_vel","o1_ar","o1_d1r","o1_d1l","o1_d2r","o1_rr","o1_sh","o1_rs","o1_ls","o1_am","o2_wav","o2_crs","o2_fin","o2_det","o2_fix","o2_fhz","o2_lvl","o2_vel","o2_ar","o2_d1r","o2_d1l","o2_d2r","o2_rr","o2_sh","o2_rs","o2_ls","o2_am","o3_wav","o3_crs","o3_fin","o3_det","o3_fix","o3_fhz","o3_lvl","o3_vel","o3_ar","o3_d1r","o3_d1l","o3_d2r","o3_rr","o3_sh","o3_rs","o3_ls","o3_am","o4_wav","o4_crs","o4_fin","o4_det","o4_fix","o4_fhz","o4_lvl","o4_vel","o4_ar","o4_d1r","o4_d1l","o4_d2r","o4_rr","o4_sh","o4_rs","o4_ls","o4_am","alg","fb","fbdirty","rvb","lf_wav","lf_spd","lf_dly","lf_syn","lf_pmd","lf_amd","lf_pms","lf_ams","flt","fcut","fres","fenv","fkbd","fvel","fa","fd","fsu","fr","dac","hq","glide","drift","vmode","udet","hold","spread","vol","tune","bendv","cho","chlvl","dlyon","dlydiv","dlyfb","dlymix","dlytone","dlypp","revon","revsize","revdamp","revmix"];
var PRODUCT = 'STS-TX8', ON_ACCENT = [0.02, 0.1, 0.07];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-TX8 — the keyboard brain: which of the eight voices plays which key.
//   POLY 1   a key held again takes its own voice; else the voice let go the longest ago, so released notes ring on
//   POLY 2   the first free voice in a fixed order, even if it is still ringing: a released note is cut by the next
//   SOLO     one voice, the last key; every new key strikes again; letting go returns to the lowest key still held
//   UNISON   the eight voices stacked on the last key, spread by DETUNE; strikes and returns like SOLO
//   HOLD keeps the released keys sounding until it is switched off.
// io: { get(k) → the parameter's value, write(i, [note, vel, gate, 0]) (no new attack), trigger(i, […]) (a new
// attack), active(i) → the voice still sounds, set(name, v) → an engine parameter }
function tx8Brain(io) {
  var NV = 8, clock = 0, V = [], held = [], phys = {}, i;
  for (i = 0; i < NV; i++) V.push({ note: -1, vel: 0, gate: 0, at: 0, off: 0 });
  function vmode() { return Math.round(io.get('vmode')); }
  function put(v, attack) { var x = V[v], row = [x.note < 0 ? 60 : x.note, x.vel, x.gate, 0]; if (attack) io.trigger(v, row); else io.write(v, row); }
  function start(v, note, vel) { V[v].note = note; V[v].vel = vel; V[v].gate = 1; V[v].at = ++clock; put(v, true); }
  function stop(v) { if (V[v].gate) { V[v].gate = 0; V[v].off = ++clock; put(v, false); } }
  // the engine's share: unison detune and its level, only in UNISON
  function mode() { var u = vmode() === 3; io.set('udet', u ? io.get('udet') / 100 : 0); io.set('ugain', u ? Math.pow(NV, -0.3) : 1); }
  function lowest() { var k = held[0], j; for (j = 1; j < held.length; j++) if (held[j].n < k.n) k = held[j]; return k; }
  // SOLO / UNISON: k the key to sound; strike = a new attack
  function mono(k, strike) {
    var n = vmode() === 3 ? NV : 1, j;
    for (j = 0; j < n; j++) { if (!k) stop(j); else if (!strike && V[j].gate) { V[j].note = k.n; put(j, false); } else start(j, k.n, k.v); }
  }
  function oldestHeld() { var v = 0, j; for (j = 1; j < NV; j++) if (V[j].at < V[v].at) v = j; return v; }
  function poly1(n, vel) {
    var v = -1, j;
    for (j = 0; j < NV && v < 0; j++) if (V[j].note === n && (V[j].gate || io.active(j))) v = j;   // the same key again
    if (v < 0) { for (j = 0; j < NV; j++) if (!V[j].gate && (v < 0 || V[j].off < V[v].off)) v = j; } // the voice let go the longest ago
    if (v < 0) v = oldestHeld();
    start(v, n, vel);
  }
  function poly2(n, vel) {
    var v = -1, j;
    for (j = 0; j < NV && v < 0; j++) if (!V[j].gate) v = j;   // the first free voice in order, ringing or not
    if (v < 0) v = oldestHeld();
    start(v, n, vel);
  }
  function polyOff(n) { for (var j = 0; j < NV; j++) if (V[j].gate && V[j].note === n) stop(j); }
  function down(n, vel) {
    var m = vmode();
    held = held.filter(function (k) { return k.n !== n; }); held.push({ n: n, v: vel });
    if (m === 0) poly1(n, vel); else if (m === 1) poly2(n, vel); else mono(held[held.length - 1], true);
  }
  function up(n) {
    var m = vmode(), sounding = -1, j;
    for (j = 0; j < NV; j++) if (V[j].gate) { sounding = V[j].note; break; }
    held = held.filter(function (k) { return k.n !== n; });
    if (m < 2) polyOff(n);
    else if (!held.length) mono(null, false);
    else if (sounding === n) mono(lowest(), true);   // the sounding key let go: the lowest key still held strikes
  }
  return {
    voices: V,
    noteOn: function (n, vel) { mode(); phys[n] = 1; down(n, vel); },
    noteOff: function (n) { if (!phys[n]) return; delete phys[n]; if (io.get('hold') > 0.5) return; up(n); },
    /** HOLD switched off: let go of every key no finger is on */
    holdChanged: function () { if (io.get('hold') > 0.5) return; held.slice().forEach(function (k) { if (!phys[k.n]) up(k.n); }); },
    /** a change of voice mode: everything off, the engine's share refreshed */
    reset: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); mode(); },
    allOff: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); },
    refresh: mode,
  };
}

//
// STS-TX8 — the whole device face + brain (one embedded v8ui), drawn with the STS kit. Adapted from
// STS-J106's.
// Injected by the build: VERSION, STS_MARK, Q (the engine's layout), PARAMS, RATIOS, ALGS.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI through the keyboard brain
// (POLY 1, POLY 2, SOLO, UNISON, HOLD), writes the voice table and animates the display from the engine's meter buffer.
// The display is an LCD (green on black): the algorithm drawn, each operator lit by its envelope as you play, and the
// selected operator's envelope.
//
// Messages in:  bufnames <meter> <voice table> <pattern> · tplay <0/1> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (the preset dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-TX8's colours in the family: LCD green (its accent), black (the second colour: the display's ground and the ink
// on lit keys), a pale mint and silver for the small controls
var LCD = [0.36, 0.93, 0.7], MINT = [0.74, 0.97, 0.87], SILVER = [0.8, 0.83, 0.88], LCD_BG = [0.012, 0.035, 0.03];
var COBALT = LCD, ICE = MINT, SKY = SILVER;   // the names the shared pages draw with
ACCENT = LCD; MARK_A = LCD; MARK_B = MINT; WORD_B = [0.62, 1, 0.86];
var PRODUCT = PRODUCT || 'STS-TX8';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vt: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
var B = tx8Brain({
  get: function (k) { return vals[k]; },
  set: function (k, v) { outlet(0, k, v); },
  active: function (i) { if (!buf.meter) return false; var e = buf.meter.peek(1, Q.M_VOICE + i * Q.M_VSTRIDE + 2, 4); if (!Array.isArray(e)) e = [e]; return Math.max.apply(null, e) > 0.00001; },
  write: function (i, r) { if (buf.vt) { buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2]]); buf.vt.poke(1, i * Q.VT_STRIDE + 4, r[3]); } },
  trigger: function (i, r) { if (buf.vt) { var t = buf.vt.peek(1, i * Q.VT_STRIDE + 3, 1); t = Array.isArray(t) ? t[0] : t; buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2], (t | 0) + 1, r[3]]); } noteFlash = 1; },
});
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vt = new Buffer(v); outlet(0, 'vtab', v);
  for (var i = 0; i < Q.VOICES; i++) buf.vt.poke(1, i * Q.VT_STRIDE, [60, 0, 0, 0, 0]);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); B.reset(); writePattern(); writeArp(); seqVoices(); startPresets();
  mgraphics.redraw();
}
function changed(k) {
  if (k === 'vmode') B.reset();
  else if (k === 'hold') B.holdChanged();
  else if (k === 'udet') B.refresh();
  seqParam(k);
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) changed(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int' || p.unit === 'note' || p.unit === 'st') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) changed(k); }
  dirty = true;
}
function midinote(n, v) { if (seqMidi(n, v)) { if (v > 0) noteFlash = 1; return; } if (v > 0) B.noteOn(n, v / 127); else B.noteOff(n); }
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it by its range) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
var wheelPos = 0;
function cc(n, v) { if (n === 1) { wheelPos = v / 127; outlet(0, 'wheel', wheelPos); dirty = true; } else if (n === 64) { } else if ((n === 123 || n === 120) && v === 0) B.allOff(); }
var liveReady = false;
function liveready() { liveReady = true; }

// ==== help ==============================================================================================
var lastInfo = '';
var OP_INFO = {
  wav: 'The operator\'s wave: the sine and seven shapes made from it (squared, half cycles, double speed). Brighter shapes give more harmonics when modulated or modulating.',
  crs: 'Frequency ratio to the key: 64 steps, the multiples 0.5 … 15 of 1, √2, π/2 and √3. Whole numbers sound harmonic, the others bell-like.',
  fin: 'Fine: adds up to one more ratio (0 … 100 %).', det: 'Detune: a few cents up or down, to beat against another operator.',
  fix: 'Fixed: the operator ignores the keys and plays FIX HZ (for drums, noises and formants).', fhz: 'The fixed frequency, 1 Hz … 10 kHz (with FIXED on).',
  lvl: 'Output level 0 – 99, 0.75 dB a step. On a carrier it is volume; on a modulator it is the depth of FM, so a few steps change the brightness a lot.',
  vel: 'Velocity sensitivity 0 – 7: how much softer the operator gets when you play softer. On a modulator, softer = darker.',
  ar: 'Attack rate 0 – 31: 31 is instant, lower is slower, 0 never starts.', d1r: 'Decay 1 rate: how fast it falls from the top to D1L (0 = it stays at the top).',
  d1l: 'Decay 1 level: where decay 1 stops, 15 = the top, each step 3 dB lower, 0 = silence.', d2r: 'Decay 2 rate: from D1L on, while the key is held (0 = it holds at D1L).',
  rr: 'Release rate 1 – 15: how fast it fades after you let go (15 fastest).', sh: 'EG shift: squeezes the envelope\'s depth to 48, 24 or 12 dB, so a modulator never fades out completely.',
  rs: 'Rate scaling 0 – 3: higher notes get faster envelopes, as on a real instrument.', ls: 'Level scaling: higher notes get quieter (above C3).',
  am: 'The LFO\'s amplitude modulation reaches this operator (depth AMD × AMS).',
};
var INFO = {
  alg: 'How the four operators are wired: which ones you hear (carriers, at the bottom) and which ones modulate them. The display draws it.',
  fb: 'Feedback on OP4: it modulates itself, from a sine (0) to a bright saw (7).', fbdirty: 'Dirty: the feedback raw and stronger, so it turns to noise at the top.',
  rvb: 'Reverb rate: below −20 dB each release turns into a slower tail, a room after the note (each step a slope twice as fast).',
  lf_wav: 'LFO wave: saw up, square, triangle or sample-and-hold.', lf_spd: 'LFO speed, 0.05 Hz – 50 Hz.', lf_dly: 'LFO delay: it waits, then fades in (after you play with every key up before).',
  lf_syn: 'Sync: each new note restarts the LFO.', lf_pmd: 'Pitch modulation depth. The mod wheel adds to it.', lf_amd: 'Amplitude modulation depth (on the operators with AM on).',
  lf_pms: 'Pitch sensitivity 0 – 7: how far the LFO bends the pitch at full depth (7 = most of an octave).', lf_ams: 'Amplitude sensitivity 0 – 3.',
  flt: 'An optional filter after the operators: off (the classic way), low-pass 12 or 24 dB, high-pass, band-pass.', fcut: 'Cutoff, 20 Hz – 20 kHz.', fres: 'Resonance.',
  fenv: 'The filter envelope on the cutoff, up or down.', fkbd: 'How far the cutoff follows the keys.', fvel: 'Velocity on the cutoff.',
  fa: 'Filter envelope attack.', fd: 'Filter envelope decay.', fsu: 'Filter envelope sustain.', fr: 'Filter envelope release.',
  dac: 'The converter of the late 80s: a floating-point grain that follows the level and a softer top. Off = clean.', hq: 'Oversampling: 4× keeps even the brightest FM clean; 2× uses less CPU.',
  glide: 'Portamento: the time per octave.', drift: 'Drift: a slow wander of the pitch and a small offset for each note, like an old machine warming up.',
  vmode: 'POLY 1: eight voices in turn, a released note rings on. POLY 2: the first free voice, a released note is cut. SOLO: one voice, back to the lowest key held. UNISON: all eight on one key.',
  udet: 'How far the eight voices spread their tuning in UNISON.', hold: 'Keeps the keys sounding after you let go.',
  spread: 'Places the eight voices across the stereo field.', vol: 'Output level (25 % = the starting level, 0 dB; 100 % = +24 dB).', tune: 'Master tune, ±1 semitone.', bendv: 'Pitch bend range in semitones.',
  cho: 'Chorus: I slow and wide, II faster, I+II a fast shimmer.', chlvl: 'How much chorus.',
  dlyon: 'Delay, in time with Live\'s tempo.', dlydiv: 'The echo\'s note value.', dlyfb: 'How many echoes.', dlymix: 'How loud the echoes are.',
  dlytone: 'Darker or brighter echoes.', dlypp: 'Echoes bounce left and right.', revon: 'Reverb.', revsize: 'The reverb\'s length.', revdamp: 'How soon the highs fade.', revmix: 'How much reverb you hear.',
};
function infoOf(k) { var m = /^o\d_(\w+)$/.exec(k); return m ? OP_INFO[m[1]] : INFO[k]; }
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, infoOf(k) || ''] : ['STS-TX8', 'Four operators, eight algorithms. Drag knobs and faders (Shift = fine, double-click = reset). Click an operator on the display to edit it.'];
  if (id && id.indexOf('opbox:') === 0) t = ['Operator ' + id.split(':')[1], 'Click to edit this operator. It lights with its envelope as you play.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false, page = 0, opSel = 1;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fs: 48000, active: 0, lfo: 0, lamt: 0, cha: 3, chb: 3, v: [] }, scope = [], noteFlash = 0, overlay = { text: '', label: '', a: 0 }, spin = 0, lit = [0, 0, 0, 0];
for (var ev = 0; ev < 8; ev++) eng.v.push({ env: 0, pitch: 60, op: [0, 0, 0, 0] });
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, Q.SCOPE); if (!Array.isArray(h)) return;
  for (var i = 0; i < Q.VOICES; i++) { var b = Q.M_VOICE + i * Q.M_VSTRIDE; eng.v[i] = { env: h[b], pitch: h[b + 1], op: [h[b + 2], h[b + 3], h[b + 4], h[b + 5]] }; }
  readSeq(h);
  eng.fs = h[Q.M_FS] || 48000; eng.active = h[Q.M_ACTIVE]; eng.lfo = h[Q.M_LFO]; eng.lamt = h[Q.M_LFOAMT]; eng.cha = h[Q.M_CHA]; eng.chb = h[Q.M_CHB];
  var raw = buf.meter.peek(1, Q.SCOPE, Q.SCOPE_LEN);
  if (Array.isArray(raw)) { var pos = h[Q.M_SCPOS] | 0; scope = []; for (var j = 0; j < Q.SCOPE_LEN; j++) scope.push(raw[(pos + 1 + j) % Q.SCOPE_LEN]); }
}
/** the loudest voice (the display follows it) */
function leadVoice() { var b = -1; for (var i = 0; i < Q.VOICES; i++) if (eng.v[i].env > 0.002 && (b < 0 || eng.v[i].env > eng.v[b].env)) b = i; return b; }
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  // each operator's light: its envelope in the loudest voice, eased so the display breathes rather than flickers
  var lv = leadVoice();
  for (var o = 0; o < 4; o++) { var tgt = lv >= 0 ? eng.v[lv].op[o] : 0, d2 = tgt - lit[o]; if (Math.abs(d2) > 0.002) { lit[o] += d2 * 0.45; moving = true; } else lit[o] = tgt; }
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.active > 0) spin += 0.006;
  if (eng.active > 0 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== formatting ========================================================================================
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
/** the engine's rate laws: attack to the top, 96 dB of fall */
function attackT(r) { return r < 0.5 ? Infinity : Math.max(0.001, 15 * Math.pow(2, (1 - r) / 2.3)); }
function fallT(r) { return r < 0.5 ? Infinity : Math.max(0.003, 30 * Math.pow(2, (1 - r) / 2.4)); }
function ratioText(v) { var r = RATIOS[Math.max(0, Math.min(63, Math.round(v)))]; return r < 10 ? r.toFixed(r === Math.round(r) ? 1 : 2) : r.toFixed(r === Math.round(r) ? 0 : 1); }
function fixHz(v) { return Math.pow(10000, v / 100); }
function fmt(k, v) {
  var p = spec[k], m = /^o\d_(\w+)$/.exec(k), s = m ? m[1] : k;
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  v = Math.round(v * 100) / 100;
  if (s === 'crs') return '× ' + ratioText(v);
  if (s === 'fin') return '+' + Math.round(v) + '%';
  if (s === 'det') return (v > 0 ? '+' : '') + Math.round(v);
  if (s === 'fhz') return hz(fixHz(v));
  if (s === 'lvl') return Math.round(v) + (v < 0.5 ? ' · OFF' : ' · ' + ((Math.round(v) - 99) * 0.75).toFixed(1) + ' dB');
  if (s === 'ar') return Math.round(v) + (v < 0.5 ? ' · OFF' : ' · ' + secs(attackT(Math.round(v))));
  if (s === 'd1r' || s === 'd2r') return Math.round(v) + (v < 0.5 ? ' · HOLD' : ' · ' + secs(fallT(Math.round(v))));
  if (s === 'rr') return Math.round(v) + ' · ' + secs(fallT(2 * Math.round(v) + 1));
  if (s === 'd1l') return Math.round(v) + (v > 14.5 ? ' · TOP' : v < 0.5 ? ' · OFF' : ' · −' + (15 - Math.round(v)) * 3 + ' dB');
  if (s === 'vel' || s === 'rs' || s === 'ls') return '' + Math.round(v);
  if (k === 'alg') return '' + Math.round(v);
  if (k === 'fb') return '' + Math.round(v);
  if (k === 'rvb') return v < 0.5 ? 'OFF' : (1.5 * Math.pow(2, Math.round(v) - 1)).toFixed(1) + ' dB/s';
  if (k === 'lf_spd') { var f = 0.05 * Math.pow(2, v / 9.9); return (f < 10 ? f.toFixed(2) : f.toFixed(1)) + ' Hz'; }
  if (k === 'lf_dly') { var d = v / 99; return d < 0.005 ? 'OFF' : secs(3 * d * d) + ' + ' + secs(0.05 + 1.95 * d); }
  if (k === 'lf_pmd' || k === 'lf_amd' || k === 'lf_pms' || k === 'lf_ams' || k === 'bendv') return k === 'bendv' ? '±' + Math.round(v) + ' st' : '' + Math.round(v);
  if (k === 'fcut') return hz(20 * Math.pow(2, v / 100 * 10));
  if (k === 'fa') return secs(0.0006 * Math.pow(6500, v / 100));
  if (k === 'fd' || k === 'fr') return secs(0.004 * Math.pow(3500, v / 100));
  if (k === 'glide') return v < 0.5 ? 'OFF' : secs(2 * (v / 100) * (v / 100)) + '/oct';
  if (k === 'tune') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + ' ct';
  if (k === 'udet') return '±' + Math.round(40 * (v / 100) * (v / 100)) + ' ct';
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 40 * Math.log(v / 25) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  if (p && p.min < 0) return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + '%';
  return Math.round(v) + '%';
}

// ==== controls ===========================================================================================
// The family's grid: big knobs on row A, small ones on row B, labels on y 100 and y 156, a hairline between the rows,
// header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5, PX = 364;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
/** a vertical fader: a slot, a lit level, a flat cap; drags like a knob */
function fader(k, cx, label, col) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), id = 'k:' + k, hot = hover === id || (drag && drag.id === id);
  var top = 38, bot = 138, cy = bot - t * (bot - top);
  R.push({ id: id, kind: 'knob', k: k, x: cx - 13, y: top - 8, w: 26, h: bot - top + 32 });
  rr(cx - 1.5, top, 3, bot - top, 1.5); rgba([1, 1, 1], hot ? 0.1 : 0.06); g.fill();
  if (t > 0.003) { g.new_path(); g.move_to(cx, bot); g.line_to(cx, cy); glowStroke(col, hot ? 1 : 0.9, 2.4); }
  for (var i = 0; i <= 10; i++) { var ty = Math.round(bot - (i / 10) * (bot - top)) + 0.5; g.new_path(); g.move_to(cx + 7, ty); g.line_to(cx + (i % 5 ? 9.5 : 11.5), ty); rgba([1, 1, 1], i % 5 ? 0.08 : 0.16); g.set_line_width(1); g.stroke(); }
  rr(cx - 9, cy - 5, 18, 10, 3); vgrad(cy - 5, cy + 5, [[0, [hot ? 0.33 : 0.28, hot ? 0.34 : 0.29, hot ? 0.37 : 0.32], 1], [1, [0.14, 0.145, 0.16], 1]]); g.fill();
  g.new_path(); g.move_to(cx - 6, cy + 0.5); g.line_to(cx + 6, cy + 0.5); rgba(hot ? col : INK, 0.9); g.set_line_width(1.2); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx, LABEL_B, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, LABEL_B, F_BOLD, 7.5, DIM, 1, 0.5, 1.1);
}
/** a stepped rotary switch: a tick per position (the current one lit), the setting written under it while hot */
function rotary(k, cx, cy, r, label, col) {
  var p = spec[k], n = p.e.length, v = Math.round(vals[k]), id = 'st:' + k, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 8, y: cy - r - 8, w: 2 * r + 16, h: 2 * r + 26 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.4, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  var a2 = A0 + (SWEEP * shown[k]) / (n - 1);
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  g.new_path(); g.move_to(cx + Math.cos(a2) * r * 0.3, cy + Math.sin(a2) * r * 0.3); g.line_to(cx + Math.cos(a2) * r * 0.8, cy + Math.sin(a2) * r * 0.8); g.set_line_cap('round'); rgba(col, 1); g.set_line_width(2); g.stroke();
  var ly = cy + r + 15;
  if (hot) text(p.e[v].toUpperCase(), cx, ly, F_MED, 9, col, 1, 0.5, 0.3); else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
/** an on / off switch with its LED */
function sw(k, x, y, w, label, col) { stsLedSwitch('sw:' + k, x, y, w, label, vals[k] > 0.5, col || LCD, k); }
/** a slide switch (an effect on / off) */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [0.92, 0.96, 1], t), 1); g.fill();
}
/** a segmented switch for an integer parameter whose values start above 0 (ALGORITHM 1 … 8) */
function segmentedFrom(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw2 = w / n, base = spec[k].min, pos = shown[k] - base, hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw2; rr(kx, y + 2, sw2 - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw2 - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) - base === i; text(labels[i], x + sw2 * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
/** is operator o (1 … 4) a carrier in the current algorithm? */
function carrier(o) { return ALGS[Math.round(vals.alg) - 1][5 + o] > 0.5; }
/** a level meter: the operator's envelope in the loudest voice */
function opMeter(x, y, w, o) { rr(x, y, w, 3, 1.5); rgba([1, 1, 1], 0.06); g.fill(); var l = clamp01(lit[o - 1]); if (l > 0.003) { rr(x, y, w * l, 3, 1.5); rgba(carrier(o) ? LCD : MINT, 0.9); g.fill(); } }

// ---- ALG: the algorithm, feedback, the reverb tail, and the four operators side by side ---------------------
function algPage() {
  var x = PX, w;
  w = 330; stsSection(x, w, 'ALGORITHM');
  segmentedFrom('sw:alg', 'alg', x + 14, 50, 300, 22, ['1', '2', '3', '4', '5', '6', '7', '8'], LCD); text('WIRING', x + 164, 88, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  rowRule(x, w);
  knob('fb', x + 60, cyB(SMALL), SMALL, 'FEEDBACK', LCD); sw('fbdirty', x + 100, cyB(SMALL) - 8, 66, 'DIRTY', MINT); knob('rvb', x + 250, cyB(SMALL), SMALL, 'REVERB', MINT);
  x += w + 6;
  for (var o = 1; o <= 4; o++) {
    w = 245; var car = carrier(o); stsSection(x, w, 'OP ' + o + (car ? ' · CARRIER' : ' · MODULATOR'), car ? LCD : MINT);
    knob('o' + o + '_lvl', x + 46, cyA(20), 20, 'LEVEL', car ? LCD : MINT); knob('o' + o + '_crs', x + 122, cyA(20), 20, vals['o' + o + '_fix'] > 0.5 ? 'FIXED' : 'RATIO', LCD);
    rotary('o' + o + '_wav', x + 196, cyA(16), 16, 'WAVE', MINT);
    rowRule(x, w); knob('o' + o + '_fin', x + 46, cyB(SMALL), SMALL, 'FINE', SILVER); knob('o' + o + '_det', x + 122, cyB(SMALL), SMALL, 'DETUNE', SILVER);
    pill('opedit:' + o, x + 168, 126, 58, 16, 'EDIT', false, LCD, 'opedit', o);
    opMeter(x + 168, 148, 58, o);
    x += w + 6;
  }
}
// ---- OP: everything of one operator ------------------------------------------------------------------------
function opPage() {
  var x = PX, w, o = opSel, K = function (s) { return 'o' + o + '_' + s; };
  w = 96; stsSection(x, w, 'OPERATOR');
  for (var i = 1; i <= 4; i++) { var car = carrier(i); pill('opsel:' + i, x + 12, 28 + (i - 1) * 26, 72, 20, 'OP ' + i, i === o, car ? LCD : MINT, 'opsel', i); }
  text(carrier(o) ? 'CARRIER' : 'MODULATOR', x + 48, 146, F_BOLD, 7.5, carrier(o) ? LCD : MINT, 1, 0.5, 1.2);
  x += w + 6;
  w = 300; stsSection(x, w, 'FREQUENCY');
  rotary(K('wav'), x + 44, cyA(18), 18, 'WAVE', MINT); knob(K('crs'), x + 140, cyA(20), 20, 'RATIO', LCD); knob(K('fin'), x + 240, cyA(20), 20, 'FINE', LCD);
  rowRule(x, w); knob(K('det'), x + 44, cyB(SMALL), SMALL, 'DETUNE', SILVER); sw(K('fix'), x + 96, cyB(SMALL) - 8, 74, 'FIXED', LCD); knob(K('fhz'), x + 240, cyB(SMALL), SMALL, 'FIX HZ', vals[K('fix')] > 0.5 ? LCD : SILVER);
  x += w + 6;
  w = 250; stsSection(x, w, 'OUTPUT');
  knob(K('lvl'), x + 60, cyA(22), 22, 'LEVEL', carrier(o) ? LCD : MINT); knob(K('vel'), x + 180, cyA(18), 18, 'VELOCITY', MINT);
  rowRule(x, w); knob(K('ls'), x + 60, cyB(SMALL), SMALL, 'LEVEL SCALE', SILVER); sw(K('am'), x + 140, cyB(SMALL) - 8, 80, 'LFO AM', MINT);
  x += w + 6;
  w = 600; stsSection(x, w, 'ENVELOPE', LCD);
  [['ar', 'AR'], ['d1r', 'D1R'], ['d1l', 'D1L'], ['d2r', 'D2R'], ['rr', 'RR']].forEach(function (d, j) { fader(K(d[0]), x + 30 + j * 40, d[1], d[0] === 'd1l' ? MINT : LCD); });
  // the shape, drawn the way the engine runs it (time on a root scale so short and long both read)
  envSketch(x + 222, 34, 230, 70, o, LCD);
  segmented('sw:' + K('sh'), K('sh'), x + 222, 122, 160, 16, ['OFF', '48', '24', '12'], MINT); text('EG SHIFT', x + 302, 156, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  segmented('sw:' + K('rs'), K('rs'), x + 400, 122, 128, 16, ['0', '1', '2', '3'], MINT); text('RATE SCALE', x + 464, 156, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  opMeter(x + 470, 40, 110, o); text('NOW', x + 525, 56, F_BOLD, 7.5, FAINT, 1, 0.5, 1);
}
/** the envelope of operator o: attack, decay 1 to D1L, decay 2 while held, the release; levels in dB (0 … −60) */
function envPoints(o, w, h) {
  var K = function (s) { return vals['o' + o + '_' + s]; }, tA = attackT(K('ar')), t1, l1 = K('d1l') > 14.5 ? 1 : K('d1l') < 0.5 ? 0 : Math.pow(10, -(15 - K('d1l')) * 3 / 20);
  t1 = K('d1r') < 0.5 ? 0 : fallT(K('d1r')) * Math.max(0, -20 * Math.log(Math.max(l1, 1e-5)) / Math.LN10) / 96;
  var tH = 0.6, l2 = K('d2r') < 0.5 ? (K('d1r') < 0.5 ? 1 : l1) : (K('d1r') < 0.5 ? 1 : l1) * Math.pow(10, -(96 * tH / fallT(K('d2r'))) / 20), tR = fallT(2 * K('rr') + 1) * 0.65;
  var lvA = K('d1r') < 0.5 ? 1 : l1;
  var seg = [[Math.min(tA, 4), 1], [Math.min(t1, 4), lvA], [tH, l2], [Math.min(tR, 4), 0]], sx = function (t) { return Math.sqrt(t); };
  var tot = 0; seg.forEach(function (s) { tot += sx(s[0]); }); tot = Math.max(tot, 0.01);
  var y = function (l) { return h - h * Math.max(0, 1 + 20 * Math.log(Math.max(l, 1e-6)) / Math.LN10 / 60); };
  var pts = [[0, h]], acc = 0; seg.forEach(function (s) { acc += sx(s[0]); pts.push([w * acc / tot, y(s[1])]); });
  return pts;
}
function envSketch(x, y, w, h, o, col) {
  var pts = envPoints(o, w, h);
  g.new_path(); pts.forEach(function (p, i) { if (i) g.line_to(x + p[0], y + p[1]); else g.move_to(x + p[0], y + p[1]); }); glowStroke(col, 0.95, 1.6);
  g.new_path(); g.move_to(x, y + h + 0.5); g.line_to(x + w, y + h + 0.5); rgba([1, 1, 1], 0.08); g.set_line_width(1); g.stroke();
  ['A', 'D1', 'D2', 'R'].forEach(function (t, i) { var p0 = pts[i], p1 = pts[i + 1]; if (p1[0] - p0[0] > 12) text(t, x + (p0[0] + p1[0]) / 2, y + h + 12, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6); });
}
// ---- PLAY: LFO, voices, portamento and drift, output -----------------------------------------------------
function playPage() {
  var x = PX, w;
  w = 430; stsSection(x, w, 'LFO'); sw('lf_syn', x + w - 72, 11, 64, 'SYNC'); stsLed(x + w - 84, 17, eng.lfo * eng.lamt > 0, LCD);
  segmented('sw:lf_wav', 'lf_wav', x + 14, 50, 190, 20, ['SAW', 'SQR', 'TRI', 'S&H'], LCD); text('WAVE', x + 109, 88, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  knob('lf_spd', x + 270, cyA(20), 20, 'SPEED', LCD); knob('lf_dly', x + 370, cyA(20), 20, 'DELAY', LCD);
  rowRule(x, w);
  knob('lf_pmd', x + 50, cyB(SMALL), SMALL, 'PITCH', MINT); knob('lf_pms', x + 130, cyB(SMALL), SMALL, 'P SENS', SILVER);
  knob('lf_amd', x + 230, cyB(SMALL), SMALL, 'AMP', MINT); knob('lf_ams', x + 310, cyB(SMALL), SMALL, 'A SENS', SILVER);
  text('WHEEL', x + 385, 126, F_BOLD, 7.5, DIM, 1, 0.5, 1.2); rr(x + 370, 132, 30, 4, 2); rgba([1, 1, 1], 0.06); g.fill(); if (wheelPos > 0.003) { rr(x + 370, 132, 30 * wheelPos, 4, 2); rgba(MINT, 0.8); g.fill(); }
  x += w + 6;
  w = 380; stsSection(x, w, 'VOICES');
  segmented('sw:vmode', 'vmode', x + 14, 52, 260, 18, ['POLY 1', 'POLY 2', 'SOLO', 'UNISON'], LCD); text('MODE', x + 144, 86, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  knob('udet', x + 330, cyA(16), 16, 'UNI DETUNE', SILVER);
  rowRule(x, w); sw('hold', x + 14, 124, 70, 'HOLD');
  for (var i = 0; i < Q.VOICES; i++) { var vx = x + 110 + i * 22, e = eng.v[i]; stsLed(vx, 128, e.env > 0.002, LCD); text('' + (i + 1), vx, 146, F_BOLD, 7.5, FAINT, 1, 0.5, 0); }
  knob('spread', x + 330, cyB(SMALL), SMALL, 'SPREAD', SILVER);
  x += w + 6;
  w = 330; stsSection(x, w, 'PORTAMENTO · DRIFT');
  knob('glide', x + 56, cyA(20), 20, 'PORTA', LCD); knob('drift', x + 160, cyA(20), 20, 'DRIFT', MINT); knob('bendv', x + 262, cyA(18), 18, 'BEND', SILVER);
  rowRule(x, w); text('PITCH WANDERS A LITTLE, AS ON AN OLD MACHINE', x + w / 2, 132, F_BOLD, 7.5, FAINT, 1, 0.5, 0.8);
  x += w + 6;
  w = 190; stsSection(x, w, 'OUT'); knob('vol', x + w / 2, cyA(20), 20, 'VOLUME', LCD); rowRule(x, w); knob('tune', x + w / 2, cyB(SMALL), SMALL, 'TUNE', SILVER);
}
// ---- FLT: the optional filter, its envelope, the converter ---------------------------------------------------
function filterPage() {
  var x = PX, w;
  w = 470; stsSection(x, w, 'FILTER');
  segmented('sw:flt', 'flt', x + 14, 50, 250, 20, ['OFF', 'LP12', 'LP24', 'HP', 'BP'], LCD); text('TYPE', x + 139, 88, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  knob('fcut', x + 320, cyA(20), 20, 'CUTOFF', LCD); knob('fres', x + 410, cyA(20), 20, 'RESONANCE', LCD);
  rowRule(x, w); knob('fenv', x + 70, cyB(SMALL), SMALL, 'ENV', MINT); knob('fkbd', x + 200, cyB(SMALL), SMALL, 'KEY', SILVER); knob('fvel', x + 330, cyB(SMALL), SMALL, 'VELOCITY', SILVER);
  if (vals.flt < 0.5) { rr(x + 270, 34, w - 276, 76, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); rr(x + 3, 112, w - 6, 49, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); }
  x += w + 6;
  w = 190; stsSection(x, w, 'FILTER ENV', MINT);
  ['fa', 'fd', 'fsu', 'fr'].forEach(function (k, j) { fader(k, x + 30 + j * 42, 'ADSR'[j], MINT); });
  x += w + 6;
  w = 330; stsSection(x, w, 'CONVERTER');
  sw('dac', x + 14, 50, 110, 'DAC STAGE', LCD); segmented('sw:hq', 'hq', x + 150, 50, 110, 16, ['2×', '4×'], MINT); text('OVERSAMPLING', x + 205, 86, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
  rowRule(x, w); text(vals.dac > 0.5 ? 'A FLOATING-POINT GRAIN AND A SOFTER TOP' : 'CLEAN: STRAIGHT FROM THE OPERATORS', x + w / 2, 132, F_BOLD, 7.5, vals.dac > 0.5 ? LCD : FAINT, 1, 0.5, 0.8);
}
// ---- FX: chorus, delay, reverb -----------------------------------------------------------------------------
function fxPanel(x, w, name, key, draw) {
  stsSection(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.07, 0.078, 0.095], 0.55); g.fill(); }
}
function fxPage() {
  var x = PX, w = 330; stsSection(x, w, 'CHORUS');
  segmented('sw:cho', 'cho', x + 14, 52, 210, 22, ['OFF', 'I', 'II', 'I+II'], LCD); knob('chlvl', x + 280, cyA(18), 18, 'LEVEL', MINT);
  rowRule(x, w);
  var tx = x + 24, tw = w - 48, ty = 132, on = vals.cho > 0.5;
  rr(tx, ty - 1, tw, 2, 1); rgba([1, 1, 1], 0.07); g.fill();
  [0, 2, 4, 6].forEach(function (ms) { var mx = tx + tw * ms / 7; text(ms + '', mx, ty + 16, F_BOLD, 7.5, FAINT, 1, 0.5, 0); });
  [[eng.cha, 'L', LCD], [eng.chb, 'R', MINT]].forEach(function (d) { var mx = tx + tw * clamp01(d[0] / 7); g.new_path(); g.arc(mx, ty, 4.2, 0, 2 * Math.PI); rgba(d[2], on ? 0.95 : 0.25); g.fill(); text(d[1], mx, ty - 7, F_BOLD, 7.5, d[2], on ? 0.9 : 0.3, 0.5, 0); });
  fxPanel(PX + 336, 320, 'DELAY', 'dlyon', function (x2) {
    rotary('dlydiv', x2 + 60, cyA(18), 18, 'TIME', LCD);
    knob('dlyfb', x2 + 160, cyA(20), 20, 'FEEDBACK', LCD); knob('dlymix', x2 + 260, cyA(20), 20, 'MIX', LCD);
    knob('dlytone', x2 + 60, cyB(SMALL), SMALL, 'TONE', SILVER);
    stsLedSwitch('sw:dlypp', x2 + 210 - 40, cyB(SMALL) - 8, 80, 'PING-PONG', vals.dlypp > 0.5, SILVER, 'dlypp');
  });
  fxPanel(PX + 662, 240, 'REVERB', 'revon', function (x3) {
    knob('revsize', x3 + 65, cyA(20), 20, 'SIZE', LCD); knob('revmix', x3 + 175, cyA(20), 20, 'MIX', LCD); knob('revdamp', x3 + 120, cyB(SMALL), SMALL, 'DAMP', SILVER);
  });
}

// ---- the display: an LCD — the algorithm, lit by the envelopes; the selected operator's envelope ------------
var SX = 16, SY = 31, SW = 304, SH = 132;
// where each operator sits in each algorithm's drawing: [column, row] for OP1 … OP4 (row 0 = the carriers' line)
var ALG_POS = [
  [[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [0, 1], [-0.6, 2], [0.6, 2]], [[-0.6, 0], [-0.6, 1], [-0.6, 2], [0.6, 1]], [[0, 0], [-0.6, 1], [0.6, 1], [0.6, 2]],
  [[-0.6, 0], [-0.6, 1], [0.6, 0], [0.6, 1]], [[-1.1, 0], [0, 0], [1.1, 0], [0, 1]], [[-1.1, 0], [0, 0], [1.1, 0], [1.1, 1]], [[-1.65, 0], [-0.55, 0], [0.55, 0], [1.65, 0]],
];
function screen() {
  var x = SX, y = SY, w = SW, h = SH, C = LCD;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.02, 0.055, 0.046], 1], [1, LCD_BG, 1]]); g.fill();
  // the LCD's faint dot grid
  for (var gy = y + 24; gy < y + h - 4; gy += 6) for (var gx = x + 6; gx < x + w - 4; gx += 6) { g.rectangle(gx, gy, 1, 1); } rgba(C, 0.035); g.fill();
  presetBar(x, y - 2, w);
  // the algorithm, centred on the left half
  var a = Math.round(vals.alg) - 1, pos = ALG_POS[a], wires = ALGS[a], ax = x + 82, base = y + h - 30, row = 22, col = 30, bw = 22, bh = 15;
  var P = pos.map(function (p) { return [ax + p[0] * col, base - p[1] * row]; });
  // carriers to the output bus
  var cxs = []; for (var o = 1; o <= 4; o++) if (wires[5 + o] > 0.5) cxs.push(P[o - 1][0]);
  g.new_path(); g.move_to(Math.min.apply(null, cxs), base + 14.5); g.line_to(Math.max.apply(null, cxs), base + 14.5); rgba(C, 0.75); g.set_line_width(1.2); g.stroke();
  cxs.forEach(function (cx) { g.new_path(); g.move_to(cx, base + bh / 2); g.line_to(cx, base + 14.5); rgba(C, 0.75); g.set_line_width(1.2); g.stroke(); });
  g.new_path(); g.move_to(ax, base + 14.5); g.line_to(ax, base + 21); rgba(C, 0.75); g.stroke();
  // modulation wires: [m3_4, m2_3, m2_4, m1_2, m1_3, m1_4]
  [[4, 3], [3, 2], [4, 2], [2, 1], [3, 1], [4, 1]].forEach(function (e, j) {
    if (wires[j] < 0.5) return; var s = P[e[0] - 1], t = P[e[1] - 1], lit2 = clamp01(lit[e[0] - 1] * vals['o' + e[0] + '_lvl'] / 99);
    g.new_path(); g.move_to(s[0], s[1] + bh / 2); if (Math.abs(s[0] - t[0]) < 1) g.line_to(t[0], t[1] - bh / 2); else { var my = (s[1] + bh / 2 + t[1] - bh / 2) / 2; g.line_to(s[0], my); g.line_to(t[0], my); g.line_to(t[0], t[1] - bh / 2); }
    rgba(C, 0.35 + 0.6 * lit2); g.set_line_width(1 + 1.4 * lit2); g.stroke();
  });
  // feedback: a loop on OP4's right side
  var f4 = P[3], fbv = vals.fb / 7;
  g.new_path(); g.move_to(f4[0] + bw / 2, f4[1] + 3); g.line_to(f4[0] + bw / 2 + 6, f4[1] + 3); g.line_to(f4[0] + bw / 2 + 6, f4[1] - bh / 2 - 4); g.line_to(f4[0], f4[1] - bh / 2 - 4); g.line_to(f4[0], f4[1] - bh / 2);
  rgba(vals.fbdirty > 0.5 ? MINT : C, fbv > 0 ? 0.35 + 0.6 * fbv : 0.15); g.set_line_width(1); g.stroke();
  for (o = 1; o <= 4; o++) {
    var p = P[o - 1], l = clamp01(lit[o - 1]), sel = o === opSel, hh = hover === 'opbox:' + o, on = vals['o' + o + '_lvl'] > 0.5;
    R.push({ id: 'opbox:' + o, kind: 'opbox', n: o, x: p[0] - bw / 2 - 2, y: p[1] - bh / 2 - 2, w: bw + 4, h: bh + 4 });
    rr(p[0] - bw / 2, p[1] - bh / 2, bw, bh, 3); rgba(LCD_BG, 1); g.fill();
    if (l > 0.003 && on) { rr(p[0] - bw / 2, p[1] - bh / 2, bw, bh, 3); rgba(C, 0.18 + 0.75 * l); g.fill(); }
    rr(p[0] - bw / 2 + 0.5, p[1] - bh / 2 + 0.5, bw - 1, bh - 1, 3); rgba(C, sel || hh ? 1 : on ? 0.6 : 0.25); g.set_line_width(sel ? 1.6 : 1); g.stroke();
    text('' + o, p[0], p[1] + 3.5, F_BOLD, 9, l > 0.5 && on ? [0, 0, 0] : C, on ? 1 : 0.4, 0.5, 0);
  }
  text('ALG ' + (a + 1), x + 12, y + 46, F_BOLD, 7.5, C, 0.8, 0, 1.2);
  // the right half: the note, then the selected operator's envelope with the current level riding it
  var rx = x + 168, rw = w - 180, lv = leadVoice();
  text(lv >= 0 ? noteName(eng.v[lv].pitch) : '—', x + w - 12, y + 46, F_LIGHT, 18, C, lv >= 0 ? 0.95 : 0.35, 1, 0);
  text('OP ' + opSel + ' · ' + (vals['o' + opSel + '_fix'] > 0.5 ? hz(fixHz(vals['o' + opSel + '_fhz'])) : '× ' + ratioText(vals['o' + opSel + '_crs'])) + ' · ' + spec['o' + opSel + '_wav'].e[Math.round(vals['o' + opSel + '_wav'])].toUpperCase(), rx, y + 62, F_BOLD, 7.5, C, 0.85, 0, 0.9);
  var ey = y + 70, eh = 44, pts = envPoints(opSel, rw, eh);
  g.new_path(); g.move_to(rx, ey + eh); pts.forEach(function (q) { g.line_to(rx + q[0], ey + q[1]); }); g.line_to(rx + rw, ey + eh); g.close_path(); vgrad(ey, ey + eh, [[0, C, 0.22], [1, C, 0.02]]); g.fill();
  g.new_path(); pts.forEach(function (q, i2) { if (i2) g.line_to(rx + q[0], ey + q[1]); else g.move_to(rx + q[0], ey + q[1]); }); glowStroke(C, 0.95, 1.4);
  var cur = clamp01(lit[opSel - 1]); if (cur > 0.003) { var cyy = ey + eh - eh * Math.max(0, 1 + 20 * Math.log(cur) / Math.LN10 / 60); g.new_path(); g.move_to(rx, cyy + 0.5); g.line_to(rx + rw, cyy + 0.5); rgba(MINT, 0.5); g.set_line_width(1); g.stroke(); }
  for (var v = 0; v < Q.VOICES; v++) { var e = eng.v[v], bx = x + 12 + v * 13; rr(bx, y + h - 11, 10, 3, 1.5); rgba(C, 0.08); g.fill(); if (e.env > 0.003) { rr(bx, y + h - 11, 10 * clamp01(e.env), 3, 1.5); rgba(C, 0.95); g.fill(); } }
  text(spec.vmode.e[Math.round(vals.vmode)].toUpperCase() + (vals.hold > 0.5 ? ' · HOLD' : '') + (vals.dac > 0.5 ? ' · DAC' : ''), x + w - 12, y + h - 7, F_BOLD, 7.5, C, 0.55, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw) + 26, ox = x + (w - ow) / 2, oy = y + h * 0.5 - 10;
    rr(ox, oy, ow, 34, 8); rgba([0.01, 0.03, 0.025], 0.92 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, MINT, overlay.a * 0.8, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, C, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.02, 0.05, 0.042], 1], [1, LCD_BG, 1]]); g.fill();
  text('FOUR-OPERATOR FM · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, MINT, 1, 0, 0.8);
  [['OPERATORS', '4, eight sine-family waves, ratio or fixed'], ['ALGORITHMS', '8 · feedback on OP4 (clean or dirty)'], ['ENVELOPES', 'rates AR D1R D1L D2R RR · reverb tail'],
    ['KNOBS', 'drag · Shift fine · double-click reset'], ['DISPLAY', 'click an operator to edit it']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, LCD, 0.9, 0, 0.6); text(fit(l[1], w - 100, F_MED, 7.5, 0), x + 86, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
function section(x, w, name) { stsSection(x, w, name); }
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.08, 0.084, 0.098], 1], [1, [0.045, 0.046, 0.054], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, 'TX8'); screen(); pageTabs(328, 30);
  if (page === 0) algPage(); else if (page === 1) opPage(); else if (page === 2) playPage(); else if (page === 3) filterPage(); else if (page === 4) fxPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 5 && patternClick(r)) return;
  if (!r) return;
  if (r.kind === 'page') { page = r.n; dirty = true; return; }
  if (seqClick(r, x, y)) return;
  if (r.kind === 'opbox' || r.kind === 'opedit') { opSel = r.kind === 'opbox' ? r.n : r.extra; page = 1; showOverlay('OPERATOR', 'OP ' + opSel); }
  else if (r.kind === 'opsel') opSel = r.extra;
  else if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'step') { var n = spec[r.k].e.length, v0 = Math.round(vals[r.k]); drag = { id: r.id, k: r.k, y: y, n: n, v: v0, cur: v0, step: true, moved: false }; showOverlay(spec[r.k].n.toUpperCase(), spec[r.k].e[v0].toUpperCase()); }
  else if (r.kind === 'seg') { var sp = spec[r.k], iv = Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)); setVal(r.k, sp.type === 'enum' ? iv : sp.min + iv); }
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { if (drag.step && !drag.moved) { var nx = (drag.v + 1) % drag.n; setVal(drag.k, nx); showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nx].toUpperCase()); } drag = null; dirty = true; return; }
  if (seqDrag(x, y, shiftKey)) return;
  if (drag.step) { var stp = Math.round((drag.y - y) / 10); if (stp) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + stp)); if (nv !== drag.cur) { drag.cur = nv; setVal(drag.k, nv); } showOverlay(spec[drag.k].n.toUpperCase(), spec[drag.k].e[nv].toUpperCase()); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
