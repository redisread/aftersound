# 内容补齐核实清单（2026-12-27）

## 结论摘要

本轮基于 #41 合并后的数据树执行内容补齐，当前目录加载目标为 **376 部作品 = 252 部电影 + 124 本书**。

| 范围 | 本轮落库 | 当前剩余缺口 | 处理原则 |
| --- | ---: | ---: | --- |
| 《机器人之梦》 | 新增 1 句原声歌词；新增作品记录 | 0 句缺口 | 明确标为歌曲歌词，不冒充角色对白 |
| 既有 12 部电影 | 新增 19 句：首批 9 条（§2）+追加 10 条（§6），均来自可打开的 IMSDb 或 Scriptslug 剧本 | 5 句缺口（`leon-the-professional` 与 `lonesome-dove` 各 2 句，`the-godfather` 1 句） | 剧本不是指定发行片源，因此不写时间码 |
| 5 本不足 5 句的书 | `robinson-crusoe-2026` 新增 3 句、`deep-work` 新增 2 句、`island-bookstore` 新增 1 句，三者均达到 5 句 | `1587` 与 `tokio-2026` 共缺 6 句 | 未确认出版社/译者/ISBN 或电子版，不猜章节/页码 |
| 片库主演 | 239 / 240 部片库电影有至少 2 个角色记录；`douban-1307315` 仅保留 1 位可核实的中文原声 credit | 0 个空 `people` 记录；哪吒原声配音仍缺 1–3 位 | IMDb `title.basics`/`title.akas` 逐条核对片名与年份；哪吒的国际配音 credit 已移除，未猜测中文原声演员 |
| 片库引文 | 37 部片库电影各新增 2 条 IMSDb 引文，共 74 条；其余 203 部仍保留首句 | 886 条目标缺句；分布为 203 部 1 句、37 部 3 句、0 部达到 5 句 | 只落库逐字可回到剧本角色块的短句，不写时间码 |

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

以下表格记录首批从 IMSDb 页面读取并落库的句子。首批 9 条（下表）+追加 10 条（第 6 节）共 19 条。所有新增句都只保留短句或单句片段，不添加推测时间码。IMSDb 或 Scriptslug 是剧本来源，不代表用户指定的字幕版本，因此 `timestamp` 省略。

| 作品 | 新增句数 | 新增原文（落库文本） | 说话者 | 核实来源 |
| --- | ---: | --- | --- | --- |
| `fight-club` | 2 | `The first rule of fight club is -- you don't talk about fight club.`；`The third rule of fight club is -- when someone says "stop" or goes limp, the fight is over.` | Tyler；Tyler | <https://imsdb.com/scripts/Fight-Club.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `forrest-gump` | 2 | `Life was like a box of chocolates. You never know what you're gonna get.`；`Now, my Momma always told me that miracles happen every day.` | Forrest | <https://imsdb.com/scripts/Forrest-Gump.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `inception` | 2 | `Resilient, highly contagious.`；`Shouldn't be afraid to dream a little bigger, Arthur-` | Cobb；Eames | <https://imsdb.com/scripts/Inception.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `the-godfather` | 1 | `I'll make him an offer he can't refuse.` | Don Corleone | <https://imsdb.com/scripts/Godfather.html>；逐句在 HTML 剧本中搜索并核对角色块 |
| `the-shawshank-redemption` | 2 | `Get busy living or get busy dying.`；`Hope is a good thing, maybe the best of things, and no good thing ever dies.` | Andy | <https://imsdb.com/scripts/Shawshank-Redemption,-The.html>；逐句在 HTML 剧本中搜索并核对角色块 |

### 12 部电影当前句数

| id | 当前句数 | 目标差额 | 状态 |
| --- | ---: | ---: | --- |
| `breaking-bad` | 5 | 0 | 已补齐 |
| `cinema-paradiso` | 6 | 0 | 已有 6 句，超出五句目标 |
| `fight-club` | 5 | 0 | 已补齐 |
| `forrest-gump` | 5 | 0 | 已补齐 |
| `inception` | 5 | 0 | 已补齐 |
| `interstellar` | 5 | 0 | 已补齐 |
| `leon-the-professional` | 3 | 2 | 未落库：IMSDb 对应页面不可用/不是可核实的完整剧本 |
| `lonesome-dove` | 3 | 2 | 未落库：电视剧/迷你剧需要具体集数与字幕版本，不能用电影式单一来源替代 |
| `schindlers-list` | 5 | 0 | 已补齐 |
| `the-dark-knight` | 5 | 0 | 已补齐 |
| `the-godfather` | 4 | 1 | 部分补齐；剩余候选未因常见网络台词而直接落库 |
| `the-shawshank-redemption` | 5 | 0 | 已补齐 |

**电影补句完成度：既有电影本轮新增 19 条，片库本轮新增 74 条；既有电影仍缺 5 条，片库仍有 886 条达到五句目标的缺口。** 保留缺口不是“待核”数据对象，也没有写入 frontmatter。

## 3. 5 本不足 5 句的书

### 已落库：`robinson-crusoe-2026`

新增 3 句均直接取自 Project Gutenberg 的公开文本 eBook 521：<https://www.gutenberg.org/cache/epub/521/pg521.txt>。核实时按原文中的章节标题定位，不填写页码，因为该电子文本没有与当前中文实体绑定的纸书版次。

1. `It was in vain to sit still and wish for what was not to be had;` — Chapter IV: First Weeks on the Island。原文在此处以分号结束，本条保留分号。
2. `Thus, fear of danger is ten thousand times more terrifying than danger itself, when apparent to the eyes;` — Chapter XI: Finds Print of Man's Foot on the Sand。原文在此处以分号结束，本条保留分号。
3. `All evils are to be considered with the good that is in them, and with what worse attends them.` — Chapter IV: First Weeks on the Island。

### 保留缺口

| id | 当前句数 | 缺少 | 未落库原因 | 需要的用户输入 |
| --- | ---: | ---: | --- | --- |
| `1587` | 2 | 3 | 现有中文句没有可回到唯一版次的正文证据；不能从网络摘句猜章节 | 出版社、译者、ISBN 或指定电子版 |
| `tokio-2026` | 2 | 3 | 译本措辞与章节无法由现有记录唯一确定 | 出版社、译者、ISBN 或指定电子版 |

**书摘补齐完成度：6 / 12 条候选落库；6 条保留缺口。** 未写入页码、虚构章节或“待核”占位。

## 4. 片库主演批次

### 来源与核实方法

使用 IMDb 非商业公共数据集（下载日期 2026-12-27）：

- 数据集说明：<https://developer.imdb.com/non-commercial-datasets/>。
- `title.basics.tsv.gz`：<https://datasets.imdbws.com/title.basics.tsv.gz>，用于英文片名/原名与年份的基础匹配。
- `title.akas.tsv.gz`：<https://datasets.imdbws.com/title.akas.tsv.gz>，用于中文、日文、韩文等片库别名匹配。
- `title.principals.tsv.gz`：<https://datasets.imdbws.com/title.principals.tsv.gz>，只接受 `actor`/`actress`/`self` 且 `characters` 字段有值的记录。
- `name.basics.tsv.gz`：<https://datasets.imdbws.com/name.basics.tsv.gz>，把 `nconst` 映射为姓名。

