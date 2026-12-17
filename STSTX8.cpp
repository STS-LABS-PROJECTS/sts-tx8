// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include "STSTX8.h"
#include "IPlug_include_in_plug_src.h"
#include "IPlugPaths.h"
#include "shared/win/FileDialogs.h"
#include "shared/ParamState.h"
#include <cmath>
#include <cstring>
#include <algorithm>
#ifdef OS_WIN
#include <windows.h>
#include <shellapi.h>
#endif

#if defined OS_WIN
// the folder of this plugin's own binary (.clap / .exe / .vst3 module), ending with a separator. iPlug's PluginPath
// cuts at the last '\\' only, but hosts may load a module through a path with '/' (REAPER: "…\\CLAP\\STS LABS/STS-TX8.clap")
static void ModuleDir(WDL_String& dir)
{
  HMODULE m = nullptr; wchar_t w[MAX_PATH * 4] = {};
  GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS | GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT, (LPCWSTR) &ModuleDir, &m);
  GetModuleFileNameW(m, w, MAX_PATH * 4);
  int cut = -1; for (int i = 0; w[i]; i++) if (w[i] == L'\\' || w[i] == L'/') cut = i;
  w[cut + 1] = 0;
  char u[MAX_PATH * 12] = {}; WideCharToMultiByte(CP_UTF8, 0, w, -1, u, sizeof u, nullptr, nullptr);
  dir.Set(u);
}
#endif

STSTX8::STSTX8(const InstanceInfo& info)
: iplug::Plugin(info, MakeConfig(kNumParams, 0))
{
  for (int i = 0; i < kNumParams; i++)
  {
    const TX8ParamSpec& s = kTX8Params[i];
    const std::string_view unit(s.unit);
    if (s.nEnum > 0)
    {
      IParam* p = GetParam(i);
      p->InitEnum(s.name, (int) s.init, s.nEnum);
      for (int e = 0; e < s.nEnum; e++)
        p->SetDisplayText(e, s.enumLabels[e]);
    }
    else if (unit == "int")
      GetParam(i)->InitInt(s.name, (int) s.init, (int) s.min, (int) s.max);
    else
      GetParam(i)->InitDouble(s.name, s.init, s.min, s.max, 0.01, unit == "pct" ? "%" : unit == "ms" ? "ms" : "");
  }

#ifdef WEBVIEW_EDITOR_DELEGATE
  // the face gets whole bank files (LOAD, the User bank at start) in one message, base64-encoded by iPlug (× 4/3):
  // 64 KB was too small for a 47 KB bank of 24 sounds (the message was dropped and LOAD did nothing)
  SetMaxJSStringLength(1 << 19);   // 512 KB: banks up to ~350 KB of JSON (a few hundred sounds); allocated per message, so not more
  mEditorInitFunc = [&]()
  {
    // the face lives next to the binary: inside the VST3 bundle, or in "STS-TX8-web" beside the .clap / .exe
    WDL_String webPath;
  #if defined OS_WIN && !defined _DEBUG
    ModuleDir(webPath);
    #ifdef VST3_API
    { // …\\STS-TX8.vst3\\Contents\\x86_64-win\\ → …\\Contents\\Resources\\web\\index.html
      webPath.SetLen(webPath.GetLength() - 1); webPath.remove_filepart(true);   // keep the separator
      webPath.Append("Resources\\web\\index.html");
    }
    #else
    webPath.Append("STS-TX8-web\\index.html");
    #endif
  #else
    webPath.Set(__FILE__); webPath.remove_filepart(); webPath.Append("web/index.html");
  #endif
    LoadFile(webPath.Get(), nullptr);
    EnableScroll(false);
    // iPlug sets the WebView's bounds only on a resize; without one they are garbage (65535 px) and nothing shows
    SetWebViewBounds(0, 0, (float) GetEditorWidth(), (float) GetEditorHeight());
  };
#endif
}

void STSTX8::OnUIOpen()
{
  iplug::Plugin::OnUIOpen();   // current parameter values
  nlohmann::json m; m["t"] = "zoom"; m["z"] = mZoom;
  const std::string s = m.dump();
  SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str());
  mLastSent = -2;
}

