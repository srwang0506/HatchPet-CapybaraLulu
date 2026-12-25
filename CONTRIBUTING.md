# Contributing to Capybara Lulu

Thanks for helping Lulu feel more alive. Please keep changes focused, reviewable, and reproducible.

## Visual invariants

- No eyebrows or tail.
- Exactly two arms and two legs.
- Preserve the yellow plush body, orange muzzle, orange fruit, green leaf, glossy dark eyes, and round proportions.
- In the Codex compatibility pack, directional run cycles must use 20 distinct poses, alternate contacts, and remain visually mirrored without reversing frame order.
- During each idle wave the viewer-right paw moves and the viewer-left paw stays down. The stretch is a separate two-paw gesture.
- Every gesture returns to neutral without a scale, baseline, torso, or fixed-limb jump.

## Before opening a pull request

1. Rebuild public assets with `python scripts/build_gallery.py`.
2. Run every validation command and the unit tests in the README.
3. Inspect every changed GIF at normal pet size.
4. Include before/after visuals for animation changes.
5. Keep experiments and version-suffixed output directories outside the repository.

For the Codex compatibility pack, directional-running changes must also regenerate `assets/directional-gait.png` and include the framewise mirror report from `mirror_motion_phase_directory.py`.

Pull requests should explain the user-visible reason for the change, the affected rows or phases, and the validation performed.

## ChatGPT desktop gallery

The installer defaults to `chatgpt/`. Preserve the four identical idle columns at each WebP timestamp. Keep all 100 frames (44 poses over 10.43 s), including holds, and keep non-idle rows static across WebP time. The desktop player advances those rows by column. Each run heading uses four cells, and the two gaze rows use eight cells each.

The idle costume change uses frames 87–100 (one-based), including the return. The four-cell hover reaction is independent and lands on the first idle pose. If the sequence changes, update the bookmarks in `preview/room.js` and both README walkthroughs.

Run `python3 scripts/build_gallery.py` and commit the matching `assets/chatgpt/` files. The manifest includes the source checksum. Both README files should point to these previews and the corresponding localized statistics, not the compatibility galleries.

### Offline motion room and lightweight downloads

Edit the template, styles and interaction code in `preview/`, then rebuild the galleries. The generated `Lulu.html` is for local testing; only commit its archive, `assets/Lulu.zip`. Open the extracted file without the repository and check playback, scrubbing, PNG export, gaze and dragging. No server, network requests, or companion app should be needed.

The separate `assets/ChatGPT-Lulu.zip` contains the native pair under `capybara-lulu/`. Both downloads include LICENSE and NOTICE. The gallery tests inspect the committed archives before CI rebuilds them. If the UI changes, refresh the English and Chinese desktop and compact screenshots in `assets/room.*.png`.

<a id="codex-validation"></a>

## Codex compatibility checks

For changes to the 11-row compatibility pack or the shared gallery builder, also run these checks from the repository root:

```bash
python3 hatch-pet/scripts/validate_atlas.py \
  assets/spritesheet-static.webp \
  --chroma-key '#FF00FF' \
  --require-v2

python3 hatch-pet/scripts/validate_atlas.py \
  pet/spritesheet.webp \
  --chroma-key '#FF00FF' \
  --require-v2 \
  --allow-animated \
  --allow-transparent-rgb-residue

python3 hatch-pet/scripts/validate_smooth_state_webp.py \
  pet/spritesheet.webp \
  --source-atlas assets/spritesheet-static.webp \
  --phase-manifest assets/state-phases.json \
  --require-all-states \
  --min-motion-clips 12 \
  --max-motion-clips 15

python3 hatch-pet/scripts/measure_motion_phase_continuity.py \
  assets/state-phases/running \
  --expected-count 20 \
  --chroma-key '#FF00FF'

python3 hatch-pet/scripts/measure_motion_phase_continuity.py \
  assets/state-phases/running-right \
  --expected-count 20 \
  --max-area-ratio 1.26 \
  --max-centroid-shift 18 \
  --chroma-key '#FF00FF'

python3 hatch-pet/scripts/measure_motion_phase_continuity.py \
  assets/state-phases/running-left \
  --expected-count 20 \
  --max-area-ratio 1.26 \
  --max-centroid-shift 18 \
  --chroma-key '#FF00FF'

node hatch-pet/scripts/patch_codex_pet_playback.mjs --self-test
```
