# 内容裁定与数据清理（2026-12-27）

> 背景：`docs/research/content-gaps.md`（卢曼，任务 #23）列出 4 项待用户裁定的内容问题。2026-12-27 用户授权 Steven「全部解决」，本文记录据此做出的裁定与落地结果。所有删除项均可在 git 历史中恢复。

## 1. 裁定

| # | 事项 | 裁定 | 理由 |
| --- | --- | --- | --- |
| 1 | 豆瓣链接（方案 A/B） | **方案 A**：`doubanUrl` 保持为空，不把搜索回退 URL 写进数据；代码回退按 `kind` 跳豆瓣对应搜索页（电影 `search.douban.com/movie/subject_search?...&cat=1002`，书 `search.douban.com/book/subject_search?...&cat=1001`，搜索词为「标题 + 作者/导演」） | 与 `docs/SPEC.md` §2 一致；141→136 条数据无需携带重复的兜底字符串；研究文档 §4.3 的 subject 候选未经人工打开复核，不写入直链 |
| 2 | 五句话补齐 | **不落库**任何「待核」占位或未核实候选句；保持现有已核引文与署名（电影 3–4 句、书 2–5 句）。缺口清单保留在 `docs/research/content-gaps.md`，待用户提供片源/字幕版本与书籍版次后再补 | 不把无法逐句/逐帧复核的内容伪装成已确认数据；时间码/章节不能猜测 |
| 3 | 同名同作者同年重复（4 组） | 去重，保留其一 | 同一作品在导航/随机池中出现两次属于数据缺陷 |
| 4 | 书目身份待核 `brief-history-intelligence-2026` | 删除 | 《智能简史》/刘慈欣/2018 无法对应唯一出版物，仅 2 句且无章节来源，评分 4.4 明显异于其余条目；不保留不可核条目 |
| 5 | 偏长/疑二次改写的现有引文 | 本期保留原文不改写 | 改写引文会带来误引风险；登记为后续可选项（见 §4） |

## 2. 去重明细

| 保留 | 删除 | 说明 |
| --- | --- | --- |
| `cognitive-awakening`（5 句） | `cognitive-awakening-revisit`（4 句） | 同一本书《认知觉醒》周岭 2020；保留带 5 句的条目。注：`-revisit` 文件已无正文块，无需再删正文 |
| `island-bookstore`（4 句，章节署名） | `the-storied-life-2026`（3 句，页码署名） | 同一本书《岛上书店》2014；保留章节署名条目，页码版版次不可核 |
| `the-art-of-thinking`（5 句） | `the-art-of-thought`（5 句） | 同一本书《思考的艺术》罗尔夫·多贝里 2011 |
| `the-mythical-man-month`（5 句） | `the-mythical-man-month-revisit`（5 句） | 两条内容逐字相同，保留无后缀 id |

## 3. 清理后的数据现状

- 作品总数：**136**（电影 12 + 书 124）；`id` 唯一；`kind + title + creator + year` 无重复（有单测守护）。
- 五句话数量：书 119 本 5 句、1 本 4 句、1 本 3 句、3 本 2 句；不足 5 句的 5 本为 `island-bookstore`（4）、`deep-work`（3）、`1587`（2）、`robinson-crusoe-2026`（2）、`tokio-2026`（2）。电影 12 部均为 3–4 句（`cinema-paradiso` 4 句，其余 3 句）。
- 豆瓣：全部 `doubanUrl` 为空，详情页按钮走按 `kind` 的豆瓣搜索兜底（E2E 断言 `movie/subject_search?...&cat=1002` 与 `book/subject_search?...&cat=1001`）。

## 4. 后续可选（待用户）

1. 提供电影片源/字幕版本与书籍版次（出版社/译者/ISBN）后，按 `docs/research/content-gaps.md` 补齐 5 句与合法时间码/章节。
2. 人工确认豆瓣唯一条目后，把 `docs/research/content-gaps.md` §4.3 候选回填为 `doubanUrl` 直链。
3. 是否删短/替换现有偏长或疑二次改写的引文（`cinema-paradiso` 第 1、4 条，`interstellar` 第 3 条，`island-bookstore` 第 3、4 条等，详见研究文档 §5.2）。
