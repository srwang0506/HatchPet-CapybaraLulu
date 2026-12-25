<p align="center">
  <img src="assets/teaser.png" alt="水豚噜噜 · 头顶橘子的小桌宠" width="100%">
</p>

<p align="center">
  <img src="assets/readme-title.zh-CN.svg" alt="HatchPet: Capybara Lulu — 住在 ChatGPT 桌面上的水豚噜噜" width="96%">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>简体中文</strong>
  <br>
  <a href="#room">试玩</a> · <a href="#install">安装</a> · <a href="#motions">图鉴</a> · <a href="#frames">逐帧</a>
</p>

<p align="center">
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip"><img src="assets/try.zh-CN.svg" alt="下载离线噜噜放映室 · 3.4 MB" width="47%"></a>
  &nbsp;
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/ChatGPT-Lulu.zip"><img src="assets/install.zh-CN.svg" alt="下载 ChatGPT 原生本机包 · 4.6 MB" width="47%"></a>
</p>

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/readme-stats.zh-CN.compact.svg">
    <img src="assets/readme-stats.zh-CN.svg" alt="100 个待机时间帧、9 个原生状态、8 个跑动方向、16 个注视方向" width="100%">
  </picture>
</p>

<p align="center">
  <img src="assets/lulu-in-motion.png" alt="噜噜动起来：挥手、跳跃、跑步、工作与思考" width="100%">
</p>

## 🧡 认识噜噜

头顶一颗橘子，怀里一台小电脑。你停下来时，噜噜会眨眨眼、歪歪头，悄悄举起一只爪子跟你打招呼。等 Codex 开始干活，噜噜也跟着开工。

| 你做什么 | 噜噜的反应 |
| :--- | :--- |
| 放着不动，或刚刚唤醒 | 待机时会单爪挥两次手，打哈欠、伸懒腰，还会跳起来变成噜妹。刚睡醒另有一声招呼。 |
| 鼠标悬停、拖动 | 悬停时跳起来换上噜妹的粉裙子，落地换回橘色短裤。拖动时朝着移动的方向跑。 |
| 在附近移动鼠标 | 目光跟着指针在 16 个方向之间切换，回到中间就放松下来。 |
| 让 Codex 开始工作 | 抱起电脑、等你确认、提醒查看结果，遇到问题还会捂住脸。 |

<a id="room"></a>

## 🎞️ 噜噜放映室

想知道挥手时爪子是怎么慢慢抬起来的？[下载放映室](https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip)，解压后双击 **Lulu.html**。所有原帧都在这个网页里，不用登录或安装软件，断网也能看。

<p align="center">
  <a href="https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/Lulu.zip">
    <picture>
      <source media="(max-width: 600px)" srcset="assets/room.zh-CN.compact.png">
      <img src="assets/room.zh-CN.png" alt="放映室截图：暂停在悬停动作第 2 帧，看噜妹换上粉裙子。点击下载离线放映室。" width="100%">
    </picture>
  </a>
</p>

**三个值得试的小细节**

1. **慢慢挥手。** 选「日常待机」→「抬爪」，再用 ¼ 倍速播放。点「挥手」停在第 19 帧，能看到噜噜张嘴笑，另一只爪子还垂在身边。
2. **定格噜妹。** 选「日常待机」→「噜妹」，停在跳到最高处的第 94 帧。轻点画面，再点进度条下方的「噜妹」，就能对照悬停变身的第 2 帧。点 **PNG** 可保存透明原图。
3. **跟你跑。** 在画面里拖动试试八个跑向；选择方向盘中间的 ◎，再移动指针或轻点不同位置，看噜噜怎么转头。

