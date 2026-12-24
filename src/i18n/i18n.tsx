import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "zh" | "en" | "ja" | "fr";

type Dict = {
  siteTitle: string;
  siteDescription: string;
  local: {
    eyebrow: string;
    title: string;
    body: string;
    priceTitle: string;
    priceItems: string[];
    priceNote: string;
    cta: string;
    detailCta: string;
  };
  backToTop: string;
  nav: { about: string; features: string; path: string; contact: string; trial: string; courses: string };
  hero: {
    welcome: string;
    title1: string;
    title2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Label: string;
    stat1Value: string;
    stat2Label: string;
    videoTitle: string;
    videoSub: string;
    sideText: string;
    bubbles: string[];
  };
  about: {
    eyebrow: string;
    title1: string;
    title2: string;
    bio: string;
    credentials: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { jp: string; title: string; desc: string }[];
  };
  subjects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    seniority: string;
    seniorityValue: string;
    levelsLabel: string;
    levels: string[];
    agesLabel: string;
    ages: string[];
    coursesLabel: string;
    courses: { name: string; desc: string }[];
  };
  intro: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  path: {
    eyebrow: string;
    title: string;
    weeks: (w: string) => string;
    items: { stage: string; level: string; weeks: string; desc: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    name: string;
    namePh: string;
    email: string;
    message: string;
    messagePh: string;
    send: string;
    errorRequired: string;
    success: string;
    emailLabel: string;
    wechatLabel: string;
    lineLabel: string;
    whatsappLabel: string;
    scanQr: string;
    quote: string;
    quoteSub: string;
    addMeTitle: string;
    addMeIntro: string;
    addMeItems: string[];
  };
  footer: string;
  ticker: string[];
  social: { eyebrow: string; title: string; subtitle: string; ig: string; tiktok: string; cta: string };
  langLabel: string;
  payments: {
    nav: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    back: string;
    scanQr: string;
    openLink: string;
    copy: string;
    copied: string;
    note: string;
    methods: { paypal: string; paypay: string; wechat: string; alipay: string; wise: string };
    descriptions: { paypal: string; paypay: string; wechat: string; alipay: string; wise: string };
  };
  buy: {
    nav: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    back: string;
    popular: string;
    validity: string;
    courses: { name: string; detail: string; price: string; note: string }[];
    togetherTitle: string;
    togetherSubtitle: string;
    togetherItems: string[];
    togetherNote: string;
    groupTitle: string;
    groupText: string;
    referralTitle: string;
    referralSubtitle: string;
    referralHead: { buy: string; referrer: string; friend: string };
    referralRows: { buy: string; referrer: string; friend: string }[];
    referralRules: string[];
    payTitle: string;
    paySubtitle: string;
    steps: string[];
    termsTitle: string;
    terms: string[];
    legal: string;
    stepLabels: string[];
    next: string;
    prev: string;
    paidBtn: string;
    amountLabel: string;
    perHourLabel: string;
    noteReminder: string;
    freeText: string;
    doneTitle: string;
    doneText: string;
    bookCta: string;
    duoCourse: { name: string; detail: string; price: string; note: string };
    duoPack: { name: string; detail: string; price: string; note: string };
  };
  hub: {
    gameTitle: string;
    gameDesc: string;
    gameCta: string;
    estTitle: string;
    estDesc: string;
    estDescBanner: string;
    estCta: string;
    vocabTitle: string;
    vocabDesc: string;
    vocabCta: string;
    verbTitle: string;
    verbDesc: string;
    verbCta: string;
    catGame: string;
    catAssess: string;
    catPractice: string;
    tableTitle: string;
    tableDesc: string;
    tableCta: string;
    mockTitle: string;
    mockDesc: string;
    mockCta: string;
    pagerPrev: string;
    pagerNext: string;
  };
  books: {
    bannerTitle: string;
    bannerDesc: string;
    bannerKicker: string;
    bannerCta: string;
    bannerVideoCaption: string;
    bannerVideoAria: string;
    sectionTag: string;
    sectionTitle: string;
    sectionDesc: string;
    status: string;
    b1Title: string;
    b1Desc: string;
    b1Price: string;
    b1Note: string;
    b1StatusLive: string;
    b1Buy: string;
    b1BuyTw: string;
    b2Title: string;
    b2Desc: string;
    b2PriceStd: string;
    b2PriceDl: string;
    b2PriceAudio: string;
    b3Title: string;
    b3Desc: string;
    b3Price: string;
    b3Note: string;
  };
  booking: {
    nav: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    back: string;
    name: string;
    email: string;
    contactLabel: string;
    contactPh: string;
    date: string;
    time: string;
    notes: string;
    notesPh: string;
    submit: string;
    success: string;
    errorRequired: string;
    errorSubmit: string;
    sendingHint: string;
    errorTimeout: string;
    summaryTitle: string;
    successDetail: string;
    backupTitle: string;
    wechatCopyLabel: string;
    timeHint: string;
    pickDateFirst: string;
    dayUnavailable: string;
    availability: string;
    openForm: string;
  };
  courses: {
    nav: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    back: string;
    sessionsLabel: string;
    items: {
      title: string;
      spec?: string;
      summary?: string;
      sections: { heading: string; bullets: string[] }[];
    }[];
    pricing: {
      eyebrow: string;
      title: string;
      intro: string;
      currencyNote: string;
      groups: {
        heading: string;
        description?: string;
        items: { label: string; price: string; note?: string }[];
      }[];
    };
  };
};

