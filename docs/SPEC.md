# 余响 / AFTERSOUND · 产品与工程规格

> 书、电影与音乐里的五句话。  
> 散场之后，还在响的话。

本文件是新仓库 `redisread/aftersound` 的执行真源。完整 UI 设计稿见 [docs/design.html](./design.html)（Eta artifact《余响 · 产品设计（书 + 电影 · 预留音乐）》v2）；tldraw 设计板 id `6hj2vqdw`。

## 1. 产品定位

- 余响收录 252 部电影与 124 本书（含 Top250 片库导入及《机器人之梦》），共 376 部作品。
- 当前只支持 `film` 与 `book`；音乐 `music` 在数据模型、导航、索引筛选与动效中预留，本期不实现。
- 不做 API、不做运行时健康检查路由；静态预渲染 + Cloudflare Workers Static Assets。
- 不做「为什么看这部」、不做「原始策展笔记 / 编辑的话 / 正文渲染」；每部作品只保留：**简介 + 人物 + 五句话 + 豆瓣**。
- 站点不是「每日更新」叙事：首页每次随机抽到一部作品，文案随媒介切换（正在放映 / 正在翻阅，换一部 / 换一本）。

## 2. 信息架构

导航三项固定：**随机 · 导航 · 关于**

| 路由 | 名称 | 说明 |
| --- | --- | --- |
| `/` | 随机 | 每次打开随机抽到一部电影或书；显示主台词/书摘、封面、元数据、两个按钮（看简介与五句话 / 换一部或换一本）、上一部·下一部 |
| `/browse`（或 `/guide`） | 导航 | 全部 376 部混排列表：类型标签（影/书）、筛选（全部 · 电影 · 书 · 音乐·即将）、搜索（片名/书名/作者/导演/台词）、悬停预览、分页 |
| `/work/[id]` | 详情 | 封面 → 标题与元数据 → 故事 → 人物 → 看五句话 / 豆瓣；第二屏为深色「五句话」区 |
| `/about` | 关于 | 数据来源、五句话原则、版权与链接说明 |

详情页「五句话」署名规则：

- 电影：`角色 · 时间码`（如：瑞德 · Red, 00:42:17）
- 书：`作者或书中人物 · 章节 / 页码`
- 音乐（预留）：`歌手 · 时间码`

豆瓣链接：指向豆瓣电影 / 豆瓣读书 / 豆瓣音乐；缺 `doubanUrl` 时按 `kind` 跳对应豆瓣搜索（标题 + 作者/导演）。

## 3. 统一数据模型

```ts
// src/schemas/work.ts（Zod 4）
type Work = {
  id: string;
  kind: 'film' | 'book'; // 预留 'music'
  title: string;
  titleOriginal?: string;
  creator: { role: string; name: string }; // 导演 / 作者 / 音乐人
  year: number;
  genres: string[];
  rating: number; // 豆瓣 10 分制
  synopsis: string; // 简介 ≤ 160 字
  cover: { url?: string; bg?: string; title?: string; author?: string };
  people: { role: string; name: string; avatar?: string }[]; // 主演+角色 / 作者·译者
  quotes: { text: string; speaker?: string; source?: string; timestamp?: string }[]; // 1–10 条（现状 2–5 条），目标 5 条
  doubanUrl?: string;
  publishedDate?: string;
  // 媒介专属元数据
  meta?: { duration?: number; pages?: number; category?: string };
};
```

- 目录：`src/data/works/{film,book}/<id>.md`，frontmatter 存全部字段；`works.ts` 加载并按 `kind` 做 Zod 校验。
- 数据来源：`src/data/works/{film,book}/<id>.md`（252 部电影 + 124 本书；Top250 片库导入及《机器人之梦》（2026-12-27）后共 376 部）；电影封面为本地 `/covers/film/*.webp` 或版式封面。片库电影首批每部保留 1 句引文，本轮其中 37 部各新增 2 条 IMSDb 引文，当前为 203 部 1 句、37 部 3 句；239 / 240 部片库电影依据 IMDb 公共数据集补入至少 2 位主演与角色，`douban-1307315` 仅保留 1 位可核实中文原声 credit，另为《机器人之梦》补入 IMDb 可核对的两个非言语角色；导入片不写 `publishedDate`。
- 书的封面使用**版式封面**（深底 `#14120F` + 书名 + 作者 + 朱砂元素），不依赖外链图片；电影海报保留图片，加载失败时回退版式封面。
- 数据缺口（见 §9）：2 本书不足 5 句；电影侧仍有既有片和片库引文缺口，`doubanUrl` 待补。

## 4. 视觉系统：旧纸 · 墨黑 · 朱砂

