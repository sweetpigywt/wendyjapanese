/* ============================================================================
 * HanaNihongo 日语词汇量测试 — app.js（框架无关、纯前端）
 * ----------------------------------------------------------------------------
 * 词库：优先 fetch("../lexicon/vocab-10000.json")；失败时用内置 DEMO_LEXICON
 *       （60 条，每级 12 条，仅用于跑通流程）。正式运行请确保完整词库就位。
 *       完整词库期望格式：JSON 数组，每条形如
 *       { "id": "n5-001", "level": "N5", "word": "水", "reading": "みず",
 *         "pos": "noun", "meaning_zh": "水", "meaning_en": "water" }
 *       也兼容 { "words": [...] } 包裹形式，以及 meaningZh / meaningEn 字段名。
 *
 * 估算模型（透明公开，界面与此处注释一致）：
 *   各级别增量词池 LEVEL_POOL：N5 800、N4 700、N3 2250、N2 2250、N1 4000，
 *   合计约 10000。这是 JLPT 常见词量量级的近似假设，不是官方精确词数。
 *   每级校正后得分 = (答对数 - 0.25 × 作答数) / 0.75，负值按 0 计。
 *     其中“作答数”= 该级四选一作答数（排除“不知道”）；选“不知道”
 *     不计入猜测校正，但计为该词未掌握。校正后掌握率 = 校正后得分 / 作答数
 *     （若作答数为 0，则掌握率为 0），钳制在 [0, 1]。
 *   该级估算掌握词数 = 掌握率 × 该级增量词池；总词汇量 = 五级求和。
 *   不确定范围：每级二项抽样标准误 SE = sqrt(p(1-p)/12)（方差下限取 0.04，
 *   避免 p=0/1 时误差被算成 0），95% 边际 = 1.96 × SE × 词池；
 *   总边际 = sqrt(Σ 各级边际²)。结果四舍五入到 50 词，避免虚假精确。
 *
 * 密码门：密码绝不以明文写进前端。只校验 SHA-256 哈希（见 PASSWORD_HASH）。
 *   诚实说明：纯前端密码门只是引流门槛，不是强安全机制——
 *   源码、哈希与 localStorage 中的作答记录都在用户浏览器本地，
 *   有心人可以查看源码/本地存储自行推算结果。本门只用于“答完先锁住、
 *   引导加阿花老师领取密码”，不承诺防破解。
 * ========================================================================== */
"use strict";

/* --- 密码哈希占位符：替换说明见 README.md ---------------------------------
 * 1. 先定一个密码（例如由阿花老师保管、不公开）。
 * 2. 生成 SHA-256 十六进制：printf '%s' '你的密码' | sha256sum
 *    （macOS：printf '%s' '你的密码' | shasum -a 256）
 * 3. 把下面引号里的 9ded3c533be2b3f7bb090933900b3b70dba18bccddad962db1425d47a8561bbf 换成 64 位小写十六进制哈希。
 * 4. 占位符未替换时，任何密码都无法解锁，并提示“密码尚未配置”。
 * 切勿把明文密码写进本文件、写进注释或提交到公开仓库。
 */
const PASSWORD_HASH = "9ded3c533be2b3f7bb090933900b3b70dba18bccddad962db1425d47a8561bbf";

/* --- 常量 --- */
const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
const QUESTIONS_PER_LEVEL = 12;
const TOTAL_QUESTIONS = 60;
const LEVEL_POOL = { N5: 800, N4: 700, N3: 2250, N2: 2250, N1: 4000 };
const STORAGE_KEY = "hananihongo_vocab_result_v1";
const LANG_KEY = "hananihongo_vocab_lang";
const RESULT_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 天
const LEXICON_URL = "../lexicon/vocab-10000.json";
const CONTACT_URL = "https://hananihongo.com/#contact"; // 全站唯一对外链接（锁定页）