const zh: Dict = {
  siteTitle: "福冈·线上日语课｜阿花日语 Hana Nihongo（JLPT N1满分老师）",
  siteDescription: "阿花日语 Hana Nihongo：老师住在福冈市，福冈市内可对面授课，也可线上上课。JLPT N1满分、10年教学经验，中英日三语讲解，从五十音到N1。免费体验课预约中。",
  local: {
    eyebrow: "福冈 · 线上",
    title: "在福冈对面学，或在线上学",
    body: "阿花老师住在福冈市东区。福冈市内的学生可以对面授课，地点私信商量；日本其他地区和海外的学生走线上课，用 Google Meet 上课，教材和练习都在线共享。无论对面还是线上，都是同一位老师、同一套系统化课程。",
    priceTitle: "课程价格（简版）",
    priceItems: [
      "1小时：200元人民币",
      "2小时：400元人民币",
      "2小时3人团课：总价400元人民币（每加一人 +50元人民币）",
      "20小时包：3,800元人民币",
    ],
    priceNote: "其他币种、课包和团课详情见购买页。",
    cta: "查看全部价格 →",
    detailCta: "查看线上课详情 →",
  },
  backToTop: "返回顶部",
  nav: { about: "老师介绍", features: "教学特色", path: "学习路径", contact: "联系方式", trial: "免费试听", courses: "课程介绍" },
  hero: {
    welcome: "ようこそ · 欢迎",
    title1: "掌握地道日语,",
    title2: "开启文化之门",
    subtitle: "从五十音到 N1，我陪你走完每一步。\n系统化课程 · 真人纠音 · AI 全天候陪练。",
    ctaPrimary: "预约免费试听",
    ctaSecondary: "查看学习路径",
    stat1Label: "全年龄段学员皆可教学",
    stat1Value: "全年龄",
    stat2Label: "JLPT 通过率",
    videoTitle: "课程介绍视频",
    videoSub: "90 秒了解教学方法",
    sideText: "日本語の世界へ",
    bubbles: ["すごい！", "やった！", "一緒に頑張ろう！"],
  },
  about: {
    eyebrow: "先生紹介 · 老师介绍",
    title1: "はじめまして,",
    title2: "我是阿花",
    bio: "十年专注日语教学，深耕语法体系与口语表达。曾任日企翻译，熟悉商务与生活场景的真实语境。我相信学习语言不只是背单词，而是打开一扇通往文化、电影、文学的门。",
    credentials: ["JLPT N1 满分认证", "10 年线上线下教学经验", "日本日语教学国家资格证持有者", "可用中 / 日 / 英 三语教学"],
  },
  features: {
    eyebrow: "特色 · 教学方法",
    title: "三大教学特色",
    subtitle: "兼顾科学与温度，让每一节课都有清晰的进步。",
    items: [
      { jp: "文法", title: "互动式语法讲解", desc: "拆解日语句法骨架，结合动画与情景例句，让助词、敬语、时态变得直观可感。" },
      { jp: "発音", title: "地道口语纠音", desc: "一对一录音反馈，针对中国学习者的高低音调与促音难点逐字打磨。" },
      { jp: "練習", title: "丰富的课后练习工具", desc: "配套丰富的课后练习与复习材料，帮助你巩固当天上课的内容。" },
    ],
  },
  subjects: {
    eyebrow: "授課科目 · 授课科目",
    title: "我能教授的课程",
    subtitle: "覆盖从零基础到考试与商务，全年龄段都能找到合适的方向。",
    seniority: "教龄",
    seniorityValue: "10 年",
    levelsLabel: "学生水平",
    levels: ["初学者", "预备中级", "中级", "中高级", "进阶", "能力", "未指定"],
    agesLabel: "首选年龄段",
    ages: ["学生 (17–22)", "成人 (23–40)", "成人 (40+)"],
    coursesLabel: "课程方向",
    courses: [
      { name: "会话日语", desc: "聚焦真实生活场景的自然口语：点餐、问路、与朋友聊天，重点训练听力与发音，让你敢开口、说得地道。" },
      { name: "初学者日语", desc: "从平假名、片假名到基础句型，配合大量图片与简单例句，帮零基础的你打下扎实的入门地基。" },
      { name: "JLPT (N5–N1)", desc: "覆盖 N5 到 N1 的词汇、语法与阅读，配合真题训练与听力策略，定位弱项、稳步提分。" },
      { name: "进阶日语", desc: "新闻阅读、日剧赏析、敬语 (Keigo) 与正式表达，帮助你理解语言背后的文化与思维方式。" },
      { name: "商务日语", desc: "职场场景实战：电话应对、商务邮件、会议礼仪与角色扮演，让你在日企从容沟通。" },
    ],
  },
  intro: {
    eyebrow: "自我介绍 · 三语简介",
    title: "中日英三语自我介绍",
    subtitle: "一段简短的视频，让你直观感受我的授课风格与教学方式。",
  },
  path: {
    eyebrow: "学习路径 · 路线图",
    title: "从假名到 N1 的完整旅程",
    weeks: (w) => w,
    items: [
      { stage: "入门", level: "五十音 · 假名", weeks: "第 1–4 周", desc: "听写、书写、发音三位一体，建立日语第一印象。" },
      { stage: "N5", level: "基础语法", weeks: "第 5–14 周", desc: "掌握 800 词与基础句型，能进行简单自我介绍与日常问候。" },
      { stage: "N4", level: "日常会话", weeks: "第 15–28 周", desc: "熟练动词变形、敬语雏形，看懂浅显文章。" },
      { stage: "N3", level: "进阶表达", weeks: "第 29–48 周", desc: "突破语法瓶颈，开启动漫、新闻原文听读。" },
      { stage: "N2", level: "商务沟通", weeks: "第 49–72 周", desc: "应对面试与职场邮件，掌握 6000+ 词汇。" },
      { stage: "N1", level: "高级精通", weeks: "第 73 周起", desc: "文学、论文、口译训练，迈向母语者水平。" },
    ],
  },
  contact: {
    eyebrow: "お問い合わせ · 联系",
    title: "开始你的日语之旅",
    subtitle: "留下联系方式，老师会在 24 小时内回复，并赠送一节免费试听课。",
    name: "姓名 · お名前",
    namePh: "你的称呼",
    email: "邮箱 · メール",
    message: "想说的话 · メッセージ",
    messagePh: "目前的日语水平、想达到的目标、曾经用过的教材……",
    send: "发送消息",
    errorRequired: "请填写姓名与邮箱",
    success: "ありがとう！消息已送达，老师会尽快回复你 ✿",
    emailLabel: "Email",
    wechatLabel: "微信",
    lineLabel: "LINE",
    whatsappLabel: "WhatsApp",
    scanQr: "扫码添加",
    quote: "「千里の道も一歩から」",
    quoteSub: "千里之行，始于足下。",
    addMeTitle: "添加老师时，请告诉我这 3 件事",
    addMeIntro: "用旁边的微信 / LINE / WhatsApp 添加我时，第一条消息请带上下面 3 点，我就能马上帮你规划最适合你的课程：",
    addMeItems: [
      "① 你目前的水平：零基础 / 学过五十音 / 大约 JLPT N5–N1 / 学了多久，都可以",
      "② 你想达到的目标：考级、日常会话、去日本旅游或生活、工作需要……",
      "③ 你曾经用过的教材：《大家的日语》《新版中日交流标准日本语》……没用过教材也可以直接说「没用过」",
    ],
  },
  footer: "Hana Nihongo 阿花日语 · Made with ♥ in 福岡",
  ticker: ["JLPT N5 → N1", "五十音入门", "会话口语", "敬语特训", "商务日语", "发音纠音", "免费试听", "福冈 · 全球线上"],
  social: {"eyebrow": "关注花老师 · FOLLOW", "title": "在 IG 和 TikTok 上继续学日语", "subtitle": "每天一条短视频：汉字测验、词汇辨析、街头日语。先免费跟着学，喜欢再来上课。", "ig": "Instagram", "tiktok": "TikTok", "cta": "去关注"},
  langLabel: "语言",
  payments: {
    nav: "付款方式",
    eyebrow: "支付 · PAYMENT",
    title: "付款方式",
    subtitle: "支持多种国际与本地支付渠道，请选择最方便你的方式。",
    back: "← 返回首页",
    scanQr: "扫码支付",
    openLink: "打开链接",
    copy: "复制",
    copied: "已复制",
    note: "完成付款后请将截图发送给老师，我会尽快确认。",
    methods: { paypal: "PayPal", paypay: "PayPay", wechat: "微信支付", alipay: "支付宝", wise: "Wise" },
    descriptions: {
      paypal: "适合海外学员，使用 PayPal 邮箱地址完成转账。",
      paypay: "日本本地最便捷的支付方式，扫码即可。",
      wechat: "中国大陆学员推荐，微信扫码即可付款。",
      alipay: "支持中国大陆与多国支付宝，扫码完成转账。",
      wise: "国际汇款首选，费率低、到账快。",
    },
  },
  buy: {
    nav: "购买课程",
    eyebrow: "购买 · BUY",
    title: "购买课程",
    subtitle: "选好课包，扫码付款，备注写上姓名就可以开课。所有课包有效期 6 个月（自付款确认之日起）。",
    back: "← 返回首页",
    popular: "最受欢迎",
    validity: "有效期 6 个月",
    courses: [
      { name: "体验课", detail: "25 分钟 · 1 对 1", price: "免费", note: "先预约，不用付款" },
      { name: "单次课 · 1 小时", detail: "1 小时 · 1 对 1", price: "CNY ¥200 · JPY ¥4,800 · USD $30 · EUR €28", note: "" },
      { name: "单次课 · 2 小时", detail: "2 小时 · 1 对 1", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "" },
      { name: "10 小时课包", detail: "10 小时 · 可排 10×1 小时或 5×2 小时", price: "CNY ¥1,900 · JPY ¥45,600 · USD $285 · EUR €266", note: "比单买省 CNY ¥100" },
      { name: "20 小时课包", detail: "20 小时 · 10×2 小时", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "比单买省 CNY ¥200" },
      { name: "40 小时课包", detail: "40 小时 · 20×2 小时", price: "CNY ¥7,200 · JPY ¥172,800 · USD $1,075 · EUR €1,007", note: "比单买省 CNY ¥800" },
    ],
    togetherTitle: "和朋友一起学",
    togetherSubtitle: "同上一节课，按总价平摊，人越多越划算。",
    togetherItems: [
      "双人班：2 人同上 2 小时，总价 CNY ¥400，两人平摊每人 ¥200",
      "3 人小班：2 小时总价 CNY ¥400",
      "第 4 人起：每增加 1 人，每节 +CNY ¥50",
      "20 小时双人包：总价 CNY ¥3,800，两人平摊每人 ¥1,900，有效期 6 个月",
    ],
    togetherNote: "双人班 / 小班需要水平接近、同一进度一起上课；一人请假不单独补课，课时照常消耗。",
    groupTitle: "双人成团 · 各上各的课",
    groupText: "两个人一起报名，各自购买 10 小时或 20 小时课包，每人各送 1 小时。双人成团赠课不可与推荐奖励叠加，同一订单只能选一种优惠。",
    referralTitle: "推荐有礼",
    referralSubtitle: "把你的专属推荐码发给朋友，朋友首购课包，你们都有奖励课时。",
    referralHead: { buy: "朋友首购", referrer: "介绍人得", friend: "朋友得" },
    referralRows: [
      { buy: "10 小时课包", referrer: "+1 小时免费课时", friend: "+30 分钟" },
      { buy: "20 小时课包", referrer: "+2 小时免费课时", friend: "+1 小时" },
      { buy: "40 小时课包", referrer: "+3 小时免费课时（封顶）", friend: "+1 小时" },
    ],
    referralRules: [
      "仅限新学员的首次购买，每位新学员只能被推荐一次。",
      "朋友完成第一节正式课、且付款满 7 天后，奖励课时到账。",
      "奖励课时不可转赠、不可折现；付款时请在备注里写上推荐码，漏写无法补登。",
    ],
    payTitle: "付款方式",
    paySubtitle: "暂不接受信用卡，请使用下面 5 种方式扫码付款。",
    steps: [
      "选好课程，确认对应金额",
      "在下方选一种方式扫码付款（PayPal / PayPay / 微信支付 / 支付宝 / Wise）",
      "付款备注里写上你的姓名，有推荐码请一并写上",
      "把付款截图发给老师（微信 JP_Teacher_Hana）",
      "老师确认到账后，课时记入你的账户，即可预约上课",
    ],
    termsTitle: "购买条款",
    terms: [
      "课包有效期：自付款确认之日起 6 个月，请在有效期内上完。",
      "退款：未开课的课包，付款后 14 天内可全额退款；已开始上课的，按单次价 CNY ¥200 / 小时扣除已上课时后，退还余额。",
      "推荐与赠送的奖励课时不可折现、不可转让。",
    ],
    legal: "根据日本《特定商取引法》，经营者信息与详细交易条件可在购买前向老师索取确认。",
    stepLabels: ["选课程", "确认金额", "扫码付款", "完成确认"],
    next: "下一步",
    prev: "返回上一步",
    paidBtn: "我已完成付款",
    amountLabel: "应付金额",
    perHourLabel: "折合每小时约",
    noteReminder: "付款时请在备注里写上你的姓名，有推荐码请一并写上",
    freeText: "体验课免费，不用付款，直接去预约页选时间就可以了。",
    doneTitle: "最后一步：把付款截图发给老师确认",
    doneText: "把付款截图发给老师即可（微信 JP_Teacher_Hana，或 LINE / WhatsApp 均可）。老师确认到账后，课时记入你的账户，有效期从确认日起 6 个月，之后就可以预约上课了。",
    bookCta: "去预约上课",
    duoCourse: { name: "双人班 · 2 小时", detail: "2 人同上 · 2 小时 · 总价", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "两人平摊每人 CNY ¥200" },
    duoPack: { name: "双人 20 小时课包", detail: "2 人同上 · 20 小时 · 总价", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "两人平摊每人 CNY ¥1,900 · 有效期 6 个月" },
  },
  hub: {
    gameTitle: "🎮 日语闯关",
    gameDesc: "免费玩游戏学日语 · 五十音到N5",
    gameCta: "开始闯关 →",
    estTitle: "🎯 JLPT 估分｜N1-N5",
    estDesc: "2026年12月6日考完，凭记忆逐题估分",
    estDescBanner: "2026年12月6日考完当晚，凭记忆逐题估分",
    estCta: "马上估分 →",
    vocabTitle: "📚 日语词汇量测试",
    vocabDesc: "60 道题，从 N5 到 N1 逐级测一测，估算你的日语词汇量",
    vocabCta: "开始测试 →",
    verbTitle: "🔤 动词变形训练器",
    verbDesc: "40 个常用动词 · 13 种变形随机练，错题自动收录 — 带变形表和音效",
    verbCta: "开始练习 →",
    catGame: "🎮 游戏",
    catAssess: "🎯 测评",
    catPractice: "🔤 练习",
    tableTitle: "🗂️ 动词变形对照表",
    tableDesc: "一类 · 二类 · 三类，全部变形一表看全",
    tableCta: "查看对照表 →",
    mockTitle: "📝 JLPT 模拟考",
    mockDesc: "N4 全真样板卷 · 85 题 — 文字词汇免费先练，快速 / 学习两种模式",
    mockCta: "开始模考 →",
    pagerPrev: "← 上一页",
    pagerNext: "下一页 →",
  },
  books: {
    bannerTitle: "《去日本玩，带这本就够了》",
    bannerDesc: "来日本旅游必看的日语书 · 阿花日语 / Hana Nihongo 新书出炉",
    bannerKicker: "NEW BOOK · 阿花日语新书",
    bannerCta: "看看新书 →",
    bannerVideoCaption: "教材动画 · 点开看",
    bannerVideoAria: "在 YouTube 观看阿花日语教材动画",
    sectionTag: "新书 · BOOKS",
    sectionTitle: "阿花日语的书",
    sectionDesc: "都是阿花老师自己写的原创教材，英文版与台湾版已在 Amazon 开售。",
    status: "即将开售",
    b1Title: "《去日本玩，带这本就够了》",
    b1Desc: "来日本旅游必看的日语书：全 8 章 96 句，按行程顺序排——机场入境、交通、酒店、吃饭、购物退税、问路、生病应急，翻到哪页用哪页。",
    b1Price: "英文版 / 台湾版 US$6.99 美元（Kindle 电子书）",
    b1Note: "简体中文版即将开售 · 日本站 980日元",
    b1StatusLive: "已开售",
    b1Buy: "英文版 · 在 Amazon 购买 →",
    b1BuyTw: "台湾版 · 在 Amazon 购买 →",
    b2Title: "配套《旅游日语背后的语法与单词》",
    b2Desc: "把正本的每一句拆开讲透：71 个语法点逐个精讲，515 个场景单词。买正本的，建议一起带上。",
    b2PriceStd: "标准版 ¥980 日元",
    b2PriceDl: "官网下载版 ¥1,280 日元",
    b2PriceAudio: "语音版 ¥1,780 日元",
    b3Title: "《JLPT N4 汉字卡与书写练习包》",
    b3Desc: "80 个 N4 汉字、8 个主题单元：汉字卡 + 笔顺描红 + 原创例句 + 单元自测，打印出来就能练。",
    b3Price: "¥980 日元",
    b3Note: "首发两周特价 ¥780 日元",
  },
  booking: {
    nav: "预约试听",
    eyebrow: "予約 · 预约试听",
    title: "预约一节免费试听课",
    subtitle: "请选择你方便的日期与时间段，提交后老师会尽快与你确认。",
    back: "← 返回首页",
    name: "姓名",
    email: "邮箱",
    contactLabel: "联系方式（微信 / LINE / WhatsApp）",
    contactPh: "便于老师联系你的账号",
    date: "希望的日期",
    time: "希望的时间段",
    notes: "备注（当前水平、想达到的目标、曾经用过的教材…）",
    notesPh: "例如：零基础，想去日本旅游时能日常会话，没用过教材",
    submit: "提交预约",
    success: "预约已提交！老师会尽快与你确认 ✿",
    successDetail: "老师会在一个工作日内尽快通过微信 / LINE 回复你，确认上课时间；确认信也会发到你的邮箱，请耐心等待。",
    backupTitle: "备用方式：Google 表单预约",
    wechatCopyLabel: "微信号（点击复制）：JP_Teacher_Hana",
    errorRequired: "请填写姓名、邮箱、日期与时间段",
    errorSubmit: "预约未发送成功，请稍后再试或直接联系老师。",
    sendingHint: "正在提交，请不要关闭页面 — 网络慢时可能需要 1–2 分钟。",
    errorTimeout: "提交超时，可能已经提交成功了。请不要重复提交 — 请加微信 JP_Teacher_Hana 与老师确认。",
    summaryTitle: "你的预约信息",
    timeHint: "下拉显示的是您当地的时间（括号内为时区），日期按日本时间",
    pickDateFirst: "请先选择日期，可选时间段会根据当天显示。",
    dayUnavailable: "当天暂无可预约时段。",
    availability: "可预约时间：每天 09:00–22:00（日本时间）",
    openForm: "在新窗口打开表单",
  },
  courses: {
    nav: "课程介绍",
    eyebrow: "課程 · COURSES",
    title: "课程说明及费用",
    subtitle: "从零基础发音到 JLPT 冲刺、再到职场敬语与商务实战，每一门课都为你量身设计。下方附上详细的费用说明。",
    back: "← 返回首页",
    sessionsLabel: "课程明细",
    items: [
      {
        title: "1. 五十音图入门发音特训课",
        spec: "10 节课 / 每节 2 小时 / 共 20 小时",
        summary: "不只是教认读，重点在于发音纠偏与单词记忆。",
        sections: [
          { heading: "第 1 课：日语初见与元音基础", bullets: ["日语构成（平假名、片假名、汉字）与罗马音", "五个元音（あいうえお）的嘴型与舌位纠正", "单词练习：あい（爱）、いえ（家）、うえ（上）"] },
          { heading: "第 2 课：清音第一弹（か・さ行）", bullets: ["送气音与不送气音的区别", "书写规则与记忆口诀", "单词积累：かお（脸）、きく（听）、さけ（酒）"] },
          { heading: "第 3 课：清音第二弹（た・な・は行）", bullets: ["注意「ち、つ、ふ」的特殊发音位", "手写练习：平假名与对应片假名", "场景单词：たかい（高）、にく（肉）、ふね（船）"] },
          { heading: "第 4 课：清音第三弹（ま・や・ら・わ行）", bullets: ["「ら」行弹舌音练习", "「わ、を、ん」的发音逻辑", "单词汇总：みみ、ゆき、さくら"] },
          { heading: "第 5 课：浊音与半浊音", bullets: ["清浊音的变化规律与振动练习", "区分相似音（如 じ/ぢ、ず/づ）", "单词巩固：だいぶ、がんばり"] },
          { heading: "第 6 课：拗音特训（复音结构）", bullets: ["大小字比例的书写规范", "きゅ、しゃ、ちょ等连读技巧", "趣味词汇练习"] },
          { heading: "第 7 课：长音与促音（节奏感训练）", bullets: ["长音的延长规则（あ/い/う段）", "促音（っ）的停顿节拍", "节奏跟读练习"] },
          { heading: "第 8 课：声调（Pitch Accent）入门", bullets: ["0 调、1 调、2 调的高低起伏逻辑", "「桥、筷子、边缘」常用词区分"] },
          { heading: "第 9 课：片假名专项强化", bullets: ["外来语转换规律", "常见生活类片假名背诵（カメラ、パン）"] },
          { heading: "第 10 课：综合演练与自我介绍", bullets: ["发音总复习", "撰写并朗读第一个日语自我介绍"] },
        ],
      },
      {
        title: "2. 敬语特训：打通职场任督二脉",
        summary: "核心：分清场合，学会「换位思考」。",
        sections: [
          { heading: "模块一：敬语三大类", bullets: ["尊他语（Sonkeigo）：提高对方", "自谦语（Kenjougo）：降低自己", "郑重语（Teineigo）：保持距离"] },
          { heading: "模块二：常用动词的敬语变形", bullets: ["特殊变形（如：行く → いらっしゃいます／伺います）", "接头词「お」与「ご」的使用范畴"] },
          { heading: "模块三：常见错误纠正", bullets: ["避免二重敬语", "如何礼貌地拒绝请求"] },
        ],
      },
      {
        title: "3. 商务日语课：全场景应对",
        summary: "核心：实操导向，拒绝「哑巴商务」。",
        sections: [
          { heading: "环节一：电话应对", bullets: ["接听：报上家门、确认意图、转接", "拨打：开场白、预约时间、留话叮嘱"] },
          { heading: "环节二：接待客户", bullets: ["前台接待：寒暄、带路", "会议座次：明确「上座」与「下座」", "交换名片：正确角度与力度"] },
          { heading: "环节三：商务邮件写作", bullets: ["格式标准：主旨、抬头、结语", "催款、道歉、邀请的模版化写作"] },
        ],
      },
      {
        title: "4. 初级口语课：生活不求人",
        summary: "核心：句型模版化，快速开口。",
        sections: [
          { heading: "五大场景", bullets: ["初次见面（兴趣爱好、职业描述）", "购物达人（询问规格、砍价、退换货）", "餐厅点餐（忌口描述、分单结账）", "问路与交通（换乘咨询、步行导航）", "突发状况（医院看病、东西丢失）"] },
        ],
      },
      {
        title: "5. JLPT 冲刺课（N1 / N2 / N3）",
        summary: "核心：套路解析，效率取胜。",
        sections: [
          { heading: "词汇 / 语法", bullets: ["高频考点分类（接续词、拟声拟态词）", "相似语法辨析（如：ことだ／ものだ／わけだ）"] },
          { heading: "阅读", bullets: ["长难句拆解", "快速定位关键词，掌握作者意图"] },
          { heading: "听力", bullets: ["信号词捕捉（可是、但是、结果是）", "题型演练（即时应答、概要理解）"] },
          { heading: "模拟测试", bullets: ["全真模拟，分析薄弱环节并针对性查漏补缺"] },
        ],
      },
    ],
    pricing: {
      eyebrow: "費用 · PRICING",
      title: "Hana Nihongo 课程费用指南",
      intro: "花老师准备了多样的上课方案，学生可以根据自己的学习目标挑选合适的安排。",
      currencyNote: "不同语言显示不同的货币，标注价格可能随汇率而变化，以美元为准。",
      groups: [
        {
          heading: "免费试听体验",
          description: "新学生可以预约一次半小时的试听课，感受老师的上课风格。",
          items: [{ label: "25 分钟试听课", price: "免费" }],
        },
        {
          heading: "一对一个人课程",
          description: "两小时的课程会包含 10 分钟的中间休息，让大脑得到放松。",
          items: [
            { label: "1 小时单次课", price: "RMB 200" },
            { label: "2 小时单次课", price: "RMB 400", note: "含 10 分钟中间休息" },
          ],
        },
        {
          heading: "零基础小班团课",
          description: "专为零基础新手准备的小班课，需满 3 人成班，互动氛围更轻松。",
          items: [
            { label: "2 小时团课（3 人）", price: "RMB 400", note: "三人总价" },
            { label: "每增加 1 人", price: "RMB 50", note: "在单次课价格基础上加收" },
          ],
        },
        {
          heading: "长期学习套餐",
          description: "适合希望长期跟课的学生，整体价格比单次购买更划算。",
          items: [{ label: "10 次课套餐（每次 2 小时，共 20 小时）", price: "RMB 3,800", note: "每次 380 元，比单次购买省 200 元" }],
        },
      ],
    },
  },
};

