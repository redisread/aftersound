# 余响内容缺口调研（可落库草案）

> 2026-12-27 更新：本文待裁定事项已落地，裁定结果与数据清理见 [docs/decisions/2026-12-content-cleanup.md](../decisions/2026-12-content-cleanup.md)。

> 调研状态：候选引用与豆瓣条目均以“待核”优先，不把无法逐句/逐帧复核的内容伪装成已确认数据。本文是给开发落库与用户审阅的清单。

## 1. 结论与使用规则

- **电影**：12 部均列出 5 个 `quotes` 对象；现有句保留原文，缺少的 `speaker` / `timestamp` / `source` 显式标为 `待核`。新增候选共 23 条（11 部各 2 条，`cinema-paradiso` 1 条）。
- **书**：8 部均列出 5 个 `quotes` 对象；新增候选共 18 条。能确定的只写章节/页码；未能取得实际版次正文的条目标为 `待核`，不得直接写入生产数据。
- **豆瓣**：全部 141 个 id 都有 `doubanUrl` 落库说明。只有在本次检索能把作品名、作者/导演、年份与唯一条目对应时才写直链；其余用豆瓣电影/读书搜索 URL 兜底，并保留“待核”状态。
- **字段约定**：电影 `timestamp` 必须是 `HH:MM:SS`；当前没有具体片源/字幕版本的，不填猜测时间码。书用 `source`，页码只能针对实际版次。

## 2. 电影（12 部 × 5 条）

### `breaking-bad` · 绝命毒师（2008，导演：文斯·吉利根）

```yaml
id: breaking-bad
quotes:
  - text: "我说了，滚出我的领地。"
    speaker: "沃尔特·怀特"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/breaking-bad.md；字幕版次未标注，待核"
  - text: "不要犯任何错误，否则你会付出代价。"
    speaker: "古斯塔沃·弗林"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/breaking-bad.md；字幕版次未标注，待核"
  - text: "我做的这一切都是为了这个家。"
    speaker: "沃尔特·怀特"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/breaking-bad.md；字幕版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "沃尔特·怀特"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "沃尔特·怀特"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E7%BB%9D%E5%91%BD%E6%AF%92%E5%B8%88%20%E6%96%87%E6%96%AF%C2%B7%E5%90%89%E5%88%A9%E6%A0%B9%202008&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```
### `cinema-paradiso` · 天堂电影院（1988，导演：朱塞佩·托纳多雷）

```yaml
id: cinema-paradiso
quotes:
  - text: "走出去，就别回头。去追寻你的命运，全力以赴，永不回头。"
    speaker: "阿尔弗雷多"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/cinema-paradiso.md；字幕版次未标注，待核"
  - text: "失明之后，我反而看得更清楚了。"
    speaker: "阿尔弗雷多"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/cinema-paradiso.md；字幕版次未标注，待核"
  - text: "生活不像电影，生活比电影难多了。"
    speaker: "成年萨尔瓦多"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/cinema-paradiso.md；字幕版次未标注，待核"
  - text: "每个人心里都有一座天堂电影院，关门之后，银幕上的光还在。"
    speaker: "阿尔弗雷多"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/cinema-paradiso.md；字幕版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "阿尔弗雷多"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E5%A4%A9%E5%A0%82%E7%94%B5%E5%BD%B1%E9%99%A2%20%E6%9C%B1%E5%A1%9E%E4%BD%A9%C2%B7%E6%89%98%E7%BA%B3%E5%A4%9A%E9%9B%B7%201988&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```
### `fight-club` · 搏击俱乐部（1999，导演：大卫·芬奇）

```yaml
id: fight-club
quotes:
  - text: "只有失去一切，你才能自由地做任何事。"
    speaker: "泰勒·德顿"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/fight-club.md；字幕版次未标注，待核"
  - text: "我们是被历史抛弃的一代，没有目的、没有地位、没有大战争、没有大萧条。"
    speaker: "叙述者"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/fight-club.md；字幕版次未标注，待核"
  - text: "自我进步是手淫，而自我毁灭才是答案。"
    speaker: "泰勒·德顿"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/fight-club.md；字幕版次未标注，待核"
  - text: "搏击俱乐部的第一条规则是：不要谈论搏击俱乐部。"
    speaker: "泰勒·德顿"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Fight-Club.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "你不是你的工作，也不是你银行里的钱。"
    speaker: "泰勒·德顿"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Fight-Club.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E6%90%8F%E5%87%BB%E4%BF%B1%E4%B9%90%E9%83%A8%20%E5%A4%A7%E5%8D%AB%C2%B7%E8%8A%AC%E5%A5%87%201999&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `forrest-gump` · 阿甘正传（1994，导演：罗伯特·泽米吉斯）

```yaml
id: forrest-gump
quotes:
  - text: "生活就像一盒巧克力，你永远不知道下一颗是什么味道。"
    speaker: "阿甘"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/forrest-gump.md；字幕版次未标注，待核"
  - text: "妈妈说，人生就像一盒巧克力，结果往往出人意料。"
    speaker: "阿甘"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/forrest-gump.md；字幕版次未标注，待核"
  - text: "我不聪明，但我知道什么是爱。"
    speaker: "阿甘"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/forrest-gump.md；字幕版次未标注，待核"
  - text: "傻人有傻福。"
    speaker: "阿甘"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Forrest-Gump.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "奇迹每天都会发生。"
    speaker: "阿甘"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Forrest-Gump.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E9%98%BF%E7%94%98%E6%AD%A3%E4%BC%A0%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7%E6%B3%BD%E7%B1%B3%E5%90%89%E6%96%AF%201994&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `inception` · 盗梦空间（2010，导演：克里斯托弗·诺兰）

```yaml
id: inception
quotes:
  - text: "你在等火车，一辆能带你去远方的火车。"
    speaker: "柯布"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/inception.md；字幕版次未标注，待核"
  - text: "不要尝试从记忆中重建场景，要想象全新的地方。"
    speaker: "阿瑟"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/inception.md；字幕版次未标注，待核"
  - text: "一个意念就像病毒一样，具有强大的自我复制能力。"
    speaker: "柯布"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/inception.md；字幕版次未标注，待核"
  - text: "梦境中的感觉是真实的，只有醒来后才觉得奇怪。"
    speaker: "柯布"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Inception.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "我们一起做的最基本的寄生方式，就是植入一个意念。"
    speaker: "柯布"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Inception.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E7%9B%97%E6%A2%A6%E7%A9%BA%E9%97%B4%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202010&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `interstellar` · 星际穿越（2014，导演：克里斯托弗·诺兰）

```yaml
id: interstellar
quotes:
  - text: "不要温和地走进那个良夜。"
    speaker: "布兰德教授"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/interstellar.md；字幕版次未标注，待核"
  - text: "爱是唯一可以超越时间与空间的事物。"
    speaker: "布兰德博士"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/interstellar.md；字幕版次未标注，待核"
  - text: "我们曾仰望星空，思索我们在星辰中的位置。现在我们只会俯视大地，担心尘埃中的位置。"
    speaker: "库珀"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/interstellar.md；字幕版次未标注，待核"
  - text: "人类生于地球，但从未注定要死在这里。"
    speaker: "库珀"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Interstellar.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "我们是探险家，开拓者，不是看守人。"
    speaker: "库珀"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Interstellar.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E6%98%9F%E9%99%85%E7%A9%BF%E8%B6%8A%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202014&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `leon-the-professional` · 这个杀手不太冷（1994，导演：吕克·贝松）

```yaml
id: leon-the-professional
quotes:
  - text: "人生总是这么苦吗，还是只有童年如此？"
    speaker: "玛蒂尔达"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/leon-the-professional.md；字幕版次未标注，待核"
  - text: "总是如此。"
    speaker: "里昂"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/leon-the-professional.md；字幕版次未标注，待核"
  - text: "你让我尝到了生活的滋味，我想快乐。"
    speaker: "玛蒂尔达"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/leon-the-professional.md；字幕版次未标注，待核"
  - text: "没有女人，没有孩子。这是规矩。"
    speaker: "里昂"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Leon.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "我没有朋友，只有植物。"
    speaker: "里昂"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Leon.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E8%BF%99%E4%B8%AA%E6%9D%80%E6%89%8B%E4%B8%8D%E5%A4%AA%E5%86%B7%20%E5%90%95%E5%85%8B%C2%B7%E8%B4%9D%E6%9D%BE%201994&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `lonesome-dove` · 孤鸽镇（1989，导演：西蒙·温瑟）

```yaml
id: lonesome-dove
quotes:
  - text: "我们不是在赶一群牛，我们是在把家带到蒙大拿去。"
    speaker: "奥斯科·麦卡斯林"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/lonesome-dove.md；字幕版次未标注，待核"
  - text: "活了这么大岁数才知道，有些事你明知道结局，但过程值得你付出一切。"
    speaker: "伍德罗·F·卡拉汉"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/lonesome-dove.md；字幕版次未标注，待核"
  - text: "老伙计，你我都快散架了。但只要一上路，我们就是最亮的星火。"
    speaker: "奥斯科·麦卡斯林"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/lonesome-dove.md；字幕版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "奥斯科·麦卡斯林"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "伍德罗·F·卡拉汉"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E5%AD%A4%E9%B8%BD%E9%95%87%20%E8%A5%BF%E8%92%99%C2%B7%E6%B8%A9%E7%91%9F%201989&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```
### `schindlers-list` · 辛德勒的名单（1993，导演：史蒂文·斯皮尔伯格）

```yaml
id: schindlers-list
quotes:
  - text: "救一个人，就是救全世界。"
    speaker: "犹太法典"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/schindlers-list.md；字幕版次未标注，待核"
  - text: "这份名单就是生命，名单周围是广阔的深渊。"
    speaker: "辛德勒"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/schindlers-list.md；字幕版次未标注，待核"
  - text: "权力不是因为我们拥有什么，而是因为我们能给予什么。"
    speaker: "辛德勒"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/schindlers-list.md；字幕版次未标注，待核"
  - text: "我本可以做更多。"
    speaker: "奥斯卡·辛德勒"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Schindlers-List.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "权力是当我们有充分理由杀人，却选择不杀。"
    speaker: "阿蒙·哥特"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Schindlers-List.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E8%BE%9B%E5%BE%B7%E5%8B%92%E7%9A%84%E5%90%8D%E5%8D%95%20%E5%8F%B2%E8%92%82%E6%96%87%C2%B7%E6%96%AF%E7%9A%AE%E5%B0%94%E4%BC%AF%E6%A0%BC%201993&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

