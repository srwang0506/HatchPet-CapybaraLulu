"use strict";

// Loaded from a local folder. Only the original PNGs are used, even for stepping.
const $ = id => document.getElementById(id);
const stage = $("stage");
const gaze = "look-directions";
const idle = "idle";
const jump = "transformation";
$("logo").src = images[clips.idle.frames[18]];
const motions = {
  idle: ["Idle", "日常待机", "A moment with Lulu", "噜噜的闲暇时光",
    "Two little waves, a sleepy stretch and a hop into Lumei’s pink dress.", "挥挥爪，揉揉眼，伸个懒腰。再轻轻一跳，换上噜妹的小粉裙。", 18],
  waving: ["Hello", "唤醒", "Good morning!", "睡醒啦",
    "A quick smile and a wave when Lulu wakes up.", "刚醒来的招呼比待机时的挥手要快一些。", 2],
  transformation: ["Lumei", "变身噜妹", "A change midair", "跳起来，变噜妹",
    "On hover, Lulu hops into a pink dress and lands in shorts.", "鼠标悬停时，噜噜跳起来换上粉裙子，落地又穿回橘色短裤。", 1],
  running: ["Laptop", "玩电脑", "Back to work", "一起开工",
    "When Codex is working, Lulu opens a tiny laptop.", "Codex 开始执行任务，噜噜也抱起自己的小电脑。", 1],
  waiting: ["Waiting", "等回答", "Over to you", "等你点头",
    "Lulu brings both paws together when a task needs your input.", "任务需要你回答或确认时，噜噜会把两只爪子合起来。", 2],
  review: ["Review", "看结果", "Ready for a look", "来看看结果",
    "A thoughtful paw on the chin means a result is ready.", "托起下巴想一想，提醒你有新的结果可以看了。", 2],
  failed: ["Oops!", "出错啦", "A little snag", "遇到小麻烦",
    "When a task gets stuck, Lulu peeks out from behind her paws.", "任务遇到问题时，噜噜悄悄从爪子后面看你一眼。", 2],
};
const directions = [
  ["up", "Up", "向上", "↑"], ["up-right", "Up right", "右上", "↗"],
  ["right", "Right", "向右", "→"], ["down-right", "Down right", "右下", "↘"],
  ["down", "Down", "向下", "↓"], ["down-left", "Down left", "左下", "↙"],
  ["left", "Left", "向左", "←"], ["up-left", "Up left", "左上", "↖"],
];
const words = {
  studio: ["Motion room", "噜噜放映室"], library: ["Motion library", "动作图鉴"],
  compass: ["Run & look", "跑动与注视"], gaze: ["Look around", "跟随指针"],
  gazeInfo: ["Move around Lulu to pick a gaze angle. Straight up is 0°.", "在噜噜周围移动鼠标或轻点屏幕选择角度，正上方为 0°。"],
  runInfo: ["Drag across the scene to change direction. Release to keep looping.", "在画面里拖动来切换跑向，松开后继续播放这个方向。"],
  run: ["Run", "跑动"], frame: ["Frame", "帧"], play: ["Play", "播放"], pause: ["Pause", "暂停"],
  prev: ["Previous frame", "上一帧"], next: ["Next frame", "下一帧"],
  save: ["Save this frame as PNG", "保存当前帧为 PNG"], grid: ["Check transparency", "透明棋盘"],
  cream: ["Apricot daylight", "杏色日光"], dark: ["Night sky", "深色夜空"],
  hint: ["Tap Lulu to transform  ·  Drag to run", "轻点噜噜变身　·　拖动试跑"],
  lookHint: ["Point or tap to look  ·  Play to see all angles", "移动指针或轻点选择角度　·　播放查看所有方向"],
  preview: ["Offline preview only · No connection to ChatGPT", "本地动作预览 · 不连接 ChatGPT"],
  keys: ["Space to play or pause   ·   ← → to step", "空格播放或暂停　·　左右键逐帧查看"],
};

let lang = navigator.language.toLowerCase().startsWith("zh") ? 1 : 0;
let name = idle;
let position = 0;
let rate = 1;
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastTick;
let timer;
const t = key => words[key][lang];
const titles = {};
const buttons = new Map();
const runName = i => "running-" + directions[i][0];
const label = (element, text) => {
  element.setAttribute("aria-label", text);
  element.title = text;
};

