// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// tx8-render <scenario.json> <out.f64> — renders a scenario (see the README) through the plugin's engine
// and brain with no UI, as interleaved stereo little-endian float64. The transport's bpm is the host tempo (the delay).
#include "../dsp/TX8Gen.h"
#include "../dsp/TX8Brain.h"
#include "../dsp/TX8Params.h"
#include "nlohmann/json.hpp"
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>
#include <string>
#include <vector>

using json = nlohmann::json;

static int keyIndex(const std::string& k) { for (int i = 0; i < kNumParams; i++) if (k == kTX8Params[i].key) return i; return -1; }

int main(int argc, char** argv)
{
  if (argc < 3) { std::fprintf(stderr, "usage: tx8-render <scenario.json> <out.f64>\n"); return 2; }
  std::ifstream in(argv[1]); if (!in) { std::fprintf(stderr, "cannot read %s\n", argv[1]); return 1; }
  json sc = json::parse(in);
  const double fs = sc["fs"]; const long n = std::lround(sc["seconds"].get<double>() * fs);
  const json set = sc.value("settings", json::object());

  static TX8Gen e;   // big (delay lines): not on the stack
  static TX8Brain brain(e);
  for (int i = 0; i < kNumParams; i++) if (set.contains(kTX8Params[i].key)) brain.setParam(i, set[kTX8Params[i].key].get<double>());
  brain.reset(fs);
  e.set("tempo", sc.contains("transport") ? sc["transport"]["bpm"].get<double>() : 120.0);

  struct Ev { long at; json j; };
  std::vector<Ev> evs;
  if (sc.contains("events")) for (const json& j : sc["events"]) evs.push_back({ std::lround(j["t"].get<double>() * fs), j });
  std::stable_sort(evs.begin(), evs.end(), [](const Ev& x, const Ev& y) { return x.at < y.at; });

  std::vector<double> out(n * 2);
  size_t ev = 0; double inp[2] = { 0, 0 }, o[2];
  for (long i = 0; i < n; i++)
  {
    while (ev < evs.size() && evs[ev].at == i)
    {
      const json& j = evs[ev++].j;
      if (j.contains("on")) brain.midinote(j["on"].get<int>(), j.value("vel", 100));
      else if (j.contains("off")) brain.midinote(j["off"].get<int>(), 0);
      else if (j.contains("bend")) { const double v = j["bend"].get<double>(); brain.bend(v > 127 ? (v - 8192) / 8192 : (v - 64) / 64); }
      else if (j.contains("cc")) brain.cc(j["cc"][0].get<int>(), j["cc"][1].get<int>());
      else if (j.contains("set")) for (auto it = j["set"].begin(); it != j["set"].end(); ++it) { int k = keyIndex(it.key()); if (k >= 0) brain.setParam(k, it.value().get<double>()); }
      else if (j.contains("tempo")) e.set("tempo", j["tempo"].get<double>());
    }
    e.tick(inp, o); out[i * 2] = o[0]; out[i * 2 + 1] = o[1];
  }
  std::FILE* f = std::fopen(argv[2], "wb"); if (!f) { std::fprintf(stderr, "cannot write %s\n", argv[2]); return 1; }
  std::fwrite(out.data(), sizeof(double), out.size(), f); std::fclose(f);
  return 0;
}