const en: Dict = {
  siteTitle: "Japanese Lessons in Fukuoka & Online | Hana Nihongo (JLPT N1 Perfect Score)",
  siteDescription: "Hana Nihongo: Japanese lessons in person in Fukuoka City and online worldwide. JLPT N1 perfect-score teacher with 10 years of experience, teaching in Chinese, English and Japanese, from kana to N1. Free trial lesson available.",
  local: {
    eyebrow: "Fukuoka · Online",
    title: "Learn in person in Fukuoka, or online anywhere",
    body: "Teacher Hana lives in Higashi Ward, Fukuoka City. Students in Fukuoka can take lessons in person (place arranged by message); students elsewhere in Japan and overseas learn online via Google Meet, with materials shared online. Same teacher, same structured curriculum, either way.",
    priceTitle: "Lesson prices (summary)",
    priceItems: [
      "1 hour: 30 USD",
      "2 hours: 60 USD",
      "2-hour group of 3: 60 USD total (+7 USD per extra person)",
      "20-hour package: 567 USD",
    ],
    priceNote: "See the purchase page for other currencies, packages and group details.",
    cta: "See all prices →",
    detailCta: "Online lesson details →",
  },
  backToTop: "Back to top",
  nav: { about: "About", features: "Method", path: "Roadmap", contact: "Contact", trial: "Free Trial", courses: "Courses" },
  hero: {
    welcome: "ようこそ · WELCOME",
    title1: "Master authentic Japanese,",
    title2: "open the door to a culture",
    subtitle: "From kana to N1 — I'll walk every step with you.\nStructured curriculum · live coaching · 24/7 AI partner.",
    ctaPrimary: "Book a free trial",
    ctaSecondary: "View roadmap",
    stat1Label: "All ages welcome",
    stat1Value: "All ages",
    stat2Label: "JLPT pass rate",
    videoTitle: "Course intro video",
    videoSub: "90 seconds about my method",
    sideText: "Into the world of 日本語",
    bubbles: ["すごい！", "やった！", "一緒に頑張ろう！"],
  },
  about: {
    eyebrow: "先生紹介 · ABOUT SENSEI",
    title1: "Nice to meet you,",
    title2: "I'm Hana",
    bio: "Ten years devoted to teaching Japanese, with deep focus on grammar systems and spoken expression. Former in-house translator at a Japanese firm. I believe language learning isn't memorising words — it's opening a door to culture, cinema and literature.",
    credentials: ["JLPT N1 perfect score", "10 years teaching experience", "Certified Japanese-language teacher (Japan national qualification)", "Teaches in Chinese / Japanese / English"],
  },
  features: {
    eyebrow: "METHOD · TEACHING APPROACH",
    title: "Three pillars of my teaching",
    subtitle: "Rigorous yet warm — every lesson delivers measurable progress.",
    items: [
      { jp: "文法", title: "Interactive grammar", desc: "We dissect Japanese sentence structure with animated diagrams and real-life examples — particles, keigo and tenses become intuitive." },
      { jp: "発音", title: "Native-like pronunciation", desc: "Personal voice feedback targeting pitch accent and sokuon — the exact spots non-natives stumble on." },
      { jp: "練習", title: "Rich after-class practice", desc: "Plenty of practice and review materials so you can reinforce what we covered in class the same day." },
    ],
  },
  subjects: {
    eyebrow: "SUBJECTS · WHAT I TEACH",
    title: "Courses I can teach",
    subtitle: "From absolute beginner to JLPT and business — there's a track for every age and goal.",
    seniority: "Years teaching",
    seniorityValue: "10 years",
    levelsLabel: "Student levels",
    levels: ["Beginner", "Pre-intermediate", "Intermediate", "Upper-intermediate", "Advanced", "Proficient", "Unspecified"],
    agesLabel: "Preferred age groups",
    ages: ["Students (17–22)", "Adults (23–40)", "Adults (40+)"],
    coursesLabel: "Course tracks",
    courses: [
      { name: "Conversational Japanese", desc: "Speak naturally in real-life situations — ordering food, asking directions, chatting with friends. Heavy focus on listening and pronunciation so you feel confident with native speakers." },
      { name: "Beginner Japanese", desc: "Hiragana and Katakana, then simple sentence patterns with lots of pictures and examples — a strong, patient foundation for absolute beginners." },
      { name: "JLPT (N5–N1)", desc: "Vocabulary, grammar and reading from N5 to N1, with past papers and listening strategies. We pinpoint weak spots and aim for the best score possible." },
      { name: "Advanced Japanese", desc: "News articles, Japanese TV, Keigo (honorifics) and formal expression — understand the deeper meaning of the language and the culture behind it." },
      { name: "Business Japanese", desc: "Real workplace skills: phone calls, business email, meeting etiquette and role-play of common scenarios — Japanese you can use at a Japanese company." },
    ],
  },
  intro: {
    eyebrow: "INTRODUCTION · 自己紹介",
    title: "Trilingual self-introduction (CN / JP / EN)",
    subtitle: "A short video to give you a feel for my teaching style and how I approach Japanese.",
  },
  path: {
    eyebrow: "ROADMAP · LEARNING PATH",
    title: "The full journey from kana to N1",
    weeks: (w) => w,
    items: [
      { stage: "Start", level: "Kana · 50 sounds", weeks: "Week 1–4", desc: "Listening, writing, pronunciation as one — your very first taste of Japanese." },
      { stage: "N5", level: "Foundations", weeks: "Week 5–14", desc: "Master 800 words and core patterns — introduce yourself and handle daily greetings." },
      { stage: "N4", level: "Everyday talk", weeks: "Week 15–28", desc: "Verb conjugation, the basics of keigo, and reading short articles with ease." },
      { stage: "N3", level: "Advanced expression", weeks: "Week 29–48", desc: "Break the grammar plateau and start enjoying anime and news in the original." },
      { stage: "N2", level: "Business fluency", weeks: "Week 49–72", desc: "Handle interviews and workplace email; expand vocabulary to 6,000+ words." },
      { stage: "N1", level: "Mastery", weeks: "From week 73", desc: "Literature, academic papers and interpretation — approaching native-level command." },
    ],
  },
  contact: {
    eyebrow: "お問い合わせ · CONTACT",
    title: "Start your Japanese journey",
    subtitle: "Leave your details — I'll reply within 24 hours and offer a free trial lesson.",
    name: "Name · お名前",
    namePh: "How should I call you?",
    email: "Email · メール",
    message: "Your message · メッセージ",
    messagePh: "Your current level, your goals, textbooks you've used...",
    send: "Send message",
    errorRequired: "Please enter your name and email",
    success: "ありがとう! Message received — I'll reply soon ✿",
    emailLabel: "Email",
    wechatLabel: "WeChat",
    lineLabel: "LINE",
    whatsappLabel: "WhatsApp",
    scanQr: "Scan QR to add",
    quote: "「千里の道も一歩から」",
    quoteSub: "A journey of a thousand miles begins with a single step.",
    addMeTitle: "When you add me, please tell me these 3 things",
    addMeIntro: "When you add me on WeChat / LINE / WhatsApp (the cards beside this), please include these 3 points in your first message — then I can plan the right course for you right away:",
    addMeItems: [
      "1. Your current level: complete beginner / know the kana / around JLPT N5–N1 / how long you've studied — anything is fine",
      "2. Your goal: passing the JLPT, daily conversation, travelling or living in Japan, work…",
      "3. Textbooks you've used before: Minna no Nihongo, Genki… — or just say “none yet”",
    ],
  },
  footer: "Hana Nihongo · Made with ♥ in Fukuoka",
  ticker: ["JLPT N5 → N1", "Kana from Zero", "Conversation", "Keigo Training", "Business Japanese", "Pronunciation Coaching", "Free Trial Lesson", "Fukuoka · Online Worldwide"],
  social: {"eyebrow": "FOLLOW HANA", "title": "Keep learning on Instagram & TikTok", "subtitle": "One short video every day — kanji quizzes, word nuances and street Japanese. Follow for free, learn a little every day.", "ig": "Instagram", "tiktok": "TikTok", "cta": "Follow"},
  langLabel: "Language",
  payments: {
    nav: "Payment",
    eyebrow: "PAYMENT · 支払い",
    title: "Payment methods",
    subtitle: "Multiple international and local payment options — pick whichever works best for you.",
    back: "← Back to home",
    scanQr: "Scan to pay",
    openLink: "Open link",
    copy: "Copy",
    copied: "Copied",
    note: "Please send me a screenshot once paid and I'll confirm shortly.",
    methods: { paypal: "PayPal", paypay: "PayPay", wechat: "WeChat Pay", alipay: "Alipay", wise: "Wise" },
    descriptions: {
      paypal: "Best for international students — pay via PayPal email.",
      paypay: "The easiest local option in Japan — just scan the QR code.",
      wechat: "Recommended for students in mainland China — scan to pay.",
      alipay: "Works across mainland China and many countries — scan the QR.",
      wise: "Best for international transfers — low fees, fast settlement.",
    },
  },
  buy: {
    nav: "Buy lessons",
    eyebrow: "BUY · 購入",
    title: "Buy lessons",
    subtitle: "Pick a package, scan to pay, and put your name in the payment note — that's it. All packages are valid for 6 months from the day payment is confirmed.",
    back: "← Back to home",
    popular: "Most popular",
    validity: "Valid 6 months",
    courses: [
      { name: "Trial lesson", detail: "25 minutes · 1-on-1", price: "Free", note: "Book first — no payment needed" },
      { name: "Single lesson · 1 hour", detail: "1 hour · 1-on-1", price: "CNY ¥200 · JPY ¥4,800 · USD $30 · EUR €28", note: "" },
      { name: "Single lesson · 2 hours", detail: "2 hours · 1-on-1", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "" },
      { name: "10-hour package", detail: "10 hours · 10×1 hour or 5×2 hours", price: "CNY ¥1,900 · JPY ¥45,600 · USD $285 · EUR €266", note: "Save CNY ¥100 vs single lessons" },
      { name: "20-hour package", detail: "20 hours · 10×2 hours", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "Save CNY ¥200 vs single lessons" },
      { name: "40-hour package", detail: "40 hours · 20×2 hours", price: "CNY ¥7,200 · JPY ¥172,800 · USD $1,075 · EUR €1,007", note: "Save CNY ¥800 vs single lessons" },
    ],
    togetherTitle: "Learn together with a friend",
    togetherSubtitle: "Share the same lesson and split one total price — the more friends, the better the deal.",
    togetherItems: [
      "Duo class: 2 people, 2 hours together — CNY ¥400 total, split CNY ¥200 each",
      "3-person small group: 2 hours — CNY ¥400 total",
      "From the 4th person: +CNY ¥50 per person, per lesson",
      "20-hour duo package: CNY ¥3,800 total, split CNY ¥1,900 each, valid 6 months",
    ],
    togetherNote: "Duo / small-group lessons need a similar level and the same pace in one shared lesson; if one person is absent there is no separate make-up lesson and the lesson hour is still counted as used.",
    groupTitle: "Pair up · separate lessons",
    groupText: "Sign up together and each buy a 10-hour or 20-hour package — you each get 1 extra hour free. This bonus cannot be combined with referral rewards; one offer per order.",
    referralTitle: "Refer a friend",
    referralSubtitle: "Share your personal referral code — when your friend buys their first package, you both earn free lesson time.",
    referralHead: { buy: "Friend's first purchase", referrer: "You get", friend: "Friend gets" },
    referralRows: [
      { buy: "10-hour package", referrer: "+1 free hour", friend: "+30 minutes" },
      { buy: "20-hour package", referrer: "+2 free hours", friend: "+1 hour" },
      { buy: "40-hour package", referrer: "+3 free hours (max)", friend: "+1 hour" },
    ],
    referralRules: [
      "New students' first purchase only; each new student can be referred only once.",
      "Rewards are credited after your friend completes their first regular lesson and 7 days have passed since payment.",
      "Reward hours cannot be transferred or exchanged for cash. Put the referral code in the payment note — it cannot be added afterwards.",
    ],
    payTitle: "Payment methods",
    paySubtitle: "Credit cards are not accepted — please pay by scanning one of the 5 QR options below.",
    steps: [
      "Choose your course and check the amount",
      "Scan to pay with one of the methods below (PayPal / PayPay / WeChat Pay / Alipay / Wise)",
      "Put your name in the payment note — and your referral code if you have one",
      "Send the payment screenshot to the teacher (WeChat: JP_Teacher_Hana)",
      "Once payment is confirmed, the hours are added to your account and you can book lessons",
    ],
    termsTitle: "Terms",
    terms: [
      "Package validity: 6 months from the day payment is confirmed — please use your hours within that period.",
      "Refunds: packages that have not started can be refunded in full within 14 days of payment. Once lessons have started, completed hours are deducted at the single-lesson rate of CNY ¥200/hour and the balance is refunded.",
      "Referral and bonus hours cannot be exchanged for cash or transferred.",
    ],
    legal: "Under Japan's Act on Specified Commercial Transactions, the seller's details and full transaction terms are available from the teacher on request before purchase.",
    stepLabels: ["Choose a course", "Check the amount", "Scan to pay", "Confirmation"],
    next: "Next",
    prev: "Back",
    paidBtn: "I've paid",
    amountLabel: "Amount due",
    perHourLabel: "That's about per hour",
    noteReminder: "Please put your name in the payment note — and your referral code if you have one",
    freeText: "The trial lesson is free — no payment needed. Just pick a time on the booking page.",
    doneTitle: "Last step: send your payment screenshot to the teacher",
    doneText: "Send the payment screenshot to the teacher (WeChat: JP_Teacher_Hana, or LINE / WhatsApp). Once payment is confirmed, the hours are added to your account, valid for 6 months from the confirmation day, and you can book your lessons.",
    bookCta: "Book a lesson",
    duoCourse: { name: "Duo class · 2 hours", detail: "2 people together · 2 hours · total price", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "Split: CNY ¥200 each" },
    duoPack: { name: "Duo 20-hour package", detail: "2 people together · 20 hours · total price", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "Split: CNY ¥1,900 each · valid 6 months" },
  },
  hub: {
    gameTitle: "🎮 Japanese Quest",
    gameDesc: "Learn Japanese by playing — free, from kana to N5",
    gameCta: "Start playing →",
    estTitle: "🎯 JLPT Score Estimator | N1-N5",
    estDesc: "After the Dec 6, 2026 exam — estimate question by question from memory",
    estDescBanner: "On the night of the Dec 6, 2026 exam — estimate question by question from memory",
    estCta: "Estimate now →",
    vocabTitle: "📚 Japanese Vocabulary Test",
    vocabDesc: "60 questions from N5 to N1 — estimate your Japanese vocabulary size",
    vocabCta: "Take the test →",
    verbTitle: "🔤 Verb Conjugation Trainer",
    verbDesc: "40 common verbs · 13 forms in random drills, mistakes auto-saved — with a full conjugation table and sound effects",
    verbCta: "Start training →",
    catGame: "🎮 Games",
    catAssess: "🎯 Tests",
    catPractice: "🔤 Practice",
    tableTitle: "🗂️ Verb Conjugation Chart",
    tableDesc: "Groups 1 · 2 · 3 — every form in one chart",
    tableCta: "View the chart →",
    mockTitle: "📝 JLPT Mock Exam",
    mockDesc: "Full N4 sample paper · 85 questions — vocabulary free, quick & study modes",
    mockCta: "Start the mock →",
    pagerPrev: "← Prev",
    pagerNext: "Next →",
  },
  books: {
    bannerTitle: "Going to Japan? This Book Is All You Need",
    bannerDesc: "Must-Know Japanese for Your Japan Trip — a brand-new book by Hana Nihongo",
    bannerKicker: "NEW BOOK · BY HANA NIHONGO",
    bannerCta: "See the book →",
    bannerVideoCaption: "Textbook animation · Watch",
    bannerVideoAria: "Watch the Hana Nihongo textbook animation on YouTube",
    sectionTag: "NEW BOOKS",
    sectionTitle: "Books by Hana Nihongo",
    sectionDesc: "Original study materials written by Hana herself — the English and Taiwan editions are now on Amazon.",
    status: "Coming soon",
    b1Title: "Going to Japan? This Book Is All You Need",
    b1Desc: "Must-know Japanese for your Japan trip: 8 chapters and 96 essential sentences in trip order — airport & immigration, transport, hotel, food, shopping & tax-free, directions, illness & emergencies.",
    b1Price: "US$6.99 (Kindle ebook — English & Taiwan editions)",
    b1Note: "Japan store: 980 JPY · Simplified Chinese edition coming soon",
    b1StatusLive: "On sale now",
    b1Buy: "English edition · Buy on Amazon →",
    b1BuyTw: "Taiwan edition · Buy on Amazon →",
    b2Title: "Companion: The Grammar & Words Behind Travel Japanese",
    b2Desc: "Every sentence from the main book, taken apart: 71 grammar points explained one by one, plus 515 scene-based words. The perfect partner to the main book.",
    b2PriceStd: "Standard edition ¥980 JPY",
    b2PriceDl: "Website download edition ¥1,280 JPY",
    b2PriceAudio: "Audio edition ¥1,780 JPY",
    b3Title: "JLPT N4 Kanji Cards & Writing Practice Pack",
    b3Desc: "80 N4 kanji in 8 themed units: kanji cards, stroke-order tracing, original example sentences and unit quizzes — print and practise.",
    b3Price: "¥980 JPY",
    b3Note: "Launch special: ¥780 JPY for the first two weeks",
  },
  booking: {
    nav: "Book a trial",
    eyebrow: "BOOKING · 予約",
    title: "Book a free trial lesson",
    subtitle: "Pick a date and time slot that works for you — I'll confirm shortly.",
    back: "← Back to home",
    name: "Name",
    email: "Email",
    contactLabel: "Contact (WeChat / LINE / WhatsApp)",
    contactPh: "Best handle to reach you",
    date: "Preferred date",
    time: "Preferred time slot",
    notes: "Notes (your level, your goals, textbooks you've used…)",
    notesPh: "e.g. Complete beginner, want daily conversation for a Japan trip, no textbook yet",
    submit: "Submit booking",
    success: "Booking received! I'll confirm shortly ✿",
    successDetail: "The teacher will reply as soon as possible within one business day via WeChat / LINE to confirm your lesson time. A confirmation email is also on its way to your inbox — thank you for your patience.",
    backupTitle: "Backup: book via Google Form",
    wechatCopyLabel: "WeChat ID (tap to copy): JP_Teacher_Hana",
    errorRequired: "Please fill in name, email, date and time slot",
    errorSubmit: "Booking could not be sent. Please try again later or contact me directly.",
    sendingHint: "Submitting… please don't close this page — on a slow connection it can take 1–2 minutes.",
    errorTimeout: "The submission timed out — it may already have gone through. Please don't submit again; message the teacher on WeChat (JP_Teacher_Hana) to confirm.",
    summaryTitle: "Your booking",
    timeHint: "Times are shown in your local timezone (GMT offset in brackets); dates are Japan dates",
    pickDateFirst: "Please pick a date first — available time slots appear based on the day.",
    dayUnavailable: "No available slots on this day.",
    availability: "Availability: every day 09:00–22:00 (Japan time)",
    openForm: "Open form in a new tab",
  },
  courses: {
    nav: "Courses",
    eyebrow: "COURSES · 課程",
    title: "Courses & Pricing",
    subtitle: "From the very first kana to JLPT prep, business Japanese and keigo for the workplace — each course is built around a real goal. Detailed pricing is shown below.",
    back: "← Back to home",
    sessionsLabel: "Course outline",
    items: [
      {
        title: "1. Gojūon Foundations & Pronunciation Bootcamp",
        spec: "10 lessons / 2 hours each / 20 hours total",
        summary: "Not just reading kana — the real focus is pronunciation correction and vocabulary memory.",
        sections: [
          { heading: "Lesson 1 — First contact and the five vowels", bullets: ["Hiragana, Katakana, Kanji and Romaji", "Mouth shape and tongue position for あいうえお", "Practice: あい, いえ, うえ"] },
          { heading: "Lesson 2 — Seion (か / さ rows)", bullets: ["Aspirated vs unaspirated sounds", "Writing rules and memory hooks", "Words: かお, きく, さけ"] },
          { heading: "Lesson 3 — Seion (た / な / は rows)", bullets: ["Special sounds ち, つ, ふ", "Hiragana ↔ Katakana handwriting", "Words: たかい, にく, ふね"] },
          { heading: "Lesson 4 — Seion (ま / や / ら / わ rows)", bullets: ["Tongue-tap practice for ら-row", "Logic of わ, を, ん", "Words: みみ, ゆき, さくら"] },
          { heading: "Lesson 5 — Dakuon and Handakuon", bullets: ["Voicing patterns and vibration drills", "Distinguishing じ/ぢ and ず/づ", "Words: だいぶ, がんばり"] },
          { heading: "Lesson 6 — Yōon (combined sounds)", bullets: ["Small-kana proportions when writing", "Linking きゅ, しゃ, ちょ smoothly", "Fun vocabulary"] },
          { heading: "Lesson 7 — Long vowels and sokuon (rhythm)", bullets: ["Lengthening rules for あ/い/う rows", "Timing the っ pause", "Rhythmic shadowing"] },
          { heading: "Lesson 8 — Pitch accent basics", bullets: ["Patterns 0, 1, 2 — high/low logic", "Telling 橋 / 箸 / 端 apart"] },
          { heading: "Lesson 9 — Katakana intensive", bullets: ["Loanword conversion rules", "Everyday katakana: カメラ, パン"] },
          { heading: "Lesson 10 — Review and self-introduction", bullets: ["Pronunciation review", "Write and read your first Japanese self-introduction"] },
        ],
      },
      {
        title: "2. Keigo Bootcamp — Master Workplace Politeness",
        summary: "The core idea: read the situation and shift perspective.",
        sections: [
          { heading: "Module 1 — Three families of keigo", bullets: ["Sonkeigo: elevate the other person", "Kenjougo: humble yourself", "Teineigo: maintain polite distance"] },
          { heading: "Module 2 — Verb transformations", bullets: ["Special forms (e.g. 行く → いらっしゃいます / 伺います)", "How to use the prefixes お and ご"] },
          { heading: "Module 3 — Common mistakes", bullets: ["Avoiding double keigo", "How to refuse requests politely"] },
        ],
      },
      {
        title: "3. Business Japanese — All-Scenario Toolkit",
        summary: "Practical first — no more being a silent observer in meetings.",
        sections: [
          { heading: "Phone calls", bullets: ["Receiving: introduce yourself, confirm intent, transfer", "Outbound: opening, scheduling, leaving messages"] },
          { heading: "Hosting clients", bullets: ["Reception: greetings and guiding guests", "Meeting seating: kamiza vs shimoza", "Exchanging business cards correctly"] },
          { heading: "Business email", bullets: ["Standard format: subject, greeting, sign-off", "Templates for chasing payment, apologising, inviting"] },
        ],
      },
      {
        title: "4. Beginner Speaking — Survive Daily Life",
        summary: "Sentence patterns you can reuse — speak from day one.",
        sections: [
          { heading: "Five real-life scenes", bullets: ["First meetings (hobbies, jobs)", "Shopping (sizes, bargaining, returns)", "Restaurants (allergies, splitting the bill)", "Directions and transit (transfers, walking)", "Emergencies (clinic visits, lost items)"] },
        ],
      },
      {
        title: "5. JLPT Prep (N1 / N2 / N3)",
        summary: "Pattern-driven study — efficiency wins exams.",
        sections: [
          { heading: "Vocabulary / Grammar", bullets: ["High-frequency point classification (connectives, mimetics)", "Distinguishing similar grammar (ことだ / ものだ / わけだ)"] },
          { heading: "Reading", bullets: ["Breaking down long sentences", "Locating keywords and intent quickly"] },
          { heading: "Listening", bullets: ["Catching signal words (しかし, でも, 結局)", "Question-type drills (immediate response, gist)"] },
          { heading: "Mock tests", bullets: ["Full-length mocks with targeted weakness analysis"] },
        ],
      },
    ],
    pricing: {
      eyebrow: "PRICING · 費用",
      title: "Hana Nihongo Pricing Guide",
      intro: "I offer flexible lesson formats so each student can choose what fits their goals.",
      currencyNote: "Prices are listed in USD. Local currency display may vary with exchange rates — USD prices are authoritative.",
      groups: [
        {
          heading: "Free Trial",
          description: "New students can book a 25-minute trial to experience my teaching style.",
          items: [{ label: "25-minute trial lesson", price: "Free" }],
        },
        {
          heading: "One-on-One Private Lessons",
          description: "Two-hour lessons include a 10-minute mid-lesson break to keep your mind fresh.",
          items: [
            { label: "1-hour single lesson", price: "USD 30" },
            { label: "2-hour single lesson", price: "USD 60", note: "Includes 10-min break" },
          ],
        },
        {
          heading: "Beginner Small-Group Class",
          description: "A small group designed for absolute beginners — minimum 3 students to open the class.",
          items: [
            { label: "2-hour group lesson (3 students)", price: "USD 60", note: "Total price for 3 people" },
            { label: "Each additional student", price: "USD 7", note: "Added to the single-lesson price" },
          ],
        },
        {
          heading: "Long-Term Package",
          description: "Best for students planning long-term study — better value than booking single lessons.",
          items: [{ label: "10-lesson package (2 hours each, 20 hours total)", price: "USD 567", note: "About USD 57 per lesson — save USD 33 vs single lessons" }],
        },
      ],
    },
  },
};

