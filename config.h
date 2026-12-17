// STS-TX8 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#define PLUG_NAME "STS-TX8"
#define PLUG_MFR "STS LABS by Stereotape Syndicate"
#define PLUG_VERSION_HEX 0x00010000
#define PLUG_VERSION_STR "1.0.0"
#define PLUG_UNIQUE_ID 'T8st'
#define PLUG_MFR_ID 'STSL'
#define PLUG_URL_STR "https://github.com/STS-LABS-PROJECTS/sts-tx8"
#define PLUG_EMAIL_STR ""
#define PLUG_COPYRIGHT_STR "Copyright (C) 2026 STS LABS by Stereotape Syndicate"
#define PLUG_CLASS_NAME STSTX8

#define BUNDLE_NAME "STS-TX8"
#define BUNDLE_MFR "STSLABS"
#define BUNDLE_DOMAIN "com"

#define SHARED_RESOURCES_SUBPATH "STS-TX8"

#define PLUG_CHANNEL_IO "0-2"

#define PLUG_LATENCY 0
#define PLUG_TYPE 1
#define PLUG_DOES_MIDI_IN 1
#define PLUG_DOES_MIDI_OUT 0
#define PLUG_DOES_MPE 0
#define PLUG_DOES_STATE_CHUNKS 1
#define PLUG_HAS_UI 1
#define PLUG_WIDTH 1100
#define PLUG_HEIGHT 864   // kFaceW/H at the default 100 % (FaceSize.h)
#define PLUG_FPS 60
#define PLUG_SHARED_RESOURCES 0
#define PLUG_HOST_RESIZE 0

#define AUV2_ENTRY STSTX8_Entry
#define AUV2_ENTRY_STR "STSTX8_Entry"
#define AUV2_FACTORY STSTX8_Factory
#define AUV2_VIEW_CLASS STSTX8_View
#define AUV2_VIEW_CLASS_STR "STSTX8_View"

#define AAX_TYPE_IDS 'T8a1'
#define AAX_TYPE_IDS_AUDIOSUITE 'T8a2'
#define AAX_PLUG_MFR_STR "STS LABS"
#define AAX_PLUG_NAME_STR "STS-TX8\nTX8"
#define AAX_PLUG_CATEGORY_STR "Synth"
#define AAX_DOES_AUDIOSUITE 0

#define VST3_SUBCATEGORY "Instrument|Synth"

#define APP_NUM_CHANNELS 2
#define APP_N_VECTOR_WAIT 0
#define APP_MULT 1
#define APP_COPY_AUV3 0
#define APP_SIGNAL_VECTOR_SIZE 64
