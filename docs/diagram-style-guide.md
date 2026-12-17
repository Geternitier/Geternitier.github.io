# 博客插图规范 · DRAM Precision Schematic

适用于四维法线的博客新绘制的技术图。首批样例为《总线与 I/O》[图 5.1 至 5.6](../public/images/cs/computer-systems/)。以读者能顺着一条线读完一个过程为准。先列出对象、方向与分支，再布置卡片，最后加标签。

## 视觉语言

从首页 DRAM 阵列借用对齐的通道、细导轨与等宽地址标签。一个面板只表达一个阶段或边界。微标签用于定位阶段（如 PHASE 1）或区分架构（如 LEGACY），每区一个即可。节点首行写对象或动作，次行只保留决定性字段、条件或结果。用文案和位置共同表达含义，不能仅凭颜色区分状态。避免渐变、投影、装饰电路和大面积实色块。

### 双主题色板

与 [global.css](../src/styles/global.css) 保持语义一致。SVG 写左栏色值，由 [cs-diagrams.mjs](../src/utils/cs-diagrams.mjs) 在构建时生成深色规则。表中同一行按顺序一一对应。

| 用途 | Mist-White & Cobalt · 素白与钴蓝 | Obsidian & ENIG Gold · 黑曜石与沉金 |
| --- | --- | --- |
| 画布 | `#fefeff` | `#171a1f` |
| 纸面、分区、凹槽 | `#f7faff` / `#f6f9ff` / `#f1f4fa` | `#15171b` / `#191b1f` / `#1d2026` |
| 主模块、次强调底 | `#eef2ff` / `#ecf1fb` | `#30291f` / `#2c251c` |
| 普通边、重点边 | `#dce6fa` / `#b6c5fc` | `#3d3b37` / `#786342` |
| 主迹线、强调文字 | `#4d6bfe` / `#354fc8` | `#dcb673` / `#e4c38a` |
| 标题、正文、次注 | `#111827` / `#374151` / `#626d80` | `#f3efe6` / `#dad7d0` / `#a7a7a9` |
| 定义 | `#34579a` | `#9dbddf` |
| 示例或返回路径、底 | `#166e61` / `#edf7f5` | `#90c8b5` / `#182c29` |
| 警示、底 | `#994a34` / `#fdf4f0` | `#e4a28a` / `#34221f` |
| 注意、底 | `#9a5b13` / `#fbf6eb` | `#dcb673` / `#30291f` |

画布首层铺满不透明底，保证单独打开时外露的标注也有稳定背景。纯白在历史图中已有含义。面板填充追加到 surfaces，线条、文字与同色实心箭头追加到 foreground。加色前逐一排查 surfaces、foreground、solid、lightLabels 四表的键，并对照改动前的转换器逐字节比较所有未改图的 markup。不要重定义旧键。浅底小字优先用正文色，次注色只用于实测通过的组合。主迹线色不用作小字。

## 尺度与字阶

逻辑宽 720，整数高度按内容调整，四边留 24。主布局按 8px 网格排布，端口及字形光学校正可细调。大面板、功能模块、徽标的 rx 分别为 10、6、4。边框 1–1.25px，主迹线 1.5–1.75px。辅助分层可用 1px 虚线（stroke-dasharray 为 4 4），在连线通道处断开。

| 元素 | 字号 px | 字重 |
| --- | --- | --- |
| 分区与分栏标题 | 13.5–15 | 600 |
| 节点主标题 | 13–14 | 600 |
| 副说明、字段、连线注释 | 11–12 | 400 或 500 |
| 等宽标签、编号 | 10–11 | 500 |

正文使用 `"Inter Variable", "PingFang SC", "Microsoft YaHei", sans-serif`。代码、地址及编号使用 `"JetBrains Mono", ui-monospace, "Cascadia Mono", Menlo, monospace`。SVG 作为图片加载时可能使用本机回退字体。双行框建议至少高 56px，按实际字形包围盒复核。正文已提供图注和外框，图内无需重复图号。390px 下优先保证方向与分组可辨，细节可用 DiagramViewer 的 2×、4× 和拖动查看。

嵌套子模块与父容器四边均须保留 ≥ 12px 内边距，禁止子框与父框边框贴合或交叠。按矩形四条边的坐标差逐边检查。图 5.1 的 CPU 封装采用 16px 最小内边距。图 5.4 中仅承载文字的微标签（rx 为 4，高 28px）与功能模块分开检查，标签四边至少留 10px，同样禁止贴边。

## 正交布线与零交叉

1. 先排拓扑。对照图把同名阶段放在同一水平线上。往返流程分成左右两轨，在末端回转。多级索引从共同终点反向排齐。三角指针关系可将三个对象排成直角，第三条边沿空白走廊折一次，见图 5.6。
2. 只走水平和垂直段。端口位于边中点或成组等距分布。分支共用汇流排，每处连接拆成共享端点的线段，三向接点加实心圆点。禁止重叠、斜穿、非端点相交或借用其他节点内部空间。
3. 每个独立箭头保留至少 28px 的净直线段，折线末段也遵守。推荐框间距 40px，扣除 8px 箭头和 1px 端隙后还有 31px。尖端贴边或在边外 1–2px。直角可做小圆角，不能侵占净长。
4. Chrome 中逐个测量 text.getBBox()。与无关边框、迹线、箭头至少相距 6px，扣除描边半宽。文字不得重叠、溢出或压线。标注用侧向通道或实底小标签，保留两侧空隙。拥挤时先增高画布或重排。
5. 可平面化图一律零交叉。确实无法平面化时先尝试拆图，再考虑在非连接点用小跳线弧，或以当地面板底色隔开上下两层，交点不画圆点。图例说明跨越关系。本章六张图均不使用此例外。

## SVG 与验收

- 根节点写明 xmlns、整数 width 和 height、对应的 viewBox（0 0 W H）及非空 title。可加 desc。允许 svg、defs、g、clipPath、title、desc、use、text、tspan、path、rect、line、circle、ellipse、polygon、polyline、marker。
- 禁用内联 style 和外部资源。fill 与 stroke 仅用 none 或色表中的小写六位十六进制值，直接写在可绘制元素上，勿在 g 上继承颜色或以 url 引用渐变。箭头可用纯色 marker 或 polygon。试点统一使用绝对坐标 line 和三角 polygon，以便测试还原带箭头的完整线段。
- 运行 `npm run check`、`node --test test/*.test.mjs`、`npm run build`。确认 csDiagram 返回 A，试点几何测试检查净长与交叉。构建结束后运行 `npm run preview`，再分别执行 `node test/theme-browser.mjs`、`node test/toc-browser.mjs`、`node test/home-array-browser.mjs`、`node test/mobile-browser.mjs`。测试期间保持构建目录稳定。
- 明暗文字 WCAG 对比度均须至少 4.5∶1。theme-browser 的 sampleLabelContrast 在三倍栅格上取 alpha ≥ 245 的核心像素，本章深色 fraction 必须为 1。浅色复核时禁用深色媒体规则，底色改为白。浅色原图与主题图 lightDiff ≤ 400 且 maxLightDelta ≤ 2，深色 pureWhite = 0、bright < 0.12、visible > 200。
- 在真实 Chrome 对照明暗独立图和 1440px、390px 文章截图。顺着每个箭头读一遍，核对方向、标签、端口、图注与正文语义。保留矢量源，临时截图不入库。
