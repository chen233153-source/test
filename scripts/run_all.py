"""
run_all.py
Runs both generation pipelines in sequence:
  1. Higgsfield AI → 5 video files
  2. ElevenLabs    → 5 voiceover MP3s

Usage:
    python scripts/run_all.py
"""

import subprocess
import sys


def run(script: str):
    print(f"\n{'='*50}")
    print(f"Running: {script}")
    print('='*50)
    result = subprocess.run([sys.executable, script])
    if result.returncode != 0:
        print(f"\nERROR: {script} exited with code {result.returncode}")
        sys.exit(result.returncode)


if __name__ == "__main__":
    run("scripts/generate_visuals.py")
    run("scripts/generate_voiceovers.py")
    print("\n✓ All assets generated. Check ai-design-content/ for output files.")