/* --- 内置演示词库：60 条，每级 12 条。正式运行用完整词库替换/补足 --- */
const DEMO_LEXICON = [
  // N5
  { id: "demo-n5-01", level: "N5", word: "私", reading: "わたし", pos: "noun", meaning_zh: "我", meaning_en: "I; me" },
  { id: "demo-n5-02", level: "N5", word: "水", reading: "みず", pos: "noun", meaning_zh: "水", meaning_en: "water" },
  { id: "demo-n5-03", level: "N5", word: "学校", reading: "がっこう", pos: "noun", meaning_zh: "学校", meaning_en: "school" },
  { id: "demo-n5-04", level: "N5", word: "食べる", reading: "たべる", pos: "verb", meaning_zh: "吃", meaning_en: "to eat" },
  { id: "demo-n5-05", level: "N5", word: "大きい", reading: "おおきい", pos: "i-adj", meaning_zh: "大的", meaning_en: "big; large" },
  { id: "demo-n5-06", level: "N5", word: "今日", reading: "きょう", pos: "noun", meaning_zh: "今天", meaning_en: "today" },
  { id: "demo-n5-07", level: "N5", word: "本", reading: "ほん", pos: "noun", meaning_zh: "书", meaning_en: "book" },
  { id: "demo-n5-08", level: "N5", word: "行く", reading: "いく", pos: "verb", meaning_zh: "去", meaning_en: "to go" },
  { id: "demo-n5-09", level: "N5", word: "友達", reading: "ともだち", pos: "noun", meaning_zh: "朋友", meaning_en: "friend" },
  { id: "demo-n5-10", level: "N5", word: "高い", reading: "たかい", pos: "i-adj", meaning_zh: "贵的；高的", meaning_en: "expensive; tall; high" },
  { id: "demo-n5-11", level: "N5", word: "犬", reading: "いぬ", pos: "noun", meaning_zh: "狗", meaning_en: "dog" },
  { id: "demo-n5-12", level: "N5", word: "見る", reading: "みる", pos: "verb", meaning_zh: "看；观看", meaning_en: "to see; to watch" },
  // N4
  { id: "demo-n4-01", level: "N4", word: "借りる", reading: "かりる", pos: "verb", meaning_zh: "借（入）", meaning_en: "to borrow" },
  { id: "demo-n4-02", level: "N4", word: "便利", reading: "べんり", pos: "na-adj", meaning_zh: "方便的", meaning_en: "convenient" },
  { id: "demo-n4-03", level: "N4", word: "忘れる", reading: "わすれる", pos: "verb", meaning_zh: "忘记", meaning_en: "to forget" },
  { id: "demo-n4-04", level: "N4", word: "旅行", reading: "りょこう", pos: "noun", meaning_zh: "旅行", meaning_en: "travel; trip" },
  { id: "demo-n4-05", level: "N4", word: "暖かい", reading: "あたたかい", pos: "i-adj", meaning_zh: "温暖的", meaning_en: "warm" },
  { id: "demo-n4-06", level: "N4", word: "運転", reading: "うんてん", pos: "noun", meaning_zh: "驾驶", meaning_en: "driving" },
  { id: "demo-n4-07", level: "N4", word: "静か", reading: "しずか", pos: "na-adj", meaning_zh: "安静的", meaning_en: "quiet" },
  { id: "demo-n4-08", level: "N4", word: "払う", reading: "はらう", pos: "verb", meaning_zh: "支付", meaning_en: "to pay" },
  { id: "demo-n4-09", level: "N4", word: "急ぐ", reading: "いそぐ", pos: "verb", meaning_zh: "赶快；匆忙", meaning_en: "to hurry" },
  { id: "demo-n4-10", level: "N4", word: "健康", reading: "けんこう", pos: "noun", meaning_zh: "健康", meaning_en: "health" },
  { id: "demo-n4-11", level: "N4", word: "約束", reading: "やくそく", pos: "noun", meaning_zh: "约定；约会", meaning_en: "promise; appointment" },
  { id: "demo-n4-12", level: "N4", word: "届く", reading: "とどく", pos: "verb", meaning_zh: "到达；送到", meaning_en: "to arrive; to reach" },
  // N3
  { id: "demo-n3-01", level: "N3", word: "努力", reading: "どりょく", pos: "noun", meaning_zh: "努力", meaning_en: "effort" },
  { id: "demo-n3-02", level: "N3", word: "改善", reading: "かいぜん", pos: "noun", meaning_zh: "改善", meaning_en: "improvement" },
  { id: "demo-n3-03", level: "N3", word: "失敗", reading: "しっぱい", pos: "noun", meaning_zh: "失败", meaning_en: "failure" },
  { id: "demo-n3-04", level: "N3", word: "決定", reading: "けってい", pos: "noun", meaning_zh: "决定", meaning_en: "decision" },
  { id: "demo-n3-05", level: "N3", word: "影響", reading: "えいきょう", pos: "noun", meaning_zh: "影响", meaning_en: "influence; effect" },
  { id: "demo-n3-06", level: "N3", word: "準備", reading: "じゅんび", pos: "noun", meaning_zh: "准备", meaning_en: "preparation" },
  { id: "demo-n3-07", level: "N3", word: "経験", reading: "けいけん", pos: "noun", meaning_zh: "经验", meaning_en: "experience" },
  { id: "demo-n3-08", level: "N3", word: "相談", reading: "そうだん", pos: "noun", meaning_zh: "商量；咨询", meaning_en: "consultation; discussion" },
  { id: "demo-n3-09", level: "N3", word: "増える", reading: "ふえる", pos: "verb", meaning_zh: "增加", meaning_en: "to increase" },
  { id: "demo-n3-10", level: "N3", word: "減る", reading: "へる", pos: "verb", meaning_zh: "减少", meaning_en: "to decrease" },
  { id: "demo-n3-11", level: "N3", word: "確認", reading: "かくにん", pos: "noun", meaning_zh: "确认", meaning_en: "confirmation; check" },
  { id: "demo-n3-12", level: "N3", word: "原因", reading: "げんいん", pos: "noun", meaning_zh: "原因", meaning_en: "cause; reason" },
  // N2
  { id: "demo-n2-01", level: "N2", word: "抽象", reading: "ちゅうしょう", pos: "noun", meaning_zh: "抽象", meaning_en: "abstraction" },
  { id: "demo-n2-02", level: "N2", word: "妥協", reading: "だきょう", pos: "noun", meaning_zh: "妥协", meaning_en: "compromise" },
  { id: "demo-n2-03", level: "N2", word: "迅速", reading: "じんそく", pos: "na-adj", meaning_zh: "迅速的", meaning_en: "swift; prompt" },
  { id: "demo-n2-04", level: "N2", word: "慎重", reading: "しんちょう", pos: "na-adj", meaning_zh: "谨慎的", meaning_en: "cautious; careful" },
  { id: "demo-n2-05", level: "N2", word: "妨げる", reading: "さまたげる", pos: "verb", meaning_zh: "妨碍", meaning_en: "to hinder; to obstruct" },
  { id: "demo-n2-06", level: "N2", word: "普及", reading: "ふきゅう", pos: "noun", meaning_zh: "普及", meaning_en: "spread; popularization" },
  { id: "demo-n2-07", level: "N2", word: "措置", reading: "そち", pos: "noun", meaning_zh: "措施", meaning_en: "measure; step" },
  { id: "demo-n2-08", level: "N2", word: "抑制", reading: "よくせい", pos: "noun", meaning_zh: "抑制", meaning_en: "suppression; control" },
  { id: "demo-n2-09", level: "N2", word: "顕著", reading: "けんちょ", pos: "na-adj", meaning_zh: "显著的", meaning_en: "remarkable; conspicuous" },
  { id: "demo-n2-10", level: "N2", word: "遂げる", reading: "とげる", pos: "verb", meaning_zh: "实现；完成", meaning_en: "to achieve; to accomplish" },
  { id: "demo-n2-11", level: "N2", word: "依存", reading: "いぞん", pos: "noun", meaning_zh: "依赖", meaning_en: "dependence" },
  { id: "demo-n2-12", level: "N2", word: "曖昧", reading: "あいまい", pos: "na-adj", meaning_zh: "含糊的", meaning_en: "vague; ambiguous" },
  // N1
  { id: "demo-n1-01", level: "N1", word: "躊躇", reading: "ちゅうちょ", pos: "noun", meaning_zh: "犹豫", meaning_en: "hesitation" },
  { id: "demo-n1-02", level: "N1", word: "憂鬱", reading: "ゆううつ", pos: "na-adj", meaning_zh: "忧郁的", meaning_en: "gloomy; depressed" },
  { id: "demo-n1-03", level: "N1", word: "捗る", reading: "はかどる", pos: "verb", meaning_zh: "进展顺利", meaning_en: "to progress smoothly" },
  { id: "demo-n1-04", level: "N1", word: "培う", reading: "つちかう", pos: "verb", meaning_zh: "培养", meaning_en: "to cultivate; to nurture" },
  { id: "demo-n1-05", level: "N1", word: "覆す", reading: "くつがえす", pos: "verb", meaning_zh: "推翻；颠覆", meaning_en: "to overturn; to reverse" },
  { id: "demo-n1-06", level: "N1", word: "惜しむ", reading: "おしむ", pos: "verb", meaning_zh: "舍不得；惋惜", meaning_en: "to begrudge; to regret losing" },
  { id: "demo-n1-07", level: "N1", word: "担う", reading: "になう", pos: "verb", meaning_zh: "承担；肩负", meaning_en: "to shoulder; to bear responsibility" },
  { id: "demo-n1-08", level: "N1", word: "斟酌", reading: "しんしゃく", pos: "noun", meaning_zh: "斟酌；考虑", meaning_en: "taking into consideration" },
  { id: "demo-n1-09", level: "N1", word: "迂回", reading: "うかい", pos: "noun", meaning_zh: "迂回；绕道", meaning_en: "detour; roundabout way" },
  { id: "demo-n1-10", level: "N1", word: "怠る", reading: "おこたる", pos: "verb", meaning_zh: "怠慢；疏忽", meaning_en: "to neglect; to be lazy about" },
  { id: "demo-n1-11", level: "N1", word: "顕在", reading: "けんざい", pos: "noun", meaning_zh: "显在的；明显的", meaning_en: "manifest; explicit" },
  { id: "demo-n1-12", level: "N1", word: "惜別", reading: "せきべつ", pos: "noun", meaning_zh: "依依惜别", meaning_en: "farewell with regret" }
];

