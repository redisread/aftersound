# 余响 / AFTERSOUND · 产品与工程规格

> 书、电影与音乐里，仍在回响的句子。
> 散场之后，还在响的话。

本文件是仓库 `redisread/aftersound` 的执行真源。完整 UI 设计稿见 [docs/design.html](./design.html)；tldraw 设计板 id `6hj2vqdw`。

## 1. 产品定位

- 余响收录 252 部电影、124 本书与 12 首音乐，共 388 部作品；另有 3 首备用候选仅保留在音乐研究文档中。
- 支持 `film`、`book` 与 `music`；音乐为静态作品记录，不接入账号、MusicKit/API、个人资料库、在线播放或 D1。
- 不做 API、不做运行时健康检查路由；静态预渲染 + Cloudflare Workers Static Assets。
- 不做「为什么看这部」、不做「原始策展笔记 / 编辑的话 / 正文渲染」；每部作品只保留：**简介 + 人物 + 摘录 + 豆瓣**。
- 站点不是「每日更新」叙事：首页每次随机抽到一部作品，文案随媒介切换（正在放映 / 正在翻阅，换一部 / 换一本）。

## 2. 信息架构

导航三项固定：**随机 · 导航 · 关于**

| 路由 | 名称 | 说明 |
| --- | --- | --- |
| `/` | 随机 | 每次打开随机抽到一部电影或书；显示主台词/书摘、封面、元数据、两个按钮（看简介与摘录 / 换一部或换一本）、上一部·下一部 |
| `/browse`（或 `/guide`） | 导航 | 全部 388 部混排列表：类型标签（影/书/乐）、筛选（全部 · 电影 · 书 · 音乐）、搜索（片名/书名/歌名/作者/导演/歌手/听觉笔记）、悬停预览、分页 |
| `/work/[id]` | 详情 | 封面 → 标题与元数据 → 故事 → 人物 → 看摘录 / 豆瓣；第二屏为深色「摘录」区 |
| `/about` | 关于 | 数据来源、摘录原则、版权与链接说明 |

详情页「摘录」署名规则：

- 电影：`角色 · 时间码`（如：瑞德 · Red, 00:42:17）
- 书：`作者或书中人物 · 章节 / 页码`
- 音乐：`歌手 · 版本 / 专辑 / 时长`；听觉笔记不展示歌词，只有实际核对的时间段才写入时间码。

豆瓣链接：指向豆瓣电影 / 豆瓣读书 / 豆瓣音乐；缺 `doubanUrl` 时按 `kind` 跳对应豆瓣搜索（标题 + 作者/导演）。

## 3. 统一数据模型

```ts
// src/schemas/work.ts（Zod 4）
type Work = {
  id: string;
  kind: 'film' | 'book' | 'music';
  title: string;
  titleOriginal?: string;
  creator: { role: string; name: string }; // 导演 / 作者 / 音乐人
  year: number;
  genres: string[];
  rating?: number; // 电影/书为豆瓣 10 分制；音乐省略，不填虚假评分
  synopsis: string; // 简介 ≤ 160 字
  cover: { url?: string; bg?: string; title?: string; author?: string };
  people: { role: string; name: string; avatar?: string }[]; // 主演+角色 / 作者·译者
  quotes: { text: string; speaker?: string; source?: string; timestamp?: string }[]; // 1–10 条，数量由已核内容决定
  doubanUrl?: string;
  publishedDate?: string;
  // 媒介专属元数据
  meta?: { duration?: number; pages?: number; category?: string; album?: string; version?: string; storefront?: string; trackId?: number; credits?: string[]; externalUrl?: string };
};
```

- 目录：`src/data/works/{film,book,music}/<id>.md`，frontmatter 存全部字段；`works.ts` 加载并按 `kind` 做 Zod 校验。
- 数据来源：`src/data/works/{film,book,music}/<id>.md`（252 部电影 + 124 本书 + 12 首音乐）；电影封面为本地 `/covers/film/*.webp` 或版式封面，音乐使用静态 1:1 版式封面。
- 书的封面使用**版式封面**（深底 `#14120F` + 书名 + 作者 + 朱砂元素），不依赖外链图片；电影海报保留图片，加载失败时回退版式封面。
- 数据缺口（见 §9）：2 本书不足 5 句；电影侧仍有既有片和片库引文缺口，`doubanUrl` 待补。

## 4. 视觉系统：旧纸 · 墨黑 · 朱砂

| Token | 值 | 用途 |
| --- | --- | --- |
| `--paper` | `#F3EDE0` | 页面底色 |
| `--ink` | `#1A1712` | 正文 / 主按钮 |
| `--vermilion` | `#C4442A` | 唯一强调色 |
| `--tungsten` | `#F0DEBC` | 暖光点缀 |
| `--blackout` | `#14120F` | 摘录区块 / 封面 / 动效底 |
| `--muted` | `#7A7166` | 次要文字 |
| `--line` | `#D8CCB8` | 分割线 / 边框 |

- 字体：标题与句子使用构建期按页生成并缓存于 `src/generated/fonts/` 的 Noto Serif SC 可变字体子集（Google Fonts `text=` 子集）。西文原名使用同样按页子集化的 Cormorant Garamond Italic，元信息使用同样按页子集化的 IBM Plex Mono，正文使用系统无衬线。
- 形态：按钮圆角 999px、标签 4px、封面 2px；无阴影、无渐变按钮；无主题切换。
- 类型标签：`影`（墨黑实底）、`书`（墨线描边）、`乐`（朱砂描边）。
- 响应式：移动端一列、平板两列、桌面三至四列（导航/索引表格在桌面为列表 + 右侧预览）。
- PWA：`manifest.webmanifest` 与 `theme-color` 保持同步；`sw.js` 的 `CACHE_NAME` 每次样式变更需 bump。