### `the-dark-knight` · 蝙蝠侠：黑暗骑士（2008，导演：克里斯托弗·诺兰）

```yaml
id: the-dark-knight
quotes:
  - text: "为什么这么严肃？"
    speaker: "小丑"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-dark-knight.md；字幕版次未标注，待核"
  - text: "要么作为英雄死去，要么活得够久，看到自己变成恶人。"
    speaker: "哈维·丹特"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-dark-knight.md；字幕版次未标注，待核"
  - text: "英雄不会放弃。"
    speaker: "蝙蝠侠"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-dark-knight.md；字幕版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "小丑"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "阿尔弗雷德"
    timestamp: "待核"
    source: "待核：需指定发行片源/字幕版本并逐帧核对；候选线索来自公开英文台词，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E8%9D%99%E8%9D%A0%E4%BE%A0%EF%BC%9A%E9%BB%91%E6%9A%97%E9%AA%91%E5%A3%AB%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202008&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```
### `the-godfather` · 教父（1972，导演：弗朗西斯·福特·科波拉）

```yaml
id: the-godfather
quotes:
  - text: "我会给他一个他无法拒绝的条件。"
    speaker: "维托·柯里昂"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-godfather.md；字幕版次未标注，待核"
  - text: "不照顾家人的男人，根本算不上是个男人。"
    speaker: "维托·柯里昂"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-godfather.md；字幕版次未标注，待核"
  - text: "永远不要憎恨你的敌人，那会影响你的判断。"
    speaker: "迈克尔·柯里昂"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-godfather.md；字幕版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "维托·柯里昂"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Godfather.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "维托·柯里昂"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Godfather.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E6%95%99%E7%88%B6%20%E5%BC%97%E6%9C%97%E8%A5%BF%E6%96%AF%C2%B7%E7%A6%8F%E7%89%B9%C2%B7%E7%A7%91%E6%B3%A2%E6%8B%89%201972&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```
### `the-shawshank-redemption` · 肖申克的救赎（1994，导演：弗兰克·德拉邦特）

```yaml
id: the-shawshank-redemption
quotes:
  - text: "希望是好事，也许是人间至善，而美好的事永不消逝。"
    speaker: "安迪"
    timestamp: "01:23:45"
    source: "原始数据 daily-movie/src/data/movies/the-shawshank-redemption.md；字幕版次未标注，待核"
  - text: "有些鸟儿是关不住的，它们的每一片羽毛都闪耀着自由的光辉。"
    speaker: "瑞德"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-shawshank-redemption.md；字幕版次未标注，待核"
  - text: "监狱的高墙一开始你会恨它，然后你会习惯它，最后你会离不开它。"
    speaker: "瑞德"
    timestamp: "待核"
    source: "原始数据 daily-movie/src/data/movies/the-shawshank-redemption.md；字幕版次未标注，待核"
  - text: "要么忙着活，要么忙着死。"
    speaker: "安迪·杜佛兰"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Shawshank-Redemption,-The.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
  - text: "恐惧会让你成为囚徒，希望能让你自由。"
    speaker: "安迪·杜佛兰"
    timestamp: "待核"
    source: "待核：候选线索见 IMSDb screenplay https://imsdb.com/scripts/Shawshank-Redemption,-The.html；仍需指定发行字幕版本并逐帧核对，不能直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/movie/subject_search?search_text=%E8%82%96%E7%94%B3%E5%85%8B%E7%9A%84%E6%95%91%E8%B5%8E%20%E5%BC%97%E5%85%B0%E5%85%8B%C2%B7%E5%BE%B7%E6%8B%89%E9%82%A6%E7%89%B9%201994&cat=1002"
doubanStatus: "待核；未确认唯一条目时走搜索兜底"
```

## 3. 书（8 部补到 5 条）

### `1587` · 万历十五年（1981，作者：黄仁宇）

```yaml
id: 1587
quotes:
  - text: "1587年，万历十五年，论者对中国历史的重大影响，实属偶然。"
    source: "原始数据 daily-book/src/data/books/1587.md；版次未标注，待核"
  - text: "大历史观：从技术的角度看历史，而非单纯的道德评价。"
    source: "原始数据 daily-book/src/data/books/1587.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "黄仁宇"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "黄仁宇"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "黄仁宇"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E4%B8%87%E5%8E%86%E5%8D%81%E4%BA%94%E5%B9%B4%20%E9%BB%84%E4%BB%81%E5%AE%87%201981&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `brief-history-intelligence-2026` · 智能简史（2018，作者：刘慈欣）

```yaml
id: brief-history-intelligence-2026
quotes:
  - text: "智能不是目的，而是手段；不是终点，而是起点。"
    source: "原始数据 daily-book/src/data/books/brief-history-intelligence-2026.md；版次未标注，待核"
  - text: "宇宙中最大的奇迹不是智能本身，而是智能能够理解自己的存在。"
    source: "原始数据 daily-book/src/data/books/brief-history-intelligence-2026.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "刘慈欣"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "刘慈欣"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "刘慈欣"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E6%99%BA%E8%83%BD%E7%AE%80%E5%8F%B2%20%E5%88%98%E6%85%88%E6%AC%A3%202018&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `cognitive-awakening-revisit` · 认知觉醒（2020，作者：周岭）

```yaml
id: cognitive-awakening-revisit
quotes:
  - text: "真正的觉醒源自对自我规律的理解，而非简单的意志力对抗。"
    source: "原始数据 daily-book/src/data/books/cognitive-awakening-revisit.md；版次未标注，待核"
  - text: "焦虑的根源是：想同时做很多事，又想立即看到效果。"
    source: "原始数据 daily-book/src/data/books/cognitive-awakening-revisit.md；版次未标注，待核"
  - text: "耐心不是靠坚持而是靠具有长远目光支撑的天性。"
    source: "原始数据 daily-book/src/data/books/cognitive-awakening-revisit.md；版次未标注，待核"
  - text: "越是在快速变化的时代，越需要深度学习的能力。"
    source: "原始数据 daily-book/src/data/books/cognitive-awakening-revisit.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "周岭"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E8%AE%A4%E7%9F%A5%E8%A7%89%E9%86%92%20%E5%91%A8%E5%B2%AD%202020&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `deep-work` · 深度工作（2016，作者：Cal Newport）

```yaml
id: deep-work
quotes:
  - text: "深度工作就是在无干扰的状态下专注进行职业活动，使个人的认知能力达到极限。"
    source: "原始数据 daily-book/src/data/books/deep-work.md；版次未标注，待核"
  - text: "专注力的能力就像肌肉，你锻炼得越多，它就越强壮。"
    source: "原始数据 daily-book/src/data/books/deep-work.md；版次未标注，待核"
  - text: "在当今社会，深度工作是一种稀缺技能，因此掌握它将获得巨大优势。"
    source: "原始数据 daily-book/src/data/books/deep-work.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "Cal Newport"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "Cal Newport"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E6%B7%B1%E5%BA%A6%E5%B7%A5%E4%BD%9C%20Cal%20Newport%202016&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `island-bookstore` · 岛上书店（2014，作者：加布瑞埃拉·泽文）

```yaml
id: island-bookstore
quotes:
  - text: "没有谁是一座孤岛，每本书都是一个世界。"
    source: "原始数据 daily-book/src/data/books/island-bookstore.md；版次未标注，待核"
  - text: "我们因为爱而爱，又因为爱而活。不爱，也应该好好活着，为了那些爱你的人。"
    source: "原始数据 daily-book/src/data/books/island-bookstore.md；版次未标注，待核"
  - text: "我们读书而后知道自己并不孤单。我们读书，因为我们孤单；我们读书，然后我们就不孤单。"
    source: "原始数据 daily-book/src/data/books/island-bookstore.md；版次未标注，待核"
  - text: "一个人无法自成孤岛，要么至少，一个人无法自成最理想的孤岛。"
    source: "原始数据 daily-book/src/data/books/island-bookstore.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "加布瑞埃拉·泽文"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E5%B2%9B%E4%B8%8A%E4%B9%A6%E5%BA%97%20%E5%8A%A0%E5%B8%83%E7%91%9E%E5%9F%83%E6%8B%89%C2%B7%E6%B3%BD%E6%96%87%202014&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `robinson-crusoe-2026` · 鲁滨逊漂流记（1719，作者：丹尼尔·笛福）

```yaml
id: robinson-crusoe-2026
quotes:
  - text: "害怕危险的心理比危险本身还要可怕一万倍。"
    source: "原始数据 daily-book/src/data/books/robinson-crusoe-2026.md；版次未标注，待核"
  - text: "一个人只是呆呆地坐着，空想自己所得不到的东西，是没有用的。"
    source: "原始数据 daily-book/src/data/books/robinson-crusoe-2026.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "丹尼尔·笛福"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "丹尼尔·笛福"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "丹尼尔·笛福"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E9%B2%81%E6%BB%A8%E9%80%8A%E6%BC%82%E6%B5%81%E8%AE%B0%20%E4%B8%B9%E5%B0%BC%E5%B0%94%C2%B7%E7%AC%9B%E7%A6%8F%201719&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `the-storied-life-2026` · 岛上书店（2014，作者：加布瑞埃拉·泽文）

```yaml
id: the-storied-life-2026
quotes:
  - text: "没有人是一座孤岛，每本书都是一个世界。"
    source: "原始数据 daily-book/src/data/books/the-storied-life-2026.md；版次未标注，待核"
  - text: "一旦一个人在乎一件事，就发现自己不得不开始在乎每一件事。"
    source: "原始数据 daily-book/src/data/books/the-storied-life-2026.md；版次未标注，待核"
  - text: "我们不是我们所收集的、得到的、或所读的东西。只要我们还活着，我们就是爱，我们所爱的事物，我们所爱的人。"
    source: "原始数据 daily-book/src/data/books/the-storied-life-2026.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "加布瑞埃拉·泽文"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "加布瑞埃拉·泽文"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E5%B2%9B%E4%B8%8A%E4%B9%A6%E5%BA%97%20%E5%8A%A0%E5%B8%83%E7%91%9E%E5%9F%83%E6%8B%89%C2%B7%E6%B3%BD%E6%96%87%202014&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```