/* --- 内嵌备用文案：i18n.json 加载失败（例如 file:// 下 fetch 受限）时使用。
 * 内容与 i18n.json 的 zh / en 保持一致；ja / fr 在 i18n.json 中为“待校对”占位。 */
const FALLBACK_I18N = {
  zh: {
    "meta.title": "日语词汇量测试 | HanaNihongo",
    "brand.sub": "日语词汇量测试 · Japanese Vocabulary Test",
    "start.eyebrow": "N5 – N1 · 60 题",
    "start.title": "测一测，你的日语词汇量有多少？",
    "start.intro": "60 道四选一词义题，从 N5 到 N1 逐级进行。每级 12 题，答题中不会告诉你对错，答完生成详细分析报告。",
    "start.metaQuestions": "60 道题", "start.metaTime": "约 10 分钟",
    "start.metaLevels": "N5–N1 各 12 题", "start.metaNoPeek": "答题中不公布答案",
    "model.title": "估算方法（透明公开）",
    "model.body": "我们按各级别的增量词池（N5 约 800、N4 约 700、N3 约 2,250、N2 约 2,250、N1 约 4,000，合计约 10,000）乘以该级别的校正后答对率来估算总词汇量，并对四选一猜测做校正。",
    "model.formula": "校正后得分 = (答对数 − 0.25 × 作答数) ÷ 0.75，负值按 0 计",
    "model.note": "“作答数”指排除了“不知道”的四选一作答数；选“不知道”不计入猜测校正，但计为该词未掌握。每级只抽 12 题，样本很小，所以报告给出的是估计值与不确定范围，不是精确词数，请按区间理解。",
    "model.titleShort": "估算方法",
    "model.bodyShort": "按各级别增量词池乘以校正后答对率求和；四选一猜测校正公式为 (答对数 − 0.25 × 作答数) ÷ 0.75，负值按 0 计；范围由每级 12 题的二项抽样误差合成。",
    "start.lexiconLoading": "正在加载词库…",
    "start.lexiconFull": "词库：完整词库（{count} 词）",
    "start.lexiconDemo": "词库：演示词库（60 词，仅用于跑通流程；正式运行请使用完整词库）",
    "start.lexiconError": "词库加载失败，已使用内置演示词库（60 词）。",
    "start.cta": "开始测试 →",
    "start.resume": "检测到你上次已完成的测试（{date} 前有效），可直接前往锁定页输入密码解锁报告，或重新测试。",
    "quiz.prompt": "这个词是什么意思？请选择一个最接近的释义。",
    "quiz.dontKnow": "不知道",
    "quiz.note": "选完自动进入下一题；答题中不公布正确答案。",
    "quiz.counter": "第 {current} / {total} 题",
    "quiz.levelProgress": "{level}：{current} / {perLevel}",
    "locked.title": "详细分析报告已生成",
    "locked.body": "你的 60 题已全部完成，详细分析报告已生成。请加阿花老师领取报告密码，输入密码后即可查看完整报告。",
    "locked.contactCta": "加阿花老师领取报告密码 →",
    "locked.passwordLabel": "报告密码",
    "locked.passwordPlaceholder": "请输入报告密码",
    "locked.unlock": "解锁报告",
    "locked.emptyPassword": "请先输入报告密码。",
    "locked.wrongPassword": "密码不正确，请检查后重试，或加阿花老师重新领取。",
    "locked.notConfigured": "报告密码尚未配置，请联系阿花老师。",
    "locked.unlockFailed": "解锁失败，请稍后重试。",
    "locked.meta": "报告有效期至 {date}（7 天）；过期后需重新测试。",
    "common.retake": "重新测试",
    "common.retakeConfirm": "确定要重新测试吗？当前已保存的报告将被清除。",
    "common.backStart": "返回首页",
    "common.expired": "上次的测试结果已过期（有效期 7 天），请重新测试。",
    "report.eyebrow": "你的详细分析报告",
    "report.title": "词汇量报告",
    "report.rangeNote": "这是估计值与不确定范围，不是精确词数；每级只抽 12 题，请按区间理解。",
    "report.levelTitle": "各级别掌握率",
    "report.colLevel": "级别", "report.colMastery": "掌握率（校正后）",
    "report.colRaw": "原始答对", "report.colEstimate": "估算掌握词数",
    "report.reviewTitle": "需要复习的词",
    "report.reviewNote": "以下为答错或选了“不知道”的词，含读音与释义。",
    "report.reviewEmpty": "全部答对，没有需要复习的词，做得非常好！",
    "report.reviewWrong": "答错了", "report.reviewDontKnow": "选了“不知道”",
    "report.reviewYourChoice": "你的选择：{choice}",
    "report.adviceTitle": "学习建议",
    "report.adviceWeak": "优先补 {level}：每天复习该级别的高频词，先把“不知道”的词过一遍，再做少量新词。",
    "report.adviceMid": "保持每天接触日语：用已掌握级别的词造句、跟读，把生词放进句子里记，比单独背词更牢。",
    "report.adviceHigh": "基础较扎实，可以向下一级别推进：每天学少量高级别新词，同时定期回看低级别的错词，避免遗忘。",
    "report.adviceGeneral": "建议每周重测一次，观察区间变化而不是只看一个数字；分数波动在不确定范围内都属正常。",
    "report.weakTitle": "薄弱级别：{levels}",
    "report.weakBody": "其中 {levels} 的校正后掌握率相对最低，建议优先复习。",
    "report.weakNone": "各级别掌握率都比较均衡，没有明显薄弱级别，继续保持并向更高级别推进。",
    "report.totalUnit": "约 {total} 词",
    "report.rangeText": "不确定范围：约 {low} – {high} 词",
    "report.rawText": "{correct} / {answered}（另有 {dontKnow} 个“不知道”）",
    "footer.note": "HanaNihongo · 词汇量测试结果仅供学习参考"
  },
  en: {
    "meta.title": "Japanese Vocabulary Test | HanaNihongo",
    "brand.sub": "Japanese Vocabulary Test · 日语词汇量测试",
    "start.eyebrow": "N5 – N1 · 60 questions",
    "start.title": "How large is your Japanese vocabulary?",
    "start.intro": "60 four-option meaning questions, level by level from N5 to N1 — 12 questions per level. You will not be told whether each answer is right while you answer. A detailed report is generated when you finish.",
    "start.metaQuestions": "60 questions", "start.metaTime": "About 10 minutes",
    "start.metaLevels": "12 per level, N5–N1", "start.metaNoPeek": "No answers revealed during the test",
    "model.title": "How the estimate works (transparent)",
    "model.body": "We estimate your total vocabulary by multiplying each level's incremental word pool (N5 about 800, N4 about 700, N3 about 2,250, N2 about 2,250, N1 about 4,000 — about 10,000 in total) by that level's corrected accuracy, with a correction for guessing on four-option questions.",
    "model.formula": "Corrected score = (correct − 0.25 × answered) ÷ 0.75, floored at 0",
    "model.note": "“Answered” means four-option answers only, excluding “I don't know”. Choosing “I don't know” is not counted in the guessing correction, but the word counts as not yet known. With only 12 questions per level the sample is small, so the report gives an estimate and an uncertainty range — not an exact word count. Please read it as a range.",
    "model.titleShort": "How the estimate works",
    "model.bodyShort": "Each level's incremental word pool is multiplied by its corrected accuracy and summed. The guessing correction is (correct − 0.25 × answered) ÷ 0.75, floored at 0. The range comes from the binomial sampling error of 12 questions per level.",
    "start.lexiconLoading": "Loading the word bank…",
    "start.lexiconFull": "Word bank: full bank ({count} words)",
    "start.lexiconDemo": "Word bank: demo bank (60 words, for trying out the flow only; use the full bank for production)",
    "start.lexiconError": "The word bank failed to load, so the built-in demo bank (60 words) is being used.",
    "start.cta": "Start the test →",
    "start.resume": "We found a completed test from your last visit (valid until {date}). You can go to the locked page and enter the password to unlock the report, or retake the test.",
    "quiz.prompt": "What does this word mean? Choose the closest meaning.",
    "quiz.dontKnow": "I don't know",
    "quiz.note": "The next question appears automatically after you answer; correct answers are not revealed during the test.",
    "quiz.counter": "Question {current} / {total}",
    "quiz.levelProgress": "{level}: {current} / {perLevel}",
    "locked.title": "Your detailed report is ready",
    "locked.body": "You have finished all 60 questions and your detailed report has been generated. Contact Teacher A-Hua to get the report password, then enter it below to view the full report.",
    "locked.contactCta": "Contact Teacher A-Hua to get your report password →",
    "locked.passwordLabel": "Report password",
    "locked.passwordPlaceholder": "Enter the report password",
    "locked.unlock": "Unlock report",
    "locked.emptyPassword": "Please enter the report password first.",
    "locked.wrongPassword": "That password is incorrect. Please check it and try again, or contact Teacher A-Hua for a new one.",
    "locked.notConfigured": "The report password has not been configured yet. Please contact Teacher A-Hua.",
    "locked.unlockFailed": "Unlocking failed. Please try again later.",
    "locked.meta": "This report is valid until {date} (7 days); after that, please retake the test.",
    "common.retake": "Retake the test",
    "common.retakeConfirm": "Retake the test? Your saved report will be cleared.",
    "common.backStart": "Back to start",
    "common.expired": "Your last test result has expired (valid for 7 days). Please retake the test.",
    "report.eyebrow": "Your detailed report",
    "report.title": "Vocabulary report",
    "report.rangeNote": "This is an estimate with an uncertainty range, not an exact word count; with only 12 questions per level, please read it as a range.",
    "report.levelTitle": "Mastery by level",
    "report.colLevel": "Level", "report.colMastery": "Mastery (corrected)",
    "report.colRaw": "Raw correct", "report.colEstimate": "Estimated words known",
    "report.reviewTitle": "Words to review",
    "report.reviewNote": "Words you answered incorrectly or marked “I don't know”, with reading and meaning.",
    "report.reviewEmpty": "You got everything right — no words to review. Excellent work!",
    "report.reviewWrong": "Answered incorrectly", "report.reviewDontKnow": "Marked “I don't know”",
    "report.reviewYourChoice": "Your answer: {choice}",
    "report.adviceTitle": "Study suggestions",
    "report.adviceWeak": "Focus on {level} first: review that level's high-frequency words each day, starting with the words you marked “I don't know”, then add a small number of new words.",
    "report.adviceMid": "Keep daily contact with Japanese: make sentences with words you already know and read them aloud. Words stick better in sentences than on their own.",
    "report.adviceHigh": "Your foundation is solid, so move up a level: learn a few higher-level words each day and revisit lower-level mistakes regularly so they do not fade.",
    "report.adviceGeneral": "Retake the test about once a week and watch how the range moves rather than a single number; movement inside the uncertainty range is normal.",
    "report.weakTitle": "Weakest level(s): {levels}",
    "report.weakBody": "{levels} has the lowest corrected mastery. Review that level first.",
    "report.weakNone": "Mastery is fairly even across levels, with no clear weak level. Keep going and push toward the next level.",
    "report.totalUnit": "About {total} words",
    "report.rangeText": "Uncertainty range: about {low} – {high} words",
    "report.rawText": "{correct} / {answered} ({dontKnow} “I don't know”)",
    "footer.note": "HanaNihongo · Vocabulary test results are for study reference only"
  }
};

