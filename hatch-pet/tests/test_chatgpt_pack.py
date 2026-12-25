"""Checks for the local ChatGPT pack, separate from the Codex atlas contract."""
import base64
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
from zipfile import ZipFile

from PIL import Image, ImageOps, ImageSequence

ROOT = Path(__file__).resolve().parents[2]
PACK = ROOT / "chatgpt"


def cell(sheet, row, col):
    return sheet.crop((192 * col, 208 * row, 192 * (col + 1), 208 * (row + 1)))


class ChatGPTPackTests(unittest.TestCase):
    def test_desktop_atlas_and_clock(self):
        with Image.open(PACK / "spritesheet.webp") as sheet:
            self.assertEqual((sheet.format, sheet.size, sheet.n_frames), ("WEBP", (1536, 3536), 100))
            self.assertEqual(sheet.info["loop"], 0)
            for row in range(17):
                count = 8 if row in (9, 10) else 4
                for col in range(8):
                    self.assertEqual(cell(sheet, row, col).getbbox() is not None, col < count)
            rest = (0, 208, 1536, 3536)
            static = sheet.crop(rest).tobytes()
            seen = set()
            elapsed = 0
            for frame in ImageSequence.Iterator(sheet):
                self.assertEqual(frame.crop(rest).tobytes(), static)
                pose = cell(frame, 0, 0).tobytes()
                for col in range(1, 4):
                    self.assertEqual(cell(frame, 0, col).tobytes(), pose)
                seen.add(pose)
                elapsed += frame.info["duration"]
            self.assertEqual((elapsed, len(seen)), (10430, 44))

    def test_desktop_stride_and_landing(self):
        with Image.open(PACK / "spritesheet.webp") as sheet:
            for right, left in ((1, 2), (13, 14), (15, 16)):
                for col in range(4):
                    expected = ImageOps.mirror(cell(sheet, right, col))
                    self.assertEqual(expected.tobytes(), cell(sheet, left, col).tobytes())
            # The hover hop ends on the neutral first pose of the idle loop.
            self.assertEqual(cell(sheet, 4, 3).tobytes(), cell(sheet, 0, 0).tobytes())

    def test_desktop_gallery_matches_pack(self):
        gallery = ROOT / "assets/chatgpt"
        manifest = json.loads((gallery / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(ROOT / manifest["source"], PACK / "spritesheet.webp")
        self.assertEqual(manifest["sha256"], hashlib.sha256((PACK / "spritesheet.webp").read_bytes()).hexdigest())
        animations = manifest["animations"]
        self.assertEqual(len(animations), 16)
        self.assertEqual(sum(len(a["frames"]) for a in animations.values()), 172)
        self.assertEqual(len(list(gallery.glob("frames/*/*.png"))), 172)
        with Image.open(PACK / "spritesheet.webp") as sheet:
            for name, clip in animations.items():
                with self.subTest(clip=name), Image.open(ROOT / clip["gif"]) as preview:
                    count = {"idle": 100, "look-directions": 16}.get(name, 4)
                    self.assertEqual(preview.n_frames, count)
                    self.assertEqual(preview.size, (192, 208))
                    self.assertEqual(preview.info["loop"], 0)
                    self.assertEqual(len(clip["frames"]), count)
                    self.assertEqual(len(clip["preview_ms"]), count)
                    actual = expected = 0
                    for i, frame in enumerate(ImageSequence.Iterator(preview)):
                        actual += frame.info["duration"]
                        expected += clip["preview_ms"][i]
                        self.assertLessEqual(abs(actual - expected), 5)
                        row = clip["atlas_rows"][i // 8 if name == "look-directions" else 0]
                        if name == "idle":
                            sheet.seek(i)
                        original = cell(sheet, row, 0 if name == "idle" else i % 8)
                        if name == "idle":
                            self.assertEqual(clip["preview_ms"][i], sheet.info["duration"])
                        with Image.open(ROOT / clip["frames"][i]) as png:
                            self.assertEqual(png.convert("RGBA").tobytes(), original.tobytes())
                        # Disposal must clear the previous silhouette, including on holds.
                        alpha = original.getchannel("A").point(lambda v: 255 if v > 64 else 0)
                        self.assertEqual(frame.convert("RGBA").getchannel("A").tobytes(), alpha.tobytes())
                    self.assertEqual(actual, expected)
                    sheet.seek(0)

    def test_both_readmes_use_the_native_gallery(self):
        gallery = ROOT / "assets/chatgpt"
        gifs = sorted(p.relative_to(ROOT).as_posix() for p in gallery.glob("*.gif"))
        self.assertEqual(len(gifs), 16)
        for lang in ("", ".zh-CN"):
            readme = (ROOT / f"README{lang}.md").read_text(encoding="utf-8")
            self.assertEqual(sorted(re.findall(r'src="([^"]+\.gif)"', readme)), gifs)
            for image in re.findall(r'src="([^"]+)"', readme):
                self.assertTrue((ROOT / image).is_file(), image)
            for sheet in ("idle-frames", "actions", "runs", "gaze"):
                self.assertIn(f"assets/chatgpt/{sheet}.png", readme)
            for size in ("", ".compact"):
                stats = f"assets/readme-stats{lang}{size}.svg"
                self.assertIn(stats, readme)
                values = re.findall(r">(\d+)</text>", (ROOT / stats).read_text(encoding="utf-8"))
                self.assertEqual(values, ["100", "9", "8", "16"])
            self.assertIn("10.43", readme)
            self.assertIn("172", readme)

    def test_gallery_downloads(self):
        assets = ROOT / "assets"
        with ZipFile(assets / "ChatGPT-Lulu.zip") as pack:
            self.assertCountEqual(pack.namelist(), [
                "capybara-lulu/pet.json", "capybara-lulu/spritesheet.webp", "LICENSE", "NOTICE",
            ])
            for file in ("pet.json", "spritesheet.webp"):
                self.assertEqual(pack.read(f"capybara-lulu/{file}"), (PACK / file).read_bytes())

        with ZipFile(assets / "Lulu.zip") as preview:
            self.assertCountEqual(preview.namelist(), ["Lulu.html", "LICENSE", "NOTICE"])
            html = preview.read("Lulu.html").decode("utf-8")
        for file in ("room.js", "room.css"):
            self.assertIn((ROOT / "preview" / file).read_text(encoding="utf-8"), html)
        self.assertNotRegex(html, r'(?:src|href)="https?://')
        clips = json.loads(html.split("const clips = ", 1)[1].split(";\n", 1)[0])
        urls = json.loads(html.split("const images = ", 1)[1].split(";</script>", 1)[0])
        pngs = [base64.b64decode(url.removeprefix("data:image/png;base64,"), validate=True)
                for url in urls]
        manifest = json.loads((assets / "chatgpt/manifest.json").read_text(encoding="utf-8"))
        self.assertSetEqual(set(clips), set(manifest["animations"]))
        for key, clip in manifest["animations"].items():
            self.assertEqual(clips[key]["ms"], clip["preview_ms"])
            self.assertEqual(len(clips[key]["frames"]), len(clip["frames"]))
            for i, filename in zip(clips[key]["frames"], clip["frames"]):
                self.assertEqual(pngs[i], (ROOT / filename).read_bytes(), filename)
        for lang in ("", ".zh-CN"):
            readme = (ROOT / f"README{lang}.md").read_text(encoding="utf-8")
            for filename in ("Lulu.zip", "ChatGPT-Lulu.zip"):
                self.assertIn(f"/raw/refs/heads/main/assets/{filename}", readme)

    def test_switch_and_backup(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            target = home / "pets" / "capybara-lulu"
            command = [sys.executable, str(ROOT / "scripts/install.py"), "--codex-home", tmp]
            config = home / "config.toml"
            initial = '[desktop]\nselected-avatar-id = "other"\n[extra]\nvalue = 1\n'
            config.write_text(initial, encoding="utf-8")
            for source, version, args in [
                (PACK, 3, ["--no-select"]),
                (ROOT / "pet", 2, ["--codex"]),
                (PACK, 3, []),
                (PACK, 3, ["--chatgpt"]),
            ]:
                subprocess.run(command + args, check=True, capture_output=True)
                manifest = json.loads((target / "pet.json").read_text(encoding="utf-8"))
                self.assertEqual(manifest["spriteVersionNumber"], version)
                self.assertEqual(manifest["id"], "capybara-lulu")
                self.assertEqual((target / "spritesheet.webp").read_bytes(),
                                 (source / "spritesheet.webp").read_bytes())
                expected = initial if "--no-select" in args else initial.replace("other", "custom:capybara-lulu")
                self.assertEqual(config.read_text(encoding="utf-8"), expected)
            backups = sorted((home / "backups/capybara-lulu").glob("*/pet.json"))
            self.assertEqual([json.loads(p.read_text(encoding="utf-8"))["spriteVersionNumber"]
                              for p in backups], [3, 2, 3])
            conflict = subprocess.run(command + ["--chatgpt", "--codex"], capture_output=True)
            self.assertEqual(conflict.returncode, 2)
            self.assertEqual(sorted((home / "backups/capybara-lulu").glob("*/pet.json")), backups)
