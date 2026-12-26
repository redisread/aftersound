# 余响 · AFTERSOUND

> 书、电影与音乐里的五句话。  
> 散场之后，还在响的话。

余响是一个极简的经典作品摘句收藏：每部电影 / 每本书只保留 **简介 + 人物 + 五句话 + 豆瓣**。  
当前收录 12 部电影、129 本书；音乐（`music`）已在数据模型、导航筛选与动效中预留，暂不支持。

- 线上地址（规划）：https://aftersound.jiahongw.com
- 产品与工程规格：[docs/SPEC.md](./docs/SPEC.md)
- UI 设计稿：[docs/design.html](./docs/design.html)

## 三个入口

- **随机**：每次打开随机抽到一部作品 —— 电影用「胶片老虎机 · 片门落定」，书用「卡片目录 · 抽卡落定」。
- **导航**：全部 141 部混排列表，支持类型筛选与搜索（片名 / 书名 / 作者 / 导演 / 台词）。
- **关于**：数据来源、五句话原则与版权说明。

## 技术栈

- Astro 7 + TypeScript + Zod 4，静态预渲染
- Cloudflare Workers Static Assets，自定义域名 `aftersound.jiahongw.com`
- Vitest 单测 + Playwright E2E
- GitHub Actions：PR 跑 `npm run verify`，`main` 合并后自动 `wrangler deploy`

## 来源

合并自 [daily-movie](https://github.com/redisread/daily-movie) 与 [daily-book](https://github.com/redisread/daily-book)。