/* --- 工具函数 --- */
function $(id) { return document.getElementById(id); }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
function round50(n) { return Math.max(0, Math.round(n / 50) * 50); }
function formatDate(ts, lang) {
  try { return new Date(ts).toLocaleDateString(lang === "en" ? "en-US" : "zh-CN", { year: "numeric", month: "long", day: "numeric" }); }
  catch (e) { return new Date(ts).toLocaleDateString(); }
}

/* SHA-256：优先用 Web Crypto，file:// / 非安全上下文不可用时用纯 JS 实现兜底。 */
function sha256SyncAscii(str) {
  // 紧凑的纯 JS SHA-256（UTF-8 编码），仅作 crypto.subtle 不可用时的兜底。
  function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const bytes = new TextEncoder().encode(str);
  const bitLen = bytes.length * 8;
  const withPad = bytes.length + 1 + 8;
  const padded = new Uint8Array(Math.ceil(withPad / 64) * 64);
  padded.set(bytes); padded[bytes.length] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 4, bitLen >>> 0); dv.setUint32(padded.length - 8, Math.floor(bitLen / 4294967296));
  let h0=0x6a09e667,h1=0xbb67ae85,h2=0x3c6ef372,h3=0xa54ff53a,h4=0x510e527f,h5=0x9b05688c,h6=0x1f83d9ab,h7=0x5be0cd19;
  const w = new Array(64);
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rr(w[i-15],7)^rr(w[i-15],18)^(w[i-15]>>>3);
      const s1 = rr(w[i-2],17)^rr(w[i-2],19)^(w[i-2]>>>10);
      w[i] = (w[i-16]+s0+w[i-7]+s1)|0;
    }
    let a=h0,b=h1,c=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for (let i = 0; i < 64; i++) {
      const S1=rr(e,6)^rr(e,11)^rr(e,25), ch=(e&f)^(~e&g);
      const t1=(h+S1+ch+K[i]+w[i])|0, S0=rr(a,2)^rr(a,13)^rr(a,22), mj=(a&b)^(a&c)^(b&c);
      const t2=(S0+mj)|0; h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
    }
    h0=(h0+a)|0;h1=(h1+b)|0;h2=(h2+c)|0;h3=(h3+d)|0;h4=(h4+e)|0;h5=(h5+f)|0;h6=(h6+g)|0;h7=(h7+h)|0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x => (x>>>0).toString(16).padStart(8,"0")).join("");
}
async function sha256Hex(text) {
  if (window.crypto && crypto.subtle && window.isSecureContext !== false) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    } catch (e) { /* fall through to pure-JS */ }
  }
  return sha256SyncAscii(text);
}

