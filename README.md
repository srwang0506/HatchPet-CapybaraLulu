<p align="center">
  <img src="assets/teaser.png" alt="Capybara Lulu waving beneath her little tangerine" width="100%">
</p>

<p align="center">
  <img src="assets/readme-title.svg" alt="HatchPet: Capybara Lulu — A warm, expressive capybara companion for the ChatGPT desktop app." width="96%">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a>
  <br>
  <a href="#room">Try</a> · <a href="#install">Install</a> · <a href="#motions">Motions</a> · <a href="#frames">Frames</a>
</p>

<p align="center">
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip"><img src="assets/try.svg" alt="Try Lulu offline · 3.4 MB" width="47%"></a>
  &nbsp;
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/ChatGPT-Lulu.zip"><img src="assets/install.svg" alt="Download the ChatGPT pet · 4.6 MB" width="47%"></a>
</p>

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/readme-stats.compact.svg">
    <img src="assets/readme-stats.svg" alt="100 idle frames, 9 native states, 8 run directions and 16 gaze directions" width="100%">
  </picture>
</p>

<p align="center">
  <img src="assets/lulu-in-motion.png" alt="Lulu in Motion — waving, jumping, running, working and thinking" width="100%">
</p>

## 🧡 Meet Lulu

Lulu has a tangerine on her head and a laptop just her size. Leave her alone for a moment and she’ll blink, tilt her head and give you a little one-paw wave. When Codex gets to work, so does she.

| What you do | What Lulu does |
| :--- | :--- |
| Leave her be or wake her up | Two one-paw waves, a yawn, a stretch and a little costume change. Waking her gets a separate greeting. |
| Hover, then drag | She hops into Lumei’s pink dress, lands in orange shorts, then runs in the direction you drag. |
| Move the pointer nearby | Her gaze follows you in 16 directions, then relaxes back to center. |
| Start a Codex task | Watch for the laptop, a request for input, a result to review or an “oops” face. |

<a id="room"></a>

## 🎞️ Lulu’s motion room

Curious how that little wave starts? [Download the motion room](https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip), unzip it and double-click **Lulu.html**. Every frame is inside the file. It works offline without an account or installation.

<p align="center">
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip">
    <picture>
      <source media="(max-width: 600px)" srcset="assets/room.en.compact.png">
      <img src="assets/room.en.png" alt="The offline viewer paused on idle frame 19, mid-wave. Select to download." width="100%">
    </picture>
  </a>
</p>

**Three details to try**

1. **Catch the wave.** Choose **Idle → Lift** and play at ¼ speed. **Wave** pauses on frame 19, with the other paw still resting at Lulu’s side.
2. **Freeze the costume change.** Choose **Idle → Lumei** for frame 94, at the top of the hop. Tap the scene and select **Lumei** below the slider to see frame 2 of the shorter hover reaction. **PNG** saves the original transparent frame.
3. **Lead the way.** Drag across the scene to try eight runs. Select ◎ at the center of the compass, then point or tap around Lulu to guide her gaze.

