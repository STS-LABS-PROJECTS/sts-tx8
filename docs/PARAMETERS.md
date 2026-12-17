# STS-TX8 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/TX8Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 113 are automatable and saved with your project.

- [Global](#global)
- [Op 1](#op-1)
- [Op 2](#op-2)
- [Op 3](#op-3)
- [Op 4](#op-4)
- [LFO](#lfo)
- [Filter](#filter)
- [Chorus](#chorus)
- [Delay](#delay)
- [Reverb](#reverb)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 68 | Algorithm | 1 … 8 | 1 |
| 69 | Feedback | 0 … 7 | 0 |
| 70 | Dirty Feedback | Off · On | Off |
| 71 | Reverb Rate | 0 … 7 | 0 |
| 76 | Pitch Mod Depth | 0 … 99 | 0 |
| 77 | Amp Mod Depth | 0 … 99 | 0 |
| 78 | Pitch Mod Sens | 0 … 7 | 3 |
| 79 | Amp Mod Sens | 0 … 3 | 0 |
| 90 | DAC Stage | Off · On | On |
| 91 | Oversampling | 2× · 4× | 4× |
| 92 | Portamento | 0 … 100 % | 0 % |
| 93 | Drift | 0 … 100 % | 15 % |
| 94 | Voice Mode | Poly 1 · Poly 2 · Solo · Unison | Poly 1 |
| 95 | Unison Detune | 0 … 100 % | 35 % |
| 96 | Hold | Off · On | Off |
| 97 | Spread | 0 … 100 % | 20 % |
| 98 | Volume | 0 … 100 % | 25 % |
| 99 | Master Tune | −100 … 100 % | 0 % |
| 100 | Bend Range | 0 … 12 | 2 |
| 108 | Ping-Pong | Off · On | On |

## Op 1

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Op 1 Wave | Sine · Sine² · Half · Half² · Double · Double² · Bump · Bump² | Sine |
| 1 | Op 1 Ratio | 0 … 63 | 4 |
| 2 | Op 1 Fine | 0 … 100 % | 0 % |
| 3 | Op 1 Detune | −3 … 3 | 0 |
| 4 | Op 1 Fixed | Off · On | Off |
| 5 | Op 1 Fixed Freq | 0 … 100 % | 50 % |
| 6 | Op 1 Level | 0 … 99 | 99 |
| 7 | Op 1 Velocity | 0 … 7 | 0 |
| 8 | Op 1 Attack Rate | 0 … 31 | 31 |
| 9 | Op 1 Decay 1 Rate | 0 … 31 | 0 |
| 10 | Op 1 Decay 1 Level | 0 … 15 | 15 |
| 11 | Op 1 Decay 2 Rate | 0 … 31 | 0 |
| 12 | Op 1 Release Rate | 1 … 15 | 8 |
| 13 | Op 1 EG Shift | Off · 48 dB · 24 dB · 12 dB | Off |
| 14 | Op 1 Rate Scaling | 0 … 3 | 0 |
| 15 | Op 1 Level Scaling | 0 … 99 | 0 |
| 16 | Op 1 AM | Off · On | Off |

## Op 2

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 17 | Op 2 Wave | Sine · Sine² · Half · Half² · Double · Double² · Bump · Bump² | Sine |
| 18 | Op 2 Ratio | 0 … 63 | 4 |
| 19 | Op 2 Fine | 0 … 100 % | 0 % |
| 20 | Op 2 Detune | −3 … 3 | 0 |
| 21 | Op 2 Fixed | Off · On | Off |
| 22 | Op 2 Fixed Freq | 0 … 100 % | 50 % |
| 23 | Op 2 Level | 0 … 99 | 0 |
| 24 | Op 2 Velocity | 0 … 7 | 0 |
| 25 | Op 2 Attack Rate | 0 … 31 | 31 |
| 26 | Op 2 Decay 1 Rate | 0 … 31 | 0 |
| 27 | Op 2 Decay 1 Level | 0 … 15 | 15 |
| 28 | Op 2 Decay 2 Rate | 0 … 31 | 0 |
| 29 | Op 2 Release Rate | 1 … 15 | 8 |
| 30 | Op 2 EG Shift | Off · 48 dB · 24 dB · 12 dB | Off |
| 31 | Op 2 Rate Scaling | 0 … 3 | 0 |
| 32 | Op 2 Level Scaling | 0 … 99 | 0 |
| 33 | Op 2 AM | Off · On | Off |

## Op 3

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 34 | Op 3 Wave | Sine · Sine² · Half · Half² · Double · Double² · Bump · Bump² | Sine |
| 35 | Op 3 Ratio | 0 … 63 | 4 |
| 36 | Op 3 Fine | 0 … 100 % | 0 % |
| 37 | Op 3 Detune | −3 … 3 | 0 |
| 38 | Op 3 Fixed | Off · On | Off |
| 39 | Op 3 Fixed Freq | 0 … 100 % | 50 % |
| 40 | Op 3 Level | 0 … 99 | 0 |
| 41 | Op 3 Velocity | 0 … 7 | 0 |
| 42 | Op 3 Attack Rate | 0 … 31 | 31 |
| 43 | Op 3 Decay 1 Rate | 0 … 31 | 0 |
| 44 | Op 3 Decay 1 Level | 0 … 15 | 15 |
| 45 | Op 3 Decay 2 Rate | 0 … 31 | 0 |
| 46 | Op 3 Release Rate | 1 … 15 | 8 |
| 47 | Op 3 EG Shift | Off · 48 dB · 24 dB · 12 dB | Off |
| 48 | Op 3 Rate Scaling | 0 … 3 | 0 |
| 49 | Op 3 Level Scaling | 0 … 99 | 0 |
| 50 | Op 3 AM | Off · On | Off |

## Op 4

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 51 | Op 4 Wave | Sine · Sine² · Half · Half² · Double · Double² · Bump · Bump² | Sine |
| 52 | Op 4 Ratio | 0 … 63 | 4 |
| 53 | Op 4 Fine | 0 … 100 % | 0 % |
| 54 | Op 4 Detune | −3 … 3 | 0 |
| 55 | Op 4 Fixed | Off · On | Off |
| 56 | Op 4 Fixed Freq | 0 … 100 % | 50 % |
| 57 | Op 4 Level | 0 … 99 | 0 |
| 58 | Op 4 Velocity | 0 … 7 | 0 |
| 59 | Op 4 Attack Rate | 0 … 31 | 31 |
| 60 | Op 4 Decay 1 Rate | 0 … 31 | 0 |
| 61 | Op 4 Decay 1 Level | 0 … 15 | 15 |
| 62 | Op 4 Decay 2 Rate | 0 … 31 | 0 |
| 63 | Op 4 Release Rate | 1 … 15 | 8 |
| 64 | Op 4 EG Shift | Off · 48 dB · 24 dB · 12 dB | Off |
| 65 | Op 4 Rate Scaling | 0 … 3 | 0 |
| 66 | Op 4 Level Scaling | 0 … 99 | 0 |
| 67 | Op 4 AM | Off · On | Off |

## LFO

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 72 | LFO Wave | Saw Up · Square · Triangle · S&H | Triangle |
| 73 | LFO Speed | 0 … 99 | 35 |
| 74 | LFO Delay | 0 … 99 | 0 |
| 75 | LFO Sync | Off · On | Off |

## Filter

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 80 | Filter | Off · LP 12 · LP 24 · HP 12 · BP 12 | Off |
| 81 | Filter Cutoff | 0 … 100 % | 100 % |
| 82 | Filter Resonance | 0 … 100 % | 0 % |
| 83 | Filter Env | −100 … 100 % | 0 % |
| 84 | Filter Key Follow | 0 … 100 % | 0 % |
| 85 | Filter Velocity | 0 … 100 % | 0 % |
| 86 | Filter Attack | 0 … 100 % | 0 % |
| 87 | Filter Decay | 0 … 100 % | 40 % |
| 88 | Filter Sustain | 0 … 100 % | 100 % |
| 89 | Filter Release | 0 … 100 % | 30 % |

## Chorus

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 101 | Chorus | Off · I · II · I+II | Off |
| 102 | Chorus Level | 0 … 100 % | 100 % |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 103 | Delay On | Off · On | Off |
| 104 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 105 | Delay Feedback | 0 … 100 % | 35 % |
| 106 | Delay Mix | 0 … 100 % | 25 % |
| 107 | Delay Tone | 0 … 100 % | 55 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 109 | Reverb On | Off · On | Off |
| 110 | Reverb Size | 0 … 100 % | 45 % |
| 111 | Reverb Damp | 0 … 100 % | 50 % |
| 112 | Reverb Mix | 0 … 100 % | 22 % |


[← back to the README](../README.md)
