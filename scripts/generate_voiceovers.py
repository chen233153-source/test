"""
generate_voiceovers.py
Reads voiceover scripts from ai-design-content/voiceovers/
and generates audio files via the ElevenLabs API.

Usage:
    pip install requests python-dotenv
    python scripts/generate_voiceovers.py
"""

import os
import re
import requests
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

API_KEY    = os.getenv("ELEVENLABS_API_KEY")
VOICE_ID   = os.getenv("ELEVENLABS_VOICE_ID")
OUTPUT_DIR = Path("ai-design-content/voiceovers/audio")
SCRIPTS_DIR = Path("ai-design-content/voiceovers")

ELEVENLABS_URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

# Per-script ElevenLabs settings (mirrors values in each .md file)
VOICE_SETTINGS = {
    "01": {"stability": 0.65, "similarity_boost": 0.80, "style": 0.20},
    "02": {"stability": 0.70, "similarity_boost": 0.75, "style": 0.30},
    "03": {"stability": 0.60, "similarity_boost": 0.80, "style": 0.25},
    "04": {"stability": 0.72, "similarity_boost": 0.78, "style": 0.35},
    "05": {"stability": 0.68, "similarity_boost": 0.82, "style": 0.20},
}


def extract_script(md_path: Path) -> str:
    """Pull lines between '## Script' and the closing '---' block."""
    text = md_path.read_text()
    match = re.search(r"## Script\n(.+?)(\n---|\Z)", text, re.DOTALL)
    if not match:
        raise ValueError(f"Could not find '## Script' section in {md_path}")
    raw = match.group(1).strip()
    # Strip stage directions like *(pause 0.5s)*
    clean = re.sub(r"\*\(.*?\)\*", "", raw)
    # Collapse extra blank lines
    clean = re.sub(r"\n{3,}", "\n\n", clean).strip()
    return clean


def generate_audio(script_text: str, settings: dict, output_path: Path):
    headers = {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json",
    }
    payload = {
        "text": script_text,
        "model_id": "eleven_turbo_v2_5",
        "voice_settings": {
            "stability":        settings["stability"],
            "similarity_boost": settings["similarity_boost"],
            "style":            settings["style"],
            "use_speaker_boost": True,
        },
    }
    response = requests.post(ELEVENLABS_URL, json=payload, headers=headers)
    response.raise_for_status()
    output_path.write_bytes(response.content)
    print(f"  Saved → {output_path}")


def main():
    if not API_KEY or not VOICE_ID:
        raise SystemExit(
            "Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID in .env"
        )

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for md_file in sorted(SCRIPTS_DIR.glob("0[0-9]_voiceover.md")):
        num = md_file.stem[:2]   # "01", "02", …
        print(f"\n[{num}] Processing {md_file.name}")

        script  = extract_script(md_file)
        settings = VOICE_SETTINGS.get(num, VOICE_SETTINGS["01"])
        out_path = OUTPUT_DIR / f"{num}_voiceover.mp3"

        generate_audio(script, settings, out_path)

    print("\nDone. All voiceovers saved to:", OUTPUT_DIR)


if __name__ == "__main__":
    main()
