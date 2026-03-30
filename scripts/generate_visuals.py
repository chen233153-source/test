"""
generate_visuals.py
Reads Higgsfield prompts from ai-design-content/visuals/
and submits video generation jobs via the Higgsfield AI API.

Usage:
    pip install requests python-dotenv
    python scripts/generate_visuals.py

Docs: https://docs.higgsfield.ai
"""

import os
import re
import time
import requests
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

API_KEY    = os.getenv("HIGGSFIELD_API_KEY")
OUTPUT_DIR = Path("ai-design-content/visuals/output")
PROMPTS_DIR = Path("ai-design-content/visuals")

HIGGSFIELD_BASE = "https://api.higgsfield.ai/v1"


# ── Per-visual generation config ─────────────────────────────────────────────
VISUAL_CONFIG = {
    "01": {"duration": 8,  "aspect_ratio": "9:16", "motion": "slow_dolly_forward"},
    "02": {"duration": 6,  "aspect_ratio": "9:16", "motion": "static_rack_focus"},
    "03": {"duration": 10, "aspect_ratio": "16:9", "motion": "slow_pullback"},
    "04": {"duration": 8,  "aspect_ratio": "16:9", "motion": "lateral_slide"},
    "05": {"duration": 10, "aspect_ratio": "16:9", "motion": "360_orbit"},
}


def extract_prompt(md_path: Path) -> str:
    """Pull the Scene + Style Direction block as the generation prompt."""
    text = md_path.read_text()
    # Grab the Scene section
    scene = re.search(r"\*\*Scene:\*\*\n(.+?)\n\n", text, re.DOTALL)
    style = re.search(r"\*\*Style Direction:\*\*\n(.+?)\n\n", text, re.DOTALL)
    negative = re.search(r"\*\*Negative Prompts:\*\*\n(.+?)\n\n", text, re.DOTALL)

    prompt = ""
    if scene:
        prompt += scene.group(1).strip() + " "
    if style:
        prompt += style.group(1).strip()

    neg = negative.group(1).strip() if negative else ""
    return prompt.strip(), neg


def submit_job(prompt: str, negative: str, config: dict) -> str:
    """Submit a video generation job and return the job ID."""
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "prompt": prompt,
        "negative_prompt": negative,
        "duration": config["duration"],
        "aspect_ratio": config["aspect_ratio"],
        "motion_type": config.get("motion", ""),
        "quality": "high",
    }
    resp = requests.post(f"{HIGGSFIELD_BASE}/generations", json=payload, headers=headers)
    resp.raise_for_status()
    job_id = resp.json()["id"]
    print(f"  Job submitted → ID: {job_id}")
    return job_id


def poll_and_download(job_id: str, output_path: Path, timeout: int = 300):
    """Poll until the job is complete, then download the video."""
    headers = {"Authorization": f"Bearer {API_KEY}"}
    deadline = time.time() + timeout

    while time.time() < deadline:
        resp = requests.get(f"{HIGGSFIELD_BASE}/generations/{job_id}", headers=headers)
        resp.raise_for_status()
        data = resp.json()
        status = data.get("status")
        print(f"  Status: {status}")

        if status == "completed":
            video_url = data["output"]["url"]
            video_bytes = requests.get(video_url).content
            output_path.write_bytes(video_bytes)
            print(f"  Saved → {output_path}")
            return
        elif status == "failed":
            raise RuntimeError(f"Job {job_id} failed: {data.get('error')}")

        time.sleep(15)

    raise TimeoutError(f"Job {job_id} did not complete within {timeout}s")


def main():
    if not API_KEY:
        raise SystemExit("Missing HIGGSFIELD_API_KEY in .env")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    for md_file in sorted(PROMPTS_DIR.glob("0[0-9]_higgsfield_prompt.md")):
        num = md_file.stem[:2]
        print(f"\n[{num}] Processing {md_file.name}")

        prompt, negative = extract_prompt(md_file)
        config = VISUAL_CONFIG.get(num, VISUAL_CONFIG["01"])
        out_path = OUTPUT_DIR / f"{num}_visual.mp4"

        job_id = submit_job(prompt, negative, config)
        poll_and_download(job_id, out_path)

    print("\nDone. All visuals saved to:", OUTPUT_DIR)


if __name__ == "__main__":
    main()
