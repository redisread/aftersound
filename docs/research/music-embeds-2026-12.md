# 音乐官方 Embed 核验（2026-12-30）

核验标准：官方平台页面同时能确认曲名、艺人和当前目录记录的录音版本（专辑 / Original 或 Acoustic Version）；只把能确认的条目写入 `meta.player`。Spotify 使用官方 track 页面与官方 oEmbed；YouTube 使用官方 MV 或官方自动生成音频，Live、翻唱和无法确认上传方的结果不采用。

| ID | 目录版本 | 核验结果 | 官方 Embed / 依据 |
| --- | --- | --- | --- |
| `akira-kosemura-summer-ghost` | Summer Ghost / Akira Kosemura / Summer Ghost Original Soundtrack / Original | 已核验 | [Spotify track](https://open.spotify.com/track/57DldLQx7nHGaeb3cwBgMp) · [Spotify oEmbed](https://open.spotify.com/oembed?url=https://open.spotify.com/track/57DldLQx7nHGaeb3cwBgMp) |
| `chen-hongyu-ideal-thirty` | 理想三旬 / 陈鸿宇 / 浓烟下的诗歌电台 / Original | 已核验 | [Spotify track](https://open.spotify.com/track/0pCx1pXDddmuhcsMXGurwD) · [Spotify oEmbed](https://open.spotify.com/oembed?url=https://open.spotify.com/track/0pCx1pXDddmuhcsMXGurwD) |
| `hua-chengyu-dialogue-with-mars` | 与火星的孩子对话 / 华晨宇 / Single / Original | 已核验 | [Official MV](https://www.youtube.com/watch?v=FK1C78KnQwU) · YouTube 搜索结果标注为 HuaChenyu Official Artist Channel |
| `jay-chou-cant-open-mouth` | 开不了口 / 周杰伦 / 范特西 / Original | 未写入 | 未找到能确认官方上传方且匹配当前录音的 Embed；结果为非官方上传或翻唱 |
| `khalil-fong-three-person-tour` | 三人游 / 方大同 / 橙月 / Original | 未写入 | 只找到 Live / 电视节目版本，和当前 Original 不一致 |
| `liang-bo-sunset-boulevard` | 日落大道 / 梁博 / 迷藏 / Original | 已核验 | [Spotify track](https://open.spotify.com/track/7qIm3F7GqOrigJsKadawEZ) · [Spotify oEmbed](https://open.spotify.com/oembed?url=https://open.spotify.com/track/7qIm3F7GqOrigJsKadawEZ) |
| `lost-train-palomas-blancos` | 白兰鸽巡游记 / 丢火车乐队 / 游歌 - EP / Original | 已核验 | [Official audio](https://www.youtube.com/watch?v=prkxriteBDs) · YouTube 搜索结果标注为 StreetVoice Taiwan 提供的官方自动生成音频 |
| `miserable-faith-road-song` | 公路之歌 / 痛仰乐队 / 不要停止我的音乐 / Original | 已核验 | [Official audio](https://www.youtube.com/watch?v=ifJzxwyzVvo) · YouTube 搜索结果标注为 StreetVoice Taiwan 提供的官方自动生成音频 |
| `passenger-let-her-go-acoustic` | Let Her Go / Passenger / All the Little Lights (Deluxe) / Acoustic Version | 已核验 | [Spotify track](https://open.spotify.com/track/5K2GJ0o2ep2YYzWhBdogjF) · [Spotify oEmbed](https://open.spotify.com/oembed?url=https://open.spotify.com/track/5K2GJ0o2ep2YYzWhBdogjF) |
| `steve-chou-qing-hua` | 青花 / 周传雄 / 蓝色土耳其 / Original | 未写入 | Spotify 搜索候选未匹配曲名；YouTube 结果为现场 / 非当前录音版本 |
| `yoga-lin-lying` | 说谎 / 林宥嘉 / 感官/世界 / Original | 未写入 | 只找到现场演出或无法确认版本的结果；未写入 Live Embed |
| `zhao-lei-i-remember` | 我记得 / 赵雷 / 署前街少年 / Original | 已核验 | [Spotify track](https://open.spotify.com/track/6uX9sbf45j372gZzZjiWm9) · [Spotify oEmbed](https://open.spotify.com/oembed?url=https://open.spotify.com/track/6uX9sbf45j372gZzZjiWm9) |

共核验 12 首，写入 8 首，保留 4 首无 `player` 配置。未核验条目仍展示播放器卡片，但只显示现有 Apple Music 版本链接；不会猜测 ID、伪造 Embed URL 或改成不匹配的 Live / 翻唱录音。