/* --- 状态 --- */
let I18N = FALLBACK_I18N;
let lang = "zh";
let lexicon = DEMO_LEXICON.slice();
let lexiconSource = "demo"; // "full" | "demo"
let lexiconCount = DEMO_LEXICON.length;
let questions = [];   // [{ word, options: [meaning strings], correctMeaning }]
let currentIndex = 0;
let answers = [];     // [{ questionIndex, level, wordId, word, reading, pos, correctMeaning, selected, isDontKnow, isCorrect }]
let savedResult = null;

function t(key, vars) {
  const dict = (I18N && I18N[lang]) || FALLBACK_I18N.zh;
  let s = dict[key] || FALLBACK_I18N.zh[key] || FALLBACK_I18N.en[key] || key;
  if (vars) for (const k of Object.keys(vars)) s = s.split("{" + k + "}").join(String(vars[k]));
  return s;
}
function meaningOf(entry) { return lang === "en" ? entry.meaning_en : entry.meaning_zh; }

/* --- i18n 加载：优先读 i18n.json，失败用内嵌备用文案 --- */
function flattenI18n(obj, prefix, out) {
  for (const k of Object.keys(obj)) {
    if (k === "_comment" || k === "supported" || k === "pendingReview") continue;
    const v = obj[k];
    if (v && typeof v === "object") flattenI18n(v, prefix + k + ".", out);
    else out[prefix + k] = String(v);
  }
  return out;
}
async function loadI18n() {
  try {
    const res = await fetch("i18n.json");
    if (!res.ok) throw new Error("i18n fetch failed");
    const data = await res.json();
    const flat = {};
    for (const l of ["zh", "en"]) if (data[l]) flat[l] = flattenI18n(data[l], "", {});
    if (flat.zh && flat.en) I18N = flat;
  } catch (e) { I18N = FALLBACK_I18N; }
}
function applyI18n() {
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
  document.title = t("meta.title");
  $("lang-zh").setAttribute("aria-pressed", lang === "zh" ? "true" : "false");
  $("lang-en").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  updateLexiconStatus();
  if (savedResult) updateLockedMeta();
  // 若已在答题/报告中，语言切换后重绘当前屏（不丢失作答）
  if (!$("screen-quiz").classList.contains("hidden")) renderQuestion();
  if (!$("screen-report").classList.contains("hidden") && savedResult) renderReport(savedResult);
}
function setLang(next) {
  if (next !== "zh" && next !== "en") return; // ja / fr 为“待校对”占位，暂不启用
  lang = next;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  applyI18n();
}

