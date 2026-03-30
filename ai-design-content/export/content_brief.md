# Content Brief — "Design with AI" Series
**Project:** Editorial content series on designing with AI
**Date:** 2026-03-30
**Format:** 5-part visual series (Reels / YouTube Shorts / LinkedIn)
**Theme:** AI doesn't replace designers — it raises the bar for what designers must be.

---

## Series Arc

| # | Title | Core Idea | Visual Tone |
|---|-------|-----------|-------------|
| 01 | The Blank Canvas Awakens | AI changes what causes creative paralysis, not whether it exists | Dark, electric, cinematic |
| 02 | The Algorithm Draws | Your judgment is the irreplaceable layer | High-contrast macro, split analog/digital |
| 03 | Infinite Iterations | Discernment is the new bottleneck, not generation | Documentary, warm paper tones |
| 04 | The Design Director | Curating > creating — a promotion, not a demotion | Editorial fashion, LED wall |
| 05 | The Future Ships | Same standard, better tools | Premium product reveal, white space |

---

## Production Checklist

### Visuals (Higgsfield AI)
- [ ] Generate Visual 01 using `/visuals/01_higgsfield_prompt.md`
- [ ] Generate Visual 02 using `/visuals/02_higgsfield_prompt.md`
- [ ] Generate Visual 03 using `/visuals/03_higgsfield_prompt.md`
- [ ] Generate Visual 04 using `/visuals/04_higgsfield_prompt.md`
- [ ] Generate Visual 05 using `/visuals/05_higgsfield_prompt.md`
- [ ] Export all visuals as MP4 (H.264, max quality)
- [ ] Export cover frames as PNG (for thumbnail/first-frame optimization)

### Voiceovers (ElevenLabs)
- [ ] Generate VO 01 using `/voiceovers/01_voiceover.md` script + settings
- [ ] Generate VO 02 using `/voiceovers/02_voiceover.md` script + settings
- [ ] Generate VO 03 using `/voiceovers/03_voiceover.md` script + settings
- [ ] Generate VO 04 using `/voiceovers/04_voiceover.md` script + settings
- [ ] Generate VO 05 using `/voiceovers/05_voiceover.md` script + settings
- [ ] Export all as WAV (44.1kHz, 24-bit) or MP3 (320kbps)

### Captions
- [ ] Copy captions from `/captions/all_captions.md`
- [ ] Adapt hashtags to current trending set if needed
- [ ] Schedule posts with captions in your social media tool

### Final Assembly (Video Editor)
- [ ] Sync VO audio to visual for each of the 5 pieces
- [ ] Add ambient music bed (see music notes below)
- [ ] Color grade to match series aesthetic
- [ ] Add subtitles/captions burned in for silent autoplay
- [ ] Export finals: 9:16 for Reels/TikTok, 16:9 for YouTube/LinkedIn

---

## Music Direction by Visual

| Visual | Music Mood | BPM Range |
|--------|-----------|-----------|
| 01 | Ambient electronic, slow build | 60–70 |
| 02 | Slightly percussive, building tension | 80–90 |
| 03 | Sparse piano or ambient pad | 55–65 |
| 04 | Orchestral swell, emotional peak | 70–80 |
| 05 | Minimal or silence — let the VO breathe | N/A |

---

## File Structure

```
ai-design-content/
├── export/
│   └── content_brief.md          ← This file
├── visuals/
│   ├── 01_higgsfield_prompt.md
│   ├── 02_higgsfield_prompt.md
│   ├── 03_higgsfield_prompt.md
│   ├── 04_higgsfield_prompt.md
│   └── 05_higgsfield_prompt.md
├── captions/
│   └── all_captions.md
└── voiceovers/
    ├── 01_voiceover.md
    ├── 02_voiceover.md
    ├── 03_voiceover.md
    ├── 04_voiceover.md
    └── 05_voiceover.md
```

---

## Notes
- All Higgsfield prompts include camera motion instructions — use the "Video" mode in Higgsfield, not still image.
- ElevenLabs settings are tuned for a calm, authoritative narrator voice. If using a custom voice clone, reduce Stability to 0.55 for more natural cadence.
- Captions are written for LinkedIn + Instagram. For TikTok, shorten each to the first 3 lines only and use 3 hashtags max.
