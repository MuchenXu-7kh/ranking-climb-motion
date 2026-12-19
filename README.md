# ranking-climb-motion

用 [Remotion](https://www.remotion.dev/) 复刻的 8 秒竖屏动效片段「排名攀升动效」（1080×1920 / 30fps / 240 帧）。

整条片子是一段「摄像机对着一块倾斜屏幕拍摄」的伪实拍：画面是 Text Arena 的排行榜页面，绿色高亮的 **Alibaba / qwen3.8-max（1496 ±10）** 从第 10 名一路挤到第 2 名，
其余行被依次顶下去；随后镜头拉平、拉远并最终定格在完整的一屏排行榜上。全片带浅景深/运动模糊、白雾眩光与胶片颗粒。

## 运行

```bash
npm install
npm run dev        # 打开 Remotion Studio 预览
npm run typecheck  # tsc --noEmit
```

## 渲染

```bash
npm run render
# 等价于
npx remotion render src/index.ts RankingClimbMotion out/ranking-climb-motion.mp4

# 无头服务器上指定浏览器
npx remotion render src/index.ts RankingClimbMotion out/ranking-climb-motion.mp4 \
  --browser-executable=/usr/bin/google-chrome --concurrency=8
```

## 目录

```
src/
  index.ts                 registerRoot
  Root.tsx                 <Composition id="RankingClimbMotion" 1080x1920@30 / 240f>
  RankingClimbMotion.tsx   透视相机 + 页面倾斜平面 + 眩光/颗粒/暗角
  camera.ts                30 个相机关键帧（s / rz / rx / ry / 位置 / 模糊），锚点跟随 Alibaba 行
  Page.tsx                 排行榜页：导航、标题、统计、筛选、表头、11 行（Alibaba 行攀爬 + 挤下动画）
  data.ts                  名次/分数数据、Alibaba 名次曲线、被顶行的顺序
  icons.tsx                各家 lab 的小图标
  theme.ts                 尺寸、配色、字体
  utils.ts                 单调三次插值（PCHIP）等
  fonts.ts                 @remotion/fonts 加载 Inter / Noto Sans / Noto Serif
public/
  fonts/                   Inter、Noto Sans、Noto Serif（SIL OFL 1.1）
  grain.png                胶片颗粒噪点贴图
scripts/
  stills.mjs               批量渲染指定时间点的静帧（调相机用）
```

## 关键时间点（秒）

| 时间 | 画面 |
| --- | --- |
| 0.0–0.2 | 白场淡入，画面从虚焦中浮出 |
| 0.2–1.3 | 倾斜近景：Alibaba 高亮行位于第 10 名（Xiaomi 之下） |
| 1.3–2.75 | 连续攀升：Xiaomi → Z.ai → Baidu → SpaceXAI → OpenAI → Moonshot → Google → Meta，旁边各行被挤下 |
| 2.75–6.0 | 定格第 2 名（Anthropic 1 / Alibaba 2），镜头缓慢横移、旋转 |
| 5.0–6.6 | 快速甩镜 + 模糊，转场到整页 |
| 6.0–7.9 | 拉平、拉远，露出导航/标题/表头/11 行完整排行榜，最终定格 |

## 数据

| # | Lab | Model | Score | Model Rank | Rank Spread |
| --- | --- | --- | --- | --- | --- |
| 1 | Anthropic | claude-fable-5 | 1509 ±6 | 1 | 1↔4 |
| 2 | Alibaba | qwen3.8-max | 1496 ±10 | 5 | 1↔17 |
| 3 | Meta | muse-spark-1.1 | 1490 ±6 | 9 | 4↔18 |
| 4 | Google | gemini-3-pro | 1486 ±4 | 11 | 5↔19 |
| 5 | Moonshot | kimi-k3-max | 1485 ±10 | 13 | 4↔31 |
| 6 | OpenAI | gpt-5.6-sol-xhigh | 1483 ±6 | 15 | 5↔29 |
| 7 | SpaceXAI | grok-4.20-beta1 | 1474 ±5 | 25 | 13↔40 |
| 8 | Z.ai | glm-5.2-max | 1469 ±5 | 33 | 18↔47 |
| 9 | Baidu | ernie-5.1 | 1468 ±5 | 38 | 19↔48 |
| 10 | Xiaomi | mimo-v2.5-pro | 1466 ±4 | 40 | 21↔51 |
| 11 | DeepSeek | deepseek-v4-pro | 1458 ±4 | 49 | 39↔60 |

初始顺序里 Alibaba 排第 10（Xiaomi 之后、DeepSeek 之前），其余行保持上表顺序。

## 说明

- 页面、表格、图标、颗粒全部由 React/SVG 现画，没有任何位图素材；字体随仓库分发，离线可渲染。
- 参考片音轨为静音（volumedetect ≈ −91 dB），因此成片不带音轨。
- 相机是一个 CSS 3D 透视平面：`translate(sx,sy) scale(s) rotateZ(rz) rotateX(rx) rotateY(ry) translate(-fx,-fy)`，
  `(fx, fy)` 始终取 Alibaba 高亮行的中心，所以攀升过程中页面会跟着行一起滚动。