// Time is relative to the beginning of a clip, not the last browser repaint.
for (const clip of Object.values(clips)) {
  let end = 0;
  clip.start = clip.ms.map(ms => { end += ms; return end - ms; });
  clip.duration = end;
}
const indexAt = () => clips[name].start.findLastIndex(start => start <= position);

function addTile(parent, key, index, arrow = "") {
  const button = document.createElement("button");
  const image = new Image();
  image.src = images[clips[key].frames[index]];
  image.alt = "";
  button.append(image, document.createElement("span"));
  button.lastChild.textContent = arrow;
  button.addEventListener("click", () => select(key));
  $(parent).append(button);
  buttons.set(key, button);
}
for (const [key, data] of Object.entries(motions)) addTile("clips", key, data[6]);
for (const i of [7, 0, 1, 6, -1, 2, 5, 4, 3]) {
  if (i === -1) addTile("compass", gaze, 13, "◎");
  else addTile("compass", runName(i), 1, directions[i][3]);
}

function translate() {
  document.documentElement.lang = lang ? "zh-CN" : "en";
  document.title = "Capybara Lulu · " + t("studio");
  $("lang").textContent = lang ? "English" : "简体中文";
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  document.querySelectorAll("[data-theme]").forEach(el => label(el, t(el.dataset.theme)));
  for (const id of ["prev", "next", "save"]) label($(id), t(id));
  label($("scrub"), t("frame"));
  for (const [key, data] of Object.entries(motions)) {
    titles[key] = [data[2 + lang], data[4 + lang]];
    buttons.get(key).lastChild.textContent = data[lang];
    label(buttons.get(key), data[lang]);
  }
  directions.forEach((dir, i) => {
    const title = lang ? dir[2] + "跑" : "Run " + dir[1].toLowerCase();
    titles[runName(i)] = [title, t("runInfo")];
    label(buttons.get(runName(i)), title);
  });
  titles[gaze] = [t("gaze"), t("gazeInfo")];
  label(buttons.get(gaze), t("gaze"));
  describe();
}

function bookmarks() {
  const points = name === idle ? [
    [3, "Blink", "眨眼"], [12, "Lift", "抬爪"], [18, "Wave", "挥手"], [31, "Lower", "收爪"],
    [38, "Yawn", "哈欠"], [41, "Rub eyes", "揉眼"], [53, "Stretch", "伸懒腰"], [93, "Lumei", "噜妹"],
  ] : name === jump ? [
    [0, "Ready", "准备"], [1, "Lumei", "噜妹"], [2, "Return", "变回"], [3, "Land", "落地"],
  ] : name === gaze ? [0, 4, 8, 12].map(i => [i, i * 22.5 + "°", i * 22.5 + "°"]) :
    [0, 1, 2, 3].map(i => [i, "Frame " + (i + 1), "第 " + (i + 1) + " 帧"]);
  $("marks").replaceChildren(...points.map(point => {
    const btn = document.createElement("button");
    const img = new Image();
    img.alt = "";
    img.src = images[clips[name].frames[point[0]]];
    btn.append(img, point[1 + lang]);
    btn.dataset.index = point[0];
    btn.onclick = () => seek(point[0]);
    label(btn, point[1 + lang] + " · " + t("frame") + " " + (point[0] + 1));
    return btn;
  }));
}

function describe() {
  bookmarks();
  const [title, desc] = titles[name];
  $("title").textContent = title;
  $("description").textContent = desc;
  $("hint").textContent = t(name === gaze ? "lookHint" : "hint");
  $("category").textContent = name === gaze ? "16 × 22.5°" :
    (motions[name] ? t("library") : t("run")) + "   /   " + (clips[name].duration / 1000).toFixed(2) + " s";
  $("scrub").max = clips[name].frames.length;
  for (const [key, button] of buttons) button.setAttribute("aria-pressed", key === name);
}