const ja: Dict = {
  siteTitle: "福岡・オンライン日本語教室｜Hana Nihongo（JLPT N1満点講師）",
  siteDescription: "福岡市・オンライン対応の日本語教室 Hana Nihongo。JLPT N1満点・指導歴10年の講師が、五十音からN1まで中国語・英語でも指導します。福岡市内は対面レッスンも可能。無料体験レッスン受付中。",
  local: {
    eyebrow: "福岡・オンライン",
    title: "福岡で対面レッスン、またはオンラインで",
    body: "ハナ先生は福岡市東区に住んでいます。福岡市内の方は対面レッスンも可能です（場所はメッセージで相談）。市外・海外の方は Google Meet のオンラインレッスンで、教材もオンラインで共有します。対面でもオンラインでも、講師もカリキュラムも同じです。",
    priceTitle: "レッスン料金（概要）",
    priceItems: [
      "1時間：4,800円",
      "2時間：9,600円",
      "2時間・3人グループ：合計9,600円（1人追加ごとに +1,200円）",
      "20時間パック：91,200円",
    ],
    priceNote: "他の通貨・パック・グループの詳細は購入ページをご覧ください。",
    cta: "料金をすべて見る →",
    detailCta: "オンラインレッスン詳細 →",
  },
  backToTop: "トップへ戻る",
  nav: { about: "講師紹介", features: "教え方", path: "学習プラン", contact: "お問い合わせ", trial: "無料体験", courses: "コース紹介" },
  hero: {
    welcome: "ようこそ · WELCOME",
    title1: "本物の日本語を身につけ,",
    title2: "文化への扉を開こう",
    subtitle: "五十音からN1まで、一歩ずつ一緒に歩みます。\n体系的なカリキュラム・ネイティブ発音指導・24時間AIパートナー。",
    ctaPrimary: "無料体験を予約",
    ctaSecondary: "学習プランを見る",
    stat1Label: "全年齢層に対応",
    stat1Value: "全年齢",
    stat2Label: "JLPT合格率",
    videoTitle: "コース紹介動画",
    videoSub: "90秒で教え方を紹介",
    sideText: "日本語の世界へ",
    bubbles: ["すごい！", "やった！", "一緒に頑張ろう！"],
  },
  about: {
    eyebrow: "先生紹介 · ABOUT SENSEI",
    title1: "はじめまして,",
    title2: "ハナです",
    bio: "10年間、日本語教育一筋。文法体系と話し言葉の表現を専門としています。日系企業での翻訳経験もあり、ビジネスから日常まで生きた日本語をお伝えします。言語学習は単語暗記ではなく、文化・映画・文学への扉を開くことだと信じています。",
    credentials: ["JLPT N1 満点取得", "オンライン・対面 10年指導歴", "日本語教育能力検定 国家資格保持", "中国語・日本語・英語の3言語で指導可能"],
  },
  features: {
    eyebrow: "特色 · 教え方",
    title: "3つの教育の柱",
    subtitle: "厳密さと温かさ、毎回のレッスンで確かな成長を。",
    items: [
      { jp: "文法", title: "インタラクティブ文法", desc: "文の骨格をアニメと実例で分解。助詞・敬語・時制が直感的に理解できます。" },
      { jp: "発音", title: "ネイティブ発音矯正", desc: "1対1の音声フィードバックで、高低アクセントと促音をピンポイントに矯正。" },
      { jp: "練習", title: "充実した課後練習ツール", desc: "豊富な復習教材で、その日のレッスン内容をしっかり定着させます。" },
    ],
  },
  subjects: {
    eyebrow: "授業科目 · WHAT I TEACH",
    title: "対応できるコース",
    subtitle: "ゼロからの初心者、JLPT、ビジネス日本語まで。年齢を問わず最適なコースが見つかります。",
    seniority: "指導歴",
    seniorityValue: "10年",
    levelsLabel: "対象レベル",
    levels: ["初級", "準中級", "中級", "中上級", "上級", "熟達", "未指定"],
    agesLabel: "対象年齢",
    ages: ["学生 (17–22)", "成人 (23–40)", "成人 (40+)"],
    coursesLabel: "コース内容",
    courses: [
      { name: "会話日本語", desc: "実生活の場面で自然に話せるように指導します。注文・道案内・友人との雑談など、聴解と発音を重視します。" },
      { name: "初心者向け日本語", desc: "ひらがな・カタカナから簡単な文型まで、絵や例を多用して、ゼロからしっかり基礎を作ります。" },
      { name: "JLPT (N5–N1)", desc: "N5からN1までの語彙・文法・読解、過去問演習と聴解対策で、弱点を見つけて点数を伸ばします。" },
      { name: "上級日本語", desc: "ニュース記事・ドラマ・敬語と公式表現を学び、言語の奥にある文化と考え方まで理解します。" },
      { name: "ビジネス日本語", desc: "電話応対、ビジネスメール、会議マナーをロールプレイで実践。日系企業で使える日本語を身につけます。" },
    ],
  },
  intro: {
    eyebrow: "自己紹介 · INTRODUCTION",
    title: "中・日・英 三か国語での自己紹介",
    subtitle: "短い動画で、私の授業スタイルと日本語へのアプローチをご覧いただけます。",
  },
  path: {
    eyebrow: "学習プラン · ROADMAP",
    title: "かなからN1までの完全ロードマップ",
    weeks: (w) => w,
    items: [
      { stage: "入門", level: "五十音 · かな", weeks: "第1〜4週", desc: "聞く・書く・発音を一体化、日本語との最初の出会い。" },
      { stage: "N5", level: "基礎文法", weeks: "第5〜14週", desc: "800語と基本文型をマスター。自己紹介と日常挨拶ができる。" },
      { stage: "N4", level: "日常会話", weeks: "第15〜28週", desc: "動詞活用と敬語の基礎、簡単な文章が読める。" },
      { stage: "N3", level: "応用表現", weeks: "第29〜48週", desc: "文法の壁を突破し、アニメやニュースを原語で楽しむ。" },
      { stage: "N2", level: "ビジネス対応", weeks: "第49〜72週", desc: "面接やビジネスメールに対応、6,000語以上を習得。" },
      { stage: "N1", level: "上級習熟", weeks: "第73週〜", desc: "文学・論文・通訳訓練、ネイティブレベルへ。" },
    ],
  },
  contact: {
    eyebrow: "お問い合わせ · CONTACT",
    title: "日本語の旅を始めよう",
    subtitle: "ご連絡をいただければ、24時間以内にお返事し、無料体験レッスンをご案内します。",
    name: "お名前",
    namePh: "お呼びする名前",
    email: "メールアドレス",
    message: "メッセージ",
    messagePh: "現在のレベル、目標、使ったことのある教材など…",
    send: "送信する",
    errorRequired: "お名前とメールをご入力ください",
    success: "ありがとうございます！まもなくお返事いたします ✿",
    emailLabel: "Email",
    wechatLabel: "WeChat",
    lineLabel: "LINE",
    whatsappLabel: "WhatsApp",
    scanQr: "QRコードで追加",
    quote: "「千里の道も一歩から」",
    quoteSub: "千里の道も一歩から始まる。",
    addMeTitle: "追加の際は、この3点をお知らせください",
    addMeIntro: "横の WeChat / LINE / WhatsApp で追加するとき、最初のメッセージに下の3点を書いてください。あなたに合ったコースをすぐにご提案できます：",
    addMeItems: [
      "① 現在のレベル：完全な初心者／五十音は読める／JLPT N5〜N1程度／学習歴など",
      "② 目標：JLPT合格、日常会話、日本への旅行・生活、仕事で使いたい…",
      "③ 使ったことのある教材：『みんなの日本語』『げんき』など。なければ「なし」でOKです",
    ],
  },
  footer: "Hana Nihongo · Made with ♥ in 福岡",
  ticker: ["JLPT N5→N1", "五十音からスタート", "会話レッスン", "敬語特訓", "ビジネス日本語", "発音コーチング", "無料体験レッスン", "福岡・オンライン対応"],
  social: {"eyebrow": "フォロー · FOLLOW", "title": "InstagramとTikTokでも学べます", "subtitle": "毎日ショート動画を投稿中：漢字クイズ、ことばのニュアンス、街なか日本語。まずはフォローからどうぞ。", "ig": "Instagram", "tiktok": "TikTok", "cta": "フォローする"},
  langLabel: "言語",
  payments: {
    nav: "お支払い",
    eyebrow: "PAYMENT · お支払い",
    title: "お支払い方法",
    subtitle: "複数の国際・国内決済に対応。ご都合の良い方法をお選びください。",
    back: "← トップへ戻る",
    scanQr: "QRで支払う",
    openLink: "リンクを開く",
    copy: "コピー",
    copied: "コピーしました",
    note: "お支払い後、スクリーンショットをお送りください。確認次第ご連絡します。",
    methods: { paypal: "PayPal", paypay: "PayPay", wechat: "WeChat Pay", alipay: "Alipay", wise: "Wise" },
    descriptions: {
      paypal: "海外の生徒さんにおすすめ。PayPalのメール宛に送金できます。",
      paypay: "日本国内で最も手軽な決済方法。QRを読み取るだけ。",
      wechat: "中国本土の生徒さんに最適。WeChatでQRを読み取って決済。",
      alipay: "中国本土および各国で利用可能。QRコードでお支払い。",
      wise: "国際送金に最適。手数料が安く、着金も早いです。",
    },
  },
  buy: {
    nav: "レッスン購入",
    eyebrow: "BUY · 購入",
    title: "レッスンを購入する",
    subtitle: "パックを選んでQRでお支払い、備考にお名前を書くだけでOKです。すべてのパックはお支払い確認日から6か月有効です。",
    back: "← トップへ戻る",
    popular: "一番人気",
    validity: "有効期限6か月",
    courses: [
      { name: "体験レッスン", detail: "25分 · マンツーマン", price: "無料", note: "まずは予約だけ・お支払い不要" },
      { name: "単発レッスン · 1時間", detail: "1時間 · マンツーマン", price: "CNY ¥200 · JPY ¥4,800 · USD $30 · EUR €28", note: "" },
      { name: "単発レッスン · 2時間", detail: "2時間 · マンツーマン", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "" },
      { name: "10時間パック", detail: "10時間 · 1時間×10回または2時間×5回", price: "CNY ¥1,900 · JPY ¥45,600 · USD $285 · EUR €266", note: "単発よりCNY ¥100お得" },
      { name: "20時間パック", detail: "20時間 · 2時間×10回", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "単発よりCNY ¥200お得" },
      { name: "40時間パック", detail: "40時間 · 2時間×20回", price: "CNY ¥7,200 · JPY ¥172,800 · USD $1,075 · EUR €1,007", note: "単発よりCNY ¥800お得" },
    ],
    togetherTitle: "友だちと一緒に学ぶ",
    togetherSubtitle: "同じレッスンを一緒に受けて、合計料金を割り勘。人数が多いほどお得です。",
    togetherItems: [
      "ペアレッスン：2人で2時間、合計CNY ¥400（1人あたりCNY ¥200）",
      "3人少人数クラス：2時間、合計CNY ¥400",
      "4人目から：1人追加ごとに1回あたり+CNY ¥50",
      "20時間ペアパック：合計CNY ¥3,800（1人あたりCNY ¥1,900）、有効期限6か月",
    ],
    togetherNote: "ペア／少人数レッスンは、レベルが近く同じ進度で一緒に受講することが条件です。1人が欠席した場合、個別の振替はなく、レッスン時間は消化扱いとなります。",
    groupTitle: "ペア申込み · 別々のレッスン",
    groupText: "2人で一緒に申し込み、それぞれ10時間または20時間パックを購入すると、お互いに1時間プレゼント。紹介特典との併用はできません（1注文につき1つの特典のみ）。",
    referralTitle: "紹介特典",
    referralSubtitle: "あなたの紹介コードを友だちに送って、友だちが初めてパックを購入すると、2人とも無料レッスン時間がもらえます。",
    referralHead: { buy: "友だちの初回購入", referrer: "紹介者の特典", friend: "友だちの特典" },
    referralRows: [
      { buy: "10時間パック", referrer: "無料レッスン+1時間", friend: "+30分" },
      { buy: "20時間パック", referrer: "無料レッスン+2時間", friend: "+1時間" },
      { buy: "40時間パック", referrer: "無料レッスン+3時間（上限）", friend: "+1時間" },
    ],
    referralRules: [
      "新規生徒の初回購入のみ対象です。1人の新規生徒が紹介を受けられるのは1回までです。",
      "特典は、友だちが最初の通常レッスンを受講し、お支払いから7日が経過した後に付与されます。",
      "特典時間の譲渡・現金化はできません。お支払いの備考に紹介コードをご記入ください（後からの追加はできません）。",
    ],
    payTitle: "お支払い方法",
    paySubtitle: "クレジットカードはご利用いただけません。下記5つのQR決済からお選びください。",
    steps: [
      "コースを選んで金額を確認する",
      "下記のいずれかの方法でQRを読み取ってお支払い（PayPal / PayPay / WeChat Pay / Alipay / Wise）",
      "備考にお名前をご記入ください（紹介コードがある場合はあわせてご記入ください）",
      "お支払い画面のスクリーンショットを先生へ送る（WeChat：JP_Teacher_Hana）",
      "着金確認後、レッスン時間がアカウントに加算され、予約できるようになります",
    ],
    termsTitle: "ご購入にあたって",
    terms: [
      "パックの有効期限：お支払い確認日から6か月です。期限内にご受講ください。",
      "返金：未受講のパックはお支払い後14日以内であれば全額返金します。受講開始後は、単発料金CNY ¥200／時間で受講済み分を差し引き、残額を返金します。",
      "紹介・プレゼントの特典時間は現金化・譲渡できません。",
    ],
    legal: "特定商取引法に基づく事業者情報および取引条件の詳細は、ご購入前に先生へお問い合わせいただければご提示します。",
    stepLabels: ["コースを選ぶ", "金額の確認", "QRで支払う", "確認して完了"],
    next: "次へ",
    prev: "戻る",
    paidBtn: "支払いが完了しました",
    amountLabel: "お支払い金額",
    perHourLabel: "1時間あたり約",
    noteReminder: "お支払いの際は備考にお名前をご記入ください。紹介コードがある場合はあわせてご記入ください",
    freeText: "体験レッスンは無料です。お支払いは不要ですので、そのまま予約ページで日時をお選びください。",
    doneTitle: "最後のステップ：支払い画面のスクリーンショットを先生へ送ってください",
    doneText: "お支払い画面のスクリーンショットを先生へお送りください（WeChat：JP_Teacher_Hana、LINE／WhatsAppでも可）。着金確認後、レッスン時間がアカウントに加算されます（有効期限は確認日から6か月）。その後、レッスンを予約できます。",
    bookCta: "レッスンを予約する",
    duoCourse: { name: "ペアレッスン · 2時間", detail: "2人で受講 · 2時間 · 合計料金", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "割り勘で1人あたりCNY ¥200" },
    duoPack: { name: "ペア20時間パック", detail: "2人で受講 · 20時間 · 合計料金", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "割り勘で1人あたりCNY ¥1,900 · 有効期限6か月" },
  },
  hub: {
    gameTitle: "🎮 日本語チャレンジ",
    gameDesc: "ゲームで楽しく日本語 · 五十音からN5まで",
    gameCta: "チャレンジ開始 →",
    estTitle: "🎯 JLPT スコア予想｜N1-N5",
    estDesc: "2026年12月6日の試験後、記憶をもとに一問ずつ予想",
    estDescBanner: "2026年12月6日の試験当夜、記憶をもとに一問ずつ予想",
    estCta: "今すぐ予想 →",
    vocabTitle: "📚 日本語語彙量テスト",
    vocabDesc: "N5からN1まで60問、あなたの日本語の語彙量を推定します",
    vocabCta: "テスト開始 →",
    verbTitle: "🔤 動詞活用トレーナー",
    verbDesc: "よく使う動詞40語 · 13の活用をランダム練習、間違いは自動で記録 — 活用表とサウンド付き",
    verbCta: "練習開始 →",
    catGame: "🎮 ゲーム",
    catAssess: "🎯 テスト",
    catPractice: "🔤 練習",
    tableTitle: "🗂️ 動詞活用対照表",
    tableDesc: "一類 · 二類 · 三類、すべての活用を一表で確認",
    tableCta: "対照表を見る →",
    mockTitle: "📝 JLPT 模擬試験",
    mockDesc: "N4 本番形式サンプル · 85問 — 語彙は無料、クイック／学習モード",
    mockCta: "模試をはじめる →",
    pagerPrev: "← 前へ",
    pagerNext: "次へ →",
  },
  books: {
    bannerTitle: "『日本へ行くなら、この一冊で十分』",
    bannerDesc: "日本旅行に必携の日本語ブック — ハナの日本語教室の新刊",
    bannerKicker: "NEW BOOK · 阿花日语の新刊",
    bannerCta: "本を見てみる →",
    bannerVideoCaption: "教材アニメ · 見る",
    bannerVideoAria: "YouTubeでハナの日本語教室の教材アニメを見る",
    sectionTag: "新刊 · BOOKS",
    sectionTitle: "ハナ先生の著書",
    sectionDesc: "阿花先生自身が書いたオリジナル教材です。英語版と台湾版は Amazon で発売中です。",
    status: "近日発売",
    b1Title: "『日本へ行くなら、この一冊で十分』",
    b1Desc: "日本旅行必携の日本語：全8章・96の必須フレーズを旅程順に収録——空港・入国、交通、ホテル、食事、買い物と免税、道案内、病気と緊急時まで。",
    b1Price: "英語版・台湾版 980日元（Kindle電子書籍）",
    b1Note: "簡体字中国語版も近日発売",
    b1StatusLive: "発売中",
    b1Buy: "英語版 · Amazonで購入 →",
    b1BuyTw: "台湾版 · Amazonで購入 →",
    b2Title: "配套『旅の日本語を解きほぐす 文法と単語』",
    b2Desc: "正本の全センテンスを分解して解説：文法71項目を一つずつ丁寧に説明し、場面別単語515語を収録。正本とあわせてどうぞ。",
    b2PriceStd: "標準版 980円",
    b2PriceDl: "公式サイト・ダウンロード版 1,280円",
    b2PriceAudio: "音声版 1,780円",
    b3Title: "『JLPT N4 漢字カード＆書写練習パック』",
    b3Desc: "N4必須漢字80字を8ユニットに：漢字カード、筆順なぞり書き、オリジナル例文、ユニットテスト付き。印刷してすぐ練習できます。",
    b3Price: "980円",
    b3Note: "発売記念：最初の2週間は780円",
  },
  booking: {
    nav: "体験予約",
    eyebrow: "予約 · BOOKING",
    title: "無料体験レッスンを予約する",
    subtitle: "ご希望の日時を選んで送信してください。確認次第ご連絡します。",
    back: "← トップへ戻る",
    name: "お名前",
    email: "メールアドレス",
    contactLabel: "ご連絡先（WeChat / LINE / WhatsApp）",
    contactPh: "連絡しやすいアカウント",
    date: "ご希望の日付",
    time: "ご希望の時間帯",
    notes: "備考（現在のレベル、目標、使ったことのある教材など）",
    notesPh: "例：初心者、日本旅行で日常会話ができるようになりたい、教材はまだなし",
    submit: "予約を送信",
    success: "予約を受け付けました！まもなくご連絡します ✿",
    successDetail: "先生が1営業日以内にできるだけ早くWeChat / LINEでご連絡し、レッスンの日時を確定します。確認メールもお送りしますので、今しばらくお待ちください。",
    backupTitle: "予備：Googleフォームで予約",
    wechatCopyLabel: "WeChat ID（タップでコピー）：JP_Teacher_Hana",
    errorRequired: "お名前・メール・日付・時間帯をご入力ください",
    errorSubmit: "予約を送信できませんでした。後ほど再試行するか、直接ご連絡ください。",
    sendingHint: "送信中です。このページを閉じないでください — 回線が遅いと1〜2分かかることがあります。",
    errorTimeout: "送信がタイムアウトしました — すでに届いている可能性があります。重複送信はせず、WeChat（JP_Teacher_Hana）で先生にご確認ください。",
    summaryTitle: "ご予約内容",
    timeHint: "表示はあなたの現地時間です（括弧内はタイムゾーン）。日付は日本の日付です",
    pickDateFirst: "まず日付を選択してください。曜日に応じて空き枠が表示されます。",
    dayUnavailable: "この日は予約可能な時間帯がありません。",
    availability: "ご予約可能：毎日 09:00–22:00（日本時間）",
    openForm: "新しいタブでフォームを開く",
  },
  courses: {
    nav: "コース紹介",
    eyebrow: "コース · COURSES",
    title: "コース紹介と料金",
    subtitle: "ゼロからの発音特訓、JLPT対策、敬語、ビジネス日本語まで、目的別に設計しています。下記に料金もまとめています。",
    back: "← トップへ戻る",
    sessionsLabel: "コース内容",
    items: [
      {
        title: "1. 五十音入門・発音特訓コース",
        spec: "10回 / 1回 2時間 / 計 20 時間",
        summary: "読み方だけでなく、発音矯正と語彙定着を重視します。",
        sections: [
          { heading: "第1回：日本語の概要と母音", bullets: ["ひらがな・カタカナ・漢字・ローマ字", "あいうえおの口形と舌位置", "単語：あい、いえ、うえ"] },
          { heading: "第2回：清音 (か・さ行)", bullets: ["有気音と無気音の違い", "書き方と記憶のコツ", "単語：かお、きく、さけ"] },
          { heading: "第3回：清音 (た・な・は行)", bullets: ["ち・つ・ふの特殊な発音", "ひらがなとカタカナの書き取り", "単語：たかい、にく、ふね"] },
          { heading: "第4回：清音 (ま・や・ら・わ行)", bullets: ["ら行の弾き音練習", "わ・を・んの使い分け", "単語：みみ、ゆき、さくら"] },
          { heading: "第5回：濁音と半濁音", bullets: ["清濁の規則と振動練習", "じ/ぢ、ず/づの聞き分け"] },
          { heading: "第6回：拗音特訓", bullets: ["小書き文字の比率", "きゅ・しゃ・ちょの連音"] },
          { heading: "第7回：長音と促音（リズム）", bullets: ["あ／い／う段の長音規則", "「っ」の停止のタイミング"] },
          { heading: "第8回：アクセント入門", bullets: ["0型・1型・2型の抑揚", "橋／箸／端の聞き分け"] },
          { heading: "第9回：カタカナ強化", bullets: ["外来語変換のパターン", "カメラ、パンなど日常語"] },
          { heading: "第10回：総合演習と自己紹介", bullets: ["発音総復習", "初めての自己紹介を作って読む"] },
        ],
      },
      {
        title: "2. 敬語特訓：職場で通用する話し方",
        summary: "場面に応じた使い分けと相手目線の表現。",
        sections: [
          { heading: "1. 三種の敬語", bullets: ["尊敬語（相手を高める）", "謙譲語（自分を低める）", "丁寧語（適切な距離）"] },
          { heading: "2. 動詞の敬語変形", bullets: ["特殊形（行く→いらっしゃいます／伺います）", "「お」「ご」の使い分け"] },
          { heading: "3. よくある誤りと修正", bullets: ["二重敬語を避ける", "丁寧に断る言い回し"] },
        ],
      },
      {
        title: "3. ビジネス日本語：実務で使える総合コース",
        summary: "実践重視。「黙ってしまう」を卒業。",
        sections: [
          { heading: "電話対応", bullets: ["受電：名乗り・確認・取次", "発信：挨拶・予約・伝言"] },
          { heading: "来客対応", bullets: ["受付・案内", "上座と下座", "名刺交換"] },
          { heading: "ビジネスメール", bullets: ["件名・宛名・結びの定型", "督促・お詫び・招待のテンプレート"] },
        ],
      },
      {
        title: "4. 初級会話：生活で困らない日本語",
        summary: "型を覚えて、すぐ口に出せる。",
        sections: [
          { heading: "5つの場面", bullets: ["初対面（趣味・職業）", "買い物（サイズ・値切り・返品）", "レストラン（アレルギー・割り勘）", "道案内・乗換", "トラブル（病院・紛失）"] },
        ],
      },
      {
        title: "5. JLPT 対策（N1 / N2 / N3）",
        summary: "出題傾向の解析で効率よく合格へ。",
        sections: [
          { heading: "語彙・文法", bullets: ["頻出ポイントの分類", "ことだ／ものだ／わけだの区別"] },
          { heading: "読解", bullets: ["長文の構造把握", "キーワードと筆者の意図"] },
          { heading: "聴解", bullets: ["シグナル語の聞き取り（しかし・でも・結局）", "即時応答・概要理解の演習"] },
          { heading: "模試", bullets: ["本番形式で弱点分析"] },
        ],
      },
    ],
    pricing: {
      eyebrow: "料金 · PRICING",
      title: "Hana Nihongo レッスン料金ガイド",
      intro: "目的に合わせて選べる、複数のレッスンプランをご用意しています。",
      currencyNote: "表示通貨は言語によって異なる場合があり、為替により変動することがあります。料金は USD を基準とします。",
      groups: [
        {
          heading: "無料体験レッスン",
          description: "新規の方は 25 分の体験レッスンを 1 回ご予約いただけます。",
          items: [{ label: "25 分体験レッスン", price: "無料" }],
        },
        {
          heading: "マンツーマン個人レッスン",
          description: "2 時間レッスンには 10 分の休憩を含み、集中力を保ちます。",
          items: [
            { label: "1 時間レッスン", price: "JPY 4,800" },
            { label: "2 時間レッスン", price: "JPY 9,600", note: "10 分休憩あり" },
          ],
        },
        {
          heading: "初心者向け少人数グループレッスン",
          description: "完全初心者の方を対象とした少人数クラス。3 名集まると開講でき、和やかな雰囲気で学べます。",
          items: [
            { label: "2 時間グループレッスン（3 名）", price: "JPY 9,600", note: "3 名分の合計" },
            { label: "1 名追加ごと", price: "JPY 1,200", note: "単発レッスン料金に追加" },
          ],
        },
        {
          heading: "長期学習パッケージ",
          description: "継続して学びたい方におすすめ。単発で受講するより総合的にお得です。",
          items: [{ label: "10 回パッケージ（2 時間 × 10 回・計 20 時間）", price: "JPY 91,200", note: "1 回あたり ¥9,120・単発で買うより ¥4,800 お得" }],
        },
      ],
    },
  },
};