/* --- 词库加载 --- */
function normalizeEntry(raw, idx) {
  if (!raw || typeof raw !== "object") return null;
  const level = String(raw.level || "").toUpperCase();
  if (!LEVELS.includes(level)) return null;
  const word = String(raw.word || raw.term || "").trim();
  const meaningZh = String(raw.meaning_zh || raw.meaningZh || raw.zh || "").trim();
  const meaningEn = String(raw.meaning_en || raw.meaningEn || raw.en || "").trim();
  if (!word || !meaningZh || !meaningEn) return null;
  return {
    id: String(raw.id || (level.toLowerCase() + "-" + idx)),
    level, word,
    reading: String(raw.reading || raw.kana || ""),
    pos: String(raw.pos || raw.partOfSpeech || "noun"),
    meaning_zh: meaningZh, meaning_en: meaningEn
  };
}
async function loadLexicon() {
  try {
    const res = await fetch(LEXICON_URL);
    if (!res.ok) throw new Error("lexicon HTTP " + res.status);
    const data = await res.json();
    const rawList = Array.isArray(data) ? data : (data.words || data.vocab || data.entries || []);
    const entries = rawList.map(normalizeEntry).filter(Boolean);
    const byLevel = {};
    LEVELS.forEach(l => { byLevel[l] = entries.filter(e => e.level === l); });
    const ok = LEVELS.every(l => byLevel[l].length >= QUESTIONS_PER_LEVEL);
    if (ok) { lexicon = entries; lexiconSource = "full"; lexiconCount = entries.length; return; }
    // 完整词库不足 12 题/级：缺的级别用演示词补足，并按演示处理（诚实标注）
    lexicon = entries.slice();
    LEVELS.forEach(l => {
      if (byLevel[l].length < QUESTIONS_PER_LEVEL) {
        lexicon = lexicon.concat(DEMO_LEXICON.filter(e => e.level === l));
      }
    });
    lexiconSource = "demo"; lexiconCount = lexicon.length;
  } catch (e) {
    lexicon = DEMO_LEXICON.slice(); lexiconSource = "demo"; lexiconCount = DEMO_LEXICON.length;
  }
  updateLexiconStatus();
}
function updateLexiconStatus() {
  const el = $("lexicon-status");
  if (!el) return;
  el.textContent = lexiconSource === "full"
    ? t("start.lexiconFull", { count: fmt(lexiconCount) })
    : t("start.lexiconDemo");
}

/* --- 出题：严格 N5→N1，每级随机抽 12 题；干扰项优先同级同词性 --- */
function buildQuestions() {
  const byLevel = {};
  LEVELS.forEach(l => { byLevel[l] = lexicon.filter(e => e.level === l); });
  const picked = [];
  LEVELS.forEach(level => {
    const pool = shuffle(byLevel[level]).slice(0, QUESTIONS_PER_LEVEL);
    pool.forEach(entry => {
      const correct = meaningOf(entry);
      const seen = new Set([correct]);
      const distractors = [];
      const takeFrom = (candidates) => {
        for (const c of shuffle(candidates)) {
          if (distractors.length >= 3) break;
          if (c.id === entry.id) continue;
          const m = meaningOf(c);
          if (!m || seen.has(m)) continue; // 避免重复释义 / 多个正确答案
          seen.add(m); distractors.push(m);
        }
      };
      // 1) 同级同词性  2) 同级不同词性  3) 其他级别
      takeFrom(byLevel[level].filter(e => e.pos === entry.pos));
      if (distractors.length < 3) takeFrom(byLevel[level].filter(e => e.pos !== entry.pos));
      if (distractors.length < 3) takeFrom(lexicon.filter(e => e.level !== level));
      // 演示词库只有 60 条时，上述三步必能凑满 3 个；完整词库下第一步通常已足够。
      const options = shuffle([correct].concat(distractors));
      picked.push({ word: entry, correctMeaning: correct, options });
    });
  });
  return picked;
}