let shown = "";
function paint() {
  const clip = clips[name];
  const i = indexAt();
  const src = clip.frames[i];
  if (shown === name + i + lang) return;
  shown = name + i + lang;
  for (const mark of $("marks").children) {
    mark.setAttribute("aria-pressed", Number(mark.dataset.index) === i && !playing);
  }
  if ($("lulu").dataset.pose !== String(src)) {
    $("lulu").dataset.pose = src;
    $("lulu").src = images[src];
  }
  $("scrub").value = i + 1;
  $("frame").textContent = t("frame") + " " + String(i + 1).padStart(2, "0") + " / " + clip.frames.length;
  $("time").textContent = name === gaze ? i * 22.5 + "°" :
    (clip.start[i] / 1000).toFixed(3) + " s  ·  " + clip.ms[i] + " ms";
}

function tick(now) {
  if (lastTick !== undefined) {
    position = (position + Math.max(0, now - lastTick) * rate) % clips[name].duration;
  }
  lastTick = now;
  paint();
  if (playing && !document.hidden) timer = requestAnimationFrame(tick);
}

function refresh() {
  cancelAnimationFrame(timer);
  shown = "";
  lastTick = undefined;
  label($("play"), t(playing ? "pause" : "play"));
  $("play").querySelector("path").setAttribute("d", playing ?
    "M6 4h4v16H6zm8 0h4v16h-4z" : "M6 3v18l15-9z");
  tick(performance.now());
}

function select(key) {
  name = key;
  position = 0;
  describe();
  refresh();
}

function seek(i) {
  const clip = clips[name];
  playing = false;
  position = clip.start[(i + clip.frames.length) % clip.frames.length];
  refresh();
}
function toggle() {
  playing = !playing;
  refresh();
}

$("play").onclick = toggle;
$("prev").onclick = () => seek(indexAt() - 1);
$("next").onclick = () => seek(indexAt() + 1);
$("scrub").oninput = e => seek(Number(e.target.value) - 1);
$("lang").onclick = () => { lang = 1 - lang; translate(); refresh(); };
$("save").onclick = () => {
  const a = document.createElement("a");
  const index = indexAt();
  a.href = images[clips[name].frames[index]];
  a.download = "lulu-" + name + "-" + String(index + 1).padStart(2, "0") + ".png";
  a.click();
};
for (const group of ["rate", "theme"]) {
  const controls = document.querySelectorAll("[data-" + group + "]");
  controls.forEach(button => button.onclick = () => {
    controls.forEach(other => other.setAttribute("aria-pressed", other === button));
    if (group === "theme") $("scene").dataset.bg = button.dataset.theme;
    else { rate = Number(button.dataset.rate); refresh(); }
  });
}
document.addEventListener("visibilitychange", refresh);
document.addEventListener("keydown", e => {
  if (e.altKey || e.metaKey || e.ctrlKey || e.target === $("scrub")) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    seek(indexAt() + (e.key === "ArrowLeft" ? -1 : 1));
  } else if (e.code === "Space" && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    if (!e.repeat) toggle();
  }
});

const heading = (dx, dy, count) =>
  (Math.round(Math.atan2(dx, -dy) * count / (2 * Math.PI)) + count) % count;
let touch;
function point(e) {
  const rect = stage.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  if (Math.hypot(x, y) > 12) seek(heading(x, y, 16));
}

stage.onpointerdown = e => {
  if (touch || e.button !== 0) return;
  stage.setPointerCapture(e.pointerId);
  touch = {id: e.pointerId, x: e.clientX, y: e.clientY, moved: false};
  if (name === gaze) point(e);
};
stage.onpointermove = e => {
  if (name === gaze && (!touch || touch.id === e.pointerId)) return point(e);
  if (!touch || e.pointerId !== touch.id) return;
  const dx = e.clientX - touch.x;
  const dy = e.clientY - touch.y;
  if (Math.hypot(dx, dy) < 10) return;
  const key = runName(heading(dx, dy, 8));
  if (name !== key) select(key);
  Object.assign(touch, {moved: true, x: e.clientX, y: e.clientY});
};
stage.onpointerup = e => {
  if (touch?.id !== e.pointerId) return;
  if (!touch.moved && name !== gaze) select(jump);
  touch = null;
};
stage.onlostpointercapture = () => { touch = null; };

translate();
refresh();
const preloaded = images.map(src => { const img = new Image(); img.src = src; return img; });
