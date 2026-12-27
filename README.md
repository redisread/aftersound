# 余响 · AFTERSOUND

> 书、电影与音乐里的五句话。  
> 散场之后，还在响的话。

余响是一个极简的经典作品摘句收藏：每部电影 / 每本书只保留 **简介 + 人物 + 五句话 + 豆瓣**。  
当前收录 252 部电影、124 本书，共 376 部作品；9 部既有电影已达到至少 5 句（8 部 5 句，`cinema-paradiso` 6 句），`the-godfather` 有 4 句，`leon-the-professional` 与 `lonesome-dove` 各有 3 句；片库中 37 部电影已有 3 句，203 部仍有 1 句；其余内容按可核实来源分批补齐；音乐（`music`）已在数据模型、导航筛选与动效中预留，暂不支持。

- 线上地址：https://aftersound.jiahongw.com
- 产品与工程规格：[docs/SPEC.md](./docs/SPEC.md)
- UI 设计稿：[docs/design.html](./docs/design.html)

## 三个入口

- **随机**：每次打开随机抽到一部作品 —— 电影用「胶片老虎机 · 片门落定」，书用「卡片目录 · 抽卡落定」。
- **导航**：全部 376 部混排列表，支持类型筛选与搜索（片名 / 书名 / 作者 / 导演 / 台词）。
- **关于**：数据来源、五句话原则与版权说明。

## 技术栈

- Astro 7 + TypeScript + Zod 4，静态预渲染
- Cloudflare Workers Static Assets，自定义域名 `aftersound.jiahongw.com`
- Vitest 单测 + Playwright E2E
- GitHub Actions：PR 与 `main` 推送跑 `npm run verify` + Playwright E2E + Wrangler dry-run
- Cloudflare Workers Builds（Git 集成）：`main` 有推送即自动 `npm run build` → `npx wrangler deploy --strict` 部署

### 性能与字体缓存

`npm run build` 会在 Astro 静态构建后按页面可见字形生成 Noto Serif SC、Cormorant Garamond Italic 与 IBM Plex Mono 子集，并把缺失的 Google Fonts 子集缓存到 `src/generated/fonts/`。生成的字体 CSS 会内联进页面，哈希命名的字体、海报 WebP 与 Astro 资源使用 immutable 缓存，Service Worker v3 对导航使用 stale-while-revalidate，对静态资源使用 cache-first。构建只在缓存缺失时需要联网，缓存命中时可以离线构建。`astro dev` 使用系统字体，查看真实字体请运行 `npm run build && npm run preview`。