bool STSTX8::OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData)
{
  if (msgTag != kMsgJson || !pData) return false;
  auto j = nlohmann::json::parse(std::string((const char*) pData, dataSize), nullptr, false);
  if (j.is_discarded()) return false;
  const std::string t = j.value("t", "");
  if (t == "hello") { OnHello(); return true; }
#ifdef OS_WIN
  if (t == "keysUp") { mKeys.ReleaseAll(); return true; }   // the page lost focus: nothing stays down in the host
#endif
  if (t == "uiState") { std::lock_guard<std::mutex> l(mUiMutex); mUiState = j.value("json", ""); return true; }
  if (t == "writeFile")
  {
    const std::wstring path = sts::FullPath(sts::Widen(j.value("path", "")));
    const bool ok = Allowed(path) && sts::WriteText(path, j.value("text", ""));
    nlohmann::json r; r["t"] = "file"; r["id"] = j.value("id", 0); r["ok"] = ok; SendJson(r.dump());
    return true;
  }
  if (t == "dialog")
  {
    const bool open = j.value("kind", "") == "open";
    const std::wstring path = open ? sts::OpenJsonDialog(mParentWnd) : sts::SaveJsonDialog(mParentWnd, sts::Widen(j.value("name", "")));
    nlohmann::json r; r["t"] = "dialog"; r["id"] = j.value("id", 0);
    if (path.empty()) r["path"] = nullptr;
    else
    {
      const std::wstring full = sts::FullPath(path); mAllowed.insert(full);
      r["path"] = sts::Narrow(full);
      std::string text; if (open && sts::ReadText(full, text)) r["text"] = text;
      if (open && !r.contains("text")) r["path"] = nullptr;
    }
    SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
    return true;
  }
  if (t == "openUrl")   // About's links: only these two, never a URL the page made up
  {
    const std::string u = j.value("url", "");
    if (u == "https://stslabs.tech" || u == "https://instagram.com/sts.labs") ShellExecuteW(nullptr, L"open", sts::Widen(u).c_str(), nullptr, nullptr, SW_SHOWNORMAL);
    return true;
  }
  if (t == "zoom")
  {
    const double z = j.value("z", 1.0);
    if (z == 0.75 || z == 1.0 || z == 1.25 || z == 1.5 || z == 2.0) { mZoom = z; Resize((int) std::lround(kFaceW * z), (int) std::lround(kFaceH * z)); }
    return true;
  }
  return false;
}

void* STSTX8::OpenWindow(void* pParent)
{
  mParentWnd = pParent;
#ifdef OS_WIN
  mKeys.SetHostWindow(pParent);
#endif
  return iplug::Plugin::OpenWindow(pParent);
}
void STSTX8::CloseWindow()
{
#ifdef OS_WIN
  mKeys.ReleaseAll(); mKeys.SetHostWindow(nullptr);
#endif
  iplug::Plugin::CloseWindow();
}
// The same OnKeyDown / OnKeyUp serves two callers: the page (SKPFUI — the WebView has the keyboard) and the host
// (VST3 onKeyDown — the host's window has it, often because of the key we posted to it). Only the page's keys are
// passed on; to the host we always answer "not mine", or it drops the note (Live did: the computer keyboard went
// dead with the plugin in focus; REAPER never asks for letters, so the REAPER test could not see it).
void STSTX8::OnMessageFromWebView(const char* json)
{
#ifdef OS_WIN
  const bool k = json && std::strstr(json, "\"SKPFUI\"") != nullptr;
  mWebKey = k;
#endif
  iplug::Plugin::OnMessageFromWebView(json);
  mWebKey = false;
}
bool STSTX8::OnKeyDown(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;   // the host asked (VST3 onKeyDown: its own window has the key) — the key is the host's, never claim it
  if (mKeys.Down(key.VK, key.C, key.A)) return true;
#endif
  return iplug::Plugin::OnKeyDown(key);
}
bool STSTX8::OnKeyUp(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;
  if (mKeys.Up(key.VK)) return true;
#endif
  return iplug::Plugin::OnKeyUp(key);
}

// the face asked for its files: the presets folder, the User bank and the banks it imports, and the saved UI state
void STSTX8::OnHello()
{
  const std::wstring dir = sts::PresetsDir();
  nlohmann::json r; r["t"] = "files"; r["dir"] = sts::Narrow(dir); r["files"] = nlohmann::json::object();
  std::string text;
  if (!dir.empty() && sts::ReadText(dir + L"STS-TX8 User Bank.json", text))
  {
    r["files"][sts::Narrow(dir + L"STS-TX8 User Bank.json")] = text;
    auto bank = nlohmann::json::parse(text, nullptr, false);
    if (!bank.is_discarded() && bank.contains("imports") && bank["imports"].is_array())
      for (auto& p : bank["imports"]) if (p.is_string())
      {
        const std::wstring full = sts::FullPath(sts::Widen(p.get<std::string>())); std::string t2;
        if (sts::ReadText(full, t2)) { mAllowed.insert(full); r["files"][p.get<std::string>()] = t2; }
      }
  }
  { std::lock_guard<std::mutex> l(mUiMutex); r["ui"] = mUiState; }
  mUiStatePending = false;
  SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
}

bool STSTX8::Allowed(const std::wstring& path)
{
  const std::wstring dir = sts::PresetsDir();
  auto lower = [](std::wstring s) { for (auto& c : s) c = (wchar_t) towlower(c); return s; };
  if (!dir.empty() && lower(path).rfind(lower(dir), 0) == 0 && path.find(L"..") == std::wstring::npos) return true;
  for (auto& a : mAllowed) if (lower(a) == lower(path)) return true;
  return false;
}