The viewer is a preview, not a connection to your ChatGPT tasks. See the [motion library](#motions) for desktop triggers.

<a id="motions"></a>

## 🎬 Motion library

Each GIF loops for comparison. The desktop app decides when a state starts and ends. Select a preview to open its transparent PNG frames.

### 🍊 A moment with Lulu

<p>
  <a href="assets/chatgpt/frames/idle/"><img src="assets/chatgpt/idle.gif" alt="Lulu waves, yawns, rubs an eye, stretches and hops into a pink dress" width="144" align="left"></a>
  <strong>Two waves and a little surprise</strong><br>
  <sub><code>idle</code> · 100 frames · 10.43&nbsp;s</sub><br><br>
  Lulu blinks, tilts her head and waves with one paw. She stifles a yawn, rubs an eye, stretches and gives a shorter wave. The loop has 44 distinct poses. In the last 14 frames she hops into Lumei’s pink dress and lands back in orange shorts.
</p>
<br clear="left">

### 🎀 Greetings &amp; task reactions

These six sequences use four poses each. The hover hop is separate from the longer costume change in idle. The laptop belongs to `running`; the directional runs below are for dragging.

<table align="center">
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/waving/"><img src="assets/chatgpt/waving.gif" alt="Lulu waves, then smiles" width="132"></a><br>
      <strong>Hello!</strong><br>
      On wake<br>
      <sub><code>waving</code><br>0.70&nbsp;s</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/transformation/"><img src="assets/chatgpt/transformation.gif" alt="Lulu jumps into a pink dress and back into shorts" width="132"></a><br>
      <strong>Lumei</strong><br>
      On hover<br>
      <sub><code>jumping</code><br>0.84&nbsp;s</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running/"><img src="assets/chatgpt/running.gif" alt="Lulu looks up from her little laptop" width="132"></a><br>
      <strong>At work</strong><br>
      Task active<br>
      <sub><code>running</code><br>0.82&nbsp;s</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/waiting/"><img src="assets/chatgpt/waiting.gif" alt="Lulu brings her paws together" width="132"></a><br>
      <strong>Your turn</strong><br>
      Needs input<br>
      <sub><code>waiting</code><br>1.01&nbsp;s</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/review/"><img src="assets/chatgpt/review.gif" alt="Lulu rests one paw on her chin" width="132"></a><br>
      <strong>Review</strong><br>
      Result ready<br>
      <sub><code>review</code><br>1.03&nbsp;s</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/failed/"><img src="assets/chatgpt/failed.gif" alt="Lulu covers her face with her paws" width="132"></a><br>
      <strong>Oops!</strong><br>
      Task failed<br>
      <sub><code>failed</code><br>1.22&nbsp;s</sub>
    </td>
  </tr>
</table>

### 🧭 Run &amp; look around

Drag Lulu in the direction of an arrow. Each run takes **4 frames and 0.48 s**. The two sideways runs are `running-left` and `running-right`. Six more headings cover vertical and diagonal drags.

In the center, the **16 gaze angles** sweep clockwise from above in 22.5° steps. On the desktop the pointer picks the angle; Lulu doesn’t spin on her own.

<table align="center">
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up-left/"><img src="assets/chatgpt/running-up-left.gif" alt="↖ Up left" width="118"></a><br>
      <strong>↖ Up left</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up/"><img src="assets/chatgpt/running-up.gif" alt="↑ Up" width="118"></a><br>
      <strong>↑ Up</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up-right/"><img src="assets/chatgpt/running-up-right.gif" alt="↗ Up right" width="118"></a><br>
      <strong>↗ Up right</strong>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-left/"><img src="assets/chatgpt/running-left.gif" alt="← Left" width="118"></a><br>
      <strong>← Left</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/look-directions/"><img src="assets/chatgpt/look-directions.gif" alt="16 gazes" width="118"></a><br>
      <strong>16 gazes</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-right/"><img src="assets/chatgpt/running-right.gif" alt="Right →" width="118"></a><br>
      <strong>Right →</strong>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down-left/"><img src="assets/chatgpt/running-down-left.gif" alt="↙ Down left" width="118"></a><br>
      <strong>↙ Down left</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down/"><img src="assets/chatgpt/running-down.gif" alt="↓ Down" width="118"></a><br>
      <strong>↓ Down</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down-right/"><img src="assets/chatgpt/running-down-right.gif" alt="↘ Down right" width="118"></a><br>
      <strong>↘ Down right</strong>
    </td>
  </tr>
</table>

<a id="frames"></a>

## 🖼️ Every animation frame

All four sheets come from the [installed ChatGPT atlas](chatgpt/spritesheet.webp), including the holds in idle. Expand a white contact sheet, or browse the [172 transparent PNGs](assets/chatgpt/frames/) and [frame timings](assets/chatgpt/manifest.json).

<details>
<summary><strong>01　Idle · 100 frames in 10.43 seconds</strong></summary>

<img src="assets/chatgpt/idle-frames.png" alt="Idle · 100 frames in 10.43 seconds" width="100%">

</details>

<details>
<summary><strong>02　Six reactions · 24 frames</strong></summary>

<img src="assets/chatgpt/actions.png" alt="Six reactions · 24 frames" width="100%">

</details>

<details>
<summary><strong>03　Eight running directions · 32 frames</strong></summary>

<img src="assets/chatgpt/runs.png" alt="Eight running directions · 32 frames" width="100%">

</details>

<details>
<summary><strong>04　Following the pointer · 16 angles</strong></summary>

<img src="assets/chatgpt/gaze.png" alt="Following the pointer · 16 angles" width="100%">

</details>

<a id="install"></a>

## 🐾 Install on ChatGPT desktop

The [native ChatGPT pack](chatgpt/) is the default. Choose **one** method. No standalone player or client patch is needed.

### 🍊 First install · No terminal

1. [Download ChatGPT-Lulu.zip](https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/ChatGPT-Lulu.zip) and extract the **capybara-lulu** folder.
2. Put the whole folder in `~/.codex/pets/`. On Mac, press `⇧⌘G` in Finder to enter the path. On Windows, open `%USERPROFILE%\.codex\pets` in Explorer. Create `pets` if needed.
3. Fully quit and reopen ChatGPT, then select **水豚噜噜** under **Settings → Pets**. On clients with `/pet`, you can also wake Lulu or tuck her away from chat.

Already have a folder with that name? Use the script below for automatic backups, or back it up first if replacing by hand. The files should end up here:

```text
~/.codex/pets/capybara-lulu/
├── pet.json
└── spritesheet.webp
```

### 🧰 Update or switch · Automatic backup

Use Python 3. [Download the full project](https://github.com/srwang0506/HatchPet-CapybaraLulu/archive/refs/heads/main.zip), extract it and run the last line from the project folder, or use Git:

```bash
git clone https://github.com/srwang0506/HatchPet-CapybaraLulu.git
cd HatchPet-CapybaraLulu
python3 scripts/install.py
```

Fully quit and reopen ChatGPT after installing.

| Installation | Run from the project root |
| :--- | :--- |
| Install and select Lulu for ChatGPT | `python3 scripts/install.py` |
| Install without changing your selection | `python3 scripts/install.py --no-select` |
| Set the configuration directory | `python3 scripts/install.py --codex-home ~/.codex` |
| Switch to the 11-row Codex compatibility pack | `python3 scripts/install.py --codex` |

The existing `--chatgpt` flag is an alias for the default. Both packs use the ID `capybara-lulu`. The installer backs up your current folder under `~/.codex/backups/capybara-lulu/` before replacing it. To return to ChatGPT, run the default command again.

> [!NOTE]
> **Seeing a still image?** Use the two original files locally. In our test the account upload converted the animated WebP to a single PNG, losing the idle loop. If your client cannot read the 17-row atlas, try `--codex`.

<details>
<summary><strong>Manual install, file locations and selection</strong></summary>

Back up existing files first. Keep [pet.json](chatgpt/pet.json) and [spritesheet.webp](chatgpt/spritesheet.webp) together in `~/.codex/pets/capybara-lulu/`. Don’t mix files from the two packs.

**macOS / Linux**

```bash
mkdir -p ~/.codex/pets/capybara-lulu
cp chatgpt/pet.json chatgpt/spritesheet.webp ~/.codex/pets/capybara-lulu/
```

**Windows PowerShell**

```powershell
$target = Join-Path $HOME ".codex/pets/capybara-lulu"
New-Item -ItemType Directory -Force -Path $target | Out-Null
Copy-Item chatgpt/pet.json, chatgpt/spritesheet.webp -Destination $target -Force
```

The default installer also sets the following selection in `~/.codex/config.toml`. For manual selection, edit the existing `[desktop]` section if present, then restart the app.

```toml
[desktop]
selected-avatar-id = "custom:capybara-lulu"
```

</details>

## ⚙️ Codex &amp; Claude Code

| Environment | How to use Lulu |
| :--- | :--- |
| **ChatGPT desktop** | Use the default [17-row local pack](chatgpt/). All previews above come from this pack. |
| **Codex and CLI** | For clients expecting the older format, use the [11-row compatibility pack](pet/). In a graphics-capable terminal, type `/pets` or `/pet` and select **水豚噜噜**. |
| **Codex IDE extension** | Open the desktop app alongside the IDE for the floating pet. |
| **Claude Code** | Run `claude` at the project root and follow [CLAUDE.md](CLAUDE.md) for maintenance. Copying either pack into `~/.claude` won’t enable an overlay. |

<details>
<summary><strong>Codex compatibility only: reduced motion and authoring tools</strong></summary>

For less motion, switch to the compatibility pack before replacing its animated sheet, then restart. Never pair the 11-row static atlas with the 17-row manifest.

```bash
python3 scripts/install.py --codex
cp assets/spritesheet-static.webp ~/.codex/pets/capybara-lulu/spritesheet.webp
```

The optional [hatch-pet workflow](hatch-pet/) is for creating and testing Codex pets. To use it, copy the directory to `~/.codex/skills/hatch-pet/`, reload skills and invoke `$hatch-pet`. Lulu herself does not require it. [Compatibility checks](CONTRIBUTING.md#codex-validation)

</details>

## 🧪 Build &amp; verify

For contributors only. Use Python 3.12 to rebuild both galleries and test the native atlas, GIF timing and masks, README references and installer switching. The build also writes `Lulu.html` at the project root and rebuilds both ZIPs.

```bash
python3 -m pip install -r requirements.txt
python3 scripts/build_gallery.py
python3 -m unittest discover -s hatch-pet/tests -v
```

[Contribute](CONTRIBUTING.md) · [Project conventions](AGENTS.md) · [Automated checks](https://github.com/srwang0506/HatchPet-CapybaraLulu/actions) · [Report a security issue](SECURITY.md)

## 📜 License &amp; credits

Code, documentation and assets are provided under the [Apache License 2.0](LICENSE), subject to the rights in [NOTICE](NOTICE). This independent project is not affiliated with OpenAI or Anthropic. Product names belong to their respective owners.