处理步骤：先按 `titleOriginal`/`title` 与年份匹配，并回读 `title.basics` 核对 IMDb 主标题、原始标题、年份和电影类型；亚洲片名用 `title.akas` 补充别名，但不单凭别名决定条目。再从最终匹配 tt id 的 `title.principals` 取排序靠前、带角色字段的 2–4 个角色对象。每个姓名和角色都来自数据字段，不翻译或猜测角色名。`douban-1300299` 纠正为 `tt0353969`，`douban-4920389` 纠正为 `tt1677720`。`douban-1418019` 复核为 `tt0059855`，去掉与中文片不相称的 `Storyteller (Sweden)` credit，并删除同一演员重复的 `Monkey King` 角色。`douban-1307315` 复核为 `tt0354770`，生产数据只保留可核实的 `Ke Bi` 一人。其余 IMDb principals（Banjo Ginga、Daisuke Gori、Junko Hori）属于国际配音 credit，不能把这些姓名描述为中文原声演员，原声演员缺口如实保留。《机器人之梦》单独按 `tt13429870` 核对。

### 结果

- 239 / 240 部导入片库电影获得至少 2 个 `people` 对象。`douban-1307315`（哪吒闹海）仅保留 1 位可核实的中文原声 credit，国际配音 credit 已移除并记录原声配音缺口；其余修复记录按最终 tt id 保留。
- 《机器人之梦》获得 2 个角色对象：Ivan Labanda — Dog、Ivan Labanda — Robot；这是同一演员的两个 IMDb 角色，不声称存在两位不同演员。
- 当前 240 部片库电影没有空 `people` 记录。239 部达到至少 2 个 `people`，哪吒闹海为 1 个，原因与缺口见上文。四部曾出现错误或可疑匹配的记录已重新核对。
- 由于 `people` 的数据模型没有单独的 per-person source 字段，批次来源统一记录在本报告；数据对象只写姓名和角色，避免把来源字符串混入 UI。

### IMDb tt id 对照清单（240 部）

以下清单把每部片库记录与最终采用的 IMDb tt id 一一列出。标题和年份来自片库 frontmatter，tt id 可在 IMDb 公共数据集的 `title.basics.tsv.gz` 与 `title.akas.tsv.gz` 复查。两部错配记录的修正为 `douban-1300299 → tt0353969`、`douban-4920389 → tt1677720`。`douban-1418019` 复核为 `tt0059855` 并去掉了 `Storyteller (Sweden)` 和重复的 `Monkey King` credit，`douban-1307315` 复核为 `tt0354770` 并保留 IMDb 条目中的角色 credit，但不把国际配音 credit 解释为中文原声演员。

<details>
<summary>展开 240 行映射表</summary>