/* --- 屏幕切换 --- */
function showScreen(name) {
  ["start", "quiz", "locked", "report"].forEach(n => {
    $("screen-" + n).classList.toggle("hidden", n !== name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* --- 答题 --- */
function startQuiz() {
  questions = buildQuestions();
  currentIndex = 0; answers = [];
  showScreen("quiz");
  renderQuestion();
}
function renderQuestion() {
  const q = questions[currentIndex];
  if (!q) return;
  const levelIndex = Math.floor(currentIndex / QUESTIONS_PER_LEVEL);
  const inLevel = (currentIndex % QUESTIONS_PER_LEVEL) + 1;
  $("quiz-level").textContent = q.word.level;
  $("quiz-counter").textContent = t("quiz.counter", { current: currentIndex + 1, total: TOTAL_QUESTIONS });
  $("quiz-level-progress").textContent = t("quiz.levelProgress", { level: q.word.level, current: inLevel, perLevel: QUESTIONS_PER_LEVEL });
  $("progress-fill").style.width = ((currentIndex + 1) / TOTAL_QUESTIONS * 100) + "%";
  $("progress-bar").setAttribute("aria-valuenow", String(currentIndex + 1));
  $("quiz-word").textContent = q.word.word;
  $("quiz-reading").textContent = q.word.reading || "";
  const ul = $("quiz-options");
  ul.innerHTML = "";
  q.options.forEach(opt => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "option-btn"; btn.textContent = opt;
    btn.addEventListener("click", () => answerCurrent(opt, false, btn));
    li.appendChild(btn); ul.appendChild(li);
  });
  const dk = $("btn-dont-know");
  dk.disabled = false;
  dk.onclick = () => answerCurrent(null, true, dk);
}
function answerCurrent(selected, isDontKnow, clickedBtn) {
  // 答题中不即时公布正确答案：只做中性“已选”标记，不区分对错颜色。
  document.querySelectorAll("#quiz-options .option-btn, #btn-dont-know").forEach(b => { b.disabled = true; });
  if (clickedBtn) clickedBtn.classList.add("selected");
  const q = questions[currentIndex];
  const isCorrect = !isDontKnow && selected === q.correctMeaning;
  answers.push({
    questionIndex: currentIndex, level: q.word.level, wordId: q.word.id,
    word: q.word.word, reading: q.word.reading, pos: q.word.pos,
    correctMeaningZh: q.word.meaning_zh, correctMeaningEn: q.word.meaning_en,
    selected: isDontKnow ? null : selected, isDontKnow, isCorrect
  });
  setTimeout(() => {
    currentIndex++;
    if (currentIndex >= questions.length) finishQuiz();
    else renderQuestion();
  }, 320);
}
function finishQuiz() {
  const now = Date.now();
  const result = {
    version: 1, completedAt: now, expiresAt: now + RESULT_TTL_MS,
    // 只保存作答与题目快照，不保存估算结果；报告在解锁时现算。
    // （仍需诚实说明：本地作答记录可被查看，纯前端门不是强安全机制。）
    answers: answers.slice()
  };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(result)); } catch (e) {}
  savedResult = result;
  showLocked();
}

/* --- 本地保存 / 过期 / 重新测试 --- */
function loadSavedResult() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const r = JSON.parse(raw);
    if (!r || !Array.isArray(r.answers) || r.answers.length !== TOTAL_QUESTIONS) return null;
    if (Date.now() > (r.expiresAt || 0)) {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      return { expired: true };
    }
    return r;
  } catch (e) { return null; }
}
function retake() {
  if (savedResult && !window.confirm(t("common.retakeConfirm"))) return;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  savedResult = null; answers = []; questions = []; currentIndex = 0;
  $("password-input").value = ""; $("unlock-error").textContent = "";
  $("resume-note").hidden = true;
  showScreen("start");
}

/* --- 锁定页：只显示“报告已生成”，不显示任何结果数据 --- */
function showLocked() {
  updateLockedMeta();
  $("password-input").value = ""; $("unlock-error").textContent = "";
  showScreen("locked");
}
function updateLockedMeta() {
  if (!savedResult) return;
  $("locked-meta").textContent = t("locked.meta", { date: formatDate(savedResult.expiresAt, lang) });
}

/* --- 解锁：SHA-256 哈希比对，不存、不比明文 --- */
async function tryUnlock(event) {
  if (event) event.preventDefault();
  const input = $("password-input");
  const err = $("unlock-error");
  const pw = input.value || "";
  if (!pw) { err.textContent = t("locked.emptyPassword"); return; }
  if (!PASSWORD_HASH || PASSWORD_HASH === "9ded3c533be2b3f7bb090933900b3b70dba18bccddad962db1425d47a8561bbf") {
    err.textContent = t("locked.notConfigured"); return;
  }
  const btn = $("btn-unlock");
  btn.disabled = true;
  try {
    const hex = await sha256Hex(pw);
    if (hex.toLowerCase() === String(PASSWORD_HASH).toLowerCase()) {
      err.textContent = "";
      renderReport(savedResult);
      showScreen("report");
    } else {
      err.textContent = t("locked.wrongPassword");
    }
  } catch (e) {
    err.textContent = t("locked.unlockFailed");
  } finally {
    btn.disabled = false;
  }
}

/* --- 估算（解锁时现算） --- */
function computeReport(result) {
  const perLevel = LEVELS.map(level => {
    const rows = result.answers.filter(a => a.level === level);
    const answered = rows.filter(a => !a.isDontKnow).length;
    const correct = rows.filter(a => a.isCorrect).length;
    const dontKnow = rows.filter(a => a.isDontKnow).length;
    // 校正后得分 = (答对数 - 0.25 × 作答数) / 0.75，负值按 0 计
    const correctedCount = answered === 0 ? 0 : Math.max(0, (correct - 0.25 * answered) / 0.75);
    const rate = answered === 0 ? 0 : Math.min(1, Math.max(0, correctedCount / answered));
    const pool = LEVEL_POOL[level];
    const estimate = rate * pool;
    const variance = Math.max(rate * (1 - rate), 0.04); // 下限，避免 p=0/1 时误差为 0
    const margin = 1.96 * Math.sqrt(variance / QUESTIONS_PER_LEVEL) * pool;
    return { level, answered, correct, dontKnow, rate, pool, estimate, margin };
  });
  const total = perLevel.reduce((s, r) => s + r.estimate, 0);
  const totalMargin = Math.sqrt(perLevel.reduce((s, r) => s + r.margin * r.margin, 0));
  const review = result.answers.filter(a => !a.isCorrect); // 答错 + “不知道”
  const minRate = Math.min.apply(null, perLevel.map(r => r.rate));
  const weak = perLevel.filter(r => r.rate === minRate && r.rate < 0.6).map(r => r.level);
  return { perLevel, total: round50(total), low: round50(total - totalMargin), high: round50(total + totalMargin), review, weak };
}

