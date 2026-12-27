# Top250 片库导入（2026-12-27）

## 决定

将 Top250 片库中有引文的 239 部电影导入余响，使目录达到 251 部电影、124 本书，共 375 部作品。本决定只覆盖数据并入与展示适配，不改变现有书目与电影内容。

## 来源与范围

- 来源是 2026-12-27 导出的 Top250 片库：240 条 `status: listed` 的电影记录，以及 239 条电影引文记录。
- 只导入有至少 1 条引文的 239 部电影；每部当前保留 1 条引文。
- `douban-35426925`（机器人之梦）没有引文，无法满足 `quotes` 最少 1 条以及首页/卡片引文展示要求，本次排除，记入 [内容缺口清单](../research/content-gaps.md)。
- 测试用 draft 不在 listed 片库范围内；片库标题/年份与现有已发布电影没有重复，因此不做重复导入。
- 片库源数据中 230 部没有演员表；实际导入的 239 部中 229 部 `people` 为空。详情页仅在 `people.length > 0` 时渲染「主演」区。

## 字段映射

每部导入电影写入 `src/data/works/film/<id>.md`：

| 源字段 | 余响字段 | 规则 |
| --- | --- | --- |
| `id` | `id` | 使用 `douban-<id>`，符合现有 id 正则 |
| `title` / `titleOriginal` | `title` / `titleOriginal` | 原样保留 |
| `directorJson.name` | `creator: { role: 导演, name }` | 解析 JSON 后写入 |
| `year` | `year` | 原样保留 |
| `genreJson` | `genres` | 解析为字符串数组 |
| `rating` | `rating` | 原样保留 |
| `synopsis` | `synopsis` | 原样保留，源值均未超过 schema 上限 |
| `coverJson.bg` | `cover.bg` | 原样保留 |
| 本地海报 PNG | `cover.url` | 转为 `/covers/film/<id>.<sha256 前 8 位>.webp` |
| `castJson` | `people` | 映射为 `{ role, name }`；空数组保留为空数组 |
| 对应引文 | `quotes` | 映射为 `{ text, speaker? }`；空 speaker 不写入 |
| `duration` | `meta.duration` | 原样保留 |

不写入 `publishedDate`、`doubanUrl`、`whyThisMovie`、`editorialMarkdown`；这些字段在片库源中为空或不适用于当前目录。未写 `publishedDate` 使导入电影排在有日期作品之后，保持现有首页与 browse 首屏顺序不变。

## 封面与校验

封面由源 PNG 使用现有 Astro 传递依赖 `sharp` 转 WebP，使用内容哈希命名并提交到 `public/covers/film/`；不新增 package.json 依赖，也不提交源备份或源 PNG。导入封面总大小约 4.1 MiB，单张最大约 39.2 KiB。

数据导入后将通过 Zod schema、作品数量/身份唯一性、搜索、空演员表详情页、本地封面加载、字体缓存构建和 E2E 分页测试验证。片库电影的引文、演员表与 `publishedDate` 缺口不在本次变更中伪造补全。

## 后续补充（2026-12-27，任务 #42）

- `douban-35426925` 已以 1 条可核实的《September》原声歌词收录，目录现为 252 部电影、124 本书，共 376 部作品。
- 239 / 240 部片库电影已使用 IMDb 公共数据集补入至少 2 个角色对象；`douban-1307315` 仅保留 1 位可核实中文原声 credit，国际配音已移除；《机器人之梦》按 IMDb 角色记录补入 Dog/Robot，且明确为同一演员的两个角色。
- 片库缺句与既有内容缺口仍按来源逐条记录在 [`docs/research/missing-data-2026-12.md`](../research/missing-data-2026-12.md)，没有用猜测台词、时间码或角色填空。