### `tokio-2026` · 时生（2001，作者：东野圭吾）

```yaml
id: tokio-2026
quotes:
  - text: "所谓父子，就是彼此不断争吵，却又无法分离的存在。"
    source: "原始数据 daily-book/src/data/books/tokio-2026.md；版次未标注，待核"
  - text: "生命本身就是一场奇迹，每一个瞬间都值得珍惜。"
    source: "原始数据 daily-book/src/data/books/tokio-2026.md；版次未标注，待核"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "东野圭吾"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "东野圭吾"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
  - text: "待核占位：需从具体片源/版次取得原文后填写"
    speaker: "东野圭吾"
    source: "待核：实际版次/译本未确认；候选项不得直接落库"
    status: "待核；候选项不得直接落库"
doubanUrl: null
doubanSearchFallback: "https://search.douban.com/book/subject_search?search_text=%E6%97%B6%E7%94%9F%20%E4%B8%9C%E9%87%8E%E5%9C%AD%E5%90%BE%202001&cat=1001"
doubanStatus: "待核；未确认唯一版本时走搜索兜底"
```

## 4. 全量豆瓣登记（141 部）

以下登记从源数据读取标题、创作者与年份。`doubanUrl: null` 是刻意避免编造 subject id；`doubanSearchFallback` 是可直接写入缺省跳转逻辑的豆瓣搜索页。用户确认唯一版本后，将其替换为 `https://movie.douban.com/subject/<id>/` 或 `https://book.douban.com/subject/<id>/`。
### 电影登记