| Token | 值 | 用途 |
| --- | --- | --- |
| `--paper` | `#F3EDE0` | 页面底色 |
| `--ink` | `#1A1712` | 正文 / 主按钮 |
| `--vermilion` | `#C4442A` | 唯一强调色 |
| `--tungsten` | `#F0DEBC` | 暖光点缀 |
| `--blackout` | `#14120F` | 五句话区块 / 封面 / 动效底 |
| `--muted` | `#7A7166` | 次要文字 |
| `--line` | `#D8CCB8` | 分割线 / 边框 |

- 字体：标题与句子使用构建期按页生成并缓存于 `src/generated/fonts/` 的 Noto Serif SC 可变字体子集（Google Fonts `text=` 子集）。西文原名使用同样按页子集化的 Cormorant Garamond Italic，元信息使用同样按页子集化的 IBM Plex Mono，正文使用系统无衬线。
- 形态：按钮圆角 999px、标签 4px、封面 2px；无阴影、无渐变按钮；无主题切换。
- 类型标签：`影`（墨黑实底）、`书`（墨线描边）；`音乐 · 即将` 为不可点弱化态。
- 响应式：移动端一列、平板两列、桌面三至四列（导航/索引表格在桌面为列表 + 右侧预览）。
- PWA：`manifest.webmanifest` 与 `theme-color` 保持同步；`sw.js` 的 `CACHE_NAME` 每次样式变更需 bump。

## 5. 随机动效（核心体验）

先确定目标，再播放 0 → 2.16 秒落定动画；共享时间轴与按钮状态机，新增音乐只需加第三个适配器。

| 阶段 | 时间 | 共用 / 电影（胶片老虎机 · 片门落定） | 书（卡片目录 · 抽卡落定） |
| --- | --- | --- | --- |
| 压暗 · 启动 | 0–180ms | 页面压暗至 35%，片门亮起，按钮变「放映中…」 | 卡片抽屉亮起，按钮变「翻页中…」 |
| 高速 | 180–900ms | ≈4000px/s 过片，24fps 顿挫，片门抖动 ±0.5px | 卡片 riffle 翻动，24fps 顿挫，纸纹微尘 |
| 减速 | 900–1450ms | 目标先定，cubic-bezier(.12,.78,.08,1)，模糊 <8 帧消失 | 目标卡先定，两侧卡片退回卡盒 |
| 落定 | 1450–1500ms | 过冲 6px → 回弹 120ms，闪帧 70ms（0.82→1.0） | 落进卡槽，过冲回弹，轻闪 80ms |
| 显影 | 1500–2160ms | 海报 8→0 模糊、scale 1.04→1，文案上浮 8px | 封面同上，书名 / 作者 / 书摘上浮 8px |

- 质感层：电影 = 颗粒 / 片门抖动 / 划痕 / 暗角 / 暖光束；书 = 纸纹 / 卡片边缘阴影 / 墨点 / 灯下微尘。
- 禁用：CRT 扫描线、色散、整屏高频闪烁、漏光、VHS 故障、打字机、8→1 倒计时、整页抖动。
- `prefers-reduced-motion: reduce`：150ms 交叉淡化 + `aria-live` 播报「已换到《…》」。按钮 `aria-label` 随状态更新。
- 随机池：全部 376 部混抽；电影与书都会出现在首页。

## 6. 技术栈与目录

- Astro 7 + TypeScript 严格模式 + Zod 4；静态输出（`output: 'static'`），Cloudflare Workers Static Assets 分发。
- 测试：Vitest 单测（Schema / 加载器 / 搜索）+ Playwright E2E（首页、导航页、详情、五句话、reduced-motion）。
- 不引入 React / 运行时 API / D1。

```
src/
  components/   # Header / WorkHero / Cover / GuideList / Preview / WorkDetail / Quotes / About
  data/         # works.ts、works/{film,book}/*.md
  layouts/      # Layout.astro
  pages/        # index.astro / browse.astro（或 guide）/ work/[id].astro / about.astro / 404.astro / rss.xml.ts
  schemas/      # work.ts、__tests__/
  styles/       # tokens.css、global.css
  generated/fonts/ # 构建期按页字体子集缓存
scripts/        # fonts.mjs 等构建脚本
public/         # covers/、_headers、favicon、manifest、sw.js
tests/e2e/      # home.spec.ts、guide.spec.ts、work.spec.ts
wrangler.jsonc  # name: aftersound；custom domain: aftersound.jiahongw.com；assets ./dist
```

## 7. 性能与缓存