## 5. 随机动效（核心体验）

先确定目标，再播放 0 → 2.16 秒落定动画；三种媒介共享时间轴与按钮状态机，各自由适配器提供文案与质感。

| 阶段 | 时间 | 电影（胶片老虎机 · 片门落定） | 书（卡片目录 · 抽卡落定） | 音乐（黑胶落针） |
| --- | --- | --- | --- | --- |
| 压暗 · 启动 | 0–180ms | 页面压暗至 35%，片门亮起，按钮变「放映中…」 | 卡片抽屉亮起，按钮变「翻页中…」 | 唱片与唱针亮起，按钮变「落针中…」 |
| 高速 | 180–900ms | ≈4000px/s 过片，24fps 顿挫，片门抖动 ±0.5px | 卡片 riffle 翻动，24fps 顿挫，纸纹微尘 | 唱片旋转，唱针进入唱片，暖光脉冲 |
| 减速 | 900–1450ms | 目标先定，cubic-bezier(.12,.78,.08,1)，模糊 <8 帧消失 | 目标卡先定，两侧卡片退回卡盒 | 唱片减速，目标封面先定 |
| 落定 | 1450–1500ms | 过冲 6px → 回弹 120ms，闪帧 70ms（0.82→1.0） | 落进卡槽，过冲回弹，轻闪 80ms | 唱针落定，圆环收束 |
| 显影 | 1500–2160ms | 海报 8→0 模糊、scale 1.04→1，文案上浮 8px | 封面同上，书名 / 作者 / 书摘上浮 8px | 方形封面显影，歌名 / 歌手 / 听觉笔记上浮 8px |

- 质感层：电影 = 颗粒 / 片门抖动 / 划痕 / 暗角 / 暖光束；书 = 纸纹 / 卡片边缘阴影 / 墨点 / 灯下微尘。
- 禁用：CRT 扫描线、色散、整屏高频闪烁、漏光、VHS 故障、打字机、8→1 倒计时、整页抖动。
- `prefers-reduced-motion: reduce`：150ms 交叉淡化 + `aria-live` 播报「已换到《…》」。按钮 `aria-label` 随状态更新。
- 随机池：全部 388 部混抽；电影、书与音乐都会出现在首页。

## 6. 技术栈与目录

- Astro 7 + TypeScript 严格模式 + Zod 4；静态输出（`output: 'static'`），Cloudflare Workers Static Assets 分发。
- 测试：Vitest 单测（Schema / 加载器 / 搜索）+ Playwright E2E（首页、导航页、详情、摘录、reduced-motion）。
- 不引入 React / 运行时 API / D1。

```
src/
  components/   # Header / WorkHero / Cover / GuideList / Preview / WorkDetail / Quotes / About
  data/         # works.ts、works/{film,book,music}/*.md
  layouts/      # Layout.astro
  pages/        # index.astro / browse.astro / work/[id].astro / about.astro / 404.astro / rss.xml.ts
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
- 电影海报自托管为带内容哈希的 WebP，书籍继续使用版式封面，音乐使用静态方形版式封面。构建只在字体子集缓存缺失时需要联网。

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
| 书摘数量 | 124 本中仍有 2 本不足 5 句；`robinson-crusoe-2026` 已补到 5 句，`deep-work` 与 `island-bookstore` 也已通过公开 OCR 原文补到 5 句 | `1587` 与 `tokio-2026` 需提供出版社/译者/ISBN 或固定电子版后补充已核内容（缺口清单见 `docs/research/missing-data-2026-12.md`） |
| 电影台词 | 252 部；既有 12 部中 8 部已到 5 句，`cinema-paradiso` 有 6 句，`the-godfather` 有 4 句，`leon-the-professional` 与 `lonesome-dove` 各有 3 句；片库批次逐条登记；剧本来源不写猜测时间码 | 提供具体片源/字幕版本后，按原文、说话者与 `HH:MM:SS` 分批补齐；未核内容不落库 |
| 豆瓣链接 | 全部缺 `doubanUrl`（不写未核实 subject id） | 缺失时按 `kind` 跳豆瓣对应搜索（电影 `movie/subject_search`、书 `book/subject_search`）；用户确认唯一条目后再回填直链 |
| 书摘 speaker | 目前只有章节 | 可选补充说话人物（书中角色） |

版权与引用原则：短句摘录、署名并链接原书/原片豆瓣页；不整段复制正文；台词尽量核对原片字幕来源。

## 10. 当前状态

- **产品**：388 部作品已上线（252 部电影、124 本书、12 首音乐）；首页随机、导航筛选、详情摘录与三轨随机动效均支持三种媒介。
- **架构**：Astro 静态预渲染 + Cloudflare Workers Static Assets；生产部署由 Workers Builds 执行，PR 由 Workers Builds 提供预览，GitHub Actions 只负责校验。
- **内容**：引文与豆瓣链接仍按核实证据逐步补齐；未核实的时间码、章节、角色与条目不落库。逐条缺口见 `docs/research/missing-data-2026-12.md`。