| id | 作品 | 创作者 | 年份 | doubanUrl | 搜索兜底 | 状态 |
|---|---|---|---:|---|---|---|
| `breaking-bad` | 绝命毒师 | 文斯·吉利根 | 2008 | `null` | [绝命毒师 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E7%BB%9D%E5%91%BD%E6%AF%92%E5%B8%88%20%E6%96%87%E6%96%AF%C2%B7%E5%90%89%E5%88%A9%E6%A0%B9%202008&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `cinema-paradiso` | 天堂电影院 | 朱塞佩·托纳多雷 | 1988 | `null` | [天堂电影院 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E5%A4%A9%E5%A0%82%E7%94%B5%E5%BD%B1%E9%99%A2%20%E6%9C%B1%E5%A1%9E%E4%BD%A9%C2%B7%E6%89%98%E7%BA%B3%E5%A4%9A%E9%9B%B7%201988&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `fight-club` | 搏击俱乐部 | 大卫·芬奇 | 1999 | `null` | [搏击俱乐部 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E6%90%8F%E5%87%BB%E4%BF%B1%E4%B9%90%E9%83%A8%20%E5%A4%A7%E5%8D%AB%C2%B7%E8%8A%AC%E5%A5%87%201999&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `forrest-gump` | 阿甘正传 | 罗伯特·泽米吉斯 | 1994 | `null` | [阿甘正传 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E9%98%BF%E7%94%98%E6%AD%A3%E4%BC%A0%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7%E6%B3%BD%E7%B1%B3%E5%90%89%E6%96%AF%201994&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `inception` | 盗梦空间 | 克里斯托弗·诺兰 | 2010 | `null` | [盗梦空间 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E7%9B%97%E6%A2%A6%E7%A9%BA%E9%97%B4%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202010&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `interstellar` | 星际穿越 | 克里斯托弗·诺兰 | 2014 | `null` | [星际穿越 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E6%98%9F%E9%99%85%E7%A9%BF%E8%B6%8A%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202014&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `leon-the-professional` | 这个杀手不太冷 | 吕克·贝松 | 1994 | `null` | [这个杀手不太冷 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E8%BF%99%E4%B8%AA%E6%9D%80%E6%89%8B%E4%B8%8D%E5%A4%AA%E5%86%B7%20%E5%90%95%E5%85%8B%C2%B7%E8%B4%9D%E6%9D%BE%201994&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `lonesome-dove` | 孤鸽镇 | 西蒙·温瑟 | 1989 | `null` | [孤鸽镇 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E5%AD%A4%E9%B8%BD%E9%95%87%20%E8%A5%BF%E8%92%99%C2%B7%E6%B8%A9%E7%91%9F%201989&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `schindlers-list` | 辛德勒的名单 | 史蒂文·斯皮尔伯格 | 1993 | `null` | [辛德勒的名单 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E8%BE%9B%E5%BE%B7%E5%8B%92%E7%9A%84%E5%90%8D%E5%8D%95%20%E5%8F%B2%E8%92%82%E6%96%87%C2%B7%E6%96%AF%E7%9A%AE%E5%B0%94%E4%BC%AF%E6%A0%BC%201993&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `the-dark-knight` | 蝙蝠侠：黑暗骑士 | 克里斯托弗·诺兰 | 2008 | `null` | [蝙蝠侠：黑暗骑士 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E8%9D%99%E8%9D%A0%E4%BE%A0%EF%BC%9A%E9%BB%91%E6%9A%97%E9%AA%91%E5%A3%AB%20%E5%85%8B%E9%87%8C%E6%96%AF%E6%89%98%E5%BC%97%C2%B7%E8%AF%BA%E5%85%B0%202008&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `the-godfather` | 教父 | 弗朗西斯·福特·科波拉 | 1972 | `null` | [教父 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E6%95%99%E7%88%B6%20%E5%BC%97%E6%9C%97%E8%A5%BF%E6%96%AF%C2%B7%E7%A6%8F%E7%89%B9%C2%B7%E7%A7%91%E6%B3%A2%E6%8B%89%201972&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |
| `the-shawshank-redemption` | 肖申克的救赎 | 弗兰克·德拉邦特 | 1994 | `null` | [肖申克的救赎 豆瓣搜索](https://search.douban.com/movie/subject_search?search_text=%E8%82%96%E7%94%B3%E5%85%8B%E7%9A%84%E6%95%91%E8%B5%8E%20%E5%BC%97%E5%85%B0%E5%85%8B%C2%B7%E5%BE%B7%E6%8B%89%E9%82%A6%E7%89%B9%201994&cat=1002) | 待核；无唯一条目确认，走搜索兜底 |

### 书登记

| id | 作品 | 创作者 | 年份 | doubanUrl | 搜索兜底 | 状态 |
|---|---|---|---:|---|---|---|
| `1587` | 万历十五年 | 黄仁宇 | 1981 | `null` | [万历十五年 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B8%87%E5%8E%86%E5%8D%81%E4%BA%94%E5%B9%B4%20%E9%BB%84%E4%BB%81%E5%AE%87%201981&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `1984` | 1984 | 乔治·奥威尔 | 1949 | `null` | [1984 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=1984%20%E4%B9%94%E6%B2%BB%C2%B7%E5%A5%A5%E5%A8%81%E5%B0%94%201949&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `a-random-walk-down-wall-street` | 漫步华尔街 | 伯顿·马尔基尔 | 1973 | `null` | [漫步华尔街 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%BC%AB%E6%AD%A5%E5%8D%8E%E5%B0%94%E8%A1%97%20%E4%BC%AF%E9%A1%BF%C2%B7%E9%A9%AC%E5%B0%94%E5%9F%BA%E5%B0%94%201973&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `a-sand-county-almanac` | 沙乡年鉴 | 奥尔多·利奥波德 | 1949 | `null` | [沙乡年鉴 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B2%99%E4%B9%A1%E5%B9%B4%E9%89%B4%20%E5%A5%A5%E5%B0%94%E5%A4%9A%C2%B7%E5%88%A9%E5%A5%A5%E6%B3%A2%E5%BE%B7%201949&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `amusing-ourselves-to-death` | 娱乐至死 | 尼尔·波兹曼 | 1985 | `null` | [娱乐至死 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%A8%B1%E4%B9%90%E8%87%B3%E6%AD%BB%20%E5%B0%BC%E5%B0%94%C2%B7%E6%B3%A2%E5%85%B9%E6%9B%BC%201985&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `animal-farm` | 动物农场 | 乔治·奥威尔 | 1945 | `null` | [动物农场 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8A%A8%E7%89%A9%E5%86%9C%E5%9C%BA%20%E4%B9%94%E6%B2%BB%C2%B7%E5%A5%A5%E5%A8%81%E5%B0%94%201945&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `antifragile` | 反脆弱 | 纳西姆·尼古拉斯·塔勒布 | 2012 | `null` | [反脆弱 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8F%8D%E8%84%86%E5%BC%B1%20%E7%BA%B3%E8%A5%BF%E5%A7%86%C2%B7%E5%B0%BC%E5%8F%A4%E6%8B%89%E6%96%AF%C2%B7%E5%A1%94%E5%8B%92%E5%B8%83%202012&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `atomic-habits` | 原子习惯 | 詹姆斯·克利尔 | 2018 | `null` | [原子习惯 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8E%9F%E5%AD%90%E4%B9%A0%E6%83%AF%20%E8%A9%B9%E5%A7%86%E6%96%AF%C2%B7%E5%85%8B%E5%88%A9%E5%B0%94%202018&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `autumn-of-the-patriarch` | 族长的秋天 | 加西亚·马尔克斯 | 1975 | `null` | [族长的秋天 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%97%8F%E9%95%BF%E7%9A%84%E7%A7%8B%E5%A4%A9%20%E5%8A%A0%E8%A5%BF%E4%BA%9A%C2%B7%E9%A9%AC%E5%B0%94%E5%85%8B%E6%96%AF%201975&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `brave-new-world` | 美丽新世界 | 阿道司·赫胥黎 | 1932 | `null` | [美丽新世界 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%BE%8E%E4%B8%BD%E6%96%B0%E4%B8%96%E7%95%8C%20%E9%98%BF%E9%81%93%E5%8F%B8%C2%B7%E8%B5%AB%E8%83%A5%E9%BB%8E%201932&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `brief-history-intelligence-2026` | 智能简史 | 刘慈欣 | 2018 | `null` | [智能简史 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%99%BA%E8%83%BD%E7%AE%80%E5%8F%B2%20%E5%88%98%E6%85%88%E6%AC%A3%202018&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `cant-hurt-me` | 永不伤害我 | 大卫·戈金斯 | 2018 | `null` | [永不伤害我 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B0%B8%E4%B8%8D%E4%BC%A4%E5%AE%B3%E6%88%91%20%E5%A4%A7%E5%8D%AB%C2%B7%E6%88%88%E9%87%91%E6%96%AF%202018&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `civil-disobedience` | 公民不服从 | 亨利·戴维·梭罗 | 1849 | `null` | [公民不服从 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%85%AC%E6%B0%91%E4%B8%8D%E6%9C%8D%E4%BB%8E%20%E4%BA%A8%E5%88%A9%C2%B7%E6%88%B4%E7%BB%B4%C2%B7%E6%A2%AD%E7%BD%97%201849&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `code-complete` | 代码大全 | 史蒂夫·麦康奈尔 | 1993 | `null` | [代码大全 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BB%A3%E7%A0%81%E5%A4%A7%E5%85%A8%20%E5%8F%B2%E8%92%82%E5%A4%AB%C2%B7%E9%BA%A6%E5%BA%B7%E5%A5%88%E5%B0%94%201993&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `cognitive-awakening-revisit` | 认知觉醒 | 周岭 | 2020 | `null` | [认知觉醒 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%AE%A4%E7%9F%A5%E8%A7%89%E9%86%92%20%E5%91%A8%E5%B2%AD%202020&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `cognitive-awakening` | 认知觉醒 | 周岭 | 2020 | `null` | [认知觉醒 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%AE%A4%E7%9F%A5%E8%A7%89%E9%86%92%20%E5%91%A8%E5%B2%AD%202020&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `cognitive-surplus` | 认知盈余 | 克莱·舍基 | 2010 | `null` | [认知盈余 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%AE%A4%E7%9F%A5%E7%9B%88%E4%BD%99%20%E5%85%8B%E8%8E%B1%C2%B7%E8%88%8D%E5%9F%BA%202010&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `crime-and-punishment` | 罪与罚 | 陀思妥耶夫斯基 | 1866 | `null` | [罪与罚 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%BD%AA%E4%B8%8E%E7%BD%9A%20%E9%99%80%E6%80%9D%E5%A6%A5%E8%80%B6%E5%A4%AB%E6%96%AF%E5%9F%BA%201866&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `deep-learning` | 深度学习 | 伊恩·古德费洛、约书亚·本吉奥、亚伦·库维尔 | 2016 | `null` | [深度学习 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%20%E4%BC%8A%E6%81%A9%C2%B7%E5%8F%A4%E5%BE%B7%E8%B4%B9%E6%B4%9B%E3%80%81%E7%BA%A6%E4%B9%A6%E4%BA%9A%C2%B7%E6%9C%AC%E5%90%89%E5%A5%A5%E3%80%81%E4%BA%9A%E4%BC%A6%C2%B7%E5%BA%93%E7%BB%B4%E5%B0%94%202016&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `deep-work` | 深度工作 | Cal Newport | 2016 | `null` | [深度工作 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B7%B1%E5%BA%A6%E5%B7%A5%E4%BD%9C%20Cal%20Newport%202016&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `do-hard-things` | 做难事 | 史蒂夫·马格尼斯 | 2022 | `null` | [做难事 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%81%9A%E9%9A%BE%E4%BA%8B%20%E5%8F%B2%E8%92%82%E5%A4%AB%C2%B7%E9%A9%AC%E6%A0%BC%E5%B0%BC%E6%96%AF%202022&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `drive` | 内在动机 | 爱德华·德西 | 1995 | `null` | [内在动机 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%86%85%E5%9C%A8%E5%8A%A8%E6%9C%BA%20%E7%88%B1%E5%BE%B7%E5%8D%8E%C2%B7%E5%BE%B7%E8%A5%BF%201995&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `dune` | 沙丘 | 弗兰克·赫伯特 | 1965 | `null` | [沙丘 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B2%99%E4%B8%98%20%E5%BC%97%E5%85%B0%E5%85%8B%C2%B7%E8%B5%AB%E4%BC%AF%E7%89%B9%201965&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `ficciones` | 虚构集 | 豪尔赫·路易斯·博尔赫斯 | 1944 | `null` | [虚构集 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%99%9A%E6%9E%84%E9%9B%86%20%E8%B1%AA%E5%B0%94%E8%B5%AB%C2%B7%E8%B7%AF%E6%98%93%E6%96%AF%C2%B7%E5%8D%9A%E5%B0%94%E8%B5%AB%E6%96%AF%201944&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `flow` | 心流 | 米哈里·契克森米哈伊 | 1990 | `null` | [心流 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%BF%83%E6%B5%81%20%E7%B1%B3%E5%93%88%E9%87%8C%C2%B7%E5%A5%91%E5%85%8B%E6%A3%AE%E7%B1%B3%E5%93%88%E4%BC%8A%201990&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `fooled-by-randomness` | 随机漫步的傻瓜 | 纳西姆·尼古拉斯·塔勒布 | 2001 | `null` | [随机漫步的傻瓜 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%9A%8F%E6%9C%BA%E6%BC%AB%E6%AD%A5%E7%9A%84%E5%82%BB%E7%93%9C%20%E7%BA%B3%E8%A5%BF%E5%A7%86%C2%B7%E5%B0%BC%E5%8F%A4%E6%8B%89%E6%96%AF%C2%B7%E5%A1%94%E5%8B%92%E5%B8%83%202001&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `fortress-besieged` | 围城 | 钱钟书 | 1947 | `null` | [围城 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%9B%B4%E5%9F%8E%20%E9%92%B1%E9%92%9F%E4%B9%A6%201947&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `free-the-future-of-a-radical-price` | 免费 | 克里斯·安德森 | 2009 | `null` | [免费 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%85%8D%E8%B4%B9%20%E5%85%8B%E9%87%8C%E6%96%AF%C2%B7%E5%AE%89%E5%BE%B7%E6%A3%AE%202009&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `good-to-great` | 从优秀到卓越 | 吉姆·柯林斯 | 2001 | `null` | [从优秀到卓越 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BB%8E%E4%BC%98%E7%A7%80%E5%88%B0%E5%8D%93%E8%B6%8A%20%E5%90%89%E5%A7%86%C2%B7%E6%9F%AF%E6%9E%97%E6%96%AF%202001&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `guns-germs-and-steel` | 枪炮、病菌与钢铁 | 贾雷德·戴蒙德 | 1997 | `null` | [枪炮、病菌与钢铁 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%9E%AA%E7%82%AE%E3%80%81%E7%97%85%E8%8F%8C%E4%B8%8E%E9%92%A2%E9%93%81%20%E8%B4%BE%E9%9B%B7%E5%BE%B7%C2%B7%E6%88%B4%E8%92%99%E5%BE%B7%201997&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `hackers-and-painters` | 黑客与画家 | 保罗·格雷厄姆 | 2004 | `null` | [黑客与画家 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%BB%91%E5%AE%A2%E4%B8%8E%E7%94%BB%E5%AE%B6%20%E4%BF%9D%E7%BD%97%C2%B7%E6%A0%BC%E9%9B%B7%E5%8E%84%E5%A7%86%202004&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `hitchhikers-guide-to-the-galaxy` | 银河系漫游指南 | 道格拉斯·亚当斯 | 1979 | `null` | [银河系漫游指南 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%93%B6%E6%B2%B3%E7%B3%BB%E6%BC%AB%E6%B8%B8%E6%8C%87%E5%8D%97%20%E9%81%93%E6%A0%BC%E6%8B%89%E6%96%AF%C2%B7%E4%BA%9A%E5%BD%93%E6%96%AF%201979&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `how-to-read-a-book` | 如何阅读一本书 | 莫提默·J·艾德勒、查尔斯·范多伦 | 1940 | `null` | [如何阅读一本书 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%A6%82%E4%BD%95%E9%98%85%E8%AF%BB%E4%B8%80%E6%9C%AC%E4%B9%A6%20%E8%8E%AB%E6%8F%90%E9%BB%98%C2%B7J%C2%B7%E8%89%BE%E5%BE%B7%E5%8B%92%E3%80%81%E6%9F%A5%E5%B0%94%E6%96%AF%C2%B7%E8%8C%83%E5%A4%9A%E4%BC%A6%201940&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `hundred-years-of-solitude` | 百年孤独 | 加西亚·马尔克斯 | 1967 | `null` | [百年孤独 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%99%BE%E5%B9%B4%E5%AD%A4%E7%8B%AC%20%E5%8A%A0%E8%A5%BF%E4%BA%9A%C2%B7%E9%A9%AC%E5%B0%94%E5%85%8B%E6%96%AF%201967&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `in-search-of-lost-time` | 追忆似水年华 | 马塞尔·普鲁斯特 | 1913 | `null` | [追忆似水年华 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%BF%BD%E5%BF%86%E4%BC%BC%E6%B0%B4%E5%B9%B4%E5%8D%8E%20%E9%A9%AC%E5%A1%9E%E5%B0%94%C2%B7%E6%99%AE%E9%B2%81%E6%96%AF%E7%89%B9%201913&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `influence` | 影响力 | 罗伯特·西奥迪尼 | 1984 | `null` | [影响力 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%BD%B1%E5%93%8D%E5%8A%9B%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7%E8%A5%BF%E5%A5%A5%E8%BF%AA%E5%B0%BC%201984&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `introduction-to-algorithms` | 算法导论 | 托马斯·科尔曼、查尔斯·雷瑟尔森、罗纳德·李维斯特、克利福德·斯坦 | 1990 | `null` | [算法导论 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%AE%97%E6%B3%95%E5%AF%BC%E8%AE%BA%20%E6%89%98%E9%A9%AC%E6%96%AF%C2%B7%E7%A7%91%E5%B0%94%E6%9B%BC%E3%80%81%E6%9F%A5%E5%B0%94%E6%96%AF%C2%B7%E9%9B%B7%E7%91%9F%E5%B0%94%E6%A3%AE%E3%80%81%E7%BD%97%E7%BA%B3%E5%BE%B7%C2%B7%E6%9D%8E%E7%BB%B4%E6%96%AF%E7%89%B9%E3%80%81%E5%85%8B%E5%88%A9%E7%A6%8F%E5%BE%B7%C2%B7%E6%96%AF%E5%9D%A6%201990&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `island-bookstore` | 岛上书店 | 加布瑞埃拉·泽文 | 2014 | `null` | [岛上书店 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B2%9B%E4%B8%8A%E4%B9%A6%E5%BA%97%20%E5%8A%A0%E5%B8%83%E7%91%9E%E5%9F%83%E6%8B%89%C2%B7%E6%B3%BD%E6%96%87%202014&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `life-3-0` | 生命 3.0 | 迈克斯·泰格马克 | 2017 | `null` | [生命 3.0 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%94%9F%E5%91%BD%203.0%20%E8%BF%88%E5%85%8B%E6%96%AF%C2%B7%E6%B3%B0%E6%A0%BC%E9%A9%AC%E5%85%8B%202017&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `love-in-cholera` | 霍乱时期的爱情 | 加西亚·马尔克斯 | 1985 | `null` | [霍乱时期的爱情 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%9C%8D%E4%B9%B1%E6%97%B6%E6%9C%9F%E7%9A%84%E7%88%B1%E6%83%85%20%E5%8A%A0%E8%A5%BF%E4%BA%9A%C2%B7%E9%A9%AC%E5%B0%94%E5%85%8B%E6%96%AF%201985&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `mans-search-for-meaning` | 活出生命的意义 | 维克多·弗兰克尔 | 1946 | `null` | [活出生命的意义 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B4%BB%E5%87%BA%E7%94%9F%E5%91%BD%E7%9A%84%E6%84%8F%E4%B9%89%20%E7%BB%B4%E5%85%8B%E5%A4%9A%C2%B7%E5%BC%97%E5%85%B0%E5%85%8B%E5%B0%94%201946&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `meditations` | 沉思录 | 马可·奥勒留 | 180 | `null` | [沉思录 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B2%89%E6%80%9D%E5%BD%95%20%E9%A9%AC%E5%8F%AF%C2%B7%E5%A5%A5%E5%8B%92%E7%95%99%20180&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `moments-of-human-glory` | 人类群星闪耀时 | 斯蒂芬·茨威格 | 1927 | `null` | [人类群星闪耀时 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E7%B1%BB%E7%BE%A4%E6%98%9F%E9%97%AA%E8%80%80%E6%97%B6%20%E6%96%AF%E8%92%82%E8%8A%AC%C2%B7%E8%8C%A8%E5%A8%81%E6%A0%BC%201927&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `no-longer-human` | 人间失格 | 太宰治 | 1948 | `null` | [人间失格 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E9%97%B4%E5%A4%B1%E6%A0%BC%20%E5%A4%AA%E5%AE%B0%E6%B2%BB%201948&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `noise` | 噪声 | 丹尼尔·卡尼曼、奥利维耶·西博尼、卡斯·桑斯坦 | 2021 | `null` | [噪声 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%99%AA%E5%A3%B0%20%E4%B8%B9%E5%B0%BC%E5%B0%94%C2%B7%E5%8D%A1%E5%B0%BC%E6%9B%BC%E3%80%81%E5%A5%A5%E5%88%A9%E7%BB%B4%E8%80%B6%C2%B7%E8%A5%BF%E5%8D%9A%E5%B0%BC%E3%80%81%E5%8D%A1%E6%96%AF%C2%B7%E6%A1%91%E6%96%AF%E5%9D%A6%202021&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `nonviolent-communication` | 非暴力沟通 | 马歇尔·卢森堡 | 1999 | `null` | [非暴力沟通 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%9D%9E%E6%9A%B4%E5%8A%9B%E6%B2%9F%E9%80%9A%20%E9%A9%AC%E6%AD%87%E5%B0%94%C2%B7%E5%8D%A2%E6%A3%AE%E5%A0%A1%201999&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `norwegian-wood` | 挪威的森林 | 村上春树 | 1987 | `null` | [挪威的森林 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%8C%AA%E5%A8%81%E7%9A%84%E6%A3%AE%E6%9E%97%20%E6%9D%91%E4%B8%8A%E6%98%A5%E6%A0%91%201987&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `on-the-shortness-of-life` | 论生命的短暂 | 塞内卡 | 49 | `null` | [论生命的短暂 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%AE%BA%E7%94%9F%E5%91%BD%E7%9A%84%E7%9F%AD%E6%9A%82%20%E5%A1%9E%E5%86%85%E5%8D%A1%2049&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `on-writing` | 写作这回事 | 斯蒂芬·金 | 2000 | `null` | [写作这回事 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%86%99%E4%BD%9C%E8%BF%99%E5%9B%9E%E4%BA%8B%20%E6%96%AF%E8%92%82%E8%8A%AC%C2%B7%E9%87%91%202000&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `out-of-control` | 失控 | 凯文·凯利 | 1994 | `null` | [失控 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%A4%B1%E6%8E%A7%20%E5%87%AF%E6%96%87%C2%B7%E5%87%AF%E5%88%A9%201994&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `peak` | 刻意练习 | 安德斯·艾利克森 | 1993 | `null` | [刻意练习 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%88%BB%E6%84%8F%E7%BB%83%E4%B9%A0%20%E5%AE%89%E5%BE%B7%E6%96%AF%C2%B7%E8%89%BE%E5%88%A9%E5%85%8B%E6%A3%AE%201993&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `poor-charlies-almanack` | 穷查理宝典 | 查理·芒格 | 2005 | `null` | [穷查理宝典 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A9%B7%E6%9F%A5%E7%90%86%E5%AE%9D%E5%85%B8%20%E6%9F%A5%E7%90%86%C2%B7%E8%8A%92%E6%A0%BC%202005&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `principles` | 原则 | 瑞·达利欧 | 2017 | `null` | [原则 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8E%9F%E5%88%99%20%E7%91%9E%C2%B7%E8%BE%BE%E5%88%A9%E6%AC%A7%202017&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `rework` | 重来 | 贾森·弗里德、戴维·海涅迈尔·汉森 | 2010 | `null` | [重来 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%87%8D%E6%9D%A5%20%E8%B4%BE%E6%A3%AE%C2%B7%E5%BC%97%E9%87%8C%E5%BE%B7%E3%80%81%E6%88%B4%E7%BB%B4%C2%B7%E6%B5%B7%E6%B6%85%E8%BF%88%E5%B0%94%C2%B7%E6%B1%89%E6%A3%AE%202010&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `road-to-serfdom-2026` | 通往奴役之路 | 弗里德里希·哈耶克 | 1944 | `null` | [通往奴役之路 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%80%9A%E5%BE%80%E5%A5%B4%E5%BD%B9%E4%B9%8B%E8%B7%AF%20%E5%BC%97%E9%87%8C%E5%BE%B7%E9%87%8C%E5%B8%8C%C2%B7%E5%93%88%E8%80%B6%E5%85%8B%201944&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `robinson-crusoe-2026` | 鲁滨逊漂流记 | 丹尼尔·笛福 | 1719 | `null` | [鲁滨逊漂流记 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%B2%81%E6%BB%A8%E9%80%8A%E6%BC%82%E6%B5%81%E8%AE%B0%20%E4%B8%B9%E5%B0%BC%E5%B0%94%C2%B7%E7%AC%9B%E7%A6%8F%201719&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `sapiens` | 人类简史 | 尤瓦尔·赫拉利 | 2014 | `null` | [人类简史 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E7%B1%BB%E7%AE%80%E5%8F%B2%20%E5%B0%A4%E7%93%A6%E5%B0%94%C2%B7%E8%B5%AB%E6%8B%89%E5%88%A9%202014&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `siddhartha` | 悉达多 | 赫尔曼·黑塞 | 1922 | `null` | [悉达多 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%82%89%E8%BE%BE%E5%A4%9A%20%E8%B5%AB%E5%B0%94%E6%9B%BC%C2%B7%E9%BB%91%E5%A1%9E%201922&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `silent-spring` | 寂静的春天 | 蕾切尔·卡森 | 1962 | `null` | [寂静的春天 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%AF%82%E9%9D%99%E7%9A%84%E6%98%A5%E5%A4%A9%20%E8%95%BE%E5%88%87%E5%B0%94%C2%B7%E5%8D%A1%E6%A3%AE%201962&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `small-is-beautiful` | 小而美 | 杰森·弗里德、戴维·海涅迈尔·汉森 | 2010 | `null` | [小而美 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B0%8F%E8%80%8C%E7%BE%8E%20%E6%9D%B0%E6%A3%AE%C2%B7%E5%BC%97%E9%87%8C%E5%BE%B7%E3%80%81%E6%88%B4%E7%BB%B4%C2%B7%E6%B5%B7%E6%B6%85%E8%BF%88%E5%B0%94%C2%B7%E6%B1%89%E6%A3%AE%202010&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `sophies-world` | 苏菲的世界 | 乔斯坦·贾德 | 1991 | `null` | [苏菲的世界 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%8B%8F%E8%8F%B2%E7%9A%84%E4%B8%96%E7%95%8C%20%E4%B9%94%E6%96%AF%E5%9D%A6%C2%B7%E8%B4%BE%E5%BE%B7%201991&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `soulstealers` | 叫魂 | 孔飞力 | 1990 | `null` | [叫魂 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8F%AB%E9%AD%82%20%E5%AD%94%E9%A3%9E%E5%8A%9B%201990&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `steve-jobs` | 史蒂夫·乔布斯传 | 沃尔特·艾萨克森 | 2011 | `null` | [史蒂夫·乔布斯传 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8F%B2%E8%92%82%E5%A4%AB%C2%B7%E4%B9%94%E5%B8%83%E6%96%AF%E4%BC%A0%20%E6%B2%83%E5%B0%94%E7%89%B9%C2%B7%E8%89%BE%E8%90%A8%E5%85%8B%E6%A3%AE%202011&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-almanack-of-naval-ravikant` | 纳瓦尔宝典 | 埃里克·乔根森 | 2020 | `null` | [纳瓦尔宝典 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%BA%B3%E7%93%A6%E5%B0%94%E5%AE%9D%E5%85%B8%20%E5%9F%83%E9%87%8C%E5%85%8B%C2%B7%E4%B9%94%E6%A0%B9%E6%A3%AE%202020&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-art-of-thinking` | 思考的艺术 | 罗尔夫·多贝里 | 2011 | `null` | [思考的艺术 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%80%9D%E8%80%83%E7%9A%84%E8%89%BA%E6%9C%AF%20%E7%BD%97%E5%B0%94%E5%A4%AB%C2%B7%E5%A4%9A%E8%B4%9D%E9%87%8C%202011&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-art-of-thought` | 思考的艺术 | 罗尔夫·多贝里 | 2011 | `null` | [思考的艺术 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%80%9D%E8%80%83%E7%9A%84%E8%89%BA%E6%9C%AF%20%E7%BD%97%E5%B0%94%E5%A4%AB%C2%B7%E5%A4%9A%E8%B4%9D%E9%87%8C%202011&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-art-of-war` | 孙子兵法 | 孙武 | -512 | `null` | [孙子兵法 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%AD%99%E5%AD%90%E5%85%B5%E6%B3%95%20%E5%AD%99%E6%AD%A6%20-512&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-black-swan` | 黑天鹅 | 纳西姆·尼古拉斯·塔勒布 | 2007 | `null` | [黑天鹅 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%BB%91%E5%A4%A9%E9%B9%85%20%E7%BA%B3%E8%A5%BF%E5%A7%86%C2%B7%E5%B0%BC%E5%8F%A4%E6%8B%89%E6%96%AF%C2%B7%E5%A1%94%E5%8B%92%E5%B8%83%202007&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-brothers-karamazov` | 卡拉马佐夫兄弟 | 陀思妥耶夫斯基 | 1880 | `null` | [卡拉马佐夫兄弟 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8D%A1%E6%8B%89%E9%A9%AC%E4%BD%90%E5%A4%AB%E5%85%84%E5%BC%9F%20%E9%99%80%E6%80%9D%E5%A6%A5%E8%80%B6%E5%A4%AB%E6%96%AF%E5%9F%BA%201880&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-catcher-in-the-rye` | 麦田里的守望者 | J.D.塞林格 | 1951 | `null` | [麦田里的守望者 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%BA%A6%E7%94%B0%E9%87%8C%E7%9A%84%E5%AE%88%E6%9C%9B%E8%80%85%20J.D.%E5%A1%9E%E6%9E%97%E6%A0%BC%201951&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-consolation-of-philosophy` | 哲学的慰藉 | 波爱修斯 | 524 | `null` | [哲学的慰藉 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%93%B2%E5%AD%A6%E7%9A%84%E6%85%B0%E8%97%89%20%E6%B3%A2%E7%88%B1%E4%BF%AE%E6%96%AF%20524&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-crowd` | 乌合之众 | 古斯塔夫·勒庞 | 1895 | `null` | [乌合之众 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B9%8C%E5%90%88%E4%B9%8B%E4%BC%97%20%E5%8F%A4%E6%96%AF%E5%A1%94%E5%A4%AB%C2%B7%E5%8B%92%E5%BA%9E%201895&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-design-of-everyday-things` | 设计心理学 | 唐纳德·诺曼 | 1988 | `null` | [设计心理学 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%AE%BE%E8%AE%A1%E5%BF%83%E7%90%86%E5%AD%A6%20%E5%94%90%E7%BA%B3%E5%BE%B7%C2%B7%E8%AF%BA%E6%9B%BC%201988&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-elements-of-user-experience` | 用户体验要素 | Jesse James Garrett | 2002 | `null` | [用户体验要素 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%94%A8%E6%88%B7%E4%BD%93%E9%AA%8C%E8%A6%81%E7%B4%A0%20Jesse%20James%20Garrett%202002&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-ethics` | 伦理学 | 巴鲁赫·斯宾诺莎 | 1677 | `null` | [伦理学 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BC%A6%E7%90%86%E5%AD%A6%20%E5%B7%B4%E9%B2%81%E8%B5%AB%C2%B7%E6%96%AF%E5%AE%BE%E8%AF%BA%E8%8E%8E%201677&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-evolution-of-cooperation` | 合作的进化 | 罗伯特·阿克塞尔罗德 | 1984 | `null` | [合作的进化 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%90%88%E4%BD%9C%E7%9A%84%E8%BF%9B%E5%8C%96%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7%E9%98%BF%E5%85%8B%E5%A1%9E%E5%B0%94%E7%BD%97%E5%BE%B7%201984&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-experience-economy` | 体验经济 | B·约瑟夫·派恩二世 / 詹姆斯·H·吉尔摩 | 1999 | `null` | [体验经济 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BD%93%E9%AA%8C%E7%BB%8F%E6%B5%8E%20B%C2%B7%E7%BA%A6%E7%91%9F%E5%A4%AB%C2%B7%E6%B4%BE%E6%81%A9%E4%BA%8C%E4%B8%96%20/%20%E8%A9%B9%E5%A7%86%E6%96%AF%C2%B7H%C2%B7%E5%90%89%E5%B0%94%E6%91%A9%201999&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-four-agreements` | 四个约定 | 唐·米格尔·鲁伊斯 | 1997 | `null` | [四个约定 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%9B%9B%E4%B8%AA%E7%BA%A6%E5%AE%9A%20%E5%94%90%C2%B7%E7%B1%B3%E6%A0%BC%E5%B0%94%C2%B7%E9%B2%81%E4%BC%8A%E6%96%AF%201997&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-godfather` | 教父 | 马里奥·普佐 | 1969 | `null` | [教父 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%95%99%E7%88%B6%20%E9%A9%AC%E9%87%8C%E5%A5%A5%C2%B7%E6%99%AE%E4%BD%90%201969&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-gray-rhino` | 灰犀牛 | 米歇尔·渥克 | 2012 | `null` | [灰犀牛 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%81%B0%E7%8A%80%E7%89%9B%20%E7%B1%B3%E6%AD%87%E5%B0%94%C2%B7%E6%B8%A5%E5%85%8B%202012&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-great-gatsby` | 了不起的盖茨比 | F·斯科特·菲茨杰拉德 | 1925 | `null` | [了不起的盖茨比 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%86%E4%B8%8D%E8%B5%B7%E7%9A%84%E7%9B%96%E8%8C%A8%E6%AF%94%20F%C2%B7%E6%96%AF%E7%A7%91%E7%89%B9%C2%B7%E8%8F%B2%E8%8C%A8%E6%9D%B0%E6%8B%89%E5%BE%B7%201925&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-illustrated-man` | 纹身人 | 雷·布拉德伯里 | 1951 | `null` | [纹身人 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%BA%B9%E8%BA%AB%E4%BA%BA%20%E9%9B%B7%C2%B7%E5%B8%83%E6%8B%89%E5%BE%B7%E4%BC%AF%E9%87%8C%201951&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-innovators-dilemma` | 创新者的窘境 | 克莱顿·克里斯坦森 | 1997 | `null` | [创新者的窘境 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%88%9B%E6%96%B0%E8%80%85%E7%9A%84%E7%AA%98%E5%A2%83%20%E5%85%8B%E8%8E%B1%E9%A1%BF%C2%B7%E5%85%8B%E9%87%8C%E6%96%AF%E5%9D%A6%E6%A3%AE%201997&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-intelligent-investor` | 聪明的投资者 | 本杰明·格雷厄姆 | 1949 | `null` | [聪明的投资者 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%81%AA%E6%98%8E%E7%9A%84%E6%8A%95%E8%B5%84%E8%80%85%20%E6%9C%AC%E6%9D%B0%E6%98%8E%C2%B7%E6%A0%BC%E9%9B%B7%E5%8E%84%E5%A7%86%201949&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-kite-runner` | 追风筝的人 | 卡勒德·胡赛尼 | 2003 | `null` | [追风筝的人 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%BF%BD%E9%A3%8E%E7%AD%9D%E7%9A%84%E4%BA%BA%20%E5%8D%A1%E5%8B%92%E5%BE%B7%C2%B7%E8%83%A1%E8%B5%9B%E5%B0%BC%202003&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-laws-of-human-nature-2026` | 人性的法则 | 罗伯特·格林 | 2018 | `null` | [人性的法则 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E6%80%A7%E7%9A%84%E6%B3%95%E5%88%99%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7%E6%A0%BC%E6%9E%97%202018&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-lean-startup` | 精益创业 | 埃里克·里斯 | 2011 | `null` | [精益创业 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%B2%BE%E7%9B%8A%E5%88%9B%E4%B8%9A%20%E5%9F%83%E9%87%8C%E5%85%8B%C2%B7%E9%87%8C%E6%96%AF%202011&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-little-book-of-stoicism` | 斯多葛生活哲学 | 乔纳斯·萨利 | 2019 | `null` | [斯多葛生活哲学 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%96%AF%E5%A4%9A%E8%91%9B%E7%94%9F%E6%B4%BB%E5%93%B2%E5%AD%A6%20%E4%B9%94%E7%BA%B3%E6%96%AF%C2%B7%E8%90%A8%E5%88%A9%202019&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-little-prince` | 小王子 | 安托万·德·圣-埃克苏佩里 | 1943 | `null` | [小王子 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B0%8F%E7%8E%8B%E5%AD%90%20%E5%AE%89%E6%89%98%E4%B8%87%C2%B7%E5%BE%B7%C2%B7%E5%9C%A3-%E5%9F%83%E5%85%8B%E8%8B%8F%E4%BD%A9%E9%87%8C%201943&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-long-tail` | 长尾理论 | 克里斯·安德森 | 2006 | `null` | [长尾理论 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%95%BF%E5%B0%BE%E7%90%86%E8%AE%BA%20%E5%85%8B%E9%87%8C%E6%96%AF%C2%B7%E5%AE%89%E5%BE%B7%E6%A3%AE%202006&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-master-and-margarita` | 大师与玛格丽特 | 米哈伊尔·布尔加科夫 | 1967 | `null` | [大师与玛格丽特 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%A4%A7%E5%B8%88%E4%B8%8E%E7%8E%9B%E6%A0%BC%E4%B8%BD%E7%89%B9%20%E7%B1%B3%E5%93%88%E4%BC%8A%E5%B0%94%C2%B7%E5%B8%83%E5%B0%94%E5%8A%A0%E7%A7%91%E5%A4%AB%201967&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-metamorphosis` | 变形记 | 弗兰茨·卡夫卡 | 1915 | `null` | [变形记 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%8F%98%E5%BD%A2%E8%AE%B0%20%E5%BC%97%E5%85%B0%E8%8C%A8%C2%B7%E5%8D%A1%E5%A4%AB%E5%8D%A1%201915&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-moon-and-sixpence` | 月亮与六便士 | 威廉·萨默塞特·毛姆 | 1919 | `null` | [月亮与六便士 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%9C%88%E4%BA%AE%E4%B8%8E%E5%85%AD%E4%BE%BF%E5%A3%AB%20%E5%A8%81%E5%BB%89%C2%B7%E8%90%A8%E9%BB%98%E5%A1%9E%E7%89%B9%C2%B7%E6%AF%9B%E5%A7%86%201919&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-myth-of-sisyphus` | 西西弗神话 | 阿尔贝·加缪 | 1942 | `null` | [西西弗神话 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%A5%BF%E8%A5%BF%E5%BC%97%E7%A5%9E%E8%AF%9D%20%E9%98%BF%E5%B0%94%E8%B4%9D%C2%B7%E5%8A%A0%E7%BC%AA%201942&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-mythical-man-month-revisit` | 人月神话 | 弗雷德里克·布鲁克斯 | 1975 | `null` | [人月神话 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E6%9C%88%E7%A5%9E%E8%AF%9D%20%E5%BC%97%E9%9B%B7%E5%BE%B7%E9%87%8C%E5%85%8B%C2%B7%E5%B8%83%E9%B2%81%E5%85%8B%E6%96%AF%201975&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-mythical-man-month` | 人月神话 | 弗雷德里克·布鲁克斯 | 1975 | `null` | [人月神话 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BA%BA%E6%9C%88%E7%A5%9E%E8%AF%9D%20%E5%BC%97%E9%9B%B7%E5%BE%B7%E9%87%8C%E5%85%8B%C2%B7%E5%B8%83%E9%B2%81%E5%85%8B%E6%96%AF%201975&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-old-man-and-the-sea` | 老人与海 | 欧内斯特·海明威 | 1952 | `null` | [老人与海 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%80%81%E4%BA%BA%E4%B8%8E%E6%B5%B7%20%E6%AC%A7%E5%86%85%E6%96%AF%E7%89%B9%C2%B7%E6%B5%B7%E6%98%8E%E5%A8%81%201952&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-phantom-tollbooth` | 神奇的收费亭 | 诺顿·贾斯特 | 1961 | `null` | [神奇的收费亭 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A5%9E%E5%A5%87%E7%9A%84%E6%94%B6%E8%B4%B9%E4%BA%AD%20%E8%AF%BA%E9%A1%BF%C2%B7%E8%B4%BE%E6%96%AF%E7%89%B9%201961&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-power-of-now` | 当下的力量 | 埃克哈特·托利 | 1997 | `null` | [当下的力量 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%BD%93%E4%B8%8B%E7%9A%84%E5%8A%9B%E9%87%8F%20%E5%9F%83%E5%85%8B%E5%93%88%E7%89%B9%C2%B7%E6%89%98%E5%88%A9%201997&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-pragmatic-programmer` | The Pragmatic Programmer | Andrew Hunt & David Thomas | 1999 | `null` | [The Pragmatic Programmer 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=The%20Pragmatic%20Programmer%20Andrew%20Hunt%20%26%20David%20Thomas%201999&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-psychology-of-money` | 金钱心理学 | 摩根·豪泽尔 | 2020 | `null` | [金钱心理学 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%87%91%E9%92%B1%E5%BF%83%E7%90%86%E5%AD%A6%20%E6%91%A9%E6%A0%B9%C2%B7%E8%B1%AA%E6%B3%BD%E5%B0%94%202020&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-pyramid-principle` | 金字塔原理 | 芭芭拉·明托 | 1987 | `null` | [金字塔原理 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%87%91%E5%AD%97%E5%A1%94%E5%8E%9F%E7%90%86%20%E8%8A%AD%E8%8A%AD%E6%8B%89%C2%B7%E6%98%8E%E6%89%98%201987&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-republic` | 理想国 | 柏拉图 | -380 | `null` | [理想国 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%90%86%E6%83%B3%E5%9B%BD%20%E6%9F%8F%E6%8B%89%E5%9B%BE%20-380&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-road-less-traveled` | 少有人走的路 | M·斯科特·派克 | 1978 | `null` | [少有人走的路 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B0%91%E6%9C%89%E4%BA%BA%E8%B5%B0%E7%9A%84%E8%B7%AF%20M%C2%B7%E6%96%AF%E7%A7%91%E7%89%B9%C2%B7%E6%B4%BE%E5%85%8B%201978&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-rules-of-life` | 极简生活法则 | 理查德·泰普勒 | 2006 | `null` | [极简生活法则 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%9E%81%E7%AE%80%E7%94%9F%E6%B4%BB%E6%B3%95%E5%88%99%20%E7%90%86%E6%9F%A5%E5%BE%B7%C2%B7%E6%B3%B0%E6%99%AE%E5%8B%92%202006&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-second-sex` | 第二性 | 西蒙娜·德·波伏娃 | 1949 | `null` | [第二性 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%AC%AC%E4%BA%8C%E6%80%A7%20%E8%A5%BF%E8%92%99%E5%A8%9C%C2%B7%E5%BE%B7%C2%B7%E6%B3%A2%E4%BC%8F%E5%A8%83%201949&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-selfish-gene` | 自私的基因 | 理查德·道金斯 | 1976 | `null` | [自私的基因 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%87%AA%E7%A7%81%E7%9A%84%E5%9F%BA%E5%9B%A0%20%E7%90%86%E6%9F%A5%E5%BE%B7%C2%B7%E9%81%93%E9%87%91%E6%96%AF%201976&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-silmarillion` | 精灵宝钻 | J.R.R. 托尔金 | 1977 | `null` | [精灵宝钻 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%B2%BE%E7%81%B5%E5%AE%9D%E9%92%BB%20J.R.R.%20%E6%89%98%E5%B0%94%E9%87%91%201977&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-social-animal` | 社会性动物 | 埃利奥特·阿伦森 | 1972 | `null` | [社会性动物 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A4%BE%E4%BC%9A%E6%80%A7%E5%8A%A8%E7%89%A9%20%E5%9F%83%E5%88%A9%E5%A5%A5%E7%89%B9%C2%B7%E9%98%BF%E4%BC%A6%E6%A3%AE%201972&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-sovereign-individual` | 主权个人 | 詹姆斯·戴尔·戴维森、威廉·里斯-莫格 | 1997 | `null` | [主权个人 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B8%BB%E6%9D%83%E4%B8%AA%E4%BA%BA%20%E8%A9%B9%E5%A7%86%E6%96%AF%C2%B7%E6%88%B4%E5%B0%94%C2%B7%E6%88%B4%E7%BB%B4%E6%A3%AE%E3%80%81%E5%A8%81%E5%BB%89%C2%B7%E9%87%8C%E6%96%AF-%E8%8E%AB%E6%A0%BC%201997&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-storied-life-2026` | 岛上书店 | 加布瑞埃拉·泽文 | 2014 | `null` | [岛上书店 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B2%9B%E4%B8%8A%E4%B9%A6%E5%BA%97%20%E5%8A%A0%E5%B8%83%E7%91%9E%E5%9F%83%E6%8B%89%C2%B7%E6%B3%BD%E6%96%87%202014&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-stranger` | 局外人 | 阿尔贝·加缪 | 1942 | `null` | [局外人 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B1%80%E5%A4%96%E4%BA%BA%20%E9%98%BF%E5%B0%94%E8%B4%9D%C2%B7%E5%8A%A0%E7%BC%AA%201942&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-structure-of-scientific-revolutions` | 科学革命的结构 | 托马斯·库恩 | 1962 | `null` | [科学革命的结构 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A7%91%E5%AD%A6%E9%9D%A9%E5%91%BD%E7%9A%84%E7%BB%93%E6%9E%84%20%E6%89%98%E9%A9%AC%E6%96%AF%C2%B7%E5%BA%93%E6%81%A9%201962&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-subtle-art-of-not-giving-a-fuck` | 不在乎的艺术 | 马克·曼森 | 2016 | `null` | [不在乎的艺术 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B8%8D%E5%9C%A8%E4%B9%8E%E7%9A%84%E8%89%BA%E6%9C%AF%20%E9%A9%AC%E5%85%8B%C2%B7%E6%9B%BC%E6%A3%AE%202016&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `the-tao-te-ching` | 道德经 | 老子 | -500 | `null` | [道德经 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%81%93%E5%BE%B7%E7%BB%8F%20%E8%80%81%E5%AD%90%20-500&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `thinking-fast-and-slow` | 思考，快与慢 | 丹尼尔·卡尼曼 | 2011 | `null` | [思考，快与慢 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%80%9D%E8%80%83%EF%BC%8C%E5%BF%AB%E4%B8%8E%E6%85%A2%20%E4%B8%B9%E5%B0%BC%E5%B0%94%C2%B7%E5%8D%A1%E5%B0%BC%E6%9B%BC%202011&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `thinking-in-systems` | 系统之美 | 德内拉·梅多斯 | 2008 | `null` | [系统之美 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%B3%BB%E7%BB%9F%E4%B9%8B%E7%BE%8E%20%E5%BE%B7%E5%86%85%E6%8B%89%C2%B7%E6%A2%85%E5%A4%9A%E6%96%AF%202008&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `three-body` | 三体 | 刘慈欣 | 2008 | `null` | [三体 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B8%89%E4%BD%93%20%E5%88%98%E6%85%88%E6%AC%A3%202008&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `to-live` | 活着 | 余华 | 1993 | `null` | [活着 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%B4%BB%E7%9D%80%20%E4%BD%99%E5%8D%8E%201993&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `tokio-2026` | 时生 | 东野圭吾 | 2001 | `null` | [时生 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E6%97%B6%E7%94%9F%20%E4%B8%9C%E9%87%8E%E5%9C%AD%E5%90%BE%202001&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `walden` | 瓦尔登湖 | 亨利·戴维·梭罗 | 1854 | `null` | [瓦尔登湖 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%93%A6%E5%B0%94%E7%99%BB%E6%B9%96%20%E4%BA%A8%E5%88%A9%C2%B7%E6%88%B4%E7%BB%B4%C2%B7%E6%A2%AD%E7%BD%97%201854&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `ways-of-seeing` | 观看之道 | 约翰·伯格 | 1972 | `null` | [观看之道 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E8%A7%82%E7%9C%8B%E4%B9%8B%E9%81%93%20%E7%BA%A6%E7%BF%B0%C2%B7%E4%BC%AF%E6%A0%BC%201972&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `we-are-as-gods` | 吾辈如神 | 彼得·戴曼迪斯、史蒂芬·科特勒 | 2026 | `null` | [吾辈如神 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%90%BE%E8%BE%88%E5%A6%82%E7%A5%9E%20%E5%BD%BC%E5%BE%97%C2%B7%E6%88%B4%E6%9B%BC%E8%BF%AA%E6%96%AF%E3%80%81%E5%8F%B2%E8%92%82%E8%8A%AC%C2%B7%E7%A7%91%E7%89%B9%E5%8B%92%202026&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `why-fish-dont-exist` | 鱼不存在 | 露露·米勒 | 2020 | `null` | [鱼不存在 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E9%B1%BC%E4%B8%8D%E5%AD%98%E5%9C%A8%20%E9%9C%B2%E9%9C%B2%C2%B7%E7%B1%B3%E5%8B%92%202020&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `why-read-the-classics` | 为什么读经典 | 伊塔洛·卡尔维诺 | 1991 | `null` | [为什么读经典 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%B8%BA%E4%BB%80%E4%B9%88%E8%AF%BB%E7%BB%8F%E5%85%B8%20%E4%BC%8A%E5%A1%94%E6%B4%9B%C2%B7%E5%8D%A1%E5%B0%94%E7%BB%B4%E8%AF%BA%201991&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `work-consumerism-new-poor` | 工作、消费主义和新穷人 | 齐格蒙特·鲍曼 | 1998 | `null` | [工作、消费主义和新穷人 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E5%B7%A5%E4%BD%9C%E3%80%81%E6%B6%88%E8%B4%B9%E4%B8%BB%E4%B9%89%E5%92%8C%E6%96%B0%E7%A9%B7%E4%BA%BA%20%E9%BD%90%E6%A0%BC%E8%92%99%E7%89%B9%C2%B7%E9%B2%8D%E6%9B%BC%201998&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `zen-and-minimalist-life` | 禅与极简生活 | 枡野俊明 | 2015 | `null` | [禅与极简生活 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A6%85%E4%B8%8E%E6%9E%81%E7%AE%80%E7%94%9F%E6%B4%BB%20%E6%9E%A1%E9%87%8E%E4%BF%8A%E6%98%8E%202015&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `zen-and-motorcycle-maintenance` | 禅与摩托车维修艺术 | 罗伯特·M·波西格 | 1974 | `null` | [禅与摩托车维修艺术 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E7%A6%85%E4%B8%8E%E6%91%A9%E6%89%98%E8%BD%A6%E7%BB%B4%E4%BF%AE%E8%89%BA%E6%9C%AF%20%E7%BD%97%E4%BC%AF%E7%89%B9%C2%B7M%C2%B7%E6%B3%A2%E8%A5%BF%E6%A0%BC%201974&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |
| `zero-to-one` | 从零到一 | 彼得·蒂尔 | 2014 | `null` | [从零到一 豆瓣搜索](https://search.douban.com/book/subject_search?search_text=%E4%BB%8E%E9%9B%B6%E5%88%B0%E4%B8%80%20%E5%BD%BC%E5%BE%97%C2%B7%E8%92%82%E5%B0%94%202014&cat=1001) | 待核；无唯一条目确认，走搜索兜底 |

### 4.3 电影 subject 候选（待人工打开复核）

下列候选来自豆瓣公开搜索结果的标题/原名/年份匹配；详情页本轮会跳转安全校验，因此**不是已确认直链**。它们只供用户逐条打开后回填对应电影段落的 `doubanUrl`，不能替代全量登记中的搜索兜底。

| id | 候选 subject URL | 匹配说明 |
|---|---|---|
| `breaking-bad` | https://movie.douban.com/subject/2373195/ | 结果为《绝命毒师 第一季》；源记录未写季数，待确认系列/季链接 |
| `cinema-paradiso` | https://movie.douban.com/subject/1291828/ | 标题、原名、1988 年匹配 |
| `fight-club` | https://movie.douban.com/subject/1292000/ | 标题、原名、1999 年匹配 |
| `forrest-gump` | https://movie.douban.com/subject/1292720/ | 标题、原名、1994 年匹配 |
| `inception` | https://movie.douban.com/subject/3541415/ | 标题、原名、2010 年匹配 |
| `interstellar` | https://movie.douban.com/subject/1889243/ | 标题、原名、2014 年匹配 |
| `leon-the-professional` | https://movie.douban.com/subject/1295644/ | 原名显示 Léon；待确认是否对应完整英文名 |
| `lonesome-dove` | https://movie.douban.com/subject/1304605/ | 1989 电视迷你剧候选，待确认条目类型 |
| `schindlers-list` | https://movie.douban.com/subject/1295124/ | 待人工确认标题、年份与版本 |
| `the-dark-knight` | https://movie.douban.com/subject/1851857/ | 待人工确认标题、年份 |
| `the-godfather` | https://movie.douban.com/subject/1291841/ | 待确认 1972 电影而非同名作品 |
| `the-shawshank-redemption` | https://movie.douban.com/subject/1292052/ | 标题、原名、1994 年匹配 |

## 5. 版权与引用核对

### 5.1 处理结论

- 本文只保留短句候选，不复制段落；所有“待核”内容不得在用户确认前落库。
- 电影新增候选均缺具体发行版和时间码，故 `timestamp: "待核"`，不能用估算值替代。确定片源后，以字幕文件逐条取首个说话时间点，并在 `source` 写清片源/字幕版本。
- 书的页码随译本变化；现有数据的 `page` 只作为线索，未注明 ISBN/版次，不能当成可复核页码。补句应改为章节名，或由用户指定版本后补页码。
- `cognitive-awakening-revisit` 现有文件包含“推荐语”“书籍信息”“一段原文”正文块；产品规格只保留简介/人物/五句话/豆瓣，建议迁移时删除正文块，并把原文压缩为短句后重新核对。
- `island-bookstore` 与 `the-storied-life-2026` 同名同作者同年，后者 id 不能通过作品名唯一定位；必须先确认它是否为重复记录或不同版次。
- `brief-history-intelligence-2026` 的标题/作者/年份组合未能在本轮检索中确认唯一出版物，3 个新增 quote 全部保留为待核占位，不应视为已完成书摘。

### 5.2 现有数据中疑似过长或不可核的内容

| 记录 | 问题 | 建议 |
|---|---|---|
| `cinema-paradiso` | 现有第 1 条含多句合并，约 30 字；第 4 条更像策展文案而非可定位对白 | 拆成单一短句；按字幕核对是否为对白；若为二次创作则删除 |
| `interstellar` | 现有第 3 条为长段对白，约 36 字 | 保留不超过一短句，附具体字幕版本和时间码 |
| `lonesome-dove` | 现有 3 条无法从源文件追到片源/集数；该作品是电视迷你剧，单一时间码不够 | 增加季/集 + 片源；时间码按具体集数记录 |
| `cognitive-awakening-revisit` | 含 4 条句子且另有“一段原文”正文块，来源/版次缺失 | 删除正文块；每条补章节或标待核 |
| `island-bookstore` | 现有第 3、4 条为较长段落；不同中文译本措辞差异大 | 只留一句短摘录，绑定译本/章节 |
| `the-storied-life-2026` | 与 `island-bookstore` 重复标题、作者、年份 | 先确认 id 语义，不能直接合并或写同一豆瓣链接 |
| `brief-history-intelligence-2026` | 书目本身与作者组合待核，现有两条也无版本来源 | 用户提供 ISBN/出版社后再补句 |

## 6. 待用户确认清单

1. 为每部电影指定片源（院线/蓝光/流媒体及字幕语言/版本），否则 23 条新增候选无法产生合法 `HH:MM:SS`。
2. 确认 8 本书的出版社、译者、ISBN 或电子版版本；尤其是 `brief-history-intelligence-2026`、`the-storied-life-2026`。
3. 确认豆瓣唯一条目后，把全量登记中的 `null` 替换为 subject 直链；在此之前保持搜索兜底，不写猜测 id。
4. 确认是否接受把现有数据中疑似二次改写/长段引用删短或替换。

## 7. 待用户确认（集中清单）

以下项目在没有具体片源/版次/唯一条目证据时，**不能视为已完成，也不得直接落库**：

| 范围 | 条目 | 待确认内容 |
|---|---|---|
| 电影新增 | `breaking-bad`、`fight-club`、`forrest-gump`、`inception`、`interstellar`、`leon-the-professional`、`lonesome-dove`、`schindlers-list`、`the-dark-knight`、`the-godfather`、`the-shawshank-redemption` | 每部 2 条候选，共 22 条：原文/中文译法、说话角色、具体发行版字幕、`HH:MM:SS` 时间码 |
| 电影新增 | `cinema-paradiso` | 1 条候选：原文/中文译法、角色、具体发行版字幕、时间码 |
| 书新增 | `1587`、`brief-history-intelligence-2026`、`cognitive-awakening-revisit`、`deep-work`、`island-bookstore`、`robinson-crusoe-2026`、`the-storied-life-2026`、`tokio-2026` | 共 18 条：出版社/译者/ISBN 或电子版、短句原文、章节；页码只在版本确定后填写 |
| 豆瓣 | 全部 141 个 id | 逐条确认作品名 + 作者/导演 + 年份与唯一 subject；确认后替换 `null`，否则保留搜索兜底 |
| 数据清理 | `cognitive-awakening-revisit`、`island-bookstore`、`the-storied-life-2026`、`brief-history-intelligence-2026` | 长引文、正文块、重复书目或书目身份均待用户裁定 |

## 8. 本轮检索记录

- 规格：[`docs/SPEC.md`](../SPEC.md)，确认目标数量、字段与版权原则。
- 源数据：`daily-movie/src/data/movies/*.md`（12 个）与 `daily-book/src/data/books/*.md`（129 个）。
- SearXNG：本地实例用于查询豆瓣搜索结果；查询入口保留在每条 `doubanSearchFallback` 中。
- 电影脚本线索：部分候选句附 [IMSDb screenplay](https://imsdb.com/) 页面；IMSDb 不是发行字幕，仍必须以选定片源逐帧核对。
- OpenCLI：已尝试 Reddit 搜索，但当前网络安全策略对 Reddit `/by_id` 返回 403；GitHub adapter 当前仅提供 login/whoami，X adapter 未发现可用命令。因此没有把社交平台结果当作引用证据。
- 直接落库前必须重新核对：候选短句、说话角色、时间码、书籍章节/页码、豆瓣 subject 唯一性。