放映室只预览动作，不读取 ChatGPT 的任务。桌宠的实际触发方式见[动作图鉴](#motions)。

<a id="motions"></a>

## 🎬 动作图鉴

这里的 GIF 会循环播放，方便仔细看动作。桌面上什么时候触发、停留多久，由客户端决定。点击任意动图就能查看对应的透明 PNG 原帧。

### 🍊 噜噜的闲暇时光

<p>
  <a href="assets/chatgpt/frames/idle/"><img src="assets/chatgpt/idle.gif" alt="噜噜挥爪、打哈欠、揉眼睛、伸懒腰，跳起来换上粉裙子" width="144" align="left"></a>
  <strong>两次挥手，还有一个小惊喜</strong><br>
  <sub><code>idle</code> · 100 帧 · 10.43&nbsp;秒</sub><br><br>
  噜噜眨眨眼，歪头笑着挥一只爪子。接着捂嘴打个哈欠，揉揉眼，伸个懒腰，再短短地挥一次手。整轮有 44 个不同姿势。最后 14 帧里，噜噜跳起来换上噜妹的粉裙子，落地时又穿回了橘色短裤。
</p>
<br clear="left">

### 🎀 招呼、变身与任务反应

下面每个动作都有四格。悬停变身比待机里的变身短，是独立触发的动作。`running` 指任务正在执行，也就是噜噜抱着电脑的时候。拖动时的跑步在下一组。

<table align="center">
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/waving/"><img src="assets/chatgpt/waving.gif" alt="噜噜举起一只爪子打招呼，再轻轻放下" width="132"></a><br>
      <strong>刚睡醒</strong><br>
      唤醒桌宠<br>
      <sub><code>waving</code><br>0.70&nbsp;秒</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/transformation/"><img src="assets/chatgpt/transformation.gif" alt="噜噜跳起换上粉裙，落地换回短裤" width="132"></a><br>
      <strong>变身噜妹</strong><br>
      鼠标悬停<br>
      <sub><code>jumping</code><br>0.84&nbsp;秒</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running/"><img src="assets/chatgpt/running.gif" alt="噜噜盯着小电脑抬眼一笑" width="132"></a><br>
      <strong>玩电脑</strong><br>
      执行任务<br>
      <sub><code>running</code><br>0.82&nbsp;秒</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/waiting/"><img src="assets/chatgpt/waiting.gif" alt="噜噜把两只爪子合在一起" width="132"></a><br>
      <strong>等你回答</strong><br>
      等待确认<br>
      <sub><code>waiting</code><br>1.01&nbsp;秒</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/review/"><img src="assets/chatgpt/review.gif" alt="噜噜托着下巴思考" width="132"></a><br>
      <strong>检查结果</strong><br>
      有新结果<br>
      <sub><code>review</code><br>1.03&nbsp;秒</sub>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/failed/"><img src="assets/chatgpt/failed.gif" alt="噜噜惊讶地捂住脸" width="132"></a><br>
      <strong>出错啦</strong><br>
      任务失败<br>
      <sub><code>failed</code><br>1.22&nbsp;秒</sub>
    </td>
  </tr>
</table>

### 🧭 八向跑动与注视

沿箭头方向拖动噜噜。每个方向都是 **4 帧，0.48 秒一轮**。左右跑对应 `running-left` 和 `running-right`，其余六个方向是拖动时的补充姿势。

中间是 **16 向注视**，从正上方开始，每隔 22.5° 展示一个角度。真实桌面上由鼠标位置决定看向哪里，不会自己一直转圈。

<table align="center">
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up-left/"><img src="assets/chatgpt/running-up-left.gif" alt="↖ 左上" width="118"></a><br>
      <strong>↖ 左上</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up/"><img src="assets/chatgpt/running-up.gif" alt="↑ 向上" width="118"></a><br>
      <strong>↑ 向上</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-up-right/"><img src="assets/chatgpt/running-up-right.gif" alt="↗ 右上" width="118"></a><br>
      <strong>↗ 右上</strong>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-left/"><img src="assets/chatgpt/running-left.gif" alt="← 向左" width="118"></a><br>
      <strong>← 向左</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/look-directions/"><img src="assets/chatgpt/look-directions.gif" alt="16 向注视" width="118"></a><br>
      <strong>16 向注视</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-right/"><img src="assets/chatgpt/running-right.gif" alt="向右 →" width="118"></a><br>
      <strong>向右 →</strong>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down-left/"><img src="assets/chatgpt/running-down-left.gif" alt="↙ 左下" width="118"></a><br>
      <strong>↙ 左下</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down/"><img src="assets/chatgpt/running-down.gif" alt="↓ 向下" width="118"></a><br>
      <strong>↓ 向下</strong>
    </td>
    <td align="center" valign="top" width="280">
      <a href="assets/chatgpt/frames/running-down-right/"><img src="assets/chatgpt/running-down-right.gif" alt="↘ 右下" width="118"></a><br>
      <strong>↘ 右下</strong>
    </td>
  </tr>
</table>

<a id="frames"></a>

## 🖼️ 逐帧图册

从默认安装的 [ChatGPT 本机图集](chatgpt/spritesheet.webp) 直接导出，保留待机中的重复停顿。展开下方白底图册，或查看 [172 张透明 PNG](assets/chatgpt/frames/) 和 [逐帧时长表](assets/chatgpt/manifest.json)。

<details>
<summary><strong>01　日常待机 · 10.43 秒里的 100 帧</strong></summary>

<img src="assets/chatgpt/idle-frames.png" alt="日常待机 · 10.43 秒里的 100 帧" width="100%">

</details>

<details>
<summary><strong>02　招呼、变身与任务 · 24 帧</strong></summary>

<img src="assets/chatgpt/actions.png" alt="招呼、变身与任务 · 24 帧" width="100%">

</details>

<details>
<summary><strong>03　八向跑动 · 32 帧</strong></summary>

<img src="assets/chatgpt/runs.png" alt="八向跑动 · 32 帧" width="100%">

</details>

<details>
<summary><strong>04　跟随鼠标 · 16 个角度</strong></summary>

<img src="assets/chatgpt/gaze.png" alt="跟随鼠标 · 16 个角度" width="100%">

</details>

<a id="install"></a>

## 🐾 安装到 ChatGPT 桌面端

默认是 [ChatGPT 原生本机版](chatgpt/)，无需独立播放器或客户端补丁。两种方法任选一种。

### 🍊 第一次安装 · 不用命令行

1. [下载 ChatGPT-Lulu.zip](https://github.com/srwang0506/HatchPet-CapybaraLulu/raw/refs/heads/main/assets/ChatGPT-Lulu.zip) 并解压，找到 **capybara-lulu** 文件夹。
2. 将整个文件夹放进 `~/.codex/pets/`。Mac 在访达按 `⇧⌘G` 输入路径；Windows 在文件资源管理器打开 `%USERPROFILE%\.codex\pets`。没有 `pets` 文件夹就新建一个。
3. 完全退出再打开 ChatGPT，在 **设置 → Pets（宠物）** 中选择 **水豚噜噜**。支持 `/pet` 的客户端也可以用它唤醒或收起桌宠。

已有同名文件夹？建议使用下面的脚本，它会先备份。如果手动更换，请先自行备份。正确的文件位置是：

```text
~/.codex/pets/capybara-lulu/
├── pet.json
└── spritesheet.webp
```

### 🧰 更新或切换 · 自动备份

使用 Python 3。可[下载完整项目](https://github.com/srwang0506/HatchPet-CapybaraLulu/archive/refs/heads/main.zip) 后在解压目录执行最后一行，或在终端使用 Git：

```bash
git clone https://github.com/srwang0506/HatchPet-CapybaraLulu.git
cd HatchPet-CapybaraLulu
python3 scripts/install.py
```

安装完成后，完全退出并重新打开 ChatGPT。

| 安装方式 | 在项目根目录运行 |
| :--- | :--- |
| ChatGPT 本机版，安装并选中 | `python3 scripts/install.py` |
| 只安装，保留当前选择 | `python3 scripts/install.py --no-select` |
| 指定配置目录 | `python3 scripts/install.py --codex-home ~/.codex` |
| 切到 11 行 Codex 兼容包 | `python3 scripts/install.py --codex` |

默认命令与原来的 `--chatgpt` 等效。两个包共用 `capybara-lulu` 这个 ID，切换前会自动把原目录备份到 `~/.codex/backups/capybara-lulu/`。要换回本机版，重新运行默认命令即可。

> [!NOTE]
> **安装后只看到静态图？** 请用本机目录里的两个原始文件。我们测试过的账号上传入口会把动态 WebP 转成单张 PNG，丢掉待机动画。若客户端不识别 17 行图集，再尝试 `--codex`。

<details>
<summary><strong>手动安装、文件位置与选择设置</strong></summary>

先自行备份已有文件。将 [pet.json](chatgpt/pet.json) 和 [spritesheet.webp](chatgpt/spritesheet.webp) 一起放入 `~/.codex/pets/capybara-lulu/`，不要混用两个目录里的文件。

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

以默认方式安装时，脚本还会在 `~/.codex/config.toml` 里写入以下选择。手动修改时请更新已有的 `[desktop]` 段，不要重复添加。修改后重启应用。

```toml
[desktop]
selected-avatar-id = "custom:capybara-lulu"
```

</details>

## ⚙️ Codex 与 Claude Code

| 使用环境 | 如何使用 |
| :--- | :--- |
| **ChatGPT 桌面端** | 使用默认的 [17 行本机包](chatgpt/)，上面的图鉴和 GIF 都来自这一包。 |
| **Codex 与命令行** | 需要旧格式时使用 [11 行兼容包](pet/)。在支持图形的终端里，输入 `/pets` 或 `/pet` 选择 **水豚噜噜**。 |
| **Codex IDE 扩展** | 如需悬浮桌宠，请同时打开桌面端。 |
| **Claude Code** | 在项目根目录运行 `claude`，按 [CLAUDE.md](CLAUDE.md) 维护素材和代码。将宠物包复制到 `~/.claude` 不会启用桌宠。 |

<details>
<summary><strong>仅限 Codex 兼容包：减少动画与开发工具</strong></summary>

减少动态效果时，先切换到兼容包，再用以下命令替换图集并重启。请勿将 11 行静态图集配给本机版的 17 行配置。

```bash
python3 scripts/install.py --codex
cp assets/spritesheet-static.webp ~/.codex/pets/capybara-lulu/spritesheet.webp
```

可选的 [hatch-pet 工作流](hatch-pet/) 用于创作和检查 Codex 桌宠，不是使用噜噜的前提。将目录复制到 `~/.codex/skills/hatch-pet/`，重新加载后通过 `$hatch-pet` 调用。[兼容包验证命令](CONTRIBUTING.md#codex-validation)

</details>

## 🧪 构建与验证

只在修改项目时需要。使用 Python 3.12，从两个安装包分别重建预览，再检查本机图集、GIF 时长、透明轮廓、双语引用和安装切换。还会生成根目录的 `Lulu.html` 和两个下载包。

```bash
python3 -m pip install -r requirements.txt
python3 scripts/build_gallery.py
python3 -m unittest discover -s hatch-pet/tests -v
```

[贡献指南](CONTRIBUTING.md) · [项目约定](AGENTS.md) · [自动检查](https://github.com/srwang0506/HatchPet-CapybaraLulu/actions) · [安全反馈](SECURITY.md)

## 📜 许可与归属

代码、文档和仓库素材按 [Apache License 2.0](LICENSE) 提供，相关权利说明见 [NOTICE](NOTICE)。这是独立项目，与 OpenAI 或 Anthropic 无隶属关系。各产品名称归其权利人所有。