- 字体按页面可见字形生成子集。作品详情合并详情页与首页随机渲染字段，首页为每部作品生成可动态注入的字体 CSS，导航按 24 行分页生成互不重叠的字体块。Google Fonts 的 `text=` 请求每块最多 500 个字符，缓存命中时构建不重复联网。
- 页面 CSS 使用 Astro `inlineStylesheets: 'always'` 内联，页面不请求 `/_astro/*.css`。字体子集保存在 `src/generated/fonts/`，构建产物复制到 `dist/fonts/sub/`。
- `public/_headers` 为字体、海报和 Astro 资源设置一年 immutable 缓存。HTML 保持默认的重新验证策略，`sw.js` 使用 no-cache。
- Service Worker v3 对导航采用 stale-while-revalidate，对同源字体、海报、Astro 资源、favicon 与 manifest 采用 cache-first。只缓存成功的同源基础响应，离线导航无缓存时返回 503 文本提示。
- 电影海报自托管为带内容哈希的 WebP，书籍继续使用版式封面。构建只在字体子集缓存缺失时需要联网。

## 8. CI / 自动部署

- GitHub Actions（Node 24，`npm ci`）：PR 到 `main` 与 push 到 `main` 都跑 `npm run verify`（lint、typecheck、test、build）+ Playwright E2E + `npx wrangler deploy --dry-run --strict`。工作流不负责部署，也不需要 Cloudflare 凭据。
- 自动部署：Cloudflare **Workers Builds** Git 集成（Worker `aftersound` ↔ 仓库 `redisread/aftersound`，生产分支 `main`）。push 到 `main` 后由 Cloudflare 构建镜像自动安装依赖（Node 24 默认）并执行构建命令 `npm run build`、部署命令 `npx wrangler deploy --strict`；构建日志与部署记录见 Cloudflare 后台该 Worker 的「部署 / 构建」页。首次连接于 2026-12-27。
- 合并约定：PR 必须等 GitHub Actions Verify 全绿再由维护者 squash merge；合并到 `main` 即触发自动部署（Workers Builds 不等待 GitHub Actions，因此不在 `main` 上直接提交）。
- 手动兜底：Workers Builds 不可用时，在本机已登录 Wrangler OAuth 的干净 `main` 工作树执行 `npm run build && npx wrangler deploy --strict`。
- Worker 名 `aftersound`，自定义域名 `aftersound.jiahongw.com`（`jiahongw.com` zone 已确认可用；若后续改用其他域名，只需改 `wrangler.jsonc` 的 routes 与 `Layout.astro` / manifest 里的站点 URL）。
- 部署后 smoke：`curl -fsS https://aftersound.jiahongw.com/` 返回 200 且包含「余响」。

## 9. 数据待补（内容侧，可与开发并行）

| 项 | 现状 | 目标 |
| --- | --- | --- |
| 书摘数量 | 124 本中仍有 2 本不足 5 句；`robinson-crusoe-2026` 已补到 5 句，`deep-work` 与 `island-bookstore` 也已通过公开 OCR 原文补到 5 句 | `1587` 与 `tokio-2026` 需提供出版社/译者/ISBN 或固定电子版后补到 5 句（缺口清单见 `docs/research/missing-data-2026-12.md`） |
| 电影台词 | 252 部；既有 12 部中 8 部已到 5 句，`cinema-paradiso` 有 6 句，`the-godfather` 有 4 句，`leon-the-professional` 与 `lonesome-dove` 各有 3 句；片库批次逐条登记；剧本来源不写猜测时间码 | 提供具体片源/字幕版本后，按原文、说话者与 `HH:MM:SS` 分批补齐；未核内容不落库 |
| 豆瓣链接 | 全部缺 `doubanUrl`（不写未核实 subject id） | 缺失时按 `kind` 跳豆瓣对应搜索（电影 `movie/subject_search`、书 `book/subject_search`）；用户确认唯一条目后再回填直链 |
| 书摘 speaker | 目前只有章节 | 可选补充说话人物（书中角色） |

版权与引用原则：短句摘录、署名并链接原书/原片豆瓣页；不整段复制正文；台词尽量核对原片字幕来源。

## 10. 里程碑

- **P1 产品上线**：脚手架 + 统一模型 + 收录 376 部作品（252 部电影、124 本书）+ 首页双态 + 导航页 + 详情/五句话 + 双轨动效 + 清理旧 API 与旧文案 + CI 自动部署。
- **P2 内容补齐**：五句话补齐（书 2 本 + 现有电影及片库缺句）与豆瓣链接、RSS 输出（可选）、PWA 复核。
- **P3 音乐预留**：点亮 `kind: 'music'`、索引筛选、黑胶落针动效、1:1 封面 —— 本期不实现。
