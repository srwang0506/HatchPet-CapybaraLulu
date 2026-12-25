"""Checks for the local ChatGPT pack, separate from the Codex atlas contract."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from PIL import Image, ImageSequence

ROOT = Path(__file__).resolve().parents[2]
PACK = ROOT / "chatgpt"


def cell(sheet, row, col):
    return sheet.crop((192 * col, 208 * row, 192 * (col + 1), 208 * (row + 1)))


class ChatGPTPackTests(unittest.TestCase):
    def test_desktop_atlas_and_clock(self):
        with Image.open(PACK / "spritesheet.webp") as sheet:
            self.assertEqual((sheet.format, sheet.size, sheet.n_frames), ("WEBP", (1536, 3536), 60))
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
            self.assertEqual((elapsed, len(seen)), (4800, 14))

    def test_switch_and_backup(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            target = home / "pets" / "capybara-lulu"
            command = [sys.executable, str(ROOT / "scripts/install.py"), "--codex-home", tmp]
            config = home / "config.toml"
            initial = '[desktop]\nselected-avatar-id = "other"\n[extra]\nvalue = 1\n'
            config.write_text(initial, encoding="utf-8")
            for source, version, args in [
                (PACK, 3, ["--chatgpt", "--no-select"]),
                (ROOT / "pet", 2, []),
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
                              for p in backups], [3, 2])
