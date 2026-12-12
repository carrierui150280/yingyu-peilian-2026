# 英语写作陪练

给一个初中生用的英语写作练习工具：**纸上写 → 手机自评 → 看整篇范文 + 关键句拆解 → 写三条复盘**。

在线地址（孩子手机直接打开，建议加到主屏幕）：
**https://carrierui150280.github.io/yingyu-peilian-2026/**

不是自动批改器。它让孩子在没人及时批改时也能完成一次完整的写作闭环；老师远程只需要看自评结果和“最没把握的地方”。

## 现在能做什么

怀化市中考 2010–2023 全部写作题（14 篇），加 2024–2026 湖南省卷 3 篇，共 17 篇：

| 年份 | 文体 | 题目 |
| --- | --- | --- |
| 2026 省卷 | 公众号投稿 | Small Actions Lead to a Bright Future |
| 2025 省卷 | 论坛跟帖 | Spending more time with family or friends? |
| 2024 省卷 | 发言稿 | Sports make us better |
| 2023 | 图表说明文 | How to keep healthy? |
| 2022 | 材料作文 | 劳动教育 |
| 2021 | 申请信 | 申请成为亚运会志愿者 |
| 2020 | 说明文 | How to behave well |
| 2019 | 说明文 | Protect ourselves, cherish our lives |
| 2018 | 记叙文 | The Nicest Teacher In My Heart |
| 2017 | 演讲稿 | 介绍阳光少年李明 |
| 2016 | 倡议书 | Growing up with good books |
| 2015 | 图表书信 | 假期活动调查回信 |
| 2014 | 书信 | 课外活动该干什么 |
| 2013 | 图表作文 | Our Dreams |
| 2012 | 仿写 | My vacation plan |
| 2011 | 书信 | 介绍我最好的朋友 |
| 2010 | 图表说明文 | Differences between a Chinese and an American class |

2023、2025、2026 三篇标了“以前练过”（已讲过、练过），其余是还没讲的。

每篇包含：题面、要求、已给开头结尾、要点清单、五项自查、按满分换算的自评档次、整篇范文（分段 + 每段作用）、要点对照、关键句拆解、三条复盘、可复制的小结。

## 孩子怎么用

1. 在作业本上按题目要求写作文（工具不要求打字）。
2. 写完拍照发给老师，然后在手机上点开对应题目。
3. 做自评：勾要点、五项自查、填词数、选分数档、写一句“最没把握的地方”。
4. 提交自评后才解锁范文：
   - 先看**整篇**：分几段、每段是做什么的、全文多少词；
   - 再看**要点对照**：你勾的要点和范文覆盖的差在哪；
   - 最后**挑几句**看：点句子展开译文、好在哪、还能怎么说。
5. 写三条“下次注意”，完成。下一篇打开时，首页会先显示这三条。
6. 点“复制这段小结”发给老师。

自评没提交，范文是看不到的。这是工具的核心：先自己判断，再对照答案。

## 老师怎么看结果

孩子发来的小结包含：日期、用时（打开计时才有）、词数、要点覆盖数、自评档次、五项自查勾选情况、最没把握的地方、三条复盘。作文原文在照片里。

你只需要判断两件事：他的自评准不准，以及他反复勾不上的自查项是哪一个。

## 文件

- `index.html`：界面和全部逻辑，单页，无后端、无账号、无外部依赖。
- `prompts.js`：题库数据。加题只改这个文件，不用动界面。

数据存在孩子手机的浏览器本地（localStorage），不上传。换手机、清缓存会丢记录，所以每篇完成后建议把小结发出来。

## 本地打开

直接双击 `index.html` 就能用（Chrome / Safari 均可）。手机上要让浏览器长期保存记录，建议用 HTTPS 地址访问，而不是本地文件。

## 内容来源与已处理的问题

- 题目和范文来自 `怀化英语 10-26` 文件夹中的真题原卷、解析版、教师版答案。
- **范文分段**：2010、2012、2016、2023 等年份的官方范文原本是一整段，按内容逻辑分成 2–4 段，句子未改；每篇底部写明了这一点。
- **2024 省卷**：原卷提示是图片，Cindy—排球、Frank—骑车、李华—篮球按官方解析范文还原，界面已标注。
- **2025 省卷**：论坛帖按原帖整理成表格；范文持“多陪家人”立场。
- **2026 省卷**：图示提示按解析版整理为“阅读、做家务 + 自己增加一条”。
- **2023**：官方例文 `paly`、`my shoulder` 等笔误已订正；`they are bad for health` 改为 `it is`。
- **2021**：`Last but not the least` 改为 `Last but not least`；`an outgoing girl` 改为 `an outgoing person`。
- **2015**：官方范文结尾写 winter vacation，题干是暑假，已改为 summer vacation。
- **2014**：官方范文把“旅游”写成自己的选择，与表格“Others think”不完全对应；保留为“我的观点”，并补上读书、上网的理由。
- **2013**：官方范文用了与表格不同的人名，已按题干表格改为 Li Xia / Lei Peng / Su Juan，并补上三个做法。
- **2012**：`make a good prepare`、`looking forwards` 等已订正。
- **2010**：`America education`、`Ru jia culture`、`humours` 已订正。
- 2021 的参考词汇是原题给出的；其他年份没有额外加词，避免提前泄露范文表达。

各篇的具体订正都写在范文页底部（`sourceNote` / `note`）。解析文件带“著作权属菁优网”声明，自用和小范围教学没问题，公开传播前建议改写范文和点评。

## 部署说明

- 现在托管在 **GitHub Pages**：仓库 `carrierui150280/yingyu-peilian-2026`，公开仓库，页面加了 `noindex` 和 `robots.txt`，链接不好被搜到，但源码可被访问。不想公开时随时可以删仓库，链接立刻失效。
- 没有放在 Cloudflare：`*.workers.dev` 在大陆网络基本不可达，且 Cloudflare Pages 需要先登录账号；如果以后有账号和自定义域名，可以再迁。
- 数据存在浏览器 localStorage，**按网址隔离**。换网址、换手机、清缓存都会丢记录，所以每篇完成后建议复制小结发出来。

## 待办

- [ ] 老师侧查看页：一次读多条小结，按错误类型归类
- [ ] 可选：AI 只做“自评是否准确”的校验，不直接批作文

## 加题格式

在 `prompts.js` 的数组里追加一项：

```
id, year, paper, genre, title,
fullScore, wordNote, timeLimit, practiced,
task[], requirements[],
table{columns[{label,items[]}]} | null,
tableNote, sample{title,text} | null,
givenStart, givenEnd,
points[{id,group,text}],
vocabulary[{en,cn}] | null,
model{ structure, paras[{label,role,text,given?}] },
modelPoints[pointId],
highlights[{para,point,en,cn,tip,alt}],
sourceNote, note
```

- `modelPoints` 用来算“范文覆盖了哪些要点”，必须和 `points` 的 id 对应。
- `highlights[].para` 是段落下标，决定关键句挂在第几段下。
- 自评分数按 `fullScore` 自动换算五档（10 分卷、15 分卷、20 分卷都适用）。