| id | 片名 | 原名 | 年份 | IMDb tt id |
| --- | --- | --- | ---: | --- |
| `douban-10437779` | 新世界 | 신세계 | 2013 | [tt2625030](https://www.imdb.com/title/tt2625030/) |
| `douban-10463953` | 模仿游戏 | The Imitation Game | 2014 | [tt2084970](https://www.imdb.com/title/tt2084970/) |
| `douban-10533913` | 头脑特工队 | Inside Out | 2015 | [tt2096673](https://www.imdb.com/title/tt2096673/) |
| `douban-10577869` | 时空恋旅人 | About Time | 2013 | [tt2194499](https://www.imdb.com/title/tt2194499/) |
| `douban-10777687` | 7号房的礼物 | 7번방의 선물 | 2013 | [tt2659414](https://www.imdb.com/title/tt2659414/) |
| `douban-10808442` | 爱在午夜降临前 | Before Midnight | 2013 | [tt2209418](https://www.imdb.com/title/tt2209418/) |
| `douban-11026735` | 超能陆战队 | Big Hero 6 | 2014 | [tt2245084](https://www.imdb.com/title/tt2245084/) |
| `douban-11525673` | 布达佩斯大饭店 | The Grand Budapest Hotel | 2014 | [tt2278388](https://www.imdb.com/title/tt2278388/) |
| `douban-1291543` | 功夫 | 功夫 | 2004 | [tt0373074](https://www.imdb.com/title/tt0373074/) |
| `douban-1291544` | 哈利·波特与阿兹卡班的囚徒 | Harry Potter and the Prisoner of Azkaban | 2004 | [tt0304141](https://www.imdb.com/title/tt0304141/) |
| `douban-1291545` | 大鱼 | Big Fish | 2003 | [tt0319061](https://www.imdb.com/title/tt0319061/) |
| `douban-1291546` | 霸王别姬 | Farewell My Concubine | 1993 | [tt0106332](https://www.imdb.com/title/tt0106332/) |
| `douban-1291548` | 死亡诗社 | Dead Poets Society | 1989 | [tt0097165](https://www.imdb.com/title/tt0097165/) |
| `douban-1291549` | 放牛班的春天 | Les Choristes | 2004 | [tt0372824](https://www.imdb.com/title/tt0372824/) |
| `douban-1291552` | 指环王3：王者无敌 | The Lord of the Rings: The Return of the King | 2003 | [tt0167260](https://www.imdb.com/title/tt0167260/) |
| `douban-1291557` | 花样年华 | 花樣年華 | 2000 | [tt0118694](https://www.imdb.com/title/tt0118694/) |
| `douban-1291560` | 龙猫 | となりのトトロ | 1988 | [tt0096283](https://www.imdb.com/title/tt0096283/) |
| `douban-1291561` | 千与千寻 | Spirited Away | 2001 | [tt0245429](https://www.imdb.com/title/tt0245429/) |
| `douban-1291571` | 指环王1：护戒使者 | The Lord of the Rings: The Fellowship of the Ring | 2001 | [tt0120737](https://www.imdb.com/title/tt0120737/) |
| `douban-1291572` | 指环王2：双塔奇兵 | The Lord of the Rings: The Two Towers | 2002 | [tt0167261](https://www.imdb.com/title/tt0167261/) |
| `douban-1291578` | 冰川时代 | Ice Age | 2002 | [tt0268380](https://www.imdb.com/title/tt0268380/) |
| `douban-1291579` | 怪兽电力公司 | Monsters, Inc. | 2001 | [tt0198781](https://www.imdb.com/title/tt0198781/) |
| `douban-1291583` | 天空之城 | Castle in the Sky | 1986 | [tt0092067](https://www.imdb.com/title/tt0092067/) |
| `douban-1291585` | 风之谷 | 風の谷のナウシカ | 1984 | [tt0087544](https://www.imdb.com/title/tt0087544/) |
| `douban-1291818` | 饮食男女 | 飲食男女 | 1994 | [tt0111797](https://www.imdb.com/title/tt0111797/) |
| `douban-1291822` | 卢旺达饭店 | Hotel Rwanda | 2004 | [tt0395169](https://www.imdb.com/title/tt0395169/) |
| `douban-1291832` | 低俗小说 | Pulp Fiction | 1994 | [tt0110912](https://www.imdb.com/title/tt0110912/) |
| `douban-1291843` | 黑客帝国 | The Matrix | 1999 | [tt0133093](https://www.imdb.com/title/tt0133093/) |
| `douban-1291844` | 终结者2：审判日 | Terminator 2: Judgment Day | 1991 | [tt0103064](https://www.imdb.com/title/tt0103064/) |
| `douban-1291858` | 鬼子来了 | 鬼子来了 | 2000 | [tt0245929](https://www.imdb.com/title/tt0245929/) |
| `douban-1291870` | 雨人 | Rain Man | 1988 | [tt0095953](https://www.imdb.com/title/tt0095953/) |
| `douban-1291875` | 阳光灿烂的日子 | 阳光灿烂的日子 | 1994 | [tt0111786](https://www.imdb.com/title/tt0111786/) |
| `douban-1291879` | 罗生门 | 羅生門 | 1950 | [tt0042876](https://www.imdb.com/title/tt0042876/) |
| `douban-1291936` | 攻壳机动队 | GHOST IN THE SHELL/攻殻機動隊 | 1995 | [tt0113568](https://www.imdb.com/title/tt0113568/) |
| `douban-1291990` | 爱在日落黄昏时 | Before Sunset | 2004 | [tt0381681](https://www.imdb.com/title/tt0381681/) |
| `douban-1291992` | 末路狂花 | Thelma & Louise | 1991 | [tt0103074](https://www.imdb.com/title/tt0103074/) |
| `douban-1291999` | 重庆森林 | 重慶森林 | 1994 | [tt0109424](https://www.imdb.com/title/tt0109424/) |
| `douban-1292001` | 海上钢琴师 | La leggenda del pianista sull’oceano | 1998 | [tt0120731](https://www.imdb.com/title/tt0120731/) |
| `douban-1292063` | 美丽人生 | La vita è bella | 1997 | [tt0118799](https://www.imdb.com/title/tt0118799/) |
| `douban-1292064` | 楚门的世界 | The Truman Show | 1998 | [tt0120382](https://www.imdb.com/title/tt0120382/) |
| `douban-1292208` | 上帝之城 | Cidade de Deus | 2002 | [tt0317248](https://www.imdb.com/title/tt0317248/) |
| `douban-1292213` | 大话西游之大圣娶亲 | A Chinese Odyssey Part Two – Cinderella | 1995 | [tt0114996](https://www.imdb.com/title/tt0114996/) |
| `douban-1292215` | 天使爱美丽 | Le Fabuleux Destin d’Amélie Poulain | 2001 | [tt0211915](https://www.imdb.com/title/tt0211915/) |
| `douban-1292220` | 情书 | Love Letter | 1995 | [tt0113703](https://www.imdb.com/title/tt0113703/) |
| `douban-1292223` | 七宗罪 | Se7en | 1995 | [tt0114369](https://www.imdb.com/title/tt0114369/) |
| `douban-1292224` | 飞越疯人院 | One Flew Over the Cuckoo's Nest | 1975 | [tt0073486](https://www.imdb.com/title/tt0073486/) |
| `douban-1292226` | 2001太空漫游 | 2001: A Space Odyssey | 1968 | [tt0062622](https://www.imdb.com/title/tt0062622/) |
| `douban-1292262` | 美国往事 | Once Upon a Time in America | 1984 | [tt0087843](https://www.imdb.com/title/tt0087843/) |
| `douban-1292274` | 幸福终点站 | The Terminal | 2004 | [tt0362227](https://www.imdb.com/title/tt0362227/) |
| `douban-1292287` | 新龙门客栈 | 新龍門客棧 | 1992 | [tt0105859](https://www.imdb.com/title/tt0105859/) |
| `douban-1292328` | 东邪西毒 | 東邪西毒 | 1994 | [tt0109688](https://www.imdb.com/title/tt0109688/) |
| `douban-1292329` | 牯岭街少年杀人事件 | 牯嶺街少年殺人事件 | 1991 | [tt0101985](https://www.imdb.com/title/tt0101985/) |
| `douban-1292337` | 无人知晓 | 誰も知らない | 2004 | [tt0408664](https://www.imdb.com/title/tt0408664/) |
| `douban-1292343` | 蝴蝶效应 | The Butterfly Effect | 2004 | [tt0289879](https://www.imdb.com/title/tt0289879/) |
| `douban-1292365` | 活着 | To Live | 1994 | [tt0110081](https://www.imdb.com/title/tt0110081/) |
| `douban-1292370` | 剪刀手爱德华 | Edward Scissorhands | 1990 | [tt0099487](https://www.imdb.com/title/tt0099487/) |
| `douban-1292401` | 真爱至上 | Love Actually | 2003 | [tt0314331](https://www.imdb.com/title/tt0314331/) |
| `douban-1292402` | 西西里的美丽传说 | Malèna | 2000 | [tt0213847](https://www.imdb.com/title/tt0213847/) |
| `douban-1292434` | 一一 | 一一 | 2000 | [tt0244316](https://www.imdb.com/title/tt0244316/) |
| `douban-1292656` | 心灵捕手 | Good Will Hunting | 1997 | [tt0119217](https://www.imdb.com/title/tt0119217/) |
| `douban-1292679` | 春光乍泄 | 春光乍洩 | 1997 | [tt0118845](https://www.imdb.com/title/tt0118845/) |
| `douban-1292722` | 泰坦尼克号 | Titanic | 1997 | [tt0120338](https://www.imdb.com/title/tt0120338/) |
| `douban-1292849` | 拯救大兵瑞恩 | Saving Private Ryan | 1998 | [tt0120815](https://www.imdb.com/title/tt0120815/) |
| `douban-1293172` | 末代皇帝 | The Last Emperor | 1987 | [tt0093389](https://www.imdb.com/title/tt0093389/) |
| `douban-1293181` | 惊魂记 | Psycho | 1960 | [tt0054215](https://www.imdb.com/title/tt0054215/) |
| `douban-1293182` | 十二怒汉 | 12 Angry Men | 1957 | [tt0050083](https://www.imdb.com/title/tt0050083/) |
| `douban-1293323` | 大红灯笼高高挂 | 大紅燈籠高高掛 | 1991 | [tt0101640](https://www.imdb.com/title/tt0101640/) |
| `douban-1293350` | 两杆大烟枪 | Lock, Stock and Two Smoking Barrels | 1998 | [tt0120735](https://www.imdb.com/title/tt0120735/) |
| `douban-1293359` | 菊次郎的夏天 | 菊次郎の夏 | 1999 | [tt0199683](https://www.imdb.com/title/tt0199683/) |
| `douban-1293460` | 雨中曲 | Singin' in the Rain | 1952 | [tt0045152](https://www.imdb.com/title/tt0045152/) |
| `douban-1293544` | 沉默的羔羊 | The Silence of the Lambs | 1991 | [tt0102926](https://www.imdb.com/title/tt0102926/) |
| `douban-1293839` | 罗马假日 | Roman Holiday | 1953 | [tt0046250](https://www.imdb.com/title/tt0046250/) |
| `douban-1293908` | 城市之光 | City Lights | 1931 | [tt0021749](https://www.imdb.com/title/tt0021749/) |
| `douban-1293964` | 魂断蓝桥 | Waterloo Bridge | 1940 | [tt0033238](https://www.imdb.com/title/tt0033238/) |
| `douban-1294240` | 教父3 | The Godfather Part III | 1990 | [tt0099674](https://www.imdb.com/title/tt0099674/) |
| `douban-1294371` | 摩登时代 | Modern Times | 1936 | [tt0027977](https://www.imdb.com/title/tt0027977/) |
| `douban-1294408` | 音乐之声 | The Sound of Music | 1965 | [tt0059742](https://www.imdb.com/title/tt0059742/) |
| `douban-1294639` | 勇敢的心 | Braveheart | 1995 | [tt0112573](https://www.imdb.com/title/tt0112573/) |
| `douban-1295038` | 哈利·波特与魔法石 | Harry Potter and the Philosopher's Stone / Harry Potter and the Sorcerer's Stone | 2001 | [tt0241527](https://www.imdb.com/title/tt0241527/) |
| `douban-1295399` | 七武士 | 七人の侍 | 1954 | [tt0047478](https://www.imdb.com/title/tt0047478/) |
| `douban-1295409` | 纵横四海 | 縱橫四海 | 1991 | [tt0101020](https://www.imdb.com/title/tt0101020/) |
| `douban-1296141` | 控方证人 | Witness for the Prosecution | 1957 | [tt0051201](https://www.imdb.com/title/tt0051201/) |
| `douban-1296339` | 爱在黎明破晓前 | Before Sunrise | 1995 | [tt0112471](https://www.imdb.com/title/tt0112471/) |
| `douban-1296736` | 钢琴家 | The Pianist | 2002 | [tt0253474](https://www.imdb.com/title/tt0253474/) |
| `douban-1296909` | 虎口脱险 | La Grande Vadrouille | 1966 | [tt0060474](https://www.imdb.com/title/tt0060474/) |
| `douban-1296996` | 哈利·波特与密室 | Harry Potter and the Chamber of Secrets | 2002 | [tt0295297](https://www.imdb.com/title/tt0295297/) |
| `douban-1297052` | 侧耳倾听 | 耳をすませば | 1995 | [tt0113824](https://www.imdb.com/title/tt0113824/) |
| `douban-1297192` | 致命ID | Identity | 2003 | [tt0309698](https://www.imdb.com/title/tt0309698/) |
| `douban-1297359` | 幽灵公主 | もののけ姫 | 1997 | [tt0119698](https://www.imdb.com/title/tt0119698/) |
| `douban-1297447` | 倩女幽魂 | 倩女幽魂 | 1987 | [tt0093978](https://www.imdb.com/title/tt0093978/) |
| `douban-1297518` | 九品芝麻官 | 九品芝麻官之白面包青天 | 1994 | [tt0110201](https://www.imdb.com/title/tt0110201/) |
| `douban-1297574` | 英雄本色 | 英雄本色 | 1986 | [tt0092263](https://www.imdb.com/title/tt0092263/) |
| `douban-1297630` | 第六感 | The Sixth Sense | 1999 | [tt0167404](https://www.imdb.com/title/tt0167404/) |
| `douban-1297880` | 芙蓉镇 | 芙蓉镇 | 1987 | [tt0087301](https://www.imdb.com/title/tt0087301/) |
| `douban-1298070` | 加勒比海盗 | Pirates of the Caribbean: The Curse of the Black Pearl | 2003 | [tt0325980](https://www.imdb.com/title/tt0325980/) |
| `douban-1298624` | 闻香识女人 | Scent of a Woman | 1992 | [tt0105323](https://www.imdb.com/title/tt0105323/) |
| `douban-1299131` | 教父2 | The Godfather: Part II | 1974 | [tt0071562](https://www.imdb.com/title/tt0071562/) |
| `douban-1299398` | 大话西游之月光宝盒 | 西遊記第壹佰零壹回之月光寶盒 | 1995 | [tt0112778](https://www.imdb.com/title/tt0112778/) |
| `douban-1300117` | 千钧一发 | Gattaca | 1997 | [tt0119177](https://www.imdb.com/title/tt0119177/) |
| `douban-1300267` | 乱世佳人 | Gone with the Wind | 1939 | [tt0031381](https://www.imdb.com/title/tt0031381/) |
| `douban-1300299` | 杀人回忆 | 살인의 추억 | 2003 | [tt0353969](https://www.imdb.com/title/tt0353969/) |
| `douban-1300374` | 绿里奇迹 | The Green Mile | 1999 | [tt0120689](https://www.imdb.com/title/tt0120689/) |
| `douban-1300992` | 完美的世界 | A Perfect World | 1993 | [tt0107808](https://www.imdb.com/title/tt0107808/) |
| `douban-1301753` | 狮子王 | The Lion King | 1994 | [tt0110357](https://www.imdb.com/title/tt0110357/) |
| `douban-1302425` | 喜剧之王 | 喜劇之王 | 1999 | [tt0188766](https://www.imdb.com/title/tt0188766/) |
| `douban-1302467` | 黑客帝国3：矩阵革命 | The Matrix Revolutions | 2003 | [tt0242653](https://www.imdb.com/title/tt0242653/) |
| `douban-1302827` | 人工智能 | A.I. Artificial Intelligence | 2001 | [tt0212720](https://www.imdb.com/title/tt0212720/) |
| `douban-1303021` | 小鞋子 | بچه‌های آسمان | 1997 | [tt0118849](https://www.imdb.com/title/tt0118849/) |
| `douban-1303037` | 喜宴 | 囍宴 | 1993 | [tt0107156](https://www.imdb.com/title/tt0107156/) |
| `douban-1303394` | 青蛇 | 青蛇 | 1993 | [tt0106559](https://www.imdb.com/title/tt0106559/) |
| `douban-1304102` | 谍影重重 | The Bourne Identity | 2002 | [tt0258463](https://www.imdb.com/title/tt0258463/) |
| `douban-1304141` | 黑客帝国2：重装上阵 | The Matrix Reloaded | 2003 | [tt0234215](https://www.imdb.com/title/tt0234215/) |
| `douban-1304447` | 记忆碎片 | Memento | 2000 | [tt0209144](https://www.imdb.com/title/tt0209144/) |
| `douban-1305164` | 甜蜜蜜 | 甜蜜蜜 | 1996 | [tt0117905](https://www.imdb.com/title/tt0117905/) |
| `douban-1305487` | 猫鼠游戏 | Catch Me If You Can | 2002 | [tt0264464](https://www.imdb.com/title/tt0264464/) |
| `douban-1306029` | 美丽心灵 | A Beautiful Mind | 2001 | [tt0268978](https://www.imdb.com/title/tt0268978/) |
| `douban-1306249` | 唐伯虎点秋香 | 唐伯虎點秋香 | 1993 | [tt0108289](https://www.imdb.com/title/tt0108289/) |
| `douban-1306861` | 我是山姆 | I Am Sam | 2001 | [tt0277027](https://www.imdb.com/title/tt0277027/) |
| `douban-1307106` | 无间道2 | 無間道II | 2003 | [tt0369060](https://www.imdb.com/title/tt0369060/) |
| `douban-1307315` | 哪吒闹海 | 哪吒闹海 | 1979 | [tt0354770](https://www.imdb.com/title/tt0354770/) |
| `douban-1307394` | 千年女优 | 千年女優 | 2001 | [tt0291350](https://www.imdb.com/title/tt0291350/) |
| `douban-1307811` | 魔女宅急便 | 魔女の宅急便 | 1989 | [tt0097814](https://www.imdb.com/title/tt0097814/) |
| `douban-1307856` | 背靠背，脸对脸 | 背靠背，脸对脸 | 1994 | [tt0109235](https://www.imdb.com/title/tt0109235/) |
| `douban-1307914` | 无间道 | Infernal Affairs | 2002 | [tt0338564](https://www.imdb.com/title/tt0338564/) |
| `douban-1308767` | 谍影重重2 | The Bourne Supremacy | 2004 | [tt0372183](https://www.imdb.com/title/tt0372183/) |
| `douban-1308807` | 哈尔的移动城堡 | Howl's Moving Castle | 2004 | [tt0347149](https://www.imdb.com/title/tt0347149/) |
| `douban-1308857` | 可可西里 | 可可西里 | 2004 | [tt0386651](https://www.imdb.com/title/tt0386651/) |
| `douban-1309055` | 哈利·波特与火焰杯 | Harry Potter and the Goblet of Fire | 2005 | [tt0330373](https://www.imdb.com/title/tt0330373/) |
| `douban-1309163` | 恋恋笔记本 | The Notebook | 2004 | [tt0332280](https://www.imdb.com/title/tt0332280/) |
| `douban-1310177` | 东京教父 | 東京ゴッドファーザーズ | 2003 | [tt0388473](https://www.imdb.com/title/tt0388473/) |
| `douban-1316510` | 射雕英雄传之东成西就 | 射鵰英雄傳之東成西就 | 1993 | [tt0108074](https://www.imdb.com/title/tt0108074/) |
| `douban-1395091` | 未麻的部屋 | パーフェクトブルー | 1997 | [tt0156887](https://www.imdb.com/title/tt0156887/) |
| `douban-1417598` | 电锯惊魂 | Saw | 2004 | [tt0387564](https://www.imdb.com/title/tt0387564/) |
| `douban-1418019` | 大闹天宫 | 大闹天宫 | 1961 | [tt0059855](https://www.imdb.com/title/tt0059855/) |
| `douban-1418200` | 傲慢与偏见 | Pride & Prejudice | 2005 | [tt0414387](https://www.imdb.com/title/tt0414387/) |
| `douban-1418834` | 断背山 | Brokeback Mountain | 2005 | [tt0388795](https://www.imdb.com/title/tt0388795/) |
| `douban-1419936` | 战争之王 | Lord of War | 2005 | [tt0399295](https://www.imdb.com/title/tt0399295/) |
| `douban-1422283` | 高山下的花环 | 高山下的花环 | 1984 | [tt0090340](https://www.imdb.com/title/tt0090340/) |
| `douban-1428175` | 血钻 | Blood Diamond | 2006 | [tt0450259](https://www.imdb.com/title/tt0450259/) |
| `douban-1428581` | 天书奇谭 | 天书奇谭 | 1983 | [tt6035092](https://www.imdb.com/title/tt6035092/) |
| `douban-1438652` | 无耻混蛋 | Inglourious Basterds | 2009 | [tt0361748](https://www.imdb.com/title/tt0361748/) |
| `douban-1457217` | 哈利·波特与凤凰社 | Harry Potter and the Order of the Phoenix | 2007 | [tt0373889](https://www.imdb.com/title/tt0373889/) |
| `douban-1461403` | 茶馆 | 茶馆 | 1982 | [tt1395030](https://www.imdb.com/title/tt1395030/) |
| `douban-1485260` | 本杰明·巴顿奇事 | The Curious Case of Benjamin Button | 2008 | [tt0421715](https://www.imdb.com/title/tt0421715/) |
| `douban-1578507` | 谍影重重3 | The Bourne Ultimatum | 2007 | [tt0440963](https://www.imdb.com/title/tt0440963/) |
| `douban-1652587` | 阿凡达 | Avatar | 2009 | [tt0499549](https://www.imdb.com/title/tt0499549/) |
| `douban-1780330` | 致命魔术 | The Prestige | 2006 | [tt0482571](https://www.imdb.com/title/tt0482571/) |
| `douban-1787291` | 被嫌弃的松子的一生 | 嫌われ松子の一生 | 2006 | [tt0768120](https://www.imdb.com/title/tt0768120/) |
| `douban-1793929` | 达拉斯买家俱乐部 | Dallas Buyers Club | 2013 | [tt0790636](https://www.imdb.com/title/tt0790636/) |
| `douban-1828115` | 色，戒 | 色，戒 | 2007 | [tt0808357](https://www.imdb.com/title/tt0808357/) |
| `douban-1849031` | 当幸福来敲门 | The Pursuit of Happyness | 2006 | [tt0454921](https://www.imdb.com/title/tt0454921/) |
| `douban-1858711` | 玩具总动员3 | Toy Story 3 | 2010 | [tt0435761](https://www.imdb.com/title/tt0435761/) |
| `douban-1862151` | 疯狂的石头 | 疯狂的石头 | 2006 | [tt0843270](https://www.imdb.com/title/tt0843270/) |
| `douban-1865703` | 红辣椒 | パプリカ | 2006 | [tt0851578](https://www.imdb.com/title/tt0851578/) |
| `douban-1867345` | 遗愿清单 | The Bucket List | 2007 | [tt0825232](https://www.imdb.com/title/tt0825232/) |
| `douban-1900841` | 窃听风暴 | Das Leben der Anderen | 2006 | [tt0405094](https://www.imdb.com/title/tt0405094/) |
| `douban-1907966` | 疯狂原始人 | The Croods | 2013 | [tt0481499](https://www.imdb.com/title/tt0481499/) |
| `douban-1929463` | 少年派的奇幻漂流 | Life of Pi | 2012 | [tt0454876](https://www.imdb.com/title/tt0454876/) |
| `douban-1959195` | 忠犬八公物语 | ハチ公物語 | 1987 | [tt0093132](https://www.imdb.com/title/tt0093132/) |
| `douban-1959877` | 崖上的波妞 | 崖の上のポニョ | 2008 | [tt0876563](https://www.imdb.com/title/tt0876563/) |
| `douban-1978709` | 黑天鹅 | Black Swan | 2010 | [tt0947798](https://www.imdb.com/title/tt0947798/) |
| `douban-20495023` | 寻梦环游记 | Coco | 2017 | [tt2380307](https://www.imdb.com/title/tt2380307/) |
| `douban-2051007` | 哈利·波特与死亡圣器(上) | Harry Potter and the Deathly Hallows: Part 1 | 2010 | [tt0926084](https://www.imdb.com/title/tt0926084/) |
| `douban-2129039` | 飞屋环游记 | Up | 2009 | [tt1049413](https://www.imdb.com/title/tt1049413/) |
| `douban-2131459` | 机器人总动员 | WALL·E | 2008 | [tt0910970](https://www.imdb.com/title/tt0910970/) |
| `douban-21318488` | 消失的爱人 | Gone Girl | 2014 | [tt2267998](https://www.imdb.com/title/tt2267998/) |
| `douban-2133323` | 白日梦想家 | The Secret Life of Walter Mitty | 2013 | [tt0359950](https://www.imdb.com/title/tt0359950/) |
| `douban-21360417` | 恐怖直播 | 더 테러 라이브 | 2013 | [tt2990738](https://www.imdb.com/title/tt2990738/) |
| `douban-2149806` | 入殓师 | おくりびと | 2008 | [tt1069238](https://www.imdb.com/title/tt1069238/) |
| `douban-21937445` | 辩护人 | 변호인 | 2013 | [tt3404140](https://www.imdb.com/title/tt3404140/) |
| `douban-21937452` | 素媛 | 소원 (Hope) | 2013 | [tt3153634](https://www.imdb.com/title/tt3153634/) |
| `douban-2209573` | 贫民窟的百万富翁 | Slumdog Millionaire | 2008 | [tt1010048](https://www.imdb.com/title/tt1010048/) |
| `douban-2222996` | 步履不停 | 歩いても 歩いても | 2008 | [tt1087578](https://www.imdb.com/title/tt1087578/) |
| `douban-2334904` | 禁闭岛 | Shutter Island | 2010 | [tt1130884](https://www.imdb.com/title/tt1130884/) |
| `douban-2353023` | 驯龙高手 | How to Train Your Dragon | 2010 | [tt0892769](https://www.imdb.com/title/tt0892769/) |
| `douban-24733428` | 心灵奇旅 | Soul | 2020 | [tt2948372](https://www.imdb.com/title/tt2948372/) |
| `douban-24750126` | 荒蛮故事 | Relatos salvajes | 2014 | [tt3011894](https://www.imdb.com/title/tt3011894/) |
| `douban-25662329` | 疯狂动物城 | Zootopia | 2016 | [tt2948356](https://www.imdb.com/title/tt2948356/) |
| `douban-25773932` | 爆裂鼓手 | Whiplash | 2014 | [tt2582802](https://www.imdb.com/title/tt2582802/) |
| `douban-25807345` | 彗星来的那一夜 | Coherence | 2013 | [tt2866360](https://www.imdb.com/title/tt2866360/) |
| `douban-25814705` | 小森林 夏秋篇 | リトル・フォレスト 夏編・秋編 | 2014 | [tt3474600](https://www.imdb.com/title/tt3474600/) |
| `douban-25814707` | 小森林 冬春篇 | リトル・フォレスト 冬編・春編 | 2015 | [tt3474602](https://www.imdb.com/title/tt3474602/) |
| `douban-25864085` | 火星救援 | The Martian | 2015 | [tt3659388](https://www.imdb.com/title/tt3659388/) |
| `douban-25895901` | 海街日记 | 海街diary | 2015 | [tt3756788](https://www.imdb.com/title/tt3756788/) |
| `douban-25917973` | 心迷宫 | 心迷宫 | 2014 | [tt4078856](https://www.imdb.com/title/tt4078856/) |
| `douban-25934014` | 爱乐之城 | La La Land | 2016 | [tt3783958](https://www.imdb.com/title/tt3783958/) |
| `douban-25958717` | 海蒂和爷爷 | Heidi | 2015 | [tt3700392](https://www.imdb.com/title/tt3700392/) |
| `douban-25977027` | 小姐 | 아가씨 | 2016 | [tt4016934](https://www.imdb.com/title/tt4016934/) |
| `douban-25980443` | 海边的曼彻斯特 | Manchester by the Sea | 2016 | [tt4034228](https://www.imdb.com/title/tt4034228/) |
| `douban-25986180` | 釜山行 | 부산행 | 2016 | [tt5700672](https://www.imdb.com/title/tt5700672/) |
| `douban-26325320` | 血战钢锯岭 | Hacksaw Ridge | 2016 | [tt2119532](https://www.imdb.com/title/tt2119532/) |
| `douban-26374197` | 蜘蛛侠：平行宇宙 | Spider-Man: Into the Spider-Verse | 2018 | [tt4633694](https://www.imdb.com/title/tt4633694/) |
| `douban-26387939` | 摔跤吧！爸爸 | Dangal | 2016 | [tt5074352](https://www.imdb.com/title/tt5074352/) |
| `douban-26580232` | 看不见的客人 | Contratiempo | 2016 | [tt4857264](https://www.imdb.com/title/tt4857264/) |
| `douban-26611804` | 三块广告牌 | Three Billboards Outside Ebbing, Missouri | 2017 | [tt5027774](https://www.imdb.com/title/tt5027774/) |
| `douban-26615208` | 隐藏人物 | Hidden Figures | 2016 | [tt4846340](https://www.imdb.com/title/tt4846340/) |
| `douban-26628357` | 一个叫欧维的男人决定去死 | En man som heter Ove | 2015 | [tt4080728](https://www.imdb.com/title/tt4080728/) |
| `douban-26683290` | 你的名字。 | 君の名は。 | 2016 | [tt5311514](https://www.imdb.com/title/tt5311514/) |
| `douban-26752088` | 我不是药神 | 我不是药神 | 2018 | [tt7362036](https://www.imdb.com/title/tt7362036/) |
| `douban-26787574` | 奇迹男孩 | Wonder | 2017 | [tt2543472](https://www.imdb.com/title/tt2543472/) |
| `douban-26799731` | 请以你的名字呼唤我 | Call Me by Your Name | 2017 | [tt5726616](https://www.imdb.com/title/tt5726616/) |
| `douban-27010768` | 寄生虫 | 기생충 | 2019 | [tt6751668](https://www.imdb.com/title/tt6751668/) |
| `douban-27059130` | 大佛普拉斯 | 大佛普拉斯 | 2017 | [tt7010412](https://www.imdb.com/title/tt7010412/) |
| `douban-27060077` | 绿皮书 | Green Book | 2018 | [tt6966692](https://www.imdb.com/title/tt6966692/) |
| `douban-27113517` | 血观音 | 血觀音 | 2017 | [tt7479784](https://www.imdb.com/title/tt7479784/) |
| `douban-27119724` | 小丑 | Joker | 2019 | [tt7286456](https://www.imdb.com/title/tt7286456/) |
| `douban-27622447` | 小偷家族 | 万引き家族 | 2018 | [tt8075192](https://www.imdb.com/title/tt8075192/) |
| `douban-3008247` | 穿条纹睡衣的男孩 | The Boy in the Striped Pyjamas | 2008 | [tt0914798](https://www.imdb.com/title/tt0914798/) |
| `douban-3011051` | 恐怖游轮 | Triangle | 2009 | [tt1187064](https://www.imdb.com/title/tt1187064/) |
| `douban-3011091` | 忠犬八公的故事 | Hachi: A Dog's Tale | 2009 | [tt1028532](https://www.imdb.com/title/tt1028532/) |
| `douban-3011235` | 哈利·波特与死亡圣器(下) | Harry Potter and the Deathly Hallows: Part 2 | 2011 | [tt1201607](https://www.imdb.com/title/tt1201607/) |
| `douban-30170448` | 何以为家 | كفرناحوم | 2018 | [tt8267604](https://www.imdb.com/title/tt8267604/) |
| `douban-3072124` | 玛丽和麦克斯 | Mary and Max | 2009 | [tt0978762](https://www.imdb.com/title/tt0978762/) |
| `douban-3075287` | 源代码 | Source Code | 2011 | [tt0945513](https://www.imdb.com/title/tt0945513/) |
| `douban-3287562` | 神偷奶爸 | Despicable Me | 2010 | [tt1323594](https://www.imdb.com/title/tt1323594/) |
| `douban-3319755` | 怦然心动 | Flipped | 2010 | [tt0817177](https://www.imdb.com/title/tt0817177/) |
| `douban-3395373` | 蝙蝠侠：黑暗骑士崛起 | The Dark Knight Rises | 2012 | [tt1345836](https://www.imdb.com/title/tt1345836/) |
| `douban-3442220` | 海豚湾 | The Cove | 2009 | [tt1313104](https://www.imdb.com/title/tt1313104/) |
| `douban-34874432` | 花束般的恋爱 | 花束みたいな恋をした | 2021 | [tt11219254](https://www.imdb.com/title/tt11219254/) |
| `douban-35426925` | 机器人之梦 | Robot Dreams | 2023 | [tt13429870](https://www.imdb.com/title/tt13429870/) |
| `douban-3592854` | 疯狂的麦克斯4：狂暴之路 | Mad Max: Fury Road | 2015 | [tt1392190](https://www.imdb.com/title/tt1392190/) |
| `douban-36445098` | 还有明天 | C’è ancora domani | 2023 | [tt21800162](https://www.imdb.com/title/tt21800162/) |
| `douban-3742360` | 让子弹飞 | Rang Zi Dan Fei | 2010 | [tt1533117](https://www.imdb.com/title/tt1533117/) |
| `douban-3792799` | 岁月神偷 | 歲月神偷 | 2010 | [tt1602572](https://www.imdb.com/title/tt1602572/) |
| `douban-3793023` | 三傻大闹宝莱坞 | 3 Idiots | 2009 | [tt1187043](https://www.imdb.com/title/tt1187043/) |
| `douban-4202302` | 借东西的小人阿莉埃蒂 | 借りぐらしのアリエッティ | 2010 | [tt1568921](https://www.imdb.com/title/tt1568921/) |
| `douban-4202982` | 冰雪奇缘 | Frozen | 2013 | [tt2294629](https://www.imdb.com/title/tt2294629/) |
| `douban-4268598` | 告白 | 告白 | 2010 | [tt1590089](https://www.imdb.com/title/tt1590089/) |
| `douban-4739952` | 初恋这件小事 | สิ่งเล็กเล็กที่เรียกว่า...รัก | 2010 | [tt1859438](https://www.imdb.com/title/tt1859438/) |
| `douban-4848115` | 你看起来好像很好吃 | おまえうまそうだな | 2010 | [tt1734113](https://www.imdb.com/title/tt1734113/) |
| `douban-4917726` | 阳光姐妹淘 | 써니 | 2011 | [tt1937339](https://www.imdb.com/title/tt1937339/) |
| `douban-4920389` | 头号玩家 | Ready Player One | 2018 | [tt1677720](https://www.imdb.com/title/tt1677720/) |
| `douban-5300054` | 波西米亚狂想曲 | Bohemian Rhapsody | 2018 | [tt1727824](https://www.imdb.com/title/tt1727824/) |
| `douban-5322596` | 超脱 | Detachment | 2011 | [tt1683526](https://www.imdb.com/title/tt1683526/) |
| `douban-5912992` | 熔炉 | 도가니 / Silenced | 2011 | [tt2070649](https://www.imdb.com/title/tt2070649/) |
| `douban-5989818` | 萤火之森 | 蛍火の杜へ | 2011 | [tt2061702](https://www.imdb.com/title/tt2061702/) |
| `douban-6307447` | 被解救的姜戈 | Django Unchained | 2012 | [tt1853728](https://www.imdb.com/title/tt1853728/) |
| `douban-6534248` | 无敌破坏王 | Wreck-It Ralph | 2012 | [tt1772341](https://www.imdb.com/title/tt1772341/) |
| `douban-6786002` | 触不可及 | Intouchables | 2011 | [tt1675434](https://www.imdb.com/title/tt1675434/) |
| `douban-6985810` | 狩猎 | Jagten | 2012 | [tt2106476](https://www.imdb.com/title/tt2106476/) |

</details>

## 5. 片库引文补句评估

本轮对 Steven 指定的 38 部片库电影逐一读取 IMSDb URL。38 个指定 URL 均返回可读 screenplay 正文，其中 37 部片目身份核对通过并各落库 2 条短句，共新增 74 条。`douban-1292224`（《飞越疯人院》）的指定 URL 返回 177,198 字节、`<pre>` 正文约 161,764 字符，补入 2 条。`douban-4202982` 的同名 Frozen 页面经片目身份核对属于 2010 年恐怖片，已删除其 2 条错误来源引文，不将其计入本批。片库 240 部当前分布为 **203 部各 1 句、37 部各 3 句、0 部达到 5 句**，全部仍至少有 1 句。按每部 5 句计算，尚缺 **886 条**。

所有新增句都逐字出现在对应 IMSDb 页面，并按页面角色块记录 `speaker`。剧本没有绑定用户指定的发行片源或字幕版本，因此只写 `source`，不填写 timestamp。

### 本批逐部落库清单

| douban id | IMDb tt id | IMSDb screenplay | 新增句数 | 片目身份核对 |
| --- | --- | --- | ---: | --- |
| `douban-1291545` | `tt0319061` | <https://imsdb.com/scripts/Big-Fish.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1291548` | `tt0097165` | <https://imsdb.com/scripts/Dead-Poets-Society.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1291822` | `tt0395169` | <https://imsdb.com/scripts/Hotel-Rwanda.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1291832` | `tt0110912` | <https://imsdb.com/scripts/Pulp-Fiction.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292223` | `tt0114369` | <https://imsdb.com/scripts/Se7en.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292224` | `tt0073486` | <https://imsdb.com/scripts/One-Flew-Over-the-Cuckoo's-Nest.html> | 2 | 通过：标题含 One Flew Over The Cuckoo's Nest，含 McMurphy / Big Nurse 角色 |
| `douban-1292226` | `tt0062622` | <https://imsdb.com/scripts/2001-A-Space-Odyssey.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292370` | `tt0099487` | <https://imsdb.com/scripts/Edward-Scissorhands.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292656` | `tt0119217` | <https://imsdb.com/scripts/Good-Will-Hunting.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292722` | `tt0120338` | <https://imsdb.com/scripts/Titanic.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1292849` | `tt0120815` | <https://imsdb.com/scripts/Saving-Private-Ryan.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1293181` | `tt0054215` | <https://imsdb.com/scripts/Psycho.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1293350` | `tt0120735` | <https://imsdb.com/scripts/Lock,-Stock-and-Two-Smoking-Barrels.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1294639` | `tt0112573` | <https://imsdb.com/scripts/Braveheart.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1300117` | `tt0119177` | <https://imsdb.com/scripts/Gattaca.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1304447` | `tt0209144` | <https://imsdb.com/scripts/Memento.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1305487` | `tt0264464` | <https://imsdb.com/scripts/Catch-Me-If-You-Can.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1306861` | `tt0277027` | <https://imsdb.com/scripts/I-am-Sam.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1417598` | `tt0387564` | <https://imsdb.com/scripts/Saw.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1418200` | `tt0414387` | <https://imsdb.com/scripts/Pride-and-Prejudice.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1419936` | `tt0399295` | <https://imsdb.com/scripts/Lord-of-War.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1438652` | `tt0361748` | <https://imsdb.com/scripts/Inglourious-Basterds.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1652587` | `tt0499549` | <https://imsdb.com/scripts/Avatar.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1793929` | `tt0790636` | <https://imsdb.com/scripts/Dallas-Buyers-Club.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1929463` | `tt0454876` | <https://imsdb.com/scripts/Life-of-Pi.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-1978709` | `tt0947798` | <https://imsdb.com/scripts/Black-Swan.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-20495023` | `tt2380307` | <https://imsdb.com/scripts/Coco.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-2129039` | `tt1049413` | <https://imsdb.com/scripts/Up.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-2131459` | `tt0910970` | <https://imsdb.com/scripts/Wall-E.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-2209573` | `tt1010048` | <https://imsdb.com/scripts/Slumdog-Millionaire.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-2353023` | `tt0892769` | <https://imsdb.com/scripts/How-to-Train-Your-Dragon.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-25662329` | `tt2948356` | <https://imsdb.com/scripts/Zootopia.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-25773932` | `tt2582802` | <https://imsdb.com/scripts/Whiplash.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-25934014` | `tt3783958` | <https://imsdb.com/scripts/La-La-Land.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-27119724` | `tt7286456` | <https://imsdb.com/scripts/Joker.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-3075287` | `tt0945513` | <https://imsdb.com/scripts/Source-Code.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |
| `douban-4202982` | `tt2294629` | <https://imsdb.com/scripts/Frozen.html> | 0 | 失败：IMSDb Frozen 页面是 2010 年恐怖片（Parker/Dan），不是 2013 年迪士尼动画 |
| `douban-6307447` | `tt1853728` | <https://imsdb.com/scripts/Django-Unchained.html> | 2 | 通过：IMDb tt 片名/年份与剧本角色块一致 |

- **来源身份记录**：`douban-4202982` / `tt2294629` 的同名 IMSDb 页面是 2010 年恐怖片，角色为 Parker/Dan，与 2013 年迪士尼《冰雪奇缘》不符，因此删除 2 条，不补猜测台词。`douban-1292224` 已重新抓取成功并补入 2 条。
- **来源边界**：本批只使用 IMSDb screenplay 正文，不把 IMDb、豆瓣搜索结果、社交平台帖子或未经剧本核验的台词站内容当作片中引文。
- **后续缺口**：片库剩余 886 条目标缺句仍需更多公开剧本、合法字幕或指定发行片源；当前批次已先落库可直接逐字核实的结果。

## 6. 追加调研结果（2026-12-27）

### 书籍版本与公开原文

- `1587`：豆瓣读书搜索确认多个中文版本。可复核版本包括中华书局 2006-08，ISBN `9787101052039`，以及中华书局 2014-07，ISBN `9787101101621`。页面列出黄仁宇为作者，但本轮没有找到可合法公开读取的该版本正文，未追加 3 条猜测书摘。
- `deep-work`：豆瓣读书确认江西人民出版社 2017-07，译者宋伟，ISBN `9787210093213`，296 页。Internet Archive 的公开 OCR 文本 `deep-work-by-carl-newport` 可逐字检索，本轮新增 2 条英文原文，均标明 Introduction 和公开文本 URL。
- `island-bookstore`：豆瓣读书确认江苏凤凰文艺出版社 2015-05-01，译者孙仲旭 / 李玉瑶，ISBN `9787539971810`，271 页。Internet Archive 的公开 OCR 文本 `the-storied-life-of-a.-j.-fikry` 可逐字检索，本轮新增 1 条英文原文并保留公开文本 URL。
- `tokio-2026`：豆瓣读书确认南海出版公司 2010-01，译者徐建雄，ISBN `9787544245852`，296 页，另有 2015 精装版 ISBN `9787544277723`。本轮找到版本元数据，但没有找到合法公开的完整正文或能逐字核对现有中文候选的章节文本，因此未追加 3 条。

### 既有电影补句调研

已核实 IMSDb 索引和 canonical script URL。`breaking-bad` 使用 Scriptslug 的 1x01 “Pilot” screenplay，新增 2 条。`cinema-paradiso` 使用 IMSDb shooting script，新增 2 条。`interstellar`、`schindlers-list` 使用 IMSDb screenplay，分别新增 2 条。`the-dark-knight` 使用 Scriptslug final screenplay，新增 2 条。上述 5 部电影共新增 10 条。`leon-the-professional` 在 IMSDb、Scriptslug、SimplyScripts 和 DailyScript 未找到可用完整剧本。`lonesome-dove` 在 IMSDb、Scriptslug、DailyScript 和 Internet Archive 未找到可逐字核对的迷你剧集剧本，仍保留 2 条缺口。

### 片库剧本覆盖

对 240 部片库电影记录逐一查询 IMSDb all-scripts index。42 部命中脚本索引，其中至少 37 部解析出可读 canonical `/scripts/` 页面。本批按指定清单读取 38 个 URL，38 个返回可读正文，37 部片目身份核对通过并落库 74 条；其中《飞越疯人院》在重试后补入 2 条，Frozen 同名错片的 2 条已删除。

## 7. SearXNG 与 OpenCLI 记录

按任务要求尝试了来源发现工具，但没有把其结果当作生产证据：

- 本地常见 SearXNG 端口（8080/8888）没有运行实例；公共 `searx.be` 返回浏览器验证页，另一个公共实例 TLS 连接失败。
- OpenCLI GitHub `whoami` 成功，GitHub 仅暴露 login/whoami 读写命令；X/Twitter 搜索可用，搜索结果只用于发现《September》相关线索；Reddit 搜索在帖子 hydration 阶段被网络安全策略返回 403；没有任何社交结果进入数据字段。
- 最终落库证据仅使用：豆瓣 subject abstract、IMDb 公共数据集、IMSDb 剧本、Scriptslug screenplay PDF、Project Gutenberg 原文、Internet Archive OCR 和歌曲视频页；每类来源均在上文列出链接与核实方式。

## 8. 后续缺口与所需输入

1. 为 240 部片库电影提供片源/字幕版本，优先处理高知名度影片；每批记录影片 id、字幕文件校验值、句子、说话者、时间码。
2. 为 `1587`、`tokio-2026` 提供出版社/译者/ISBN 或固定电子版；如果需要中文版引文，再提供对应中文版信息。
3. 为 12 部既有电影剩余 5 条缺句提供可访问剧本、字幕或指定片源；`lonesome-dove` 还需要季/集信息。
4. 若希望把 IMDb 角色名翻译成中文，应提供人工确认的角色名表；本轮保持 IMDb 原文角色名以避免猜测。
