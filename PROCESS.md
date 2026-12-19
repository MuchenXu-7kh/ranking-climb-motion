# 复刻过程记录

本文件记录「ranking-climb-motion」从参考视频到成片的实际步骤，时间戳均为参考视频（8.04s，1080×1920@30）内的秒数。

## 1. 参考视频

- 将 motionface 给出的签名视频地址先落到本地临时文件，再用 `curl -f` 下载到 `/tmp/mf2/ref.mp4`（签名地址与绑定凭证不入库、不进日志）。
- `ffprobe`：1080×1920、30fps、240 帧、8.043s、H.264 + AAC 48kHz；`volumedetect` 平均 −91 dB → 静音，成片不加音轨。
- `select='gt(scene,0.1)'` 没有硬切点：整条是一个连续长镜头。
- 以 4fps 抽 32 帧做总览，再在 0.5 / 0.75 / 1.0 / 1.25 / 1.5 / 1.75 / 2.0 / 2.25 / 2.5 / 2.75 / 3.0 / 4.0 / 4.5 / 5.0 / 5.5 / 6.0 / 6.2 / 6.5 / 7.0 / 7.2 / 7.5 / 7.9 抽全分辨率帧，逐帧读图。

## 2. 画面内容

- 画面是一块被斜着拍的「Text Arena」排行榜页面（白底 `#f7f5f4`，页面外是米灰色桌面 `#dedbd4`），带明显浅景深与运动模糊、白雾眩光。
- 页面结构：导航（⌘ Overview / Agent · Chat⌄ · Code⌄ · Image⌄ · Video⌄ / 黑色 Start Voting 按钮）→ 衬线大标题 `Text Arena` + 🏆 Overall → 副标题 → `Aug 1, 2026 · 7,571,037 votes · 27 labs · 1 AutoEval` → 分隔线 → `Show Filters`（右侧 Models / Labs / 搜索 / 网格图标）→ 表头 `Lab Rank / Lab / Model Score / Model Rank / Rank Spread` → 11 行。
- 绿色高亮行是 Alibaba / qwen3.8-max，1496 ±10，带一条绿色分数条；Model Rank 5，Rank Spread 1↔17。
- 名次变化：0–1.25s 它在第 10（Xiaomi 之下、DeepSeek 之上）；1.3–2.75s 连续越过 Xiaomi、Z.ai、Baidu、SpaceXAI、OpenAI、Moonshot、Google、Meta，停在第 2（Anthropic 第 1）；被越过的行依次被挤下一位。
- 2.75–6.0s 停在第 2，镜头缓慢横移并轻微旋转；5.0–6.5s 有一次快速甩镜（强运动模糊）+ 拉平 + 拉远；6.5–7.9s 露出整页并定格（页面顶部约在 y=253，表头 517–598，行高 74，行 1 中心 650、行 2 中心 724）。

## 3. 测量与实现

- 用全分辨率帧 + 网格/像素剖面测出：高亮行中心随时间的位置、行距（7.9s 时 74px、6.0s 时约 120px、3.0s 时约 110px）、页面顶部位置，以及最终帧各列 x 坐标（Lab Rank 47 / Lab 214 / Model Score 561 / Model Rank 768 / Rank Spread 940）。
- 配色：页面 `#f8f6f5`、行底 `#fbfaf9`、高亮渐变 `#eef9f2→#e2f4ea`、强调绿 `#26cb79`、墨色 `#1b1a19`、分隔线 `#ece9e6`、桌面 `#dcd8d0`。
- 字体：标题用 Noto Serif 700；正文用 Inter（名称 25px / 分数 21px / 杂项 12–15px）；字体经 `@remotion/fonts` 的 `loadFont` 预加载。
- `src/Page.tsx` 渲染整页；Alibaba 行用 `ALIBABA_INDEX_KEYS` 的单调三次插值画出一条 10 → 2 的名次曲线，被越过的行在「高亮行到达前 0.45 行」时触发 `spring()` 下移（带一点回弹）。
- `src/camera.ts` 30 个关键帧：`s` 2.05 → 1.0（中段约 1.6，6.4s 后回到 1.0）、`rz` −27°→0°、`rx` 30°→0°、`ry` −5°→0°、模糊 9 → 0（5.2s 附近甩镜时 3–4），并把锚点 `fy` 绑定到 Alibaba 行的页面坐标，实现「跟着高亮行滚动」。
- `src/RankingClimbMotion.tsx` 用 `perspective: 2000` 的 CSS 3D 平面承载页面，另叠三层：白雾（随眩光曲线变化）、斜向高光（screen 混合）、暗角（inset box-shadow）与 7% 的颗粒贴图。

## 4. 校验与渲染

```bash
npm run typecheck
npx remotion render src/index.ts RankingClimbMotion out/ranking-climb-motion.mp4 \
  --browser-executable=/usr/bin/google-chrome --concurrency=8
```

- 用 `scripts/stills.mjs` 在 0.5 / 1 / 1.5 / 2 / 2.5 / 3 / 4 / 4.5 / 5 / 5.5 / 6 / 6.3 / 6.5 / 7 / 7.9 出静帧，和参考帧并排比对后共修了 4 轮：
  1. 初版过曝过雾、模糊过大 → 降眩光与模糊曲线；
  2. 行高 88→74、表头/筛选行下移，字号与列位置对齐最终帧；
  3. 攀升曲线改为 1.26–2.6s 完成，被顶行提前 0.45 行触发弹簧；`fy` 改为跟随 Alibaba 行；
  4. 中段 `s` 从 1.45 提到 1.6 左右，甩镜段模糊 9→3.2。
- 最终渲染：1080×1920、30fps、240 帧、8.0s、约 4.4 MB。

## 5. 仓库与绑定

- `gh` CLI 在本机不可用，改用 GitHub REST API：`POST /user/repos` 创建公开仓库 `MuchenXu-7kh/ranking-climb-motion`（HTTP 201，`private: false`）。
- `git init -b main` → `git add -A` → 单次提交 `6657e0a`（25 个文件：源码、package-lock.json、README.md、PROCESS.md、字体与颗粒贴图；`node_modules/`、`out/` 走 .gitignore 不入库）。
- 用临时 HTTP 头（`http.extraheader` 携带 token，不写进 remote URL）push 到 `main`，再用 API 校验：`private=false`、远端 HEAD 与本地 HEAD 一致（`6657e0a`），README 可匿名 raw 访问（200）。
- 调绑定接口：`POST https://motionface.cc/api/recordings/8850561c-1ae6-4f37-97a7-4f2032acf773/repository`，body `{"github_url":"https://github.com/MuchenXu-7kh/ranking-climb-motion"}`，返回 200，绑定记录 `f1d702f5-6659-4e35-a0d5-45e6a266b6d7`，`recording_id` 与 `github_url` 均与本次目标一致。
- 落盘前扫描仓库与历史，确认没有签名视频地址、绑定凭证或云存储密钥等字样。
