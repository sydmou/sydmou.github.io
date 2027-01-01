/* ---------------------------------------------------------------------------
   Client-side trilingual switch (EN / 中文 / DE) for the academic homepage.

   How it works:
   - English is the source of truth: it lives in the markup itself.
   - Every translatable element carries a `data-i18n="some.key"` attribute.
   - On first run the script snapshots each element's original innerHTML as the
     English version, then only replaces it when a dictionary entry exists for
     the active language. Switching back to EN therefore needs no dictionary.
   - The choice is stored in localStorage and mirrored to ?lang= so a language
     can be shared as a link.

   To translate something new: add data-i18n="key" in the markup, then add that
   key to the zh and de tables below. Values are HTML (already-rendered markup),
   so use <em>, <strong>, <a href='...'> rather than markdown syntax.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";

  var LANGS = ["en", "zh", "de"];
  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "sydmou-lang";
  var HTML_LANG = { en: "en", zh: "zh-CN", de: "de" };

  var DICT = {
    /* ------------------------------- 中文 ------------------------------- */
    zh: {
      "nav.home": "主页",
      "nav.home.home": "首页",
      "nav.home.about": "关于我",
      "nav.home.educations": "教育经历",
      "nav.home.experience": "工作经历",
      "nav.home.news": "最新动态",
      "nav.home.publications": "论文发表",
      "nav.home.honors": "荣誉奖项",
      "nav.home.services": "学术服务",
      "nav.group.research": "研究",
      "nav.group.teaching": "教学",
      "nav.group.profile": "履历",
      "nav.group.connect": "联系",
      "nav.course": "课程",
      "nav.course.spd": "智能产品设计",
      "nav.course.ssd": "智能服务设计",
      "nav.home.projects": "项目",
      "nav.home.work": "与我合作",
      "nav.home.ask": "问我",
      "hero.eyebrow": "张昊 · 个人学术主页",
      "hero.title": "张昊",
      "hero.tagline": "应用人工智能 · 大语言模型 · AI 智能体<br>机器人 · 情感分析 · AI 模拟",
      "hero.role": "德国 XU Exponential University of Applied Sciences · X.Lab 负责人",
      "hero.news": "最新动态",
      "hero.newsall": "全部动态 →",
      "hero.teaching": "授课",
      "sec.about": "关于我",
      "sec.work": "与我合作",
      "sec.ask": "问我",
      "inbox.open": "在新标签页打开 ↗",

      "side.desc": "研究领域：NLP、大语言模型、强化学习、AI 智能体、情感分析与 AI 模拟",
      "side.bio": "研究员，XU Exponential University of Applied Sciences GmbH",
      "side.location": "德国柏林",
      "side.teaching": "授课课程",
      "side.course.spd": "智能产品设计",
      "side.course.ssd": "智能服务设计",
      "side.course.sub": "课程材料与安排",

      "bio.p1": "我目前是德国 XU Exponential University of Applied Sciences 的访问研究员，并担任 X.Lab 负责人。我的研究聚焦应用人工智能、大语言模型（LLMs）、AI 智能体、机器人与企业级 AI 解决方案，致力于打通学术研究与产业创新。如需学术合作，请联系 <a href='mailto:zhanghaousm@gmail.com'>zhanghaousm@gmail.com</a>。",
      "bio.xu": "在 XU 我主要负责机器人创新、应用研究与教学：组织学生赴中国产业伙伴开展机器人实操培训，支持学校采购四足与人形机器人，并将机器人融入 Industry 4.0、Smart Product Design 与 Smart Service Design 课程，通过实操活动与学生项目开展教学。我同时在搭建面向四足与人形机器人的研究与教学平台，支撑自然语言交互、自主导航与具身智能研究。",
      "bio.p2": "我在马来西亚理科大学（Universiti Sains Malaysia, USM）获得人工智能博士学位，此前在法国巴黎 SUPINFO 国际信息学院取得计算机科学硕士与学士学位。",
      "bio.p3": "我的研究兴趣涵盖自然语言处理（NLP）、大语言模型、情感分析、信息抽取、可解释 AI 与可信 AI，重点关注基于方面的情感分析（ABSA）、四元组抽取与思维链推理。我已在 SCI 期刊及 <em>Computer Science Review</em>、<em>Artificial Intelligence Review</em>、<em>EMNLP</em>、<em>ACL</em>、<em>KDD</em> 等国际顶级 AI 会议上发表 10 余篇论文。更多信息见我的 <a href='https://scholar.google.com/citations?user=crmoLvMAAAAJ'>Google Scholar</a>。",

      "sec.educations": "教育经历",
      "sec.experience": "工作经历",
      "sec.news": "最新动态",
      "sec.publications": "论文发表",
      "sec.honors": "荣誉奖项",
      "proj.1.link": "在线平台",
      "proj.1.tag": "AI 模拟 · 多智能体 · LLM 智能体",
      "proj.1.body": "EMOTOWN（情绪小镇）是一个基于小镇场景的多智能体模拟平台，用于研究情绪如何在由大语言模型驱动的 AI 智能体群体中传播。每个智能体都带有一套人格画像——MBTI 类型，加上 OCEAN 大五人格（开放性、尽责性、外向性、宜人性、神经质）特质向量——它决定了智能体表达情绪的强度，以及被他人情绪感染的敏感度。在「统一初始化」设置中，所有智能体从完全相同的情绪状态出发，因此后续的情绪分化可以完全归因于互动引发的传染与共情；「定向投放」则将某种情绪注入单个智能体，追踪它在整个小镇中的扩散路径。",
      "proj.1.bg": "这正是我 AI 模拟背景的延伸。我的核心研究是从文本中抽取细粒度情感——基于方面的情感分析（ABSA）、方面–类别–观点–情感四元组抽取（ACOSQE）与情感四元组预测。EMOTOWN 把同一个问题向上推进了一层：从「一段文本携带什么情绪」到「情绪如何在智能体之间流动，这又揭示了怎样的社会动态与机器情感智能」。平台融合了基于智能体的模拟、情感计算与大语言模型驱动的对话，一端连接我的情感分析研究，另一端连接 X.Lab 的具身智能体工作——真实空间里的机器人与服务智能体同样需要社会感知能力。",
      "proj.2.tag": "AI × 非遗 · 人形机器人 · 角色设计",
      "proj.2.title": "「了不起的少年」AI + 非遗 NPC 机器人角色设计",
      "proj.2.body": "「了不起的少年」（第一季 NPC 机器人非遗创意设计大赛）是全球首个「AI+非遗」青少年科创艺术大赛，由智元机器人（AgiBot）与芒果 TV 联合主办。赛题是为智元灵犀 X2 人形机器人设计一个游乐场场景下的 NPC 角色：围绕机器人本体制作融合非遗元素的可穿戴外壳，并设定角色的语言、动作以及与游客的互动方式。我们的参赛作品已通过海选，目前正在参加月赛；线下决赛将于 2027 年 1 月在湖南广电（芒果 TV）举行。",
      "proj.2.bg": "这个项目正落在 X.Lab 的工作交叉点上：人形与四足机器人、自然语言交互、动作与角色设计，以及在真实物理空间里行动的 LLM 智能体。把一台人形机器人做成 NPC，提出的正是我们每天面对的问题——机器人如何倾听、回答、行动并始终「不出戏」——只不过这一次，它身上是取自非遗的造型，还带着一个观众可以走进去的故事。",
      "sec.projects": "项目",
      "nav.home.photos": "照片",
      "sec.photos": "照片",
      "photos.lead": "论文之外的日子——按主题收藏的照片手记。",
      "photo.usm.kicker": "博士毕业",
      "photo.usm.title": "博士毕业——马来西亚理科大学",
      "photo.usm.dek": "读博的第五年，我回到槟城参加马来西亚理科大学第 64 届毕业典礼——学位在这场为期八天、十四个场次、九千余名毕业生的典礼上正式授予。这里用来存放典礼前后的日子：紫色的礼堂、学位袍，以及让这几年变得可以承受的人们。",
      "photo.usm.meta": "马来西亚槟城 · 2026 年 11 月 24 日 – 12 月 1 日 · 端姑赛布特拉礼堂",
      "photo.usm.card": "2026 · 博士毕业",
      "photo.usm.credit": "封面：马来西亚理科大学第 64 届毕业典礼公告配图。图源：马来西亚理科大学媒体与公共关系中心（MPRC）",
      "sec.services": "学术服务",

      "edu.1.date": "2021年4月 – 2026年5月",
      "edu.1.detail": "马来西亚理科大学 计算机科学学院 博士",
      "edu.2.date": "2013年10月 – 2015年9月",
      "edu.2.detail": "计算机科学工程 硕士，École Supérieure d'Informatique (SUPINFO)",
      "edu.3.date": "2009年9月 – 2013年6月",
      "edu.3.detail": "计算机科学工程 学士，École Supérieure d'Informatique (SUPINFO)",

      "exp.1.date": "2025年10月 – 至今",
      "exp.1.detail": "访问研究员，XU Exponential University of Applied Sciences GmbH，德国波茨坦",
      "exp.2.date": "2018年9月 – 至今",
      "exp.2.detail": "讲师，沧州师范学院，中国沧州",
      "exp.3.date": "2016年1月 – 2018年4月",
      "exp.3.detail": "iOS 工程师兼项目经理，iHealth（中国天津；法国巴黎；美国加州）",

      "news.1.date": "2026年12月",
      "news.1.body": "我们的论文 <em>RESCUE-BENCH: Towards Relation-Aware Multi-Party Emotional Support Conversation Systems</em> 发表于 <em>Findings of IJCNLP-AACL 2026</em>（第 1475–1518 页）。",
      "news.2.date": "2026年11月",
      "news.2.body": "我们的论文 <em>When Popularity Skews Contrastive Learning: Popularity-Debiased Contrastive Collaborative Filtering via Gradient Recalibration</em> 被 <em>KDD 2027</em>（第 33 届 ACM SIGKDD Conference on Knowledge Discovery and Data Mining）接收。",
      "news.3.date": "2026年6月",
      "news.3.body": "<strong>XU 主要职责：</strong>机器人创新、应用研究与教学——带领学生在工业机器人伙伴企业开展实地培训，推进学校四足与人形机器人采购，并将机器人融入 Industry 4.0 与 Smart Design 系列课程。",
      "news.4.date": "2026年5月",
      "news.4.body": "我完成了马来西亚理科大学计算机科学学院的博士学业。",
      "news.5.date": "2026年4月",
      "news.5.body": "我们的论文 <em>Tree-CoT-RT: An Explainable Multi-Path Tree-Guided Chain-of-Thought and Reinforcement Learning Framework for Aspect Sentiment Quad Prediction</em> 被 <em>Findings of ACL 2026</em> 接收。",
      "news.6.date": "2026年1月",
      "news.6.body": "我们的综述论文 <em>A Survey of Large Language Models for Legal Tasks: Progress, Prospects and Challenges</em> 发表于 <em>Computer Science Review</em>。",
      "news.7.date": "2025年12月",
      "news.7.body": "我们的论文 <em>SolEval: Benchmarking Large Language Models for Repository-level Solidity Smart Contract Generation</em> 被 <em>EMNLP 2025 Main Conference</em> 接收。",
      "news.8.date": "2025年10月",
      "news.8.body": "我开始在 XU Exponential University of Applied Sciences GmbH 担任访问研究员。",

      "honors.1": "<strong>2026.</strong> X.Lab 年度之星，XU &amp; X.lab。",

      "services.intro": "担任多本 SCI/EI 期刊与顶级 AI 会议的审稿人。",
      "services.journals": "<strong>期刊：</strong><em>Discover Artificial Intelligence</em>、<em>Cluster Computing</em>、<em>The Journal of Supercomputing</em>、<em>Frontiers in Artificial Intelligence</em>、<em>Frontiers in Communication</em>、<em>IEEE/ACM Transactions on Audio, Speech, and Language Processing</em>。",
      "services.conferences": "<strong>会议：</strong><em>NeurIPS 2026</em>（4 篇）、<em>KDD 2027</em>（4 篇）、<em>WWW 2027</em>（4 篇）、<em>CVPR 2027</em>（1 篇）。",
      "pub.meta.infosci": "中科院1区TOP",
      "pub.meta.csr": "中科院1区TOP",

      "ui.skip": "跳到正文",
      "ui.visits": "本站总访问量",
      "ui.pageviews": "本页访问量",
      "ui.top": "返回顶部 ↑"
    },

    /* ------------------------------ Deutsch ----------------------------- */
    de: {
      "nav.home": "Startseite",
      "nav.home.home": "Startseite",
      "nav.home.about": "Über mich",
      "nav.home.educations": "Ausbildung",
      "nav.home.experience": "Erfahrung",
      "nav.home.news": "Aktuelles",
      "nav.home.publications": "Publikationen",
      "nav.home.honors": "Auszeichnungen",
      "nav.home.services": "Dienste",
      "nav.group.research": "Forschung",
      "nav.group.teaching": "Lehre",
      "nav.group.profile": "Profil",
      "nav.group.connect": "Kontakt",
      "nav.course": "Lehre",
      "nav.course.spd": "Smart Product Design",
      "nav.course.ssd": "Smart Service Design",
      "nav.home.projects": "Projekte",
      "nav.home.work": "Kooperation",
      "nav.home.ask": "Frag mich",
      "hero.eyebrow": "Hao Zhang · Akademische Homepage",
      "hero.title": "Hao Zhang",
      "hero.tagline": "Angewandte KI · LLMs · KI-Agenten<br>Robotik · Sentimentanalyse · KI-Simulation",
      "hero.role": "Leiter des X.Lab · XU Exponential University of Applied Sciences",
      "hero.news": "Aktuelles",
      "hero.newsall": "Alle News →",
      "hero.teaching": "Lehre",
      "sec.about": "Über mich",
      "sec.work": "Zusammenarbeit",
      "sec.ask": "Frag mich",
      "inbox.open": "In neuem Tab öffnen ↗",

      "side.desc": "Forschung: NLP, LLM, RL, KI-Agenten, Sentimentanalyse und KI-Simulation",
      "side.bio": "Forscher, XU Exponential University of Applied Sciences GmbH",
      "side.location": "Berlin, Deutschland",
      "side.teaching": "LEHRE",
      "side.course.spd": "Smart Product Design",
      "side.course.ssd": "Smart Service Design",
      "side.course.sub": "Kursmaterialien &amp; Zeitplan",

      "bio.p1": "Ich bin derzeit Visiting Researcher und Leiter des X.Lab an der XU Exponential University of Applied Sciences in Deutschland. Meine Arbeit konzentriert sich auf angewandte künstliche Intelligenz, Large Language Models (LLMs), KI-Agenten, Robotik und unternehmensweite KI-Lösungen – mit dem Anspruch, akademische Forschung und industrielle Innovation zu verbinden. Bei Interesse an einer akademischen Zusammenarbeit kontaktieren Sie mich gerne unter <a href='mailto:zhanghaousm@gmail.com'>zhanghaousm@gmail.com</a>.",
      "bio.xu": "An der XU verantworte ich Robotik-Innovation, angewandte Forschung und Lehre: Ich organisiere praktische Robotik-Trainings für unsere Studierenden mit Industriepartnern in China, unterstütze die Hochschule bei der Beschaffung von vierbeinigen und humanoiden Robotern und integriere Robotik über praktische Lernaktivitäten und Studierendenprojekte in die Kurse Industry 4.0, Smart Product Design und Smart Service Design. Zudem baue ich Forschungs- und Lehrplattformen auf Basis vierbeiniger und humanoider Roboter für natürlichsprachliche Interaktion, autonome Navigation und Embodied-Intelligence-Forschung auf.",
      "bio.p2": "Meine Promotion in Künstlicher Intelligenz habe ich an der Universiti Sains Malaysia (USM) abgeschlossen. Zuvor erwarb ich meinen Master- und Bachelorabschluss in Informatik an der International University of SUPINFO in Paris.",
      "bio.p3": "Meine Forschungsinteressen umfassen Natural Language Processing (NLP), Large Language Models, Sentimentanalyse, Informationsextraktion, erklärbare KI und vertrauenswürdige KI, mit Fokus auf Aspect-Based Sentiment Analysis (ABSA), Quadruple Extraction und Chain-of-Thought-Reasoning. Ich habe über 10 Arbeiten in SCI-Zeitschriften und auf führenden internationalen KI-Konferenzen wie <em>Computer Science Review</em>, <em>Artificial Intelligence Review</em>, <em>EMNLP</em>, <em>ACL</em> und <em>KDD</em> veröffentlicht. Weitere Details finden Sie auf meinem <a href='https://scholar.google.com/citations?user=crmoLvMAAAAJ'>Google Scholar</a>.",

      "sec.educations": "Ausbildung",
      "sec.experience": "Berufserfahrung",
      "sec.news": "Aktuelles",
      "sec.publications": "Publikationen",
      "sec.honors": "Auszeichnungen",
      "proj.1.link": "Live-Plattform",
      "proj.1.tag": "KI-Simulation · Multi-Agent · LLM-Agenten",
      "proj.1.body": "EMOTOWN ist eine Multi-Agenten-Simulationsplattform in einer Kleinstadt-Umgebung, mit der untersucht wird, wie sich Emotionen innerhalb einer Population von LLM-gesteuerten Agenten ausbreiten. Jeder Agent besitzt ein Persönlichkeitsprofil — einen MBTI-Typ sowie einen Big-Five-(OCEAN-)Vektor aus Offenheit, Gewissenhaftigkeit, Extraversion, Verträglichkeit und Neurotizismus — das bestimmt, wie stark er Emotionen ausdrückt und wie empfänglich er für die Emotionen anderer ist. Im Setting der uniformen Initialisierung starten alle Agenten mit identischem emotionalem Zustand, sodass jede Abweichung allein auf interaktionsbedingte Ansteckung und Empathie zurückgeht; beim Directional Seeding wird eine Emotion gezielt bei einem einzelnen Agenten injiziert und ihre Ausbreitung durch die Stadt verfolgt.",
      "proj.1.bg": "Hier kommt mein Hintergrund in KI-Simulation ins Spiel. Meine Kernforschung extrahiert feingranulare Affekte aus Text — Aspect-Based Sentiment Analysis (ABSA), Aspect-Category-Opinion-Sentiment Quadruple Extraction (ACOSQE) und Aspect Sentiment Quad Prediction. EMOTOWN hebt dieselbe Frage eine Ebene höher: von „welche Emotion trägt ein Text?“ zu „wie wandern Emotionen zwischen Agenten, und was verrät das über soziale Dynamik und emotionale Intelligenz von Maschinen?“ Die Plattform verbindet agentenbasierte Simulation, Affective Computing und LLM-gesteuerten Dialog — und schlägt die Brücke von meiner Sentimentanalyse-Forschung zur Arbeit mit verkörperten Agenten im X.Lab, wo sozial wahrnehmungsfähige Agenten denselben physischen Raum mit Menschen teilen.",
      "proj.2.tag": "KI × immaterielles Kulturerbe · Humanoide Robotik · Charakterdesign",
      "proj.2.title": "Amazing Youth — KI + immaterielles Kulturerbe: NPC-Roboterdesign",
      "proj.2.body": "„Amazing Youth“ ist der weltweit erste Wettbewerb für junge Talente an der Schnittstelle von KI und immateriellem Kulturerbe (AI + ICH) in Technik und Kunst, gemeinsam veranstaltet von AgiBot und Mango TV. Die Aufgabe: ein NPC-Charakter für den Humanoiden Lingxi X2 von AgiBot in einem Freizeitpark-Szenario — eine tragbare, von immateriellem Kulturerbe inspirierte Hülle um den Roboterkörper, dazu Sprache, Bewegungen und Interaktionen mit Besuchern. Unser Beitrag hat die Vorrunde bestanden und tritt nun im Monatswettbewerb an; das Finale vor Ort findet im Januar 2027 bei Hunan Broadcasting (Mango TV) statt.",
      "proj.2.bg": "Das Projekt liegt genau dort, wo das X.Lab arbeitet: humanoide und vierbeinige Roboter, Sprachinteraktion, Bewegungs- und Charakterdesign sowie LLM-gesteuerte Agenten, die sich in einem gemeinsamen physischen Raum behaupten müssen. Einen Humanoiden zum NPC zu machen, wirft genau die Fragen auf, mit denen wir täglich umgehen — wie der Roboter zuhört, antwortet, sich bewegt und in seiner Rolle bleibt — nur trägt er diesmal ein Kostüm aus dem immateriellen Kulturerbe und eine Geschichte, in die Besucher eintauchen können.",
      "sec.projects": "Projekte",
      "nav.home.photos": "Fotos",
      "sec.photos": "Fotos",
      "photos.lead": "Momente neben der Arbeit — ein Fototagebuch, nach Themen geordnet.",
      "photo.usm.kicker": "Promotion",
      "photo.usm.title": "Promotion — Universiti Sains Malaysia",
      "photo.usm.dek": "Fünf Jahre nach Beginn meiner Promotion kehrte ich nach Penang zurück zur 64. Konvokation der USM — acht Tage, vierzehn Sessions und mehr als 9.000 Absolventinnen und Absolventen; eine davon war meine. Ein Ort für die Tage davor und danach: der Saal in Violett, die Robe und die Menschen, mit denen die Jahre zu ertragen waren.",
      "photo.usm.meta": "Penang, Malaysia · 24. November – 1. Dezember 2026 · Dewan Tuanku Syed Putra",
      "photo.usm.card": "2026 · Promotion",
      "photo.usm.credit": "Titelbild: Ankündigungsfoto der 64. Konvokation der USM. Bild: MPRC, Universiti Sains Malaysia.",

      "sec.services": "Akademische Dienste",

      "edu.1.date": "Apr. 2021 – Mai 2026",
      "edu.1.detail": "Promotion, School of Computer Science, Universiti Sains Malaysia",
      "edu.2.date": "Okt. 2013 – Sep. 2015",
      "edu.2.detail": "Master in Computer Science Engineering, École Supérieure d'Informatique (SUPINFO)",
      "edu.3.date": "Sep. 2009 – Juni 2013",
      "edu.3.detail": "Bachelor in Computer Science Engineering, École Supérieure d'Informatique (SUPINFO)",

      "exp.1.date": "Okt. 2025 – heute",
      "exp.1.detail": "Visiting Researcher, XU Exponential University of Applied Sciences GmbH, Potsdam, Deutschland",
      "exp.2.date": "Sep. 2018 – heute",
      "exp.2.detail": "Dozent, Cangzhou Normal University, Cangzhou, China",
      "exp.3.date": "Jan. 2016 – Apr. 2018",
      "exp.3.detail": "iOS-Ingenieur &amp; Projektmanager, iHealth (Tianjin, China; Paris, Frankreich; Kalifornien, USA)",

      "news.1.date": "Dez. 2026",
      "news.1.body": "Unser Paper <em>RESCUE-BENCH: Towards Relation-Aware Multi-Party Emotional Support Conversation Systems</em> wurde in den <em>Findings of IJCNLP-AACL 2026</em> veröffentlicht (S. 1475–1518).",
      "news.2.date": "Nov. 2026",
      "news.2.body": "Unser Paper <em>When Popularity Skews Contrastive Learning: Popularity-Debiased Contrastive Collaborative Filtering via Gradient Recalibration</em> wurde von der <em>33rd ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD 2027)</em> angenommen.",
      "news.3.date": "Juni 2026",
      "news.3.body": "<strong>Meine Hauptaufgaben an der XU:</strong> Robotik-Innovation, angewandte Forschung und Lehre — Leitung der praktischen Ausbildung von Studierenden bei industriellen Robotikpartnern, Beschaffung vierbeiniger und humanoider Roboter für die Hochschule sowie Integration der Robotik in die Kurse Industry 4.0 und Smart Design.",
      "news.4.date": "Mai 2026",
      "news.4.body": "Ich habe meine Promotion an der School of Computer Science der Universiti Sains Malaysia abgeschlossen.",
      "news.5.date": "Apr. 2026",
      "news.5.body": "Unser Paper <em>Tree-CoT-RT: An Explainable Multi-Path Tree-Guided Chain-of-Thought and Reinforcement Learning Framework for Aspect Sentiment Quad Prediction</em> wurde von <em>Findings of ACL 2026</em> angenommen.",
      "news.6.date": "Jan. 2026",
      "news.6.body": "Unser Übersichtsartikel <em>A Survey of Large Language Models for Legal Tasks: Progress, Prospects and Challenges</em> wurde in <em>Computer Science Review</em> veröffentlicht.",
      "news.7.date": "Dez. 2025",
      "news.7.body": "Unser Paper <em>SolEval: Benchmarking Large Language Models for Repository-level Solidity Smart Contract Generation</em> wurde von der <em>EMNLP 2025 Main Conference</em> angenommen.",
      "news.8.date": "Okt. 2025",
      "news.8.body": "Ich habe meine Tätigkeit als Visiting Researcher an der XU Exponential University of Applied Sciences GmbH aufgenommen.",

      "honors.1": "<strong>2026.</strong> X.Lab Year Star, XU &amp; X.lab.",

      "services.intro": "Tätig als Gutachter für mehrere SCI/EI-Zeitschriften und führende KI-Konferenzen.",
      "services.journals": "<strong>Zeitschriften:</strong> <em>Discover Artificial Intelligence</em>, <em>Cluster Computing</em>, <em>The Journal of Supercomputing</em>, <em>Frontiers in Artificial Intelligence</em>, <em>Frontiers in Communication</em>, <em>IEEE/ACM Transactions on Audio, Speech, and Language Processing</em>.",
      "services.conferences": "<strong>Konferenzen:</strong> <em>NeurIPS 2026</em> (4), <em>KDD 2027</em> (4), <em>WWW 2027</em> (4), <em>CVPR 2027</em> (1).",

      "ui.skip": "Zum Inhalt springen",
      "ui.visits": "Seitenaufrufe gesamt",
      "ui.pageviews": "Aufrufe dieser Seite",
      "ui.top": "Nach oben ↑"
    }
  };

  /* ---------------------------- runtime below ---------------------------- */

  var originals = null;

  function snapshot() {
    if (originals) return;
    originals = [];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      originals.push({
        el: nodes[i],
        key: nodes[i].getAttribute("data-i18n"),
        html: nodes[i].innerHTML
      });
    }
  }

  function translate(lang) {
    snapshot();
    var table = DICT[lang];
    for (var i = 0; i < originals.length; i++) {
      var rec = originals[i];
      var replacement = table && Object.prototype.hasOwnProperty.call(table, rec.key)
        ? table[rec.key]
        : null;
      var html = replacement === null ? rec.html : replacement;
      if (rec.el.innerHTML !== html) rec.el.innerHTML = html;
    }
    document.documentElement.setAttribute("lang", HTML_LANG[lang] || "en");

    var frames = document.querySelectorAll("iframe.inbox-frame");
    for (var k = 0; k < frames.length; k++) {
      try {
        frames[k].contentWindow.postMessage({ type: "inbox:lang", lang: lang }, "https://sydmou-inbox.app.workbuddy.host");
      } catch (e) { /* the frame posts inbox:ready when it has loaded */ }
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var j = 0; j < buttons.length; j++) {
      var active = buttons[j].getAttribute("data-lang") === lang;
      buttons[j].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function readLang() {
    var fromQuery = null;
    try {
      fromQuery = new URLSearchParams(window.location.search).get("lang");
    } catch (e) { /* older browsers, ignore */ }
    if (fromQuery && LANGS.indexOf(fromQuery) !== -1) return fromQuery;
    var stored = null;
    try { stored = window.localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode */ }
    if (stored && LANGS.indexOf(stored) !== -1) return stored;
    return DEFAULT_LANG;
  }

  function remember(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    try {
      var url = new URL(window.location.href);
      if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
  }

  function init() {
    translate(readLang());
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        if (LANGS.indexOf(lang) === -1) return;
        translate(lang);
        remember(lang);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
