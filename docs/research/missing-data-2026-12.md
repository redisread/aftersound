# 内容补齐核实清单（2026-12-27）

## 结论摘要

本轮基于 #41 合并后的数据树执行内容补齐，当前目录加载目标为 **376 部作品 = 252 部电影 + 124 本书**。

| 范围 | 本轮落库 | 当前剩余缺口 | 处理原则 |
| --- | ---: | ---: | --- |
| 《机器人之梦》 | 新增 1 句原声歌词；新增作品记录 | 0 句缺口 | 明确标为歌曲歌词，不冒充角色对白 |
| 既有 12 部电影 | 新增 9 句，均来自可打开的 IMSDb 剧本 | 14 句（仍有 7 部不足 5 句） | 剧本不是指定发行片源，因此不写时间码 |
| 5 本不足 5 句的书 | `robinson-crusoe-2026` 新增 3 句，达到 5 句 | 其余 4 本共 9 句 | 未确认出版社/译者/ISBN 或电子版，不猜章节/页码 |
| 片库主演 | 239 部片库电影全部补入 2–4 个角色记录；《机器人之梦》补入 IMDb 记录的 Dog/Robot 两个角色（同一演员） | 0 个空 `people` 记录 | IMDb 数据集按标题/原名/别名与年份匹配，角色只取 `title.principals` 的 `characters` 字段 |
| 片库引文 | 片库 239 部暂未批量补写未逐条核实的台词 | 239 部仍以首句为主，约 956 条目标缺句 | 先完成来源覆盖率评估，不把搜索结果或二次整理台词直接落库 |

## 1. 《机器人之梦》（`douban-35426925`）

### 已落库

- 作品元数据：豆瓣 subject abstract 接口返回片名、2023 年、导演巴勃罗·贝格尔、类型、9.1 评分与 102 分钟；核实地址：<https://movie.douban.com/j/subject_abstract?subject_id=35426925>。
- 片名与年份交叉核对：IMDb `title.basics.tsv.gz` 中 `tt13429870` 为 `Robot Dreams`（2023，Animation/Comedy/Drama）；数据集说明：<https://developer.imdb.com/non-commercial-datasets/>。
- 新增引文：`Do you remember the 21st night of September?`
  - 类型：歌曲歌词，歌曲为 Earth, Wind & Fire 的《September》，不是影片角色对白。
  - 核实方式：在歌曲视频页核对完整歌词句；<https://www.youtube.com/watch?v=Gs069dndIYk>。
  - 落库 source：`《September》官方音乐视频（影片反复使用的原声歌曲）`。
- 主演/角色：IMDb `title.principals.tsv.gz` 对 `tt13429870` 给出 Ivan Labanda 对应 `Dog` 与 `Robot` 两个角色；姓名来自 `name.basics.tsv.gz`。由于该片无对白、同一位表演者同时对应两个非言语角色，保留两个角色对象，不虚构第二位演员。

## 2. 既有 12 部电影的逐条落库记录

所有新增句都从 IMSDb 页面读取原文；只保留短句或单句片段，不添加推测时间码。IMSDb 是剧本来源，不代表用户指定的字幕版本，因此 `timestamp` 省略。

| 作品 | 新增句数 | 新增原文（落库文本） | 说话者 | 核实来源 |
| --- | ---: | --- | --- | --- |
| `fight-club` | 2 | `The first rule of fight club is -- you don't talk about fight club.`；`You are not your job.` | Tyler；Ricky | <https://imsdb.com/scripts/Fight-Club.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `forrest-gump` | 2 | `Life was like a box of chocolates. You never know what you're gonna get.`；`Now, my Momma always told me that miracles happen every day.` | Forrest | <https://imsdb.com/scripts/Forrest-Gump.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `inception` | 2 | `An idea is like a virus... resilient, highly contagious.`；`Shouldn't be afraid to dream a little bigger, Arthur.` | Cobb；Eames | <https://imsdb.com/scripts/Inception.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `the-godfather` | 1 | `I'll make him an offer he can't refuse.` | Don Corleone | <https://imsdb.com/scripts/Godfather.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `the-shawshank-redemption` | 2 | `Get busy living or get busy dying.`；`Hope is a good thing, maybe the best of things, and no good thing ever dies.` | Andy | <https://imsdb.com/scripts/Shawshank-Redemption,-The.html>；逐句在 HTML 剧本中搜索并核对角色块 |