const fr: Dict = {
  siteTitle: "Cours de japonais à Fukuoka et en ligne | Hana Nihongo (JLPT N1, note parfaite)",
  siteDescription: "Hana Nihongo : cours de japonais en présentiel à Fukuoka et en ligne dans le monde entier. Professeure ayant obtenu la note parfaite au JLPT N1, 10 ans d’expérience, cours en chinois, anglais et japonais, des kana au N1. Cours d’essai gratuit.",
  local: {
    eyebrow: "Fukuoka · En ligne",
    title: "En présentiel à Fukuoka, ou en ligne où que vous soyez",
    body: "La professeure Hana habite dans l’arrondissement Higashi de Fukuoka. Les élèves à Fukuoka peuvent suivre les cours en présentiel (lieu à convenir par message) ; ailleurs au Japon et à l’étranger, les cours ont lieu en ligne sur Google Meet, avec les supports partagés en ligne. Même professeure, même programme structuré, dans les deux cas.",
    priceTitle: "Tarifs des cours (résumé)",
    priceItems: [
      "1 heure : 28 euros",
      "2 heures : 55 euros",
      "Cours de groupe 2 h (3 personnes) : 55 euros au total (+7 euros par personne supplémentaire)",
      "Forfait 20 heures : 526 euros",
    ],
    priceNote: "Voir la page d’achat pour les autres devises, forfaits et détails des groupes.",
    cta: "Voir tous les tarifs →",
    detailCta: "Détails des cours en ligne →",
  },
  backToTop: "Retour en haut",
  nav: { about: "Le professeur", features: "Méthode", path: "Parcours", contact: "Contact", trial: "Cours d'essai", courses: "Cours" },
  hero: {
    welcome: "ようこそ · BIENVENUE",
    title1: "Maîtrisez un japonais authentique,",
    title2: "ouvrez la porte d'une culture",
    subtitle: "Des kana au N1 — je vous accompagne à chaque étape.\nCursus structuré · coaching humain · IA disponible 24h/24.",
    ctaPrimary: "Réserver un essai gratuit",
    ctaSecondary: "Voir le parcours",
    stat1Label: "Tous âges bienvenus",
    stat1Value: "Tous âges",
    stat2Label: "Taux de réussite JLPT",
    videoTitle: "Vidéo de présentation",
    videoSub: "90 secondes sur ma méthode",
    sideText: "Vers le monde du 日本語",
    bubbles: ["すごい！", "やった！", "一緒に頑張ろう！"],
  },
  about: {
    eyebrow: "先生紹介 · LE PROFESSEUR",
    title1: "Enchantée,",
    title2: "je suis Hana",
    bio: "Huit ans d'enseignement du japonais, avec une attention particulière à la grammaire et à l'expression orale. Ancienne traductrice en entreprise japonaise. Apprendre une langue, ce n'est pas mémoriser des mots — c'est ouvrir une porte sur une culture, un cinéma, une littérature.",
    credentials: ["Score parfait au JLPT N1", "10 ans d'enseignement", "Diplôme d'État japonais d'enseignement du japonais", "Enseigne en chinois / japonais / anglais"],
  },
  features: {
    eyebrow: "MÉTHODE · APPROCHE",
    title: "Trois piliers pédagogiques",
    subtitle: "Rigueur et chaleur — chaque cours apporte un progrès mesurable.",
    items: [
      { jp: "文法", title: "Grammaire interactive", desc: "Nous décomposons la structure des phrases avec animations et exemples concrets — particules, keigo et temps deviennent intuitifs." },
      { jp: "発音", title: "Prononciation authentique", desc: "Retours audio personnalisés sur l'accent de hauteur et le sokuon — exactement là où les francophones butent." },
      { jp: "練習", title: "Exercices après-cours riches", desc: "De nombreux supports d'entraînement pour réviser le contenu vu en cours le jour même." },
    ],
  },
  subjects: {
    eyebrow: "MATIÈRES · CE QUE J'ENSEIGNE",
    title: "Les cours que je peux donner",
    subtitle: "Du grand débutant au JLPT et au japonais professionnel — un parcours adapté à chaque âge et chaque objectif.",
    seniority: "Années d'enseignement",
    seniorityValue: "10 ans",
    levelsLabel: "Niveaux des élèves",
    levels: ["Débutant", "Pré-intermédiaire", "Intermédiaire", "Intermédiaire+", "Avancé", "Maîtrise", "Non précisé"],
    agesLabel: "Tranches d'âge préférées",
    ages: ["Étudiants (17–22)", "Adultes (23–40)", "Adultes (40+)"],
    coursesLabel: "Parcours proposés",
    courses: [
      { name: "Japonais conversationnel", desc: "Parler naturellement dans la vraie vie — commander, demander son chemin, discuter avec des amis. Forte place à l'écoute et à la prononciation." },
      { name: "Japonais débutant", desc: "Hiragana et Katakana, puis structures simples avec beaucoup d'images et d'exemples — une base patiente et solide pour vrais débutants." },
      { name: "JLPT (N5–N1)", desc: "Vocabulaire, grammaire et compréhension du N5 au N1, avec annales et stratégies d'écoute pour viser le meilleur score." },
      { name: "Japonais avancé", desc: "Articles d'actualité, séries japonaises, Keigo (langage honorifique) et expressions formelles — comprendre la langue et la culture en profondeur." },
      { name: "Japonais des affaires", desc: "Compétences pro réelles : appels, e-mails, étiquette en réunion et jeux de rôles — un japonais utilisable en entreprise japonaise." },
    ],
  },
  intro: {
    eyebrow: "PRÉSENTATION · 自己紹介",
    title: "Présentation trilingue (CN / JP / EN)",
    subtitle: "Une courte vidéo pour découvrir mon style d'enseignement et ma façon d'aborder le japonais.",
  },
  path: {
    eyebrow: "PARCOURS · ROADMAP",
    title: "Le parcours complet, des kana au N1",
    weeks: (w) => w,
    items: [
      { stage: "Début", level: "Kana · 50 sons", weeks: "Semaine 1–4", desc: "Écoute, écriture et prononciation réunies — votre premier contact avec la langue." },
      { stage: "N5", level: "Bases", weeks: "Semaine 5–14", desc: "800 mots et structures de base : se présenter, gérer les salutations." },
      { stage: "N4", level: "Conversation", weeks: "Semaine 15–28", desc: "Conjugaison, premiers pas en keigo, lecture de textes simples." },
      { stage: "N3", level: "Expression avancée", weeks: "Semaine 29–48", desc: "Franchir le palier grammatical, profiter d'animes et d'actualités en V.O." },
      { stage: "N2", level: "Niveau professionnel", weeks: "Semaine 49–72", desc: "Entretiens et e-mails pro, plus de 6 000 mots maîtrisés." },
      { stage: "N1", level: "Maîtrise", weeks: "Dès la semaine 73", desc: "Littérature, articles académiques, interprétation — proche du niveau natif." },
    ],
  },
  contact: {
    eyebrow: "お問い合わせ · CONTACT",
    title: "Commencez votre voyage japonais",
    subtitle: "Laissez vos coordonnées — je réponds sous 24 h et j'offre un cours d'essai.",
    name: "Nom · お名前",
    namePh: "Comment vous appeler ?",
    email: "Email · メール",
    message: "Votre message · メッセージ",
    messagePh: "Votre niveau actuel, vos objectifs, les manuels déjà utilisés…",
    send: "Envoyer",
    errorRequired: "Merci d'indiquer votre nom et votre email",
    success: "ありがとう ! Message bien reçu, je reviens vite vers vous ✿",
    emailLabel: "Email",
    wechatLabel: "WeChat",
    lineLabel: "LINE",
    whatsappLabel: "WhatsApp",
    scanQr: "Scanner le QR",
    quote: "「千里の道も一歩から」",
    quoteSub: "Un voyage de mille lieues commence par un pas.",
    addMeTitle: "Quand vous m'ajoutez, dites-moi ces 3 choses",
    addMeIntro: "Quand vous m'ajoutez sur WeChat / LINE / WhatsApp (les cartes à côté), indiquez ces 3 points dans votre premier message — je pourrai tout de suite vous proposer le cours adapté :",
    addMeItems: [
      "1. Votre niveau actuel : débutant complet / je connais les kana / environ JLPT N5–N1 / depuis combien de temps vous étudiez",
      "2. Votre objectif : réussir le JLPT, conversation quotidienne, voyager ou vivre au Japon, travail…",
      "3. Les manuels déjà utilisés : Minna no Nihongo, Genki… — ou simplement « aucun pour le moment »",
    ],
  },
  footer: "Hana Nihongo · Made with ♥ à Fukuoka",
  ticker: ["JLPT N5 → N1", "Les kana dès zéro", "Conversation", "Keigo", "Japonais des affaires", "Coaching prononciation", "Cours d'essai gratuit", "Fukuoka · En ligne"],
  social: {"eyebrow": "SUIVRE HANA", "title": "Continuez sur Instagram & TikTok", "subtitle": "Une courte vidéo chaque jour : quiz de kanji, nuances de vocabulaire, japonais de la rue. Suivez gratuitement, progressez chaque jour.", "ig": "Instagram", "tiktok": "TikTok", "cta": "Suivre"},
  langLabel: "Langue",
  payments: {
    nav: "Paiement",
    eyebrow: "PAIEMENT · 支払い",
    title: "Moyens de paiement",
    subtitle: "Plusieurs options de paiement internationales et locales — choisissez celle qui vous convient.",
    back: "← Retour à l'accueil",
    scanQr: "Scanner pour payer",
    openLink: "Ouvrir le lien",
    copy: "Copier",
    copied: "Copié",
    note: "Envoyez-moi une capture d'écran après paiement, je confirmerai rapidement.",
    methods: { paypal: "PayPal", paypay: "PayPay", wechat: "WeChat Pay", alipay: "Alipay", wise: "Wise" },
    descriptions: {
      paypal: "Idéal à l'international — payez via l'email PayPal.",
      paypay: "L'option la plus simple au Japon — il suffit de scanner.",
      wechat: "Recommandé pour les élèves en Chine continentale — scannez pour payer.",
      alipay: "Disponible en Chine continentale et dans de nombreux pays — scannez le QR.",
      wise: "Idéal pour les virements internationaux — frais bas, exécution rapide.",
    },
  },
  buy: {
    nav: "Acheter des cours",
    eyebrow: "ACHAT · BUY",
    title: "Acheter des cours",
    subtitle: "Choisissez un pack, scannez pour payer et indiquez votre nom dans le motif du paiement. Tous les packs sont valables 6 mois à compter de la confirmation du paiement.",
    back: "← Retour à l'accueil",
    popular: "Le plus populaire",
    validity: "Valable 6 mois",
    courses: [
      { name: "Cours d'essai", detail: "25 minutes · individuel", price: "Gratuit", note: "Réservez d'abord — aucun paiement requis" },
      { name: "Cours unique · 1 heure", detail: "1 heure · individuel", price: "CNY ¥200 · JPY ¥4,800 · USD $30 · EUR €28", note: "" },
      { name: "Cours unique · 2 heures", detail: "2 heures · individuel", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "" },
      { name: "Pack 10 heures", detail: "10 heures · 10×1 heure ou 5×2 heures", price: "CNY ¥1,900 · JPY ¥45,600 · USD $285 · EUR €266", note: "CNY ¥100 de moins qu'à l'unité" },
      { name: "Pack 20 heures", detail: "20 heures · 10×2 heures", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "CNY ¥200 de moins qu'à l'unité" },
      { name: "Pack 40 heures", detail: "40 heures · 20×2 heures", price: "CNY ¥7,200 · JPY ¥172,800 · USD $1,075 · EUR €1,007", note: "CNY ¥800 de moins qu'à l'unité" },
    ],
    togetherTitle: "Apprendre avec un ami",
    togetherSubtitle: "Suivez le même cours ensemble et partagez un prix total unique — plus vous êtes nombreux, plus c'est avantageux.",
    togetherItems: [
      "Cours en duo : 2 personnes, 2 heures ensemble — CNY ¥400 au total, soit CNY ¥200 par personne",
      "Petit groupe de 3 : 2 heures — CNY ¥400 au total",
      "À partir de la 4e personne : +CNY ¥50 par personne et par cours",
      "Pack duo 20 heures : CNY ¥3,800 au total, soit CNY ¥1,900 par personne, valable 6 mois",
    ],
    togetherNote: "Les cours en duo / petit groupe supposent un niveau proche et une progression commune dans un même cours ; en cas d'absence d'une personne, il n'y a pas de cours de rattrapage séparé et l'heure est comptée comme utilisée.",
    groupTitle: "Inscription à deux · cours séparés",
    groupText: "Inscrivez-vous ensemble et achetez chacun un pack de 10 ou 20 heures : vous recevez chacun 1 heure offerte. Ce bonus n'est pas cumulable avec les récompenses de parrainage ; une seule offre par commande.",
    referralTitle: "Parrainage",
    referralSubtitle: "Partagez votre code de parrainage personnel : quand votre ami achète son premier pack, vous gagnez tous les deux des heures offertes.",
    referralHead: { buy: "Premier achat de l'ami", referrer: "Vous recevez", friend: "L'ami reçoit" },
    referralRows: [
      { buy: "Pack 10 heures", referrer: "+1 heure offerte", friend: "+30 minutes" },
      { buy: "Pack 20 heures", referrer: "+2 heures offertes", friend: "+1 heure" },
      { buy: "Pack 40 heures", referrer: "+3 heures offertes (max)", friend: "+1 heure" },
    ],
    referralRules: [
      "Premier achat des nouveaux élèves uniquement ; chaque nouvel élève ne peut être parrainé qu'une seule fois.",
      "Les récompenses sont créditées après le premier cours régulier de votre ami et 7 jours après son paiement.",
      "Les heures offertes ne sont ni transférables ni échangeables contre de l'argent. Indiquez le code de parrainage dans le motif du paiement — il ne pourra pas être ajouté après coup.",
    ],
    payTitle: "Moyens de paiement",
    paySubtitle: "Les cartes bancaires ne sont pas acceptées — merci de payer en scannant l'une des 5 options QR ci-dessous.",
    steps: [
      "Choisissez votre cours et vérifiez le montant",
      "Scannez pour payer avec l'un des moyens ci-dessous (PayPal / PayPay / WeChat Pay / Alipay / Wise)",
      "Indiquez votre nom dans le motif du paiement — et votre code de parrainage si vous en avez un",
      "Envoyez la capture d'écran du paiement à l'enseignante (WeChat : JP_Teacher_Hana)",
      "Une fois le paiement confirmé, les heures sont ajoutées à votre compte et vous pouvez réserver vos cours",
    ],
    termsTitle: "Conditions",
    terms: [
      "Validité des packs : 6 mois à compter de la confirmation du paiement — merci d'utiliser vos heures dans ce délai.",
      "Remboursements : les packs non commencés sont remboursables intégralement dans les 14 jours suivant le paiement. Une fois les cours commencés, les heures effectuées sont déduites au tarif unitaire de CNY ¥200/heure et le solde est remboursé.",
      "Les heures de parrainage et les heures offertes ne sont ni échangeables contre de l'argent ni transférables.",
    ],
    legal: "Conformément à la loi japonaise sur les transactions commerciales spécifiées, les coordonnées du vendeur et les conditions complètes de vente peuvent être obtenues auprès de l'enseignante sur demande avant l'achat.",
    stepLabels: ["Choisir un cours", "Vérifier le montant", "Scanner pour payer", "Confirmation"],
    next: "Suivant",
    prev: "Retour",
    paidBtn: "J'ai payé",
    amountLabel: "Montant à payer",
    perHourLabel: "Soit environ par heure",
    noteReminder: "Merci d'indiquer votre nom dans le motif du paiement — ainsi que votre code de parrainage si vous en avez un",
    freeText: "Le cours d'essai est gratuit — aucun paiement requis. Choisissez simplement un horaire sur la page de réservation.",
    doneTitle: "Dernière étape : envoyez votre capture de paiement à l'enseignante",
    doneText: "Envoyez la capture d'écran du paiement à l'enseignante (WeChat : JP_Teacher_Hana, ou LINE / WhatsApp). Une fois le paiement confirmé, les heures sont ajoutées à votre compte, valables 6 mois à compter de la confirmation, et vous pouvez réserver vos cours.",
    bookCta: "Réserver un cours",
    duoCourse: { name: "Cours en duo · 2 heures", detail: "2 personnes ensemble · 2 heures · prix total", price: "CNY ¥400 · JPY ¥9,600 · USD $60 · EUR €55", note: "Soit CNY ¥200 par personne" },
    duoPack: { name: "Pack duo 20 heures", detail: "2 personnes ensemble · 20 heures · prix total", price: "CNY ¥3,800 · JPY ¥91,200 · USD $567 · EUR €526", note: "Soit CNY ¥1,900 par personne · valable 6 mois" },
  },
  hub: {
    gameTitle: "🎮 Défi japonais",
    gameDesc: "Apprends le japonais en jouant · gratuit, des kana au N5",
    gameCta: "Commencer →",
    estTitle: "🎯 Estimation JLPT | N1-N5",
    estDesc: "Après l'examen du 6 décembre 2026, estime ton score question par question, de mémoire",
    estDescBanner: "Le soir de l'examen du 6 décembre 2026, estime ton score question par question, de mémoire",
    estCta: "Estimer →",
    vocabTitle: "📚 Test de vocabulaire japonais",
    vocabDesc: "60 questions du N5 au N1 — estimez votre vocabulaire japonais",
    vocabCta: "Commencer le test →",
    verbTitle: "🔤 Entraîneur de conjugaison",
    verbDesc: "40 verbes courants · 13 formes en exercices aléatoires, erreurs enregistrées automatiquement — avec tableau de conjugaison et effets sonores",
    verbCta: "Commencer →",
    catGame: "🎮 Jeux",
    catAssess: "🎯 Tests",
    catPractice: "🔤 Pratique",
    tableTitle: "🗂️ Tableau de conjugaison des verbes",
    tableDesc: "Groupes 1 · 2 · 3 — toutes les formes en un seul tableau",
    tableCta: "Voir le tableau →",
    mockTitle: "📝 Examen blanc JLPT",
    mockDesc: "Sujet blanc N4 complet · 85 questions — vocabulaire gratuit, modes rapide et étude",
    mockCta: "Commencer l'examen →",
    pagerPrev: "← Précédent",
    pagerNext: "Suivant →",
  },
  books: {
    bannerTitle: "Going to Japan? This Book Is All You Need",
    bannerDesc: "Le japonais indispensable pour votre voyage au Japon — le nouveau livre de Hana Nihongo",
    bannerKicker: "NEW BOOK · BY HANA NIHONGO",
    bannerCta: "Découvrir le livre →",
    bannerVideoCaption: "Animation des manuels · Regarder",
    bannerVideoAria: "Regarder l’animation des manuels Hana Nihongo sur YouTube",
    sectionTag: "NOUVEAUTÉS · BOOKS",
    sectionTitle: "Les livres de Hana Nihongo",
    sectionDesc: "Des supports originaux écrits par Hana elle-même — les éditions anglaise et taïwanaise sont en vente sur Amazon.",
    status: "Bientôt disponible",
    b1Title: "Going to Japan? This Book Is All You Need",
    b1Desc: "Le japonais essentiel pour votre voyage : 8 chapitres et 96 phrases indispensables, dans l'ordre du voyage — aéroport, transports, hôtel, repas, shopping et détaxe, directions, urgences.",
    b1Price: "Éditions anglaise et taïwanaise : 6,99 $ US (ebook Kindle)",
    b1Note: "Édition en chinois simplifié bientôt disponible",
    b1StatusLive: "En vente",
    b1Buy: "Édition anglaise · Acheter sur Amazon →",
    b1BuyTw: "Édition taïwanaise · Acheter sur Amazon →",
    b2Title: "Companion: The Grammar & Words Behind Travel Japanese",
    b2Desc: "Chaque phrase du livre principal décortiquée : 71 points de grammaire expliqués un par un et 515 mots classés par situation.",
    b2PriceStd: "Édition standard 980 ¥ JPY",
    b2PriceDl: "Édition téléchargeable 1 280 ¥ JPY",
    b2PriceAudio: "Édition audio 1 780 ¥ JPY",
    b3Title: "JLPT N4 Kanji Cards & Writing Practice Pack",
    b3Desc: "80 kanji du N4 en 8 unités thématiques : cartes, tracé des traits, phrases d'exemple originales et quiz — à imprimer et à pratiquer.",
    b3Price: "980 ¥ JPY",
    b3Note: "Offre de lancement : 780 ¥ JPY pendant deux semaines",
  },
  booking: {
    nav: "Réserver",
    eyebrow: "RÉSERVATION · 予約",
    title: "Réserver un cours d'essai gratuit",
    subtitle: "Choisissez la date et le créneau qui vous conviennent — je confirme rapidement.",
    back: "← Retour à l'accueil",
    name: "Nom",
    email: "Email",
    contactLabel: "Contact (WeChat / LINE / WhatsApp)",
    contactPh: "Le meilleur moyen de vous joindre",
    date: "Date souhaitée",
    time: "Créneau horaire souhaité",
    notes: "Notes (niveau actuel, objectifs, manuels déjà utilisés…)",
    notesPh: "Ex. : débutant, conversation quotidienne pour un voyage au Japon, aucun manuel pour le moment",
    submit: "Envoyer la réservation",
    success: "Réservation reçue ! Je confirme rapidement ✿",
    successDetail: "L'enseignante vous répondra dès que possible, sous un jour ouvré, via WeChat / LINE pour confirmer l'horaire de votre cours. Un e-mail de confirmation part également vers votre boîte — merci de votre patience.",
    backupTitle: "Autre option : réserver via Google Form",
    wechatCopyLabel: "ID WeChat (toucher pour copier) : JP_Teacher_Hana",
    errorRequired: "Veuillez renseigner nom, email, date et créneau",
    errorSubmit: "La réservation n'a pas pu être envoyée. Réessayez plus tard ou contactez-moi directement.",
    sendingHint: "Envoi en cours… ne fermez pas cette page — avec une connexion lente, cela peut prendre 1 à 2 minutes.",
    errorTimeout: "L'envoi a expiré — il est peut-être déjà arrivé. Ne renvoyez pas le formulaire ; contactez la professeure sur WeChat (JP_Teacher_Hana) pour confirmer.",
    summaryTitle: "Votre réservation",
    timeHint: "Heures affichées dans votre fuseau horaire (décalage GMT entre parenthèses) ; dates du Japon",
    pickDateFirst: "Choisissez d'abord une date — les créneaux disponibles s'affichent selon le jour.",
    dayUnavailable: "Aucun créneau disponible ce jour-là.",
    availability: "Disponibilités : tous les jours 09h–22h (heure du Japon)",
    openForm: "Ouvrir le formulaire dans un nouvel onglet",
  },
  courses: {
    nav: "Cours",
    eyebrow: "COURS · COURSES",
    title: "Cours et tarifs",
    subtitle: "Des kana à la préparation au JLPT, du keigo au japonais des affaires — chaque cours répond à un vrai objectif. Les tarifs détaillés figurent ci-dessous.",
    back: "← Retour à l'accueil",
    sessionsLabel: "Programme du cours",
    items: [
      {
        title: "1. Gojūon — initiation et phonétique intensive",
        spec: "10 séances / 2 h chacune / 20 h au total",
        summary: "Au-delà de la lecture des kana : correction de la prononciation et mémorisation du vocabulaire.",
        sections: [
          { heading: "Séance 1 — Premiers contacts et voyelles", bullets: ["Hiragana, Katakana, Kanji et Romaji", "Forme de la bouche pour あいうえお", "Mots : あい, いえ, うえ"] },
          { heading: "Séance 2 — Seion (か / さ)", bullets: ["Aspirées vs non aspirées", "Règles d'écriture et astuces", "Mots : かお, きく, さけ"] },
          { heading: "Séance 3 — Seion (た / な / は)", bullets: ["Sons spéciaux ち, つ, ふ", "Écriture hiragana ↔ katakana", "Mots : たかい, にく, ふね"] },
          { heading: "Séance 4 — Seion (ま / や / ら / わ)", bullets: ["Roulé du ら-row", "Logique de わ, を, ん", "Mots : みみ, ゆき, さくら"] },
          { heading: "Séance 5 — Dakuon et Handakuon", bullets: ["Sonorisation et vibrations", "Distinguer じ/ぢ et ず/づ"] },
          { heading: "Séance 6 — Yōon (sons combinés)", bullets: ["Proportion des petits caractères", "Lier きゅ, しゃ, ちょ"] },
          { heading: "Séance 7 — Voyelles longues et sokuon", bullets: ["Règles d'allongement", "Tempo de la pause っ"] },
          { heading: "Séance 8 — Accent de hauteur", bullets: ["Schémas 0, 1, 2", "Distinguer 橋 / 箸 / 端"] },
          { heading: "Séance 9 — Katakana intensif", bullets: ["Transposition des emprunts", "Mots du quotidien : カメラ, パン"] },
          { heading: "Séance 10 — Bilan et présentation", bullets: ["Révision phonétique", "Rédiger et lire votre première présentation"] },
        ],
      },
      {
        title: "2. Keigo intensif — la politesse au travail",
        summary: "L'idée clé : lire la situation et changer de point de vue.",
        sections: [
          { heading: "Trois familles de keigo", bullets: ["Sonkeigo : élever l'autre", "Kenjougo : se rabaisser", "Teineigo : maintenir la distance"] },
          { heading: "Transformations verbales", bullets: ["Formes spéciales (行く → いらっしゃいます / 伺います)", "Préfixes お et ご"] },
          { heading: "Erreurs fréquentes", bullets: ["Éviter le double keigo", "Refuser poliment"] },
        ],
      },
      {
        title: "3. Japonais des affaires — boîte à outils",
        summary: "Approche pratique : finis les blocages en réunion.",
        sections: [
          { heading: "Au téléphone", bullets: ["Réception : se présenter, confirmer, transférer", "Émission : ouverture, prise de RDV, message"] },
          { heading: "Recevoir un client", bullets: ["Accueil et accompagnement", "Place d'honneur (kamiza / shimoza)", "Échange de cartes de visite"] },
          { heading: "E-mails professionnels", bullets: ["Format standard : objet, salutation, formule", "Modèles : relance, excuse, invitation"] },
        ],
      },
      {
        title: "4. Conversation débutant — la vie quotidienne",
        summary: "Des structures réutilisables pour parler dès le premier jour.",
        sections: [
          { heading: "Cinq scènes du quotidien", bullets: ["Première rencontre (loisirs, métier)", "Shopping (taille, marchander, retours)", "Restaurant (allergies, addition partagée)", "Direction et transports", "Urgences (clinique, objet perdu)"] },
        ],
      },
      {
        title: "5. Préparation au JLPT (N1 / N2 / N3)",
        summary: "Travail par schémas — l'efficacité prime.",
        sections: [
          { heading: "Vocabulaire / Grammaire", bullets: ["Classification des points fréquents", "Distinguer ことだ / ものだ / わけだ"] },
          { heading: "Compréhension écrite", bullets: ["Décomposer les longues phrases", "Repérer mots-clés et intention"] },
          { heading: "Compréhension orale", bullets: ["Mots signaux (しかし, でも, 結局)", "Entraînement par type de question"] },
          { heading: "Examens blancs", bullets: ["Simulation complète avec analyse des points faibles"] },
        ],
      },
    ],
    pricing: {
      eyebrow: "TARIFS · PRICING",
      title: "Guide des tarifs des cours Hana Nihongo",
      intro: "Plusieurs formats de cours sont proposés afin que chaque élève trouve la formule adaptée à ses objectifs.",
      currencyNote: "Les prix peuvent s'afficher dans différentes devises selon la langue et varier selon le taux de change. Les prix de référence sont en USD.",
      groups: [
        {
          heading: "Cours d'essai gratuit",
          description: "Les nouveaux élèves peuvent réserver un cours d'essai de 25 minutes pour découvrir ma méthode.",
          items: [{ label: "Cours d'essai de 25 min", price: "Gratuit" }],
        },
        {
          heading: "Cours particuliers individuels",
          description: "Les cours de 2 h incluent une pause de 10 min pour rester concentré.",
          items: [
            { label: "Cours unique de 1 h", price: "EUR 28" },
            { label: "Cours unique de 2 h", price: "EUR 55", note: "Pause de 10 min incluse" },
          ],
        },
        {
          heading: "Cours en petit groupe pour débutants",
          description: "Cours conçu pour les vrais débutants — minimum 3 élèves pour ouvrir la classe, ambiance conviviale.",
          items: [
            { label: "Cours en groupe de 2 h (3 élèves)", price: "EUR 55", note: "Prix total pour 3 personnes" },
            { label: "Par élève supplémentaire", price: "EUR 7", note: "En plus du prix du cours à la séance" },
          ],
        },
        {
          heading: "Pack longue durée",
          description: "Idéal pour un suivi régulier — plus avantageux qu'à la séance.",
          items: [{ label: "Pack de 10 cours (2 h chacun, 20 h au total)", price: "EUR 526", note: "Environ 53 € par cours — 24 € d'économie vs à la séance" }],
        },
      ],
    },
  },
};