bool STSTX8::SerializeState(IByteChunk& chunk) const
{
  if (!sts::PutParams(*this, chunk)) return false;
  std::lock_guard<std::mutex> l(mUiMutex);
  chunk.PutStr(mUiState.c_str());
  return true;
}

int STSTX8::UnserializeState(const IByteChunk& chunk, int startPos)
{
  int pos = sts::GetParams(*this, chunk, startPos, kTX8LegacyParams, kTX8LegacyMap);
  if (pos < 0) return pos;
  WDL_String s; const int next = chunk.GetStr(s, pos);
  { std::lock_guard<std::mutex> l(mUiMutex); mUiState = next >= 0 ? s.Get() : ""; }   // an older chunk without the string: defaults
  mUiStatePending = true;
  return next >= 0 ? next : pos;
}

// UI thread: the newest meter frame to the face, ~30 per second (OnIdle runs at the host's idle rate)
void STSTX8::OnIdle()
{
  if (mUiStatePending.exchange(false))   // a state was restored while the window is open: the face takes its UI part
  {
    nlohmann::json m; m["t"] = "uiState"; { std::lock_guard<std::mutex> l(mUiMutex); m["json"] = mUiState; }
    SendJson(m.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
  }
  const int p = mPublished.load(std::memory_order_acquire);
  if (p < 0 || p == mLastSent) return;
  MeterFrame f = mFrames[p & 1];
  mLastSent = p;
  SendArbitraryMsgFromDelegate(kMsgMeter, (int) sizeof f.d, f.d);
}

#if IPLUG_DSP
static_assert(std::is_same<sample, double>::value, "the engine renders double samples");

void STSTX8::OnReset()
{
  mMidiQueue.Resize(GetBlockSize());
  mMidiQueue.Clear();
  mMeterCountdown = 0;
  mTempoIdx = mEngine->paramIndex("tempo");
  ReadParams(true);                       // the brain's values first: reset() forwards them all
  mBrain.reset(GetSampleRate());
}

void STSTX8::ProcessMidiMsg(const IMidiMsg& msg) { mMidiQueue.Add(msg); }

void STSTX8::ApplyMidi(const IMidiMsg& msg)
{
  switch (msg.StatusMsg())
  {
    case IMidiMsg::kNoteOn: mBrain.midinote(msg.NoteNumber(), msg.Velocity()); break;
    case IMidiMsg::kNoteOff: mBrain.midinote(msg.NoteNumber(), 0); break;
    case IMidiMsg::kPitchWheel: mBrain.bend(msg.PitchWheel()); break;
    case IMidiMsg::kControlChange: mBrain.cc((int) msg.ControlChangeIdx(), (int) std::lround(msg.ControlChange(msg.ControlChangeIdx()) * 127)); break;
    default: break;
  }
}

// parameters → brain → engine, as the M4L brain forwards them (value × scale + off); only what changed
void STSTX8::ReadParams(bool all)
{
  for (int i = 0; i < kNumParams; i++)
  {
    const double v = GetParam(i)->Value();
    if (!all && v == mLast[i]) continue;
    mLast[i] = v;
    mBrain.setParam(i, v);
  }
}

void STSTX8::ProcessBlock(sample** inputs, sample** outputs, int nFrames)
{
  ReadParams(false);
  TX8Gen& e = *mEngine;
  e.setIndex(mTempoIdx, mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 120.0);   // the delay's divisions follow the host
  double in[2] = { 0, 0 }, out[2];
  for (int i = 0; i < nFrames; i++)
  {
    while (!mMidiQueue.Empty() && mMidiQueue.Peek().mOffset <= i) { ApplyMidi(mMidiQueue.Peek()); mMidiQueue.Remove(); }
    e.tick(in, out);
    outputs[0][i] = out[0]; outputs[1][i] = out[1];
  }
  while (!mMidiQueue.Empty()) { ApplyMidi(mMidiQueue.Peek()); mMidiQueue.Remove(); }
  mMidiQueue.Flush(nFrames);
  if ((mMeterCountdown -= nFrames) <= 0) { mMeterCountdown += (int) (GetSampleRate() / 30); PublishMeter(mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 0); }
}

// audio thread: write the frame the face is not reading, then publish it (no locks, no allocation)
void STSTX8::PublishMeter(double hostTempo)
{
  const int pb = mPublished.load(std::memory_order_relaxed), w = pb + 1;
  MeterFrame& f = mFrames[w & 1];
  const double* m = mBrain.meter();
  for (int i = 0; i < kTX8MeterLen; i++) f.d[i] = (float) m[i];
  f.d[60] = (float) hostTempo;   // a free slot before the scope (0–39 the voices, 40–46 the engine's): the face shows it in HOST
  mPublished.store(w, std::memory_order_release);
}
#endif