### 12 部电影当前句数

| id | 当前句数 | 目标差额 | 状态 |
| --- | ---: | ---: | --- |
| `breaking-bad` | 3 | 2 | 未落库：本轮未找到可回到原始剧本/具体字幕版本的两条候选 |
| `cinema-paradiso` | 4 | 1 | 未落库：候选句无法由本轮可用的一手剧本来源确认 |
| `fight-club` | 5 | 0 | 已补齐 |
| `forrest-gump` | 5 | 0 | 已补齐 |
| `inception` | 5 | 0 | 已补齐 |
| `interstellar` | 3 | 2 | 未落库：可访问剧本版本与候选中文译句不一致，未强行采用译文 |
| `leon-the-professional` | 3 | 2 | 未落库：IMSDb 对应页面不可用/不是可核实的完整剧本 |
| `lonesome-dove` | 3 | 2 | 未落库：电视剧/迷你剧需要具体集数与字幕版本，不能用电影式单一来源替代 |
| `schindlers-list` | 3 | 2 | 未落库：可访问候选页面未提供可核实的完整剧本文本 |
| `the-dark-knight` | 3 | 2 | 未落库：本轮未取得可核实的一手剧本页面 |
| `the-godfather` | 4 | 1 | 部分补齐；剩余候选未因常见网络台词而直接落库 |
| `the-shawshank-redemption` | 5 | 0 | 已补齐 |

**电影补句完成度：9 / 23 条候选落库；14 条保留缺口。** 保留缺口不是“待核”数据对象，也没有写入 frontmatter。

## 3. 5 本不足 5 句的书

### 已落库：`robinson-crusoe-2026`

新增 3 句均直接取自 Project Gutenberg 的公开文本 eBook 521：<https://www.gutenberg.org/cache/epub/521/pg521.txt>。核实时按原文中的章节标题定位，不填写页码，因为该电子文本没有与当前中文实体绑定的纸书版次。

1. `It was in vain to sit still and wish for what was not to be had.` — Chapter IV: First Weeks on the Island。
2. `Thus, fear of danger is ten thousand times more terrifying than danger itself, when apparent to the eyes.` — Chapter XI: Finds Print of Man's Foot on the Sand。
3. `All evils are to be considered with the good that is in them, and with what worse attends them.` — Chapter VI: Ill and Conscience-Stricken。

### 保留缺口

| id | 当前句数 | 缺少 | 未落库原因 | 需要的用户输入 |
| --- | ---: | ---: | --- | --- |
| `1587` | 2 | 3 | 现有中文句没有可回到唯一版次的正文证据；不能从网络摘句猜章节 | 出版社、译者、ISBN 或指定电子版 |
| `deep-work` | 3 | 2 | 需要确认当前中文译本/英文版次；官方博客或书评不能替代书中章节定位 | 出版社、译者、ISBN 或指定电子版 |
| `island-bookstore` | 4 | 1 | 现有记录绑定章节，但新增候选未能在作者/出版社一手可访问文本中逐句确认 | 出版社、译者、ISBN 或指定电子版 |
| `tokio-2026` | 2 | 3 | 译本措辞与章节无法由现有记录唯一确定 | 出版社、译者、ISBN 或指定电子版 |

**书摘补齐完成度：3 / 12 条候选落库；9 条保留缺口。** 未写入页码、虚构章节或“待核”占位。

## 4. 片库主演批次

### 来源与核实方法

使用 IMDb 非商业公共数据集（下载日期 2026-12-27）：