const dictionaries: Record<Lang, Dict> = { zh, en, ja, fr };

export const languages: { code: Lang; label: string; native: string }[] = [
  { code: "zh", label: "中文", native: "中文" },
  { code: "en", label: "English", native: "EN" },
  { code: "ja", label: "日本語", native: "日本語" },
  { code: "fr", label: "Français", native: "FR" },
];

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const Ctx = createContext<I18nCtx | null>(null);

const detectFromBrowser = (): Lang => {
  if (typeof navigator === "undefined") return "en";
  const langs = [navigator.language, ...(navigator.languages || [])].map((l) => l.toLowerCase());
  for (const l of langs) {
    if (l.startsWith("ja")) return "ja";
    if (l.startsWith("fr")) return "fr";
    if (l.startsWith("zh")) return "zh";
  }
  return "en";
};

const detectFromCountry = (country: string): Lang => {
  const c = country.toUpperCase();
  if (c === "JP") return "ja";
  if (c === "CN" || c === "TW" || c === "HK" || c === "MO") return "zh";
  if (c === "FR") return "fr";
  return "en";
};

// Try multiple IP geolocation providers (some are blocked in certain regions, e.g. mainland China)
const fetchCountry = async (): Promise<string | null> => {
  const providers: Array<{ url: string; pick: (d: any) => string | undefined }> = [
    { url: "https://ipapi.co/json/", pick: (d) => d?.country_code || d?.country },
    { url: "https://ipwho.is/", pick: (d) => d?.country_code },
    { url: "https://api.country.is/", pick: (d) => d?.country },
    { url: "https://get.geojs.io/v1/ip/country.json", pick: (d) => d?.country },
  ];
  for (const p of providers) {
    try {
      const res = await fetch(p.url, { cache: "no-store" });
      if (!res.ok) continue;
      const data = await res.json();
      const c = p.pick(data);
      if (c && typeof c === "string") return c;
    } catch {
      /* try next */
    }
  }
  return null;
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const urlLang = window.location.pathname.match(/^\/(zh|en|ja|fr)\/?$/)?.[1] as Lang | undefined;
    if (urlLang) return urlLang;
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && dictionaries[saved]) return saved;
    return detectFromBrowser();
  });

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    if (lang === "zh" && !document.getElementById("hana-rounded-css")) {
      const l = document.createElement("link");
      l.id = "hana-rounded-css"; l.rel = "stylesheet";
      l.href = "/fonts/hana-rounded.css?v=20261224";
      document.head.appendChild(l);
    }
    document.title = dictionaries[lang].siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dictionaries[lang].siteDescription);
  }, [lang]);

  // Refine via IP geolocation on first visit (no saved preference)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("lang")) return;
    if (/^\/(zh|en|ja|fr)\/?$/.test(window.location.pathname)) return;
    let cancelled = false;
    (async () => {
      const country = await fetchCountry();
      if (!country || cancelled) return;
      setLangState(detectFromCountry(country));
    })();
    return () => { cancelled = true; };
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
    // Keep the URL in sync on the homepage so each language URL stays shareable/indexable.
    if (/^\/(zh|en|ja|fr)?\/?$/.test(window.location.pathname)) {
      window.history.replaceState(null, "", `/${l}/${window.location.hash}`);
    }
  };

  return <Ctx.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</Ctx.Provider>;
};

export const useI18n = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n must be used within I18nProvider");
  return c;
};
