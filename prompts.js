/* 英语写作陪练 · 题库
 * 覆盖：怀化市中考英语 2010–2023 全部写作题 + 湖南省卷 2024（新题型参考）
 * 题面来源：各年真题原卷 / 解析版 / 教师版
 * 范文来源：官方解析版、教师版答案中的参考范文
 * 处理原则：
 *   1. 明显笔误、与题干表格不一致的人名，做最小订正，并在每篇 note 里写明；
 *   2. 范文分段按内容逻辑重排，便于看结构，不改变句子；
 *   3. 逐句拆解只挑关键句，完整文章在 model.paras 里。
 */
window.PROMPTS = [
  {
    id: "2026-hunan-small-actions",
    year: 2026,
    paper: "湖南省中考",
    genre: "公众号投稿",
    title: "Small Actions Lead to a Bright Future",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    practiced: true,
    task: [
      "为了引导青少年阳光健康地成长，某英语公众号计划做一期以“Small Actions Lead to a Bright Future”为主题的推文。请根据以下信息写一篇 80 词左右的英语短文投稿。",
      "图示提示：阅读（do some reading）、做家务（do housework）；并结合自身实际，至少再增加一条其他信息（如定期运动、做志愿活动）。"
    ],
    requirements: [
      "文中须包含图示中已给提示信息，并结合自身实际，至少再增加一条其他信息",
      "不得出现真实人名、校名和地名",
      "词数 80 左右；开头已给出，不计入总词数"
    ],
    table: {
      columns: [
        { label: "图示提示", items: ["do some reading", "do housework"] },
        { label: "自己增加", items: ["至少再写一条，如 exercise regularly / volunteer in the community"] }
      ]
    },
    tableNote: "原卷提示为图示，文字按解析版说明整理；实际作答时至少要写到阅读、做家务，再自己补一条。",
    givenStart: "Small Actions Lead to a Bright Future\nA bright future starts with small actions. I'd like to share my opinions.",
    givenEnd: "",
    points: [
      { id: "x1", group: "内容要点", text: "阅读的作用（开阔眼界、独立思考、增长智慧）" },
      { id: "x2", group: "内容要点", text: "做家务的作用（学会照顾自己、理解家人辛苦）" },
      { id: "x3", group: "内容要点", text: "自己增加的一条行动及作用（运动、志愿服务等）" },
      { id: "x4", group: "内容要点", text: "结尾总结：小事坚持做，未来会更好" },
      { id: "x5", group: "结构", text: "开头接住已给句子，正文分点，结尾收束" }
    ],
    model: {
      structure: "三段式 · 开头（已给）→ 三条小行动 → 总结升华",
      paras: [
        { label: "第一段 · 开头（已给）", role: "点题：美好的未来从小事开始，下面分享我的看法", given: true, text: "Small Actions Lead to a Bright Future. A bright future starts with small actions. I'd like to share my opinions." },
        { label: "第二段 · 三条小行动", role: "First 阅读、Second 做家务、Third 运动，每条都写“做什么 + 有什么用”", text: "First, doing some reading can open our eyes and make us think independently. Reading various books, we can gain wisdom. Second, doing housework regularly helps us learn to look after ourselves well. It makes us gradually understand the hard work that our family members bear. Third, exercising regularly helps build up our body and make us energetic enough to face challenges." },
        { label: "第三段 · 总结", role: "承认小事简单，但强调积累，用 If 条件句收尾", text: "These small actions might seem simple, but they help us grow little by little. If we keep doing them, we will have a bright future." }
      ]
    },
    modelPoints: ["x1", "x2", "x3", "x4", "x5"],
    highlights: [
      { para: 1, point: "x1", en: "First, doing some reading can open our eyes and make us think independently.", cn: "首先，阅读能开阔我们的眼界，让我们独立思考。", tip: "动名词 doing 作主语；open our eyes / think independently 两个作用并列。", alt: "First, reading helps us see more and think for ourselves." },
      { para: 1, point: "x1", en: "Reading various books, we can gain wisdom.", cn: "读各种各样的书，我们能获得智慧。", tip: "现在分词短语放句首作状语，句子更紧凑。", alt: "By reading different books, we can gain wisdom." },
      { para: 1, point: "x2", en: "It makes us gradually understand the hard work that our family members bear.", cn: "它让我们慢慢理解家人承担的辛苦。", tip: "make sb do + that 定语从句，把“做家务的意义”写具体。", alt: "It helps us understand how hard our family works." },
      { para: 2, point: "x4", en: "These small actions might seem simple, but they help us grow little by little.", cn: "这些小事也许看起来简单，但它们帮助我们一点点成长。", tip: "might seem... but... 先让步再转折，适合总结。", alt: "These actions are simple, but they make a big difference." },
      { para: 2, point: "x4", en: "If we keep doing them, we will have a bright future.", cn: "如果我们坚持做下去，我们会有光明的未来。", tip: "If 条件句 + keep doing，直接呼应标题。", alt: "Keep doing them, and we will have a bright future." }
    ],
    sourceNote: "范文出自 2026 年湖南省中考英语试题解析版（例文）。"
  },

  {
    id: "2025-hunan-family",
    year: 2025,
    paper: "湖南省中考",
    genre: "论坛跟帖",
    title: "Spending more time with family or friends?",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    practiced: true,
    task: [
      "在假期，我们应该更多地陪伴家人还是朋友呢？在学校英语论坛上，同学们以此为话题发帖讨论。假如你是李华，请你跟帖参与讨论。",
      "内容包括：（1）陈述你的观点并说明理由；（2）结合观点，介绍你的假期计划。"
    ],
    requirements: [
      "文中不得出现真实姓名和校名等信息",
      "写作词数为 80 个左右"
    ],
    table: {
      columns: [
        { label: "Mike · 2 分钟前", items: ["想多陪家人", "打算在家帮忙照看弟弟"] },
        { label: "Gina · 5 分钟前", items: ["更想多陪朋友", "准备一起讨论项目或做志愿者"] }
      ]
    },
    tableNote: "原帖在论坛界面里，这里按原帖内容整理成表格。",
    givenStart: "",
    givenEnd: "",
    points: [
      { id: "y1", group: "内容要点", text: "明确观点：更想陪家人（或朋友）" },
      { id: "y2", group: "内容要点", text: "给出理由（爱、支持、共同话题等）" },
      { id: "y3", group: "内容要点", text: "假期计划：具体做哪几件事" },
      { id: "y4", group: "内容要点", text: "计划与观点一致，能自圆其说" },
      { id: "y5", group: "内容要点", text: "可顺带交代另一方（如给朋友打电话）" }
    ],
    model: {
      structure: "两段式 · 观点与理由 → 假期计划",
      paras: [
        { label: "第一段 · 观点与理由", role: "第一句直接表态，第二句给两条理由", text: "I think we should spend more time with family during holidays. Family members give us unconditional love and support, and holidays are the perfect time to strengthen these bonds." },
        { label: "第二段 · 假期计划", role: "先写陪家人的具体安排，再补一句朋友，最后回扣观点", text: "During this vacation, I plan to help my parents with housework and cook meals together. We will also visit my grandparents, as they always enjoy sharing stories with me. Of course, I won't forget my friends—I will make a video call to them every week and meet for a short outing. But family comes first because they are my lifelong pillars." }
      ]
    },
    modelPoints: ["y1", "y2", "y3", "y4", "y5"],
    highlights: [
      { para: 0, point: "y1", en: "I think we should spend more time with family during holidays.", cn: "我认为假期我们应该多花时间陪家人。", tip: "跟帖第一句就表态，别让读者猜你的立场。", alt: "In my opinion, family should come first during holidays." },
      { para: 0, point: "y2", en: "Family members give us unconditional love and support, and holidays are the perfect time to strengthen these bonds.", cn: "家人给我们无条件的爱与支持，假期正是加深这些纽带的好时机。", tip: "unconditional love / strengthen bonds 两个短语把理由写得有分量。", alt: "Our family always support us, so holidays are a good time to stay together." },
      { para: 1, point: "y3", en: "During this vacation, I plan to help my parents with housework and cook meals together.", cn: "这个假期，我打算帮父母做家务，一起做饭。", tip: "plan to do + help sb with sth，计划要落到具体动作。", alt: "This holiday I will do housework and cook with my parents." },
      { para: 1, point: "y3", en: "We will also visit my grandparents, as they always enjoy sharing stories with me.", cn: "我们还会去看望爷爷奶奶，因为他们总喜欢和我分享故事。", tip: "as 引导原因状语从句，补出“为什么去看爷爷奶奶”。", alt: "We will visit my grandparents because they love telling me stories." },
      { para: 1, point: "y5", en: "Of course, I won't forget my friends—I will make a video call to them every week and meet for a short outing.", cn: "当然，我也不会忘了朋友——我会每周和他们视频，并短聚一次。", tip: "先让一步再补充，观点更周全，不会显得非此即彼。", alt: "I will also keep in touch with my friends by calling them." },
      { para: 1, point: "y4", en: "But family comes first because they are my lifelong pillars.", cn: "但家人优先，因为他们是我一生的支柱。", tip: "come first / lifelong pillars 收尾有力，回扣观点。", alt: "Family always comes first for me." }
    ],
    sourceNote: "范文出自 2025 年湖南省中考英语真题解析版（例文）。",
    note: "范文持“多陪家人”的立场；写“多陪朋友”同样可以，结构照搬：先表态、再理由、再计划、最后回扣。"
  },
  {
    id: "2024-hunan-sports",
    year: 2024,
    paper: "湖南省中考",
    genre: "发言稿",
    title: "Sports make us better",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "英语课上老师要求以“Sports make us better”为话题开展三人一组的讨论。假定你是李华，将代表小组在全班发言，请根据以下信息写一篇英文发言稿，内容包括：",
      "（1）介绍你们各自喜欢的运动；（2）谈谈运动对你们的影响。"
    ],
    requirements: [
      "文中不得出现人名、校名等真实信息",
      "词数 80 左右，开头和结尾已给出，不计入总词数"
    ],
    table: {
      columns: [
        { label: "Cindy", items: ["volleyball"] },
        { label: "Frank", items: ["cycling"] },
        { label: "Li Hua", items: ["basketball"] }
      ]
    },
    tableNote: "原卷此处的提示是图片。图片内容按官方解析范文还原：Cindy 喜欢排球，Frank 喜欢骑车，李华喜欢篮球。",
    givenStart: "Hello, everyone.\nI'm Li Hua from Group One.",
    givenEnd: "That's all. Thank you.",
    points: [
      { id: "c1", group: "内容要点", text: "介绍 Cindy 喜欢的运动（排球 volleyball）" },
      { id: "c2", group: "内容要点", text: "介绍 Frank 喜欢的运动（骑车 cycling）" },
      { id: "c3", group: "内容要点", text: "介绍李华喜欢的运动（篮球 basketball）" },
      { id: "c4", group: "内容要点", text: "谈运动带来的影响（健康、自信、团队精神等，至少一条）" },
      { id: "c5", group: "格式", text: "发言稿格式：称呼、开场、结尾道谢" }
    ],
    model: {
      structure: "三段式 · 开场 → 分述三人 → 收尾",
      paras: [
        { label: "第一段 · 开场", role: "问好、自我介绍，说明发言任务", text: "Hello, everyone. I'm Li Hua from Group One. Below, on behalf of our group, I will report on our discussion." },
        { label: "第二段 · 主体", role: "按 Cindy → Frank → 我 的顺序，一人一句运动 + 一句影响", text: "Cindy's favorite sport is volleyball. She often plays volleyball with her friends. By playing volleyball, she has become more confident and healthy. Frank loves riding a bicycle best. By riding a bicycle, his body has become stronger and stronger. I like playing basketball. If I have time, I often go to the park to play basketball with my friends on weekends. Playing basketball has taught me the spirit of teamwork and never giving up." },
        { label: "第三段 · 收尾", role: "用已给的结束语收住发言", text: "That's all. Thank you." }
      ]
    },
    modelPoints: ["c1", "c2", "c3", "c4", "c5"],
    highlights: [
      { para: 1, point: "c5", en: "Below, on behalf of our group, I will report on our discussion.", cn: "下面，我代表我们小组汇报讨论结果。", tip: "on behalf of 是发言稿里“代表小组”的地道说法。", alt: "I'd like to share our group's ideas with you." },
      { para: 1, point: "c1", en: "By playing volleyball, she has become more confident and healthy.", cn: "通过打排球，她变得更自信、更健康了。", tip: "By doing 开头 + 现在完成时，一句话写出“运动的影响”。", alt: "Playing volleyball makes her more confident and healthy." },
      { para: 1, point: "c2", en: "By riding a bicycle, his body has become stronger and stronger.", cn: "通过骑车，他的身体变得越来越强壮。", tip: "比较级 + and + 比较级，表示“越来越……”。", alt: "Riding a bicycle makes him stronger and stronger." },
      { para: 1, point: "c4", en: "Playing basketball has taught me the spirit of teamwork and never giving up.", cn: "打篮球教会了我团队精神和永不放弃。", tip: "动名词作主语 + 现在完成时，是全文的高分句。", alt: "Basketball teaches me to work with others and never give up." }
    ],
    sourceNote: "范文出自 2024 年湖南省中考英语真题解析卷。",
    note: "2024 省卷原卷提示为图片，人物与运动按解析范文还原；这一篇不是怀化市卷，是省统一命题后的新题型，保留作参考。"
  },

  {
    id: "2023-huaihua-health",
    year: 2023,
    paper: "怀化市中考",
    genre: "图表说明文",
    title: "How to keep healthy?",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    practiced: true,
    task: [
      "健康对每个人都很重要，我们应该学会如何保持健康。请以“How to keep healthy?”为题，写一篇英语短文，向学校校刊投稿。"
    ],
    requirements: [
      "文章必须包含表格中的至少 4 个要点信息，可适当发挥",
      "文中不得出现真实的地名、校名和人名",
      "词数 80 左右；开头已给出，不计入总词数"
    ],
    table: {
      columns: [
        { label: "should（√）", items: ["do sports every day", "keep a balanced diet", "eat fruit and vegetables", "have enough sleep", "keep happy"] },
        { label: "shouldn't（×）", items: ["refuse to exercise", "have junk food", "stay up too late", "play computer games a lot", "sit for a long time"] }
      ]
    },
    givenStart: "Nowadays, people pay much more attention to health. It is necessary for everyone to learn some ways to keep healthy.",
    givenEnd: "",
    minPoints: 4,
    points: [
      { id: "p1", group: "should（√）", text: "每天做运动（do sports every day）" },
      { id: "p2", group: "should（√）", text: "保持均衡饮食（keep a balanced diet）" },
      { id: "p3", group: "should（√）", text: "多吃水果蔬菜（eat fruit and vegetables）" },
      { id: "p4", group: "should（√）", text: "睡眠充足（have enough sleep）" },
      { id: "p5", group: "should（√）", text: "保持心情愉快（keep happy）" },
      { id: "p6", group: "shouldn't（×）", text: "拒绝锻炼（refuse to exercise）" },
      { id: "p7", group: "shouldn't（×）", text: "吃垃圾食品（have junk food）" },
      { id: "p8", group: "shouldn't（×）", text: "熬夜太晚（stay up too late）" },
      { id: "p9", group: "shouldn't（×）", text: "玩太多电脑游戏（play computer games a lot）" },
      { id: "p10", group: "shouldn't（×）", text: "久坐不动（sit for a long time）" }
    ],
    model: {
      structure: "开头已给 + 两段建议（先 should，后 shouldn't）",
      paras: [
        { label: "第一段 · 开头（已给）", role: "交代话题：健康很重要，要学会保持健康", given: true, text: "Nowadays, people pay much more attention to health. It is necessary for everyone to learn some ways to keep healthy." },
        { label: "第二段 · 应该做", role: "运动、拒绝锻炼、均衡饮食、水果蔬菜、垃圾食品：该做与不该做混排", text: "We should do sports every day. We shouldn't refuse to exercise. Running for an hour every day is good for health. We should keep a balanced diet. Eat more fruit and vegetables. We shouldn't have junk food, because it is bad for health." },
        { label: "第三段 · 不该做", role: "熬夜、睡眠、游戏、久坐、心情：继续给建议，最后用 by doing 收尾", text: "We had better not stay up too late. Getting enough sleep is helpful. We shouldn't play computer games a lot. It is bad for our eyes. Sitting for a long time is also bad for our health. We may feel pain in our shoulders and back. We should keep happy. We can keep happy by listening to music and talking to our friends." }
      ]
    },
    modelPoints: ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9", "p10"],
    highlights: [
      { para: 2, point: "p6", en: "Running for an hour every day is good for health.", cn: "每天跑步一小时对健康有好处。", tip: "动名词 Running 作主语，比 We should run 更像书面表达。", alt: "It is good for our health to run for an hour every day." },
      { para: 2, point: "p7", en: "We shouldn't have junk food, because it is bad for health.", cn: "我们不应该吃垃圾食品，因为它对健康有害。", tip: "because 引导原因，一句话把“建议 + 理由”说完整。", alt: "Junk food is bad for health, so we shouldn't eat it." },
      { para: 2, point: "p8", en: "We had better not stay up too late.", cn: "我们最好别熬夜太晚。", tip: "had better not do 是提建议的另一种说法，避免全篇都是 should。", alt: "We shouldn't stay up too late." },
      { para: 2, point: "p4", en: "Getting enough sleep is helpful.", cn: "睡够觉是有帮助的。", tip: "动名词作主语，简短但语法含量高。", alt: "Enough sleep is important for us." },
      { para: 2, point: "p5", en: "We can keep happy by listening to music and talking to our friends.", cn: "我们可以通过听音乐和跟朋友聊天来保持愉快。", tip: "by doing 说“怎么做”，把建议落到方法上，适合收尾。", alt: "Listening to music and talking with friends can make us happy." }
    ],
    sourceNote: "范文出自 2023 年怀化市中考英语真题解析版（例文）。",
    note: "官方例文有 paly、my shoulder 等笔误，已订正；they are bad for health 改为 it is。原文是一整段，这里按 should / shouldn't 分成两段，句子未改。"
  },

  {
    id: "2022-huaihua-labor",
    year: 2022,
    paper: "怀化市中考",
    genre: "材料作文",
    title: "劳动教育",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "国家提出将“劳动教育（labor education）”纳入中小学国家课程方案，请结合自身的劳动经历，谈谈你对劳动教育的看法。内容包括：",
      "1. 你对劳动教育的看法：be good for health; relax from the hard study…",
      "2. 你自身的劳动经历及感受：at home: do the dishes; sweep the floor… at school: clean the classroom; water flowers…",
      "3. 你对劳动教育课程的建议：offer different kinds of labor classes; hold competitions about labor skills…"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "包含以上所有信息，可适当发挥",
      "词数 80 左右；文章开头已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "It's reported that labor education will be included in the education of middle schools and primary schools in China. I think",
    givenEnd: "",
    points: [
      { id: "l1", group: "内容要点", text: "对劳动教育的看法 + 理由（健康、放松等）" },
      { id: "l2", group: "内容要点", text: "在家的劳动经历（洗碗、扫地等）" },
      { id: "l3", group: "内容要点", text: "在学校的劳动经历（打扫教室、浇花等）" },
      { id: "l4", group: "内容要点", text: "对课程的建议（开设课程、办比赛等）" },
      { id: "l5", group: "结构", text: "开头接住已给句子，不重复题意" }
    ],
    model: {
      structure: "四段式 · 看法 → 经历 → 建议 → 期望",
      paras: [
        { label: "第一段 · 看法（已给开头）", role: "接住题目开头，表明“有必要”，给出两个理由", given: true, text: "It's reported that labor education will be included in the education of middle schools and primary schools in China. I think it's necessary, because it is good for our health. We can relax from the hard study by doing labor." },
        { label: "第二段 · 经历", role: "先家里、后学校，各列两三个具体劳动", text: "I usually do labor at home, such as doing the dishes, sweeping the floor and taking out the rubbish. At school, I often clean the classroom and water flowers. I can not only keep healthy, but also develop good habits from it." },
        { label: "第三段 · 建议", role: "两条具体建议：开设课程、办技能比赛", text: "As for how to run the course in our school, I have some ideas. The school can offer different kinds of labor classes to teach us how to do the cleaning and grow plants. What's more, the school can also hold competitions about labor skills to see who is the best. Such activities make our school life more colorful and meaningful." },
        { label: "第四段 · 期望", role: "一句话收尾，表达期待", text: "I am looking forward to taking the course in the new term. I believe I will do well in it." }
      ]
    },
    modelPoints: ["l1", "l2", "l3", "l4", "l5"],
    highlights: [
      { para: 0, point: "l1", en: "I think it's necessary, because it is good for our health.", cn: "我认为很有必要，因为它对我们的健康有好处。", tip: "先表态、再给理由，是最稳的观点句结构。", alt: "In my opinion, it is necessary for us to learn labor skills." },
      { para: 1, point: "l2", en: "I usually do labor at home, such as doing the dishes, sweeping the floor and taking out the rubbish.", cn: "我通常在家做家务，比如洗碗、扫地、倒垃圾。", tip: "such as 后面接动名词，一次给出三个具体例子，内容立刻变实。", alt: "At home, I often help with housework like washing dishes and sweeping the floor." },
      { para: 1, point: "l3", en: "I can not only keep healthy, but also develop good habits from it.", cn: "我不仅能保持健康，还能从中养成好习惯。", tip: "not only... but also 连接两个好处，适合总结经历。", alt: "Doing labor keeps me healthy and helps me form good habits." },
      { para: 2, point: "l4", en: "The school can offer different kinds of labor classes to teach us how to do the cleaning and grow plants.", cn: "学校可以开设不同种类的劳动课，教我们怎么做清洁、怎么种植物。", tip: "teach sb how to do 把建议写得具体可操作。", alt: "Different labor classes can be offered to teach us practical skills." },
      { para: 3, point: "l4", en: "I am looking forward to taking the course in the new term.", cn: "我期待下学期能上这门课。", tip: "look forward to doing 是结尾万能句，to 是介词。", alt: "I can't wait to take the course next term." }
    ],
    sourceNote: "范文出自 2022 年怀化市中考英语真题解析版（例文）。"
  },

  {
    id: "2021-huaihua-volunteer",
    year: 2021,
    paper: "怀化市中考",
    genre: "申请信",
    title: "申请成为亚运会志愿者",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "假定你是李华，2022 年亚运会将在杭州举行，你想成为一名志愿者，请用英语给组委会写一封信，内容包括：",
      "1. 擅长英语，口语很棒；2. 性格外向，乐于助人；3. 爱好运动，了解亚运会等。"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "包含以上所有信息，可适当发挥",
      "词数 80 左右，开头和结尾已给出，不计入总词数"
    ],
    table: null,
    givenStart: "Dear Sir/Madam,\nI am Li Hua, a middle school student. I'm glad to know that the Asian Games will be held in Hangzhou in 2022. I'm writing to apply to be a volunteer.",
    givenEnd: "Yours,\nLi Hua",
    vocabulary: [
      { en: "be good at / do well in", cn: "擅长" },
      { en: "spoken English", cn: "英语口语" },
      { en: "outgoing", cn: "外向的" },
      { en: "be ready to help others", cn: "乐于助人" }
    ],
    points: [
      { id: "a1", group: "内容要点", text: "擅长英语，口语好（be good at English / spoken English）" },
      { id: "a2", group: "内容要点", text: "性格外向，乐于助人（outgoing / ready to help others）" },
      { id: "a3", group: "内容要点", text: "爱好运动，了解亚运会（like sports / know about the Asian Games）" },
      { id: "a4", group: "格式", text: "书信格式完整：称呼、正文、结尾、署名" }
    ],
    model: {
      structure: "三段式 · 自我介绍与目的 → 三个优势 → 礼貌收尾",
      paras: [
        { label: "第一段 · 开头（已给）", role: "称呼、自我介绍、写信目的：申请志愿者", given: true, text: "Dear Sir/Madam, I am Li Hua, a middle school student. I'm glad to know that the Asian Games will be held in Hangzhou in 2022. I'm writing to apply to be a volunteer." },
        { label: "第二段 · 主体", role: "Firstly / Secondly / Last but not least 分三条讲优势", text: "Firstly, I'm good at English, especially spoken English, which will be useful to communicate with foreigners. Secondly, I am an outgoing person and I'm ready to help others. So I can cooperate with others well. Last but not least, I like sports. I want to know more about the Asian Games. I hope to take part in the Asian Games one day." },
        { label: "第三段 · 结尾", role: "礼貌请求机会 + 期待回复 + 署名", text: "I would be grateful if you could give me the opportunity. I'm looking forward to your reply. Yours, Li Hua" }
      ]
    },
    modelPoints: ["a1", "a2", "a3", "a4"],
    highlights: [
      { para: 0, point: "a4", en: "I'm writing to apply to be a volunteer.", cn: "我写信是想申请成为志愿者。", tip: "I'm writing to... 是申请信交代目的的标准句。", alt: "I am writing to apply for the position of a volunteer." },
      { para: 1, point: "a1", en: "Firstly, I'm good at English, especially spoken English, which will be useful to communicate with foreigners.", cn: "首先，我擅长英语，尤其是口语，这对和外国人交流很有用。", tip: "which 引导非限制性定语从句，是这篇最亮的句子。", alt: "Firstly, I do well in English and I can speak English well." },
      { para: 1, point: "a2", en: "So I can cooperate with others well.", cn: "所以我能和别人很好地合作。", tip: "so 引出结果，把“外向”变成“能合作”的能力。", alt: "That's why I can work well with others." },
      { para: 1, point: "a3", en: "Last but not least, I like sports.", cn: "最后但同样重要的是，我喜欢运动。", tip: "Last but not least 是列举三点的收尾必备短语。", alt: "Finally, I am interested in sports." },
      { para: 2, point: "a4", en: "I would be grateful if you could give me the opportunity.", cn: "如果您能给我这个机会，我将非常感激。", tip: "申请信结尾的礼貌句，背下来能反复用。", alt: "I would be thankful if I could get this chance." }
    ],
    sourceNote: "范文出自 2021 年怀化市中考英语真题答案版（例文）。",
    note: "Last but not the least 已订正为 Last but not least；an outgoing girl 改为 an outgoing person，避免男生套用时出错；if you give me 改为 if you could give me。"
  },

  {
    id: "2020-huaihua-behave",
    year: 2020,
    paper: "怀化市中考",
    genre: "说明文",
    title: "How to behave well",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "文明礼貌表现的不仅是个人形象、城市形象、市民素质，也在一定程度上反映了社会的文明程度。为配合我市开展“创建文明城市”活动，学校号召学生在校内校外做一个文明的中学生，特举办“How to behave well”为主题的英文征文比赛。请根据以下提示，写一篇短文。",
      "1. be on time and honest; be polite and friendly to others; help others",
      "2. respect parents and teachers; help parents do housework",
      "3. follow the traffic rules; not make noise in public",
      "4. protect the environment; take care of flowers and trees; not throw litter everywhere",
      "5. ……（自己再补充一条）"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 左右；文章开头已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "To be a civilized student is very important for a student. Here is what we should do and shouldn't be allowed to do.",
    givenEnd: "",
    points: [
      { id: "b1", group: "内容要点", text: "守时、诚实、礼貌、乐于助人" },
      { id: "b2", group: "内容要点", text: "尊敬父母老师、帮父母做家务" },
      { id: "b3", group: "内容要点", text: "遵守交通规则、公共场所不喧哗" },
      { id: "b4", group: "内容要点", text: "保护环境、爱护花草、不乱扔垃圾" },
      { id: "b5", group: "内容要点", text: "结尾总结：每个人都文明，城市和学校会更好" }
    ],
    model: {
      structure: "四段式 · 开头（已给）→ 环境与家人 → 守时诚信与公共秩序 → 总结升华",
      paras: [
        { label: "第一段 · 开头（已给）", role: "点明主题：做文明学生很重要", given: true, text: "To be a civilized student is very important for a student. Here is what we should do and shouldn't be allowed to do." },
        { label: "第二段 · 环境与家人", role: "保护环境、爱护花草、尊敬父母老师、做家务", text: "As a middle school student, I think it's very important to keep our environment clean and tidy and take care of flowers and trees. Don't throw litter everywhere. And we should respect parents and teachers and help parents do housework." },
        { label: "第三段 · 守时诚信与公共秩序", role: "守时、守信、礼貌助人、遵守规则、公共场合不喧哗", text: "We are supposed to do everything on time and keep promises. Never lie to others or say dirty words. We should be polite to others and ready to help others in need. And remember to obey the traffic rules, family rules and school rules. We'd better not talk or laugh loudly in public." },
        { label: "第四段 · 总结", role: "用 If 条件句收尾，回到“城市更美”的主题", text: "If everyone behaves well, our city and school will become more and more beautiful." }
      ]
    },
    modelPoints: ["b1", "b2", "b3", "b4", "b5"],
    highlights: [
      { para: 1, point: "b4", en: "Don't throw litter everywhere.", cn: "不要到处乱扔垃圾。", tip: "祈使句直接给要求，短句让文章有节奏。", alt: "We shouldn't throw litter everywhere." },
      { para: 2, point: "b1", en: "We are supposed to do everything on time and keep promises.", cn: "我们应该按时做每件事，并且守信。", tip: "be supposed to 比 should 更正式，适合征文。", alt: "We should be on time and keep our promises." },
      { para: 2, point: "b3", en: "We'd better not talk or laugh loudly in public.", cn: "我们最好别在公共场合大声说笑。", tip: "in public 是“在公共场合”，一句话点出公共礼仪。", alt: "We shouldn't make noise in public places." },
      { para: 3, point: "b5", en: "If everyone behaves well, our city and school will become more and more beautiful.", cn: "如果每个人都举止文明，我们的城市和学校会越来越美。", tip: "If 条件句 + 比较级叠用，是标准的结尾升华句。", alt: "Our city will be a better place if everyone behaves well." }
    ],
    sourceNote: "范文出自 2020 年怀化市中考英语真题教师版（答案）。"
  },

  {
    id: "2019-huaihua-safety",
    year: 2019,
    paper: "怀化市中考",
    genre: "说明文",
    title: "Protect ourselves, cherish our lives",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "对于每个人来说，生命只有一次。注意安全，就是善待和珍惜生命的一种有效途径。每年因意外事故伤亡的中学生有很多，为了让自己健康平安成长，你该如何保护自己的人身安全呢？请根据提示，以“Protect ourselves, cherish our lives”为题，写一篇 80 词左右的短文。",
      "1. get on well with your classmates, not fight",
      "2. not swim alone, not swim in dangerous places",
      "3. surf the internet safely, not meet net-friend alone",
      "4. not smoke or drink wine, make sure your food is safe",
      "5. follow the traffic rules, walk on the zebra crossing when crossing the street",
      "6. ……（自己再补充一条）"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 左右；文章开头已经给出，不计入总词数"
    ],
    table: null,
    givenStart: "Life is only once for everybody. It's important to cherish our lives. As students, what should we do?",
    givenEnd: "",
    points: [
      { id: "s1", group: "内容要点", text: "和同学好好相处，不打架" },
      { id: "s2", group: "内容要点", text: "不独自游泳，不去危险水域" },
      { id: "s3", group: "内容要点", text: "安全上网，不单独见网友" },
      { id: "s4", group: "内容要点", text: "不吸烟不喝酒，注意食品安全" },
      { id: "s5", group: "内容要点", text: "遵守交通规则，走斑马线" },
      { id: "s6", group: "内容要点", text: "结尾用自己的话总结（如 Safety comes first）" }
    ],
    model: {
      structure: "三段式 · 开头（已给）→ 五条建议 → 总结",
      paras: [
        { label: "第一段 · 开头（已给）", role: "用问句引出“我们能做什么”", given: true, text: "Life is only once for everybody. It's important to cherish our lives. As students, what should we do?" },
        { label: "第二段 · 五条建议", role: "First / Second / Third / Fourth / What's more 逐条展开", text: "First, we should get on well with our classmates at school. Don't fight with them. If we really have trouble communicating with them, we can ask our teachers for help. Second, we shouldn't swim alone or swim in dangerous places. It is dangerous. Third, we should surf the Internet safely, and we shouldn't meet net-friends alone. Fourth, we had better not smoke or drink wine, and we must make sure our food is safe. What's more, there are more and more cars nowadays, so we must follow the traffic rules. We should walk on the zebra crossing when crossing the street." },
        { label: "第三段 · 总结", role: "回到主题：安全第一", text: "Safety comes first. So we must be careful at any moment." }
      ]
    },
    modelPoints: ["s1", "s2", "s3", "s4", "s5", "s6"],
    highlights: [
      { para: 1, point: "s1", en: "If we really have trouble communicating with them, we can ask our teachers for help.", cn: "如果我们真的和他们沟通有困难，可以向老师求助。", tip: "have trouble doing 是“做某事有困难”，比 can't talk 更准确。", alt: "We can turn to our teachers when we can't get along with them." },
      { para: 1, point: "s2", en: "Second, we shouldn't swim alone or swim in dangerous places.", cn: "第二，我们不应该独自游泳，也不应该在危险的地方游泳。", tip: "or 连接两个并列的否定内容，一句话覆盖两个要点。", alt: "We must not swim alone or in dangerous rivers." },
      { para: 1, point: "s4", en: "Fourth, we had better not smoke or drink wine, and we must make sure our food is safe.", cn: "第四，我们最好不吸烟不喝酒，并且要确保食品安全。", tip: "had better not do 表示强烈建议，两个要点用 and 合并。", alt: "We should say no to smoking and wine, and eat safe food." },
      { para: 1, point: "s5", en: "We should walk on the zebra crossing when crossing the street.", cn: "过马路时我们应该走斑马线。", tip: "when crossing 是状语从句的省略形式，写作里很好用。", alt: "We should use the zebra crossing to cross the street." },
      { para: 2, point: "s6", en: "Safety comes first.", cn: "安全第一。", tip: "三个词的短句收尾，比再写一句长句更有力。", alt: "Nothing is more important than safety." }
    ],
    sourceNote: "范文出自 2019 年怀化市中考英语真题解析版（例文）。"
  },

  {
    id: "2018-huaihua-teacher",
    year: 2018,
    paper: "怀化市中考",
    genre: "记叙文",
    title: "The Nicest Teacher In My Heart",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "每个人的一生中都会有令自己难以忘记的人。回想一下自己的成长过程，对你影响最深的老师是谁？请你根据以下要点提示，以“The Nicest Teacher In My Heart”为题，写一篇英语短文。",
      "要点：学科（Chinese / math / English...）；外貌（tall / short / of medium height / heavy / thin / ordinary-looking / beautiful / handsome...）；性格（friendly / kind / popular / love to smile...）；原因（do a good job / be strict with / be like a mother or father / encourage me to...）；其他……"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "内容可参考表格中的要点并适当发挥",
      "词数 80 左右；文章的开头已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "The Nicest Teacher In My Heart\nJunior high school days will be over. I have some special memories. One of them is about a teacher. In my heart,",
    givenEnd: "",
    points: [
      { id: "t1", group: "内容要点", text: "写明是哪一科老师（学科）" },
      { id: "t2", group: "内容要点", text: "外貌描写（身高、胖瘦、发型、眼镜等）" },
      { id: "t3", group: "内容要点", text: "性格特点（friendly / strict / kind 等）" },
      { id: "t4", group: "内容要点", text: "为什么对你影响深（鼓励、严格要求、像妈妈一样等）" },
      { id: "t5", group: "结构", text: "有具体事例或细节，不只是贴标签" }
    ],
    model: {
      structure: "四段式 · 点出老师 → 外貌 → 性格 → 影响与感谢",
      paras: [
        { label: "第一段 · 点题（已给开头）", role: "从初中回忆切入，点出最难忘的老师", given: true, text: "Junior high school days will be over. I have some special memories. One of them is about a teacher. In my heart, the nicest teacher is my Chinese teacher. Her family name is Wang, so I call her Miss Wang." },
        { label: "第二段 · 外貌", role: "身高、体型、头发、眼镜，四个短句勾出形象", text: "She isn't tall or short. She is of medium height. She is a little thin. She has long hair and always wears a pair of glasses. She is one of the best teachers in our school." },
        { label: "第三段 · 性格", role: "既 friendly 又 strict，用“像妈妈”具体化", text: "Miss Wang is friendly to every student, but she is very strict with us. She is also like a mother to me. She often encourages me to believe in myself and try my best to face any difficulty in studying." },
        { label: "第四段 · 影响", role: "用成绩变化证明影响，最后直接道谢", text: "Because of her, I fall in love with Chinese and get good grades. So I just want to say, “Thank you, Miss Wang.”" }
      ]
    },
    modelPoints: ["t1", "t2", "t3", "t4", "t5"],
    highlights: [
      { para: 1, point: "t2", en: "She isn't tall or short. She is of medium height.", cn: "她不高也不矮，中等身高。", tip: "否定并列 + be of medium height，比 She is not tall and not short 地道。", alt: "She is neither tall nor short." },
      { para: 2, point: "t3", en: "Miss Wang is friendly to every student, but she is very strict with us.", cn: "王老师对每个学生都很友好，但对我们要求很严格。", tip: "be friendly to / be strict with 两个固定搭配，一句话写出两面性格。", alt: "Miss Wang is kind but strict." },
      { para: 2, point: "t4", en: "She often encourages me to believe in myself and try my best to face any difficulty in studying.", cn: "她经常鼓励我相信自己，尽最大努力面对学习中的任何困难。", tip: "encourage sb to do + try one's best to do，两个动词短语连用。", alt: "She often tells me to believe in myself when I meet difficulties." },
      { para: 3, point: "t4", en: "Because of her, I fall in love with Chinese and get good grades.", cn: "因为她，我爱上了语文，成绩也变好了。", tip: "Because of + 名词，放在句首交代原因，比 because 从句更简洁。", alt: "She made me love Chinese and improve my grades." }
    ],
    sourceNote: "范文出自 2018 年怀化市中考英语真题教师版（One possible version）。"
  },

  {
    id: "2017-huaihua-liming",
    year: 2017,
    paper: "怀化市中考",
    genre: "演讲稿",
    title: "介绍阳光少年李明",
    fullScore: 10,
    wordNote: "80 左右",
    timeLimit: 15,
    task: [
      "怀化市各中小学正在开展“阳光校园，我们是好伙伴”活动。你的身边一定有很多品学兼优的阳光少年。请你根据表格所给的信息，写一篇关于你的好伙伴李明同学的演讲稿。",
      "Name: Li Ming；Class: Class 8, Grade 9；",
      "Behaviors: 1. be polite to everyone, say hello to teachers and classmates；2. get on well with others, make many friends, be ready to help others；3. be kind to other people, try his best to help people in need；",
      "Wishes: want to be a useful man in the future"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 词左右",
      "文章的开头和结尾已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "Good morning, everyone!\nToday I am glad to introduce a good friend of mine. His name is Li Ming.",
    givenEnd: "That's all. Thanks for listening!",
    points: [
      { id: "m1", group: "内容要点", text: "班级：Class 8, Grade 9" },
      { id: "m2", group: "内容要点", text: "礼貌：对每个人有礼貌，见老师同学问好" },
      { id: "m3", group: "内容要点", text: "人际关系：与人相处好、朋友多、乐于助人" },
      { id: "m4", group: "内容要点", text: "善良：尽力帮助有需要的人" },
      { id: "m5", group: "内容要点", text: "愿望：将来做一个有用的人" },
      { id: "m6", group: "格式", text: "演讲稿格式：开场问好、结尾道谢" }
    ],
    model: {
      structure: "三段式 · 开场（已给）→ 行为表现 → 愿望与收尾",
      paras: [
        { label: "第一段 · 开场（已给）", role: "问好，介绍演讲对象", given: true, text: "Good morning, everyone! Today I am glad to introduce a good friend of mine. His name is Li Ming." },
        { label: "第二段 · 行为表现", role: "班级 → 礼貌 → 相处 → 善良，逐条对应表格", text: "He is in Class 8, Grade 9. He is very polite. When he meets his teachers or classmates, he always says hello to them. He also gets on well with others and has made many friends. Whenever we have problems with our schoolwork, he is always ready to help us. He is kind to other people and often tries his best to help people in need." },
        { label: "第三段 · 愿望与收尾", role: "点出愿望，号召学习，用已给句子道谢", text: "Li Ming wants to be a useful man in the future. He is a model student for us and we should learn from him. That's all. Thanks for listening!" }
      ]
    },
    modelPoints: ["m1", "m2", "m3", "m4", "m5", "m6"],
    highlights: [
      { para: 1, point: "m2", en: "When he meets his teachers or classmates, he always says hello to them.", cn: "遇到老师或同学时，他总是向他们问好。", tip: "when 时间状语从句 + always，把“有礼貌”写成具体行为。", alt: "He always greets his teachers and classmates." },
      { para: 1, point: "m3", en: "Whenever we have problems with our schoolwork, he is always ready to help us.", cn: "每当我们功课上有问题，他总是乐意帮助我们。", tip: "whenever 引导让步/时间从句，比 when 更有“无论何时”的味道。", alt: "He is always ready to help us with our schoolwork." },
      { para: 1, point: "m4", en: "He is kind to other people and often tries his best to help people in need.", cn: "他对别人很友善，经常尽力帮助有需要的人。", tip: "try one's best to do + people in need，两个都是高频表达。", alt: "He often does his best to help those in need." },
      { para: 2, point: "m5", en: "He is a model student for us and we should learn from him.", cn: "他是我们的榜样，我们应该向他学习。", tip: "model student / learn from 是人物介绍类演讲的标准收尾。", alt: "We should all learn from him." }
    ],
    sourceNote: "范文出自 2017 年怀化市中考英语真题教师版（答案）。"
  },

  {
    id: "2016-huaihua-books",
    year: 2016,
    paper: "怀化市中考",
    genre: "倡议书",
    title: "Growing up with good books",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "亲爱的同学们，你们喜欢阅读吗？阅读能给我们带来快乐，获取知识，增长见识，但有一些同学占用了大部分业余时间去上网、玩游戏等。为此，怀化市各中小学开展“好书伴我成长”活动，倡议同学们多读书、读好书，让读书成为我们生活的一部分。请你根据活动主题并结合表格所给的信息，以“Growing up with good books”为题，用英语写一篇倡议书。",
      "We can: 1) get knowledge 2) open our minds …",
      "Some students: 1) watch TV, spend much time… 2) go on the Internet",
      "We should: 1) read more books 2) let it become a part of our life…"
    ],
    requirements: [
      "文中请勿使用真实人名、校名和地名",
      "词数 80 左右",
      "内容应包含表格中的要点并可适当发挥",
      "文章的开头已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "Growing up with good books\nMy dear friends,\nReading is very important.",
    givenEnd: "",
    points: [
      { id: "r1", group: "内容要点", text: "读书的好处：获取知识、开阔眼界" },
      { id: "r2", group: "内容要点", text: "部分同学的问题：花太多时间看电视、上网玩游戏" },
      { id: "r3", group: "内容要点", text: "倡议：多读书、读好书，让读书成为生活的一部分" },
      { id: "r4", group: "结构", text: "倡议书格式：称呼、正文、号召" }
    ],
    model: {
      structure: "三段式 · 好处 → 问题 → 倡议",
      paras: [
        { label: "第一段 · 好处（已给开头）", role: "从“阅读很重要”接下去，讲读书的两点好处", given: true, text: "My dear friends, reading is very important. We can get knowledge through reading. It can not only open our minds, but also make us clever and happier." },
        { label: "第二段 · 问题", role: "用 However 转折，指出部分同学把时间花在电视和游戏上", text: "Our study can be improved if we read more good books. The more we read, the more we will learn, and the brighter our future will become. However, some students spend much time watching TV or going online to play games. It takes much of their spare time." },
        { label: "第三段 · 倡议", role: "提出建议，用 Let's 号召收尾", text: "So I would like to suggest that everyone should read more books, especially classics, so that we can spread our Chinese traditional culture to the world. Let's start reading now and let it become a part of our life!" }
      ]
    },
    modelPoints: ["r1", "r2", "r3", "r4"],
    highlights: [
      { para: 0, point: "r1", en: "It can not only open our minds, but also make us clever and happier.", cn: "它不仅能开阔我们的眼界，还能让我们更聪明、更快乐。", tip: "not only... but also 并列两个好处，是倡议书里的高频句型。", alt: "Reading opens our minds and makes us happier." },
      { para: 1, point: "r1", en: "The more we read, the more we will learn, and the brighter our future will become.", cn: "我们读得越多，学到的就越多，未来也就越光明。", tip: "the + 比较级, the + 比较级，表示“越……越……”，是全文最亮的句子。", alt: "Reading more helps us learn more and have a brighter future." },
      { para: 1, point: "r2", en: "However, some students spend much time watching TV or going online to play games.", cn: "然而，有些同学花很多时间看电视或上网玩游戏。", tip: "spend time doing 是固定搭配；However 转折让文章有对比。", alt: "But some students spend too much time on TV and computer games." },
      { para: 2, point: "r3", en: "Let's start reading now and let it become a part of our life!", cn: "让我们现在就开始阅读，让它成为我们生活的一部分！", tip: "Let's 开头的祈使句，是倡议书最自然的收尾。", alt: "Let reading become part of our daily life." }
    ],
    sourceNote: "范文出自 2016 年怀化市中考英语真题教师版（答案）。"
  },

  {
    id: "2015-huaihua-vacation",
    year: 2015,
    paper: "怀化市中考",
    genre: "图表书信",
    title: "假期活动调查回信",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "假如你的名字是王红，是美国中学生迈克的笔友。他想了解一下中国学生的假期生活。下图是你对你班同学假期活动的调查报告。请你根据这个图表给你笔友写封回信，简述调查结果并谈谈你的暑假活动安排及理由。",
      "调查结果：全班 50 人，一半（25 人）待在家里，15 人参加志愿活动，10 人在国内或出国旅游。"
    ],
    requirements: [
      "信中请勿使用真实的校名和姓名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 左右",
      "文章的开头已给出，但不计入总词数"
    ],
    table: {
      columns: [
        { label: "假期活动（50 人）", items: ["stay at home — 25 人", "volunteer activities — 15 人", "travel in China or abroad — 10 人"] }
      ]
    },
    tableNote: "原卷是饼状图，数据按教师版范文中的描述还原。",
    givenStart: "Dear Mike,\nI'm glad to hear from you. Here are how my classmates spend their vacation.",
    givenEnd: "Yours,\nWang Hong",
    points: [
      { id: "v1", group: "内容要点", text: "调查结果：50 人中 25 人在家、15 人做志愿、10 人旅游" },
      { id: "v2", group: "内容要点", text: "自己的安排：做志愿者（或其它选择）" },
      { id: "v3", group: "内容要点", text: "给出理由（擅长、有意义、能提高英语等）" },
      { id: "v4", group: "格式", text: "书信格式：称呼、正文、结尾、署名" }
    ],
    model: {
      structure: "四段式 · 开头（已给）→ 调查结果 → 我的安排与理由 → 收尾",
      paras: [
        { label: "第一段 · 开头（已给）", role: "回应来信，说明要汇报调查结果", given: true, text: "Dear Mike, I'm glad to hear from you. Here are how my classmates spend their vacation. I did a survey about vacation activities among my classmates. Here are the results." },
        { label: "第二段 · 调查结果", role: "用 Among the fifty students 开头，把三组数据一次说清", text: "Among the fifty students taking part in the survey, half of them stay at home, fifteen of them take part in some volunteer activities, and the other ten students travel either in China or abroad." },
        { label: "第三段 · 我的安排", role: "先总说做志愿者，再用 First / also 展开两件事和理由", text: "As for me, I am going to volunteer my time to help others. First, I am going to visit an old people's home to cheer them up. I am good at singing and dancing, so I can put this love to good use by spending time with these elders. Helping children with their English at an after-school teaching center is also a good choice for me. English has always been my favorite subject and I am among the best English learners in my class. Not only can I take the chance to do something meaningful, but I can also improve my own English by teaching others." },
        { label: "第四段 · 收尾", role: "表达期待，礼貌结束", text: "I am sure I will have a busy and wonderful summer vacation. If you have more questions, please ask me. Yours, Wang Hong" }
      ]
    },
    modelPoints: ["v1", "v2", "v3", "v4"],
    highlights: [
      { para: 1, point: "v1", en: "Among the fifty students taking part in the survey, half of them stay at home, fifteen of them take part in some volunteer activities, and the other ten students travel either in China or abroad.", cn: "参与调查的五十名学生中，一半待在家里，十五人参加志愿活动，其余十人在国内或国外旅游。", tip: "一个长句把三组数据排完：half / fifteen / the other ten。", alt: "Half of the fifty students stay at home, fifteen volunteer, and ten travel." },
      { para: 2, point: "v2", en: "As for me, I am going to volunteer my time to help others.", cn: "至于我，我打算把时间投入志愿服务，帮助别人。", tip: "As for me 是从“大家”转到“我”的标配过渡语。", alt: "For me, I plan to do voluntary work." },
      { para: 2, point: "v3", en: "I am good at singing and dancing, so I can put this love to good use by spending time with these elders.", cn: "我擅长唱歌跳舞，所以能通过陪伴这些老人把我的爱好用上。", tip: "put... to good use 是“把……用好”，理由写得具体。", alt: "I can use my hobbies to make the old people happy." },
      { para: 2, point: "v3", en: "Not only can I take the chance to do something meaningful, but I can also improve my own English by teaching others.", cn: "我不仅有机会做有意义的事，还能通过教别人提高自己的英语。", tip: "Not only 放句首引起部分倒装，是全文最高级的句子。", alt: "I can do something meaningful and improve my English at the same time." }
    ],
    sourceNote: "范文出自 2015 年怀化市中考英语真题教师版（答案）。",
    note: "官方范文结尾写的是 winter vacation，题干是暑假，已改为 summer vacation；其他句子未动。"
  },

  {
    id: "2014-huaihua-afterschool",
    year: 2014,
    paper: "怀化市中考",
    genre: "书信",
    title: "课外活动该干什么",
    fullScore: 20,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "新课程改革减轻了我们的学习负担，让我们有更多的时间参加各种课外活动。上星期，怀化市某中学初三（4）班的学生就“课外活动该干什么”进行了讨论。假设你是玲玲，请你根据下表提示，将同学们的建议用英语写一封信告诉你的笔友 David，并谈谈你自己想做什么及理由。",
      "Some students think: climb the mountains — can keep healthy; read books — improve ourselves; surf the internet — open up our eyes.",
      "Others think: go traveling — it is relaxing; do housework — make parents happy.",
      "I think: ……"
    ],
    requirements: [
      "信中请勿使用真实校名和姓名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 左右",
      "文章的开头和结尾已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "Dear David,\nLast week we held a discussion on what we should do after school. The students in our class have different suggestions.",
    givenEnd: "Yours,\nLingling",
    points: [
      { id: "d1", group: "内容要点", text: "同学观点一：爬山，理由是保持健康" },
      { id: "d2", group: "内容要点", text: "同学观点二：读书，理由是提升自己" },
      { id: "d3", group: "内容要点", text: "同学观点三：上网，理由是开阔眼界（或旅游、做家务）" },
      { id: "d4", group: "内容要点", text: "自己的选择和理由" },
      { id: "d5", group: "格式", text: "书信格式：称呼、正文、结尾、署名" }
    ],
    model: {
      structure: "三段式 · 开头（已给）→ 同学观点 → 我的观点与询问",
      paras: [
        { label: "第一段 · 开头（已给）", role: "交代讨论背景：同学们建议不同", given: true, text: "Dear David, Last week we held a discussion on what we should do after school. The students in our class have different suggestions." },
        { label: "第二段 · 同学观点", role: "Some / Other / There are also many 三种说法，避免重复", text: "Some students think we should climb the mountains because it can keep us healthy. Some students think we should read books to improve ourselves. Other students think we should surf the Internet, because it can open up our eyes. There are also many students who think we should do some housework to make parents happy." },
        { label: "第三段 · 我的观点", role: "In my opinion 转到我，给理由，最后反问对方", text: "In my opinion, we should go traveling because it can relax ourselves after busy study. And we can study better after that. What do you think we should do after school? Yours, Lingling" }
      ]
    },
    modelPoints: ["d1", "d2", "d3", "d4", "d5"],
    highlights: [
      { para: 1, point: "d1", en: "Some students think we should climb the mountains because it can keep us healthy.", cn: "一些学生认为我们应该去爬山，因为那能让我们保持健康。", tip: "think + 宾语从句 + because 原因从句，一句话带观点和理由。", alt: "Some students suggest climbing mountains to keep healthy." },
      { para: 1, point: "d3", en: "There are also many students who think we should do some housework to make parents happy.", cn: "还有很多学生认为我们应该做家务，让父母开心。", tip: "There are... who... 定语从句，换一种句式避免全篇 Some students。", alt: "Many other students think doing housework makes parents happy." },
      { para: 2, point: "d4", en: "In my opinion, we should go traveling because it can relax ourselves after busy study.", cn: "在我看来，我们应该去旅游，因为它能让我们在忙碌的学习后放松。", tip: "In my opinion 引出个人观点，是书信里最稳的转折。", alt: "I think going traveling is a good choice to relax." },
      { para: 2, point: "d5", en: "What do you think we should do after school?", cn: "你觉得我们放学后应该做什么？", tip: "用问句结尾，把话题交回笔友，符合书信交流的语气。", alt: "I'd like to know your ideas." }
    ],
    sourceNote: "范文出自 2014 年怀化市中考英语真题教师版（答案）。",
    note: "官方范文把“旅游”写成了自己的选择，与表格“Others think”不完全对应；这里保留其作为“我的观点”，并补上 books / Internet 的理由。abundent 等拼写已订正。"
  },

  {
    id: "2013-huaihua-dreams",
    year: 2013,
    paper: "怀化市中考",
    genre: "图表作文",
    title: "Our Dreams",
    fullScore: 15,
    wordNote: "80 左右",
    timeLimit: 20,
    task: [
      "梦想是人的翅膀，有了它，我们才能飞翔。这个学期，怀化市各中小学进行了以“中国梦”为主题的班会活动。在某学校初三（一）班：有的同学想成为教师，有的想成为警察，有的想成为电影明星，有的只想做一个快快乐乐的普通人……假如你是该班学生，请你以“Our Dreams”为题，用英语为你们的校报写一篇短文，报告此次调查结果，并谈谈你自己的梦想。",
      "Li Xia, 14, a teacher, study hard…",
      "Lei Peng, 16, a policeman, do sports every day…",
      "Su Juan, 15, a movie star, take acting lessons…"
    ],
    requirements: [
      "文章中请勿使用真实校名和姓名",
      "内容应包含表格中的要点并可适当发挥",
      "词数 80 左右",
      "文章的开头已给出，但不计入总词数"
    ],
    table: {
      columns: [
        { label: "姓名 / 年龄", items: ["Li Xia / 14", "Lei Peng / 16", "Su Juan / 15"] },
        { label: "梦想", items: ["a teacher", "a policeman", "a movie star"] },
        { label: "实现方式", items: ["study hard", "do sports every day", "take acting lessons"] }
      ]
    },
    givenStart: "Our Dreams\nLast week, our class held a class meeting about our dreams. Here is my report.",
    givenEnd: "",
    points: [
      { id: "e1", group: "内容要点", text: "Li Xia：想当老师，努力学习" },
      { id: "e2", group: "内容要点", text: "Lei Peng：想当警察，每天锻炼" },
      { id: "e3", group: "内容要点", text: "Su Juan：想当电影明星，上表演课" },
      { id: "e4", group: "内容要点", text: "自己的梦想 + 打算怎么做" },
      { id: "e5", group: "结构", text: "有开头（已给）、主体、结尾" }
    ],
    model: {
      structure: "三段式 · 开头（已给）→ 三位同学 → 我的梦想",
      paras: [
        { label: "第一段 · 开头（已给）", role: "交代班会背景，引出调查报告", given: true, text: "Our Dreams. Last week, our class held a class meeting about our dreams. Here is my report." },
        { label: "第二段 · 同学梦想", role: "一人一句梦想 + 一句做法，三人排开", text: "Li Xia wants to be a teacher when she grows up. She is going to study hard. Lei Peng's dream is to be a policeman. He does sports every day to keep strong. Su Juan wants to be a movie star. She is going to take acting lessons." },
        { label: "第三段 · 我的梦想", role: "写自己的梦想、兴趣来源，最后把大家收在一起", text: "I want to be a writer. When I was a child, I was fond of reading and developed a habit of keeping a diary. Now my interest in writing is growing. I'm sure my dream will come true one day, and so will theirs." }
      ]
    },
    modelPoints: ["e1", "e2", "e3", "e4", "e5"],
    highlights: [
      { para: 1, point: "e1", en: "Li Xia wants to be a teacher when she grows up.", cn: "李霞长大后想成为一名老师。", tip: "want to be + when 从句，是写“梦想”的基本句。", alt: "Li Xia's dream is to become a teacher." },
      { para: 1, point: "e2", en: "Lei Peng's dream is to be a policeman. He does sports every day to keep strong.", cn: "雷鹏的梦想是当警察。他每天锻炼保持强壮。", tip: "dream is to be... 换成名词主语，避免三句都用 wants to。", alt: "Lei Peng wants to be a policeman, so he exercises every day." },
      { para: 2, point: "e4", en: "When I was a child, I was fond of reading and developed a habit of keeping a diary.", cn: "小时候我喜欢阅读，养成了写日记的习惯。", tip: "be fond of + develop a habit of doing，两个短语写出兴趣来源。", alt: "I loved reading as a child and started keeping a diary." },
      { para: 2, point: "e4", en: "I'm sure my dream will come true one day, and so will theirs.", cn: "我相信我的梦想有一天会实现，他们的也会。", tip: "so will theirs 是倒装，把“他们的梦想”一并收住。", alt: "I believe all of our dreams will come true." }
    ],
    sourceNote: "范文出自 2013 年怀化市中考英语真题教师版（答案）。",
    note: "官方范文用了与表格不同的人名（Liu Wei、Li Ming），这里按题干表格改为 Li Xia、Lei Peng、Su Juan，并补上“study hard / do sports / take acting lessons”三个做法。"
  },

  {
    id: "2012-huaihua-vacation-plan",
    year: 2012,
    paper: "怀化市中考",
    genre: "仿写",
    title: "My vacation plan",
    fullScore: 15,
    wordNote: "70 左右",
    timeLimit: 20,
    task: [
      "初中学业水平测试即将结束，愉快的假期马上就要开始了。下面是 Tony 和他的几个好朋友的假期计划。请你依照范文，以“My vacation plan”为题，写一篇英语短文，谈谈你的假期计划。"
    ],
    sample: {
      title: "Tony and his good friends' vacation plan",
      text: "Summer vacation is coming. After such a long-time study, they decide to relax themselves. First they are going to play computer games and see some exciting movies together. Then they will do some sports, such as going swimming, going hiking, going camping and climbing mountains. Next they are traveling to some places of interest, because it can open their eyes to the outside world and increase their knowledge. Finally, they will do something useful and meaningful. They plan to be volunteers, they will go to the old people's house to make them happy, and help the police to keep the traffic in order. They will have a wonderful vacation."
    },
    requirements: [
      "文章中请勿使用真实校名和姓名",
      "词数 70 左右",
      "文章的开头已给出，但不计入总词数"
    ],
    table: null,
    givenStart: "My vacation plan\nSummer vacation is coming.",
    givenEnd: "",
    points: [
      { id: "n1", group: "内容要点", text: "计划一 + 理由" },
      { id: "n2", group: "内容要点", text: "计划二 + 理由" },
      { id: "n3", group: "内容要点", text: "计划三 + 理由" },
      { id: "n4", group: "结构", text: "用 First / Next / Finally 把计划排清楚" },
      { id: "n5", group: "结构", text: "结尾表达期待" }
    ],
    model: {
      structure: "四段式 · 开头（已给）→ 计划一 → 计划二 → 计划三与期待",
      paras: [
        { label: "第一段 · 开头（已给）", role: "点题：假期要来了，下面是我的计划", given: true, text: "Summer vacation is coming. The following is my vacation plan." },
        { label: "第二段 · 计划一", role: "First 引出：回乡下看爷爷奶奶，并给理由", text: "First, I will go to visit my grandparents in the countryside. I miss them. I like the life in the countryside. It is very beautiful." },
        { label: "第三段 · 计划二", role: "Next 引出：和爷爷奶奶去长沙、爬衡山", text: "Next, I'm going to Changsha with my grandparents to have a trip. We will go to see the Hengshan Mountain, because my grandparents want to worship the Buddha." },
        { label: "第四段 · 计划三与期待", role: "Finally 引出：练字、读书、锻炼，最后表达期待", text: "Finally, I will practice handwriting at home and read some interesting books. What's more, I will do exercise. It is said that high school life is hard, so I have to make good preparations for it. I think I will have a happy vacation. I am looking forward to it." }
      ]
    },
    modelPoints: ["n1", "n2", "n3", "n4", "n5"],
    highlights: [
      { para: 1, point: "n4", en: "First, I will go to visit my grandparents in the countryside.", cn: "首先，我要去乡下看望爷爷奶奶。", tip: "First 开头 + 一般将来时，仿写范文最稳的起手式。", alt: "To begin with, I plan to visit my grandparents." },
      { para: 2, point: "n4", en: "Next, I'm going to Changsha with my grandparents to have a trip.", cn: "接下来，我要和爷爷奶奶去长沙旅行。", tip: "be going to 和 will 交替使用，避免句式重复。", alt: "Then I will take a trip to Changsha with them." },
      { para: 3, point: "n5", en: "It is said that high school life is hard, so I have to make good preparations for it.", cn: "据说高中生活很辛苦，所以我得做好准备。", tip: "It is said that... 引出理由，比 I think 更有书面感。", alt: "People say high school is hard, so I need to prepare for it." },
      { para: 3, point: "n5", en: "I am looking forward to it.", cn: "我很期待。", tip: "look forward to + 名词/动名词，结尾万能句。", alt: "I can't wait for it." }
    ],
    sourceNote: "范文出自 2012 年怀化市中考英语真题教师版（答案）。",
    note: "官方范文有 make a good prepare、looking forwards 等错误，已订正为 make good preparations、looking forward；原文不分段，这里按 First / Next / Finally 分成四段。"
  },

  {
    id: "2011-huaihua-penpal",
    year: 2011,
    paper: "怀化市中考",
    genre: "书信",
    title: "介绍我最好的朋友",
    fullScore: 15,
    wordNote: "70 左右",
    timeLimit: 20,
    task: [
      "人人都有朋友，初中三年同学之间结下深厚的友谊。假设你叫张华，你的笔友李敏在来信中介绍了他的学友，请你写一封 70 词左右的回信，说说你好友的基本情况和兴趣爱好。",
      "注意：回信的开头和结尾已给出，不计入总词数；信中请勿使用朋友的真实校名和姓名。"
    ],
    requirements: [
      "回信的开头和结尾已给出，不计入总词数",
      "信中请勿使用朋友的真实校名和姓名",
      "词数 70 左右"
    ],
    table: null,
    givenStart: "Dear Li Min,\nThank you for telling me so much about your best friend Gao Jun.",
    givenEnd: "Yours,\nZhang Hua",
    points: [
      { id: "k1", group: "内容要点", text: "好友的基本情况：年龄、出生地、现居地" },
      { id: "k2", group: "内容要点", text: "外貌：头发、眼镜、气质" },
      { id: "k3", group: "内容要点", text: "兴趣爱好：听音乐、跳舞、跑步等" },
      { id: "k4", group: "内容要点", text: "你们常一起做的事" },
      { id: "k5", group: "格式", text: "书信格式：称呼、正文、结尾、署名" }
    ],
    model: {
      structure: "三段式 · 基本情况 → 兴趣爱好 → 相处日常",
      paras: [
        { label: "第一段 · 基本情况（已给开头）", role: "姓名、年龄、出生地、现居地、外貌", given: true, text: "Dear Li Min, Thank you for telling me so much about your best friend Gao Jun. Liu Nan is my best friend. She's sixteen years old. She was born in Guangzhou. She lives with her family in Huaihua. She has black hair and she wears glasses. She is very lovely and pretty." },
        { label: "第二段 · 兴趣爱好", role: "音乐、舞蹈、跑步、游戏，最后落到“想当老师”", text: "She loves listening to music. She has many hobbies, such as dancing, running and playing computer games. She wants to be a teacher when she grows up." },
        { label: "第三段 · 相处日常", role: "用两件小事说明你们常在一起做什么", text: "We always have fun. We sit under the trees at lunchtime and have a good chat. On Sunday, we usually go to the bookshop. We often study together. Yours, Zhang Hua" }
      ]
    },
    modelPoints: ["k1", "k2", "k3", "k4", "k5"],
    highlights: [
      { para: 0, point: "k1", en: "She was born in Guangzhou. She lives with her family in Huaihua.", cn: "她出生在广州，和家人住在怀化。", tip: "was born in / lives with... in... 两句话交代来历和现居地。", alt: "She comes from Guangzhou and now lives in Huaihua." },
      { para: 1, point: "k3", en: "She has many hobbies, such as dancing, running and playing computer games.", cn: "她有很多爱好，比如跳舞、跑步和玩电脑游戏。", tip: "such as 后面接名词或动名词，一次列三个爱好。", alt: "Her hobbies include dancing, running and computer games." },
      { para: 2, point: "k4", en: "We sit under the trees at lunchtime and have a good chat.", cn: "午饭时间我们坐在树下聊天，聊得很好。", tip: "have a good chat 比 talk 更有画面感，适合写朋友日常。", alt: "We often chat under the trees at lunchtime." }
    ],
    sourceNote: "范文出自 2011 年怀化市中考英语真题教师版（答案）。"
  },

  {
    id: "2010-huaihua-classroom",
    year: 2010,
    paper: "怀化市中考",
    genre: "图表说明文",
    title: "Differences between a Chinese class and an American class",
    fullScore: 10,
    wordNote: "不少于 70 词",
    timeLimit: 15,
    task: [
      "你的好朋友 Sally 是一名来自美国的中学生。在交流中，你了解到中美两国的课堂差别很大。请你根据表格中的信息，描述各自的特点，并简单地谈谈你的观点。"
    ],
    requirements: [
      "短文应包括表格中的信息和你自己的观点",
      "词数不少于 70 词",
      "文章开头已给出，不计入总词数"
    ],
    table: {
      columns: [
        { label: "In a Chinese class", items: ["not call their teachers by their names", "listen to the teachers", "take notes", "put up their hands before speaking", "be very serious"] },
        { label: "In an American class", items: ["sit around the desks, face to face", "have quite relaxed rules", "drink coffee or juice", "speak out in class freely", "be very humorous"] }
      ]
    },
    givenStart: "Differences between a Chinese class and an American class\nThere are differences between a Chinese class and an American class. Let's have a look at them.",
    givenEnd: "",
    points: [
      { id: "f1", group: "中国课堂", text: "不直呼老师姓名" },
      { id: "f2", group: "中国课堂", text: "听老师讲、记笔记" },
      { id: "f3", group: "中国课堂", text: "发言先举手、课堂严肃" },
      { id: "f4", group: "美国课堂", text: "围桌而坐、规则宽松" },
      { id: "f5", group: "美国课堂", text: "可以喝咖啡果汁、自由发言" },
      { id: "f6", group: "美国课堂", text: "课堂幽默" },
      { id: "f7", group: "观点", text: "有自己的看法（文化差异、各有优劣等）" }
    ],
    model: {
      structure: "两段式 · 对比描述 → 我的观点",
      paras: [
        { label: "第一段 · 对比（已给开头）", role: "先中国、后美国，用 But / while 对照", given: true, text: "There are differences between a Chinese class and an American class. Let's have a look at them. In China, students cannot call their teachers by their names. They listen to teachers and take notes. But in America, students are allowed to call teachers' names. What is more, students and teachers sit around the desks face to face. They can drink coffee or juice and they are quite relaxed. Chinese class is very serious. If a student wants to speak, he should put up his hand, while American class is very humorous. Students can speak out in class freely." },
        { label: "第二段 · 我的观点", role: "从课堂差异上升到文化差异，给出自己的看法", text: "Different countries have different cultures. In my opinion, American education respects children's choice and it is open. In China, Confucian culture is traditional, and Chinese people respect teachers and pay attention to education." }
      ]
    },
    modelPoints: ["f1", "f2", "f3", "f4", "f5", "f6", "f7"],
    highlights: [
      { para: 0, point: "f1", en: "In China, students cannot call their teachers by their names.", cn: "在中国，学生不能直呼老师的姓名。", tip: "call sb by name 是“直呼其名”，固定搭配。", alt: "Chinese students don't address teachers by their first names." },
      { para: 0, point: "f4", en: "But in America, students are allowed to call teachers' names.", cn: "但在美国，学生可以直呼老师的名字。", tip: "be allowed to do 被动语态，正好对应“被允许”。", alt: "American students can use their teachers' names." },
      { para: 0, point: "f5", en: "They can drink coffee or juice and they are quite relaxed.", cn: "他们可以喝咖啡或果汁，相当放松。", tip: "and 连接两个并列事实，保持对比句的节奏。", alt: "They feel relaxed and can even drink in class." },
      { para: 1, point: "f7", en: "In my opinion, American education respects children's choice and it is open.", cn: "在我看来，美国教育尊重孩子的选择，而且很开放。", tip: "In my opinion 从描述转到观点，是这类题的关键一步。", alt: "I think American education is more open." }
    ],
    sourceNote: "范文出自 2010 年怀化市中考英语真题教师版（答案）。",
    note: "官方范文有 America education、Ru jia culture、humours 等错误，已订正为 American education、Confucian culture、humorous；原文一段，这里按“对比 / 观点”分为两段。"
  }
];