/* --- 完整报告 --- */
function renderReport(result) {
  const rep = computeReport(result);
  $("report-total").textContent = t("report.totalUnit", { total: fmt(rep.total) });
  $("report-range").textContent = t("report.rangeText", { low: fmt(rep.low), high: fmt(rep.high) });

  const tbody = $("report-levels");
  tbody.innerHTML = "";
  rep.perLevel.forEach(r => {
    const tr = document.createElement("tr");
    const pct = Math.round(r.rate * 100) + "%";
    tr.innerHTML =
      "<td><strong>" + r.level + "</strong></td>" +
      "<td><div class=\"mastery-bar\" aria-hidden=\"true\"><div style=\"width:" + pct + "\"></div></div>" + pct + "</td>" +
      "<td>" + t("report.rawText", { correct: r.correct, answered: r.answered, dontKnow: r.dontKnow }) + "</td>" +
      "<td>" + fmt(round50(r.estimate)) + "</td>";
    tbody.appendChild(tr);
  });

  const weakEl = $("report-weak");
  if (rep.weak.length) {
    weakEl.innerHTML = "<strong>" + t("report.weakTitle", { levels: rep.weak.join("、") }) + "</strong> " + t("report.weakBody", { levels: rep.weak.join("、") });
  } else {
    weakEl.textContent = t("report.weakNone");
  }

  const list = $("report-review");
  list.innerHTML = "";
  const emptyEl = $("report-review-empty");
  if (!rep.review.length) { emptyEl.hidden = false; emptyEl.textContent = t("report.reviewEmpty"); }
  else {
    emptyEl.hidden = true;
    rep.review.forEach(a => {
      const li = document.createElement("li");
      const status = a.isDontKnow ? t("report.reviewDontKnow") : t("report.reviewWrong");
      const choice = a.isDontKnow ? "—" : (a.selected || "—");
      const meaning = lang === "en" ? a.correctMeaningEn : a.correctMeaningZh;
      li.innerHTML =
        "<div class=\"rv-word\">" + escapeHtml(a.word) + " <small>" + escapeHtml(a.reading || "") + "</small> " +
        "<span class=\"tag\">" + a.level + "</span> <span class=\"tag\">" + escapeHtml(status) + "</span></div>" +
        "<div>" + escapeHtml(meaning) + "</div>" +
        "<div class=\"rv-meta\">" + escapeHtml(t("report.reviewYourChoice", { choice })) + "</div>";
      list.appendChild(li);
    });
  }

  const advice = $("report-advice");
  advice.innerHTML = "";
  const items = [];
  if (rep.weak.length) items.push(t("report.adviceWeak", { level: rep.weak.join("、") }));
  const avgRate = rep.perLevel.reduce((s, r) => s + r.rate, 0) / rep.perLevel.length;
  items.push(avgRate >= 0.7 ? t("report.adviceHigh") : t("report.adviceMid"));
  items.push(t("report.adviceGeneral"));
  items.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text; advice.appendChild(li);
  });
}
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* --- 初始化 --- */
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "zh" || savedLang === "en") lang = savedLang;
  } catch (e) {}
  await loadI18n();
  applyI18n();
  // 锁定页引流链接以 CONTACT_URL 为唯一来源（与 index.html 的 href 一致）。
  $("contact-link").href = CONTACT_URL;
  await loadLexicon();

  $("lang-zh").addEventListener("click", () => setLang("zh"));
  $("lang-en").addEventListener("click", () => setLang("en"));
  $("btn-start").addEventListener("click", startQuiz);
  $("unlock-form").addEventListener("submit", tryUnlock);
  $("btn-retake-locked").addEventListener("click", retake);
  $("btn-retake-report").addEventListener("click", retake);
  $("btn-back-start").addEventListener("click", () => { showScreen("start"); });

  // 回访：有未过期已完成结果 → 在开始页提示，可直接去锁定页解锁
  const prev = loadSavedResult();
  if (prev && prev.expired) {
    const note = $("resume-note");
    note.hidden = false; note.textContent = t("common.expired");
  } else if (prev) {
    savedResult = prev;
    const note = $("resume-note");
    note.hidden = false; note.textContent = t("start.resume", { date: formatDate(prev.expiresAt, lang) });
    // 开始页增加“直接去解锁”入口：不自动跳锁定页，避免用户想重测时被挡住。
    const goBtn = document.createElement("button");
    goBtn.type = "button"; goBtn.className = "btn btn-ghost btn-block";
    goBtn.style.marginTop = "8px";
    goBtn.textContent = t("locked.title") + " →";
    goBtn.addEventListener("click", showLocked);
    note.after(goBtn);
  }
});

/* ===== 点击音效 + 背景音乐（quiz 系列 BGM） ===== */
(function () {
  var MUTE_KEY = "hananihongo_vocab_muted";
  var muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (e) {}
  var audioCtx = null;
  var bgm = null;
  var bgmStarted = false;

  function ensureCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playPop(isOption) {
    if (muted) return;
    var ctx = ensureCtx();
    if (!ctx) return;
    var t = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(isOption ? 740 : 620, t);
    osc.frequency.exponentialRampToValueAtTime(isOption ? 520 : 440, t + 0.07);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  var bgmLoading = false;
  function startBgm() {
    if (muted || bgmStarted || bgmLoading) return;
    if (bgm) { playBgm(); return; }
    bgmLoading = true;
    var s = document.createElement("script");
    s.src = "bgm-data.js";
    s.onload = function () {
      bgmLoading = false;
      if (window.__VOCAB_BGM__) {
        bgm = new Audio(window.__VOCAB_BGM__);
        bgm.loop = true;
        bgm.volume = 0.18;
        playBgm();
      }
    };
    s.onerror = function () { bgmLoading = false; };
    document.head.appendChild(s);
  }

  function playBgm() {
    if (muted || !bgm) return;
    var p = bgm.play();
    if (p && p.then) {
      p.then(function () { bgmStarted = true; }).catch(function () {});
    } else {
      bgmStarted = true;
    }
  }

  function updateToggle() {
    var btn = document.getElementById("btn-sound");
    if (!btn) return;
    btn.textContent = muted ? "🔇" : "🔊";
    btn.setAttribute("aria-pressed", muted ? "true" : "false");
    btn.title = muted ? "取消静音 / Unmute" : "静音 / Mute";
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("button") : null;
    if (!btn || btn.disabled) return;
    if (btn.id === "btn-sound") return;
    playPop(btn.classList.contains("option-btn") || btn.id === "btn-dont-know");
    startBgm();
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    updateToggle();
    var btn = document.getElementById("btn-sound");
    if (btn) {
      btn.addEventListener("click", function () {
        muted = !muted;
        try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (e) {}
        if (muted) {
          if (bgm) bgm.pause();
          bgmStarted = false;
        } else {
          playPop(false);
          startBgm();
        }
        updateToggle();
      });
    }
  });
})();
