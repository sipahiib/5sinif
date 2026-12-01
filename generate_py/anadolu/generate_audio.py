import asyncio
import json
import math
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
DATA = json.loads((ROOT / "content/anadolu/lesson.json").read_text())
BASE = ROOT / "public/audio/sosyal/anadolu"
VOICES = {"filiz": "tr-TR-EmelNeural", "ibrahim": "tr-TR-AhmetNeural"}


def frames(path: Path) -> int:
    seconds = float(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=nw=1:nk=1",
                str(path),
            ],
            text=True,
        )
    )
    return math.ceil(seconds * 30)


async def make(text: str, speaker: str, path: Path) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    await edge_tts.Communicate(text, VOICES[speaker], rate="-2%").save(str(path))
    return frames(path)


async def main() -> None:
    timings = {"main": [], "kurz": [], "shorts": []}
    for group in ("main", "kurz"):
        for scene in DATA[group]:
            audio = await make(
                scene["text"], scene["speaker"], BASE / group / f'{scene["id"]}.mp3'
            )
            timings[group].append({"audioFrames": audio, "frames": audio + 12})

    for idx, short in enumerate(DATA["shorts"], start=1):
        q_text = short.get("questionTts", short["question"])
        question = await make(q_text, "ibrahim", BASE / f"shorts/question_{idx}.mp3")
        answer = await make(short["answer"], "ibrahim", BASE / f"shorts/answer_{idx}.mp3")
        reveal = question + 150
        answer_end = reveal + answer
        timings["shorts"].append(
            {
                "qEnd": question,
                "reveal": reveal,
                "answerFrom": reveal,
                "answerEnd": answer_end,
                "frames": answer_end + 45,
            }
        )

    target = ROOT / "src/anadolu"
    target.mkdir(parents=True, exist_ok=True)
    (target / "timings.json").write_text(json.dumps(timings, indent=2) + "\n")

    main_total = sum(s["frames"] for s in timings["main"]) + 210
    kurz_total = sum(s["frames"] for s in timings["kurz"])
    ratio = kurz_total / main_total
    print(f"Main: {main_total} frames ({main_total/30:.2f}s)")
    print(f"Kurz: {kurz_total} frames ({kurz_total/30:.2f}s)")
    print(f"Kurz/Main ratio: {ratio:.3f} ({ratio*100:.1f}%)")
    for idx, st in enumerate(timings["shorts"], start=1):
        print(f"Short {idx}: {st['frames']} frames ({st['frames']/30:.2f}s)")


asyncio.run(main())
