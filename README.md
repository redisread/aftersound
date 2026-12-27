# 余响 · AFTERSOUND

> 书合上，电影散场，歌停了。还有一句话没有走。

余响是一座不急着更新的静态片库：把作品里值得多停一会儿的句子，留给下一次打开。

**252 部电影 · 124 本书 · 12 首音乐 · 共 388 部作品**

音乐是静态的版本记录与原创听觉笔记：不展示歌词，不提供播放，也不接入账号、个人资料库或运行时 API。

- 在线：<https://aftersound.jiahongw.com>
- 规格：[docs/SPEC.md](./docs/SPEC.md)
- 设计稿：[docs/design.html](./docs/design.html)
- 内容研究：[docs/research/](./docs/research/)
- 动效视觉证据：[docs/evidence/](./docs/evidence/)

## 怎么逛

- **随机** `/`：从 388 部作品里抽一部。电影放映、书页翻阅、音乐落针，各有自己的落定方式。
- **导航** `/browse`：混排浏览、按媒介筛选、搜索作品与摘录，悬停可预览。
- **关于** `/about`：来源、摘录原则与版权边界。

每部作品只留下简介、人物、摘录和外部链接；不写“为什么看”，不塞编辑按语。

## 纯静态，真的

Astro 预渲染全部页面，Cloudflare Workers Static Assets 负责分发；没有 React、D1、运行时 API 或动态数据库。作品数据在 `src/data/works/{film,book,music}/`，由 TypeScript + Zod 校验。

## 本地运行

```bash
npm ci
npm run dev                    # 开发服务器
npm run build                  # 生成静态站点
npm run preview                # 预览 dist（先 build）
npm run verify                 # lint、类型检查、单测、构建
npm run test:e2e               # Playwright E2E
```

想看构建期字体与最终资源，请运行 `npm run build && npm run preview`；`npm run dev` 使用系统字体。

## 部署

- **PR Preview**：提交 PR 后由 Cloudflare Workers Builds 生成预览；GitHub Actions 同时运行质量检查与 Wrangler dry-run，但不负责部署。
- **Production**：合并并推送 `main` 后，Workers Builds 执行 `npm run build` 与 `npx wrangler deploy --strict`，发布到 <https://aftersound.jiahongw.com>。
- **手动兜底**：`npm run deploy`；仅检查部署包可用性用 `npm run deploy:dry-run`。
