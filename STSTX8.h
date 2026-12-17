// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#pragma once

#include "IPlug_include_in_plug_hdr.h"
#include "dsp/TX8Params.h"
#include "dsp/TX8Gen.h"
#include "dsp/TX8Brain.h"
#include "IPlugMidi.h"
#include "shared/win/KeyForward.h"
#include <atomic>
#include <memory>
#include <mutex>
#include <set>
#include <string>

using namespace iplug;

enum EMsgTag { kMsgMeter = 1, kMsgJson = 2 };
#include "FaceSize.h"

class STSTX8 final : public iplug::Plugin
{
public:
  STSTX8(const InstanceInfo& info);
  bool OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData) override;
  void OnIdle() override;
  void OnUIOpen() override;
  void* OpenWindow(void* pParent) override;
  void CloseWindow() override;
  // the host's computer MIDI keyboard: plain keys the face gets go on to the host (shared/win/KeyForward.h)
  bool OnKeyDown(const IKeyPress& key) override;
  bool OnKeyUp(const IKeyPress& key) override;
  void OnMessageFromWebView(const char* json) override;
  // the state chunk: the parameters (shared/ParamState.h), then the face's UI state (preset name, page, quick controls)
  // as a UTF-8 string
  bool SerializeState(IByteChunk& chunk) const override;
  int UnserializeState(const IByteChunk& chunk, int startPos) override;

#if IPLUG_DSP
  void ProcessBlock(sample** inputs, sample** outputs, int nFrames) override;
  void ProcessMidiMsg(const IMidiMsg& msg) override;
  void OnReset() override;

private:
  void PublishMeter(double hostTempo);
  void ReadParams(bool all);
  void ApplyMidi(const IMidiMsg& msg);

  std::unique_ptr<TX8Gen> mEngine { new TX8Gen() };   // big (delay lines, reverb): on the heap
  TX8Brain mBrain { *mEngine };
  IMidiQueue mMidiQueue;
  double mLast[kNumParams];
  int mMeterCountdown = 0;
  int mTempoIdx = -1;
#endif
  // engine → face: the gen~ meter buffer image (64 + 512 floats; [60] = the host's tempo), double-buffered
  struct MeterFrame { float d[kTX8MeterLen]; };
  MeterFrame mFrames[2] {};
  std::atomic<int> mPublished { -1 };
  int mLastSent = -2;
  double mZoom = 1.0;
  mutable std::mutex mUiMutex;
  std::string mUiState;
  std::atomic<bool> mUiStatePending { false };
  std::set<std::wstring> mAllowed;
  void* mParentWnd = nullptr;
  bool mWebKey = false;   // inside OnMessageFromWebView: the key came from the page
#ifdef OS_WIN
  sts::KeyForward mKeys;
#endif
  void SendJson(const std::string& s) { SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str()); }
  bool Allowed(const std::wstring& path);
  void OnHello();
};