- 数据集说明：<https://developer.imdb.com/non-commercial-datasets/>。
- `title.basics.tsv.gz`：<https://datasets.imdbws.com/title.basics.tsv.gz>，用于英文片名/原名与年份的基础匹配。
- `title.akas.tsv.gz`：<https://datasets.imdbws.com/title.akas.tsv.gz>，用于中文、日文、韩文等片库别名匹配。
- `title.principals.tsv.gz`：<https://datasets.imdbws.com/title.principals.tsv.gz>，只接受 `actor`/`actress`/`self` 且 `characters` 字段有值的记录。
- `name.basics.tsv.gz`：<https://datasets.imdbws.com/name.basics.tsv.gz>，把 `nconst` 映射为姓名。

处理步骤：先按 `titleOriginal`/`title` 与年份匹配；亚洲片名用 `title.akas` 补充别名；再从 `title.principals` 取排序靠前、带角色字段的 2–4 位演员。每个姓名和角色都来自数据字段，不翻译或猜测角色名。处理前 239 部 `douban-*` 片库记录均为 `people: []` 的记录已全部补入；《机器人之梦》单独按 `tt13429870` 核对。

### 结果

- 239 / 239 部导入片库电影获得 2–4 个 `people` 对象。
- 《机器人之梦》获得 2 个角色对象：Ivan Labanda — Dog、Ivan Labanda — Robot；这是同一演员的两个 IMDb 角色，不声称存在两位不同演员。
- 当前 240 部片库电影没有空 `people` 记录。
- 由于 `people` 的数据模型没有单独的 per-person source 字段，批次来源统一记录在本报告；数据对象只写姓名和角色，避免把来源字符串混入 UI。

## 5. 片库引文补句评估

当前 239 部片库电影仍以导入时的一句为主。本轮没有把 IMDb、豆瓣搜索结果、社交平台帖子或未经片源绑定的台词站内容直接当作片中引文。可核实覆盖率评估如下：

- **可直接核实**：有公开完整剧本、能逐句定位角色的影片；本轮已用 IMSDb 完成 9 条既有电影补句。
- **不能安全写入时间码**：公开剧本没有对应用户片源/字幕版本；因此新增句只写 `source`，不写 `timestamp`。
- **片库批量缺口**：约 956 条目标缺句（239 × 4）仍待具体发行片源或字幕文件。没有片源/字幕版本时，不能从搜索摘要、常见台词列表或机器翻译推断句子、说话者和时间码。
- **建议下一批输入**：按优先级提供片源名称、发行版本、字幕语言与字幕文件（或合法可访问的字幕 URL）；每批可逐条核对原文、说话者和 `HH:MM:SS` 首次出现时间。

## 6. SearXNG 与 OpenCLI 记录

按任务要求尝试了来源发现工具，但没有把其结果当作生产证据：

- 本地常见 SearXNG 端口（8080/8888）没有运行实例；公共 `searx.be` 返回浏览器验证页，另一个公共实例 TLS 连接失败。
- OpenCLI GitHub `whoami` 成功，GitHub 仅暴露 login/whoami 读写命令；X/Twitter 搜索可用，搜索结果只用于发现《September》相关线索；Reddit 搜索在帖子 hydration 阶段被网络安全策略返回 403；没有任何社交结果进入数据字段。
- 最终落库证据仅使用：豆瓣 subject abstract、IMDb 公共数据集、IMSDb 剧本、Project Gutenberg 原文和歌曲视频页；每类来源均在上文列出链接与核实方式。

## 7. 后续缺口与所需输入

1. 为 239 部片库电影提供片源/字幕版本，优先处理高知名度影片；每批记录影片 id、字幕文件校验值、句子、说话者、时间码。
2. 为 `1587`、`deep-work`、`island-bookstore`、`tokio-2026` 提供出版社/译者/ISBN 或固定电子版。
3. 为 12 部既有电影剩余 14 条缺句提供可访问剧本、字幕或指定片源；`lonesome-dove` 还需要季/集信息。
4. 若希望把 IMDb 角色名翻译成中文，应提供人工确认的角色名表；本轮保持 IMDb 原文角色名以避免猜测。
