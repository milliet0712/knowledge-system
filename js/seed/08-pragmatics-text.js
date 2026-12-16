// 语用学、语篇语言学、话语分析、文体学。
// 参考：胡壮麟《语言学教程》第 7–8 章、上外《什么是语用学》《什么是篇章语言学》《什么是话语研究》《什么是文体学》。
import { T, S, C, W, R } from './kit.js';

// ───────── 语用学概念 ─────────
C('cp-speech-act', '言语行为', {
  a: ['speech act'],
  y: 1962, p: '1962—',
  s: '说话即做事：话语本身是一种社会行为。',
  b: '[[奥斯汀]]提出、[[塞尔]]发展。[[语用学]]的核心概念，主张话语不仅传递信息，还实施断言、承诺、命令等行为，意义取决于说话意图与语境。\n\n[[间接言语行为]]说明字面形式与实际行为可以分离。',
  br: 'br-pragmatics', by: 'sc-austin', dm: 'dm-function',
});
C('cp-deixis', '指示语', {
  a: ['deixis'],
  y: 1934, p: '1934—',
  s: '意义依赖说话人时空位置与人称关系的语言成分。',
  b: '比勒 1934 年系统提出。分人称指示、时间指示、方位指示、篇章指示、社会指示。\n\n指示语是"语境如何进入意义"最直接的证据，也是[[认知语境]]研究的起点。',
  br: 'br-pragmatics', dm: 'dm-context',
});
C('cp-implicature', '会话含义', {
  a: ['conversational implicature'],
  y: 1975, p: '1975—',
  s: '话语在字面意义之外传递的、依赖合作原则推导出的意义。',
  b: '[[格赖斯]]1975 年提出。分规约性含义与非规约性含义，后者又分一般化与特殊化会话含义。\n\n会话含义是[[语用学]]与[[语义学]]分界的关键证据：字面意义属于语义，推导出的意义属于语用。',
  br: 'br-pragmatics', by: 'sc-grice', dm: 'dm-context',
});
C('cp-indirect-speech-act', '间接言语行为', {
  a: ['indirect speech act'],
  y: 1975, p: '1975—',
  s: '通过一种言语行为实施另一种言语行为，如用疑问形式实施请求。',
  b: '[[塞尔]]1975 年提出。它说明[[预设]]、字面意义与交际意图之间的复杂关系，也是[[礼貌理论]]解释"为什么说话绕弯"的出发点。',
  br: 'br-pragmatics', by: 'sc-searle', dm: 'dm-function',
});
C('cp-face', '面子', {
  a: ['face'],
  y: 1967, p: '1967—',
  s: '交际中希望被认可、被尊重的自我形象。',
  b: '[[戈夫曼]]1967 年提出，[[布朗]]与[[列文森]]把它发展为[[礼貌理论]]的核心：许多言语行为本质上是面子威胁行为，需要用礼貌策略缓和。',
  br: 'br-pragmatics', by: 'sc-goffman', dm: 'dm-function',
});
C('cp-cognitive-context', '认知语境', {
  a: ['cognitive context'],
  y: 1986, p: '1986—',
  s: '听者处理话语时实际调用的心理表征集合，而非客观物理环境。',
  b: '[[斯珀伯]]与[[威尔逊]]1986 年提出。它把[[情景语境]]重新解释为认知的：语境不是给定的，而是听者在[[关联理论]]指引下选择建构的。',
  br: 'br-pragmatics', by: 'sc-sperber', dm: 'dm-context',
});

// ───────── 语篇与话语概念 ─────────
C('cp-cohesion', '衔接', {
  a: ['cohesion'],
  y: 1976, p: '1976—',
  s: '语篇内部把句子连成整体的语法与词汇手段。',
  b: '[[韩礼德]]与[[哈桑]]1976 年提出。分指称、替代、省略、连接与词汇衔接五类。\n\n衔接是[[连贯]]的语言手段，但两者不等同：衔接是形式，连贯是效果。',
  br: 'br-textling', by: 'sc-hasan', sc: 'sm-functionalism', dm: 'dm-structure',
});
C('cp-coherence', '连贯', {
  a: ['coherence'],
  y: 1976, p: '1976—',
  s: '语篇在意义上构成统一整体、听者能够建构起合理理解的性质。',
  b: '与[[衔接]]相对：衔接是形式手段，连贯是交际效果。[[语篇语言学]]与[[话语分析]]都把它作为核心判据。',
  br: 'br-textling', sc: 'sm-functionalism', dm: 'dm-structure',
});
C('cp-theme-rheme', '主位与述位', {
  a: ['theme and rheme', '主述位'],
  y: 1939, p: '1939—',
  s: '句子中作为话语起点的部分（主位）与对其陈述的部分（述位）。',
  b: '[[马泰休斯]]1939 年提出，[[韩礼德]]1967 年引入[[系统功能语法]]。主位推进模式是[[语篇语言学]]描写信息组织的核心工具。',
  br: 'br-textling', by: 'sc-mathesius', sc: 'sm-prague', dm: 'dm-structure',
});
C('cp-information-structure', '信息结构', {
  a: ['information structure'],
  y: 1994, p: '1990s—',
  s: '话语中已知信息与新信息的组织方式，以及焦点的分配。',
  b: '与[[主位与述位]]、[[话题与述题]]密切相关。焦点通常落在句末并伴随[[语调]]突显，是[[语用学]]与[[句法学]]的接口。',
  br: 'br-textling', dm: 'dm-structure',
});
C('cp-transitivity', '及物性', {
  a: ['transitivity'],
  y: 1967, p: '1967—',
  s: '把经验世界编码为"过程 + 参与者 + 环境"的语义系统。',
  b: '[[韩礼德]]1967 年提出，是[[系统功能语法]]概念功能的核心系统，对应[[题元角色]]的功能主义表述。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-function',
});
C('cp-foregrounding', '前景化', {
  a: ['foregrounding'],
  y: 1932, p: '1932—',
  s: '通过偏离常规或强化重复，使某些语言特征在语篇中突显出来。',
  b: '穆卡若夫斯基 1932 年提出，是[[文体学]]的核心概念。偏离与重复是两种基本手段，与[[语域理论]]的常规选择形成对照。',
  br: 'br-stylistics', dm: 'dm-function',
});
C('cp-genre', '体裁', {
  a: ['genre'],
  y: 1990, p: '1990—',
  s: '具有共同交际目的、被社群成员识别的规约化话语类型。',
  b: '[[斯威尔斯]]1990 年提出[[体裁分析]]。体裁既制约语言选择，也制约[[语域]]配置，是[[话语分析]]与[[语言教学]]的接口。',
  br: 'br-discourse', by: 'sc-swales', dm: 'dm-function',
});
C('cp-turn-taking', '话轮转换', {
  a: ['turn-taking'],
  y: 1974, p: '1974—',
  s: '会话中说话人交替发言的规则系统。',
  b: '[[萨克斯]]、[[谢格洛夫]]与[[杰斐逊]]1974 年提出。话轮转换规则是[[会话分析]]的起点，揭示了会话的高度秩序性。',
  br: 'br-discourse', by: 'sc-sacks', dm: 'dm-structure',
});
C('cp-adjacency-pair', '相邻对', {
  a: ['adjacency pair'],
  y: 1974, p: '1974—',
  s: '一问一答、致谢—回应这类成对出现的话轮结构。',
  b: '[[萨克斯]]1974 年提出。它与[[话轮转换]]共同构成[[会话分析]]的基本单位，也是[[言语行为]]序列组织的证据。',
  br: 'br-discourse', by: 'sc-sacks', dm: 'dm-structure',
});
C('cp-repair', '修补', {
  a: ['repair'],
  y: 1974, p: '1974—',
  s: '会话中对听错、说错或理解障碍进行纠正的过程。',
  b: '[[谢格洛夫]]1974 年提出。自我修补与他人修补的分布规律，是[[会话分析]]关于语言结构的独特发现。',
  br: 'br-discourse', by: 'sc-schegloff', dm: 'dm-structure',
});
C('cp-discourse', '话语', {
  a: ['discourse'],
  y: 1952, p: '1952—',
  s: '作为社会实践的语言使用，既指文本也指交际过程。',
  b: '[[哈里斯]]1952 年提出"话语分析"术语。[[批评话语分析]]的核心单位：话语不只是文本，而是与社会结构相互建构的实践。',
  br: 'br-discourse', by: 'sc-harris', dm: 'dm-society',
});

// ───────── 理论 ─────────
T('th-speech-act', '言语行为理论', {
  a: ['Speech Act Theory'],
  y: 1962, p: '1962—',
  s: '说话即做事：话语不仅传递信息，还实施断言、承诺、命令等行为。',
  b: '由[[奥斯汀]]提出、[[塞尔]]发展。它把[[言语行为]]作为分析单位，主张意义取决于说话意图与语境，因此不能只从句法形式推导意义。\n\n这是[[语用学]]的核心理论，与[[系统功能语法]]被视为互补：一个从意图与行为出发，一个从社会系统出发。',
  br: 'br-pragmatics', by: ['sc-austin', 'sc-searle'], dm: 'dm-function', dm2: 'dm-context',
  cn: ['cp-speech-act', 'cp-indirect-speech-act'], cp: 'th-sfg', wk: 'wk-howtodo',
});
T('th-cooperation', '合作原则', {
  a: ['Cooperative Principle', 'CP'],
  y: 1975, p: '1975—',
  s: '交际双方默认遵守数量、质量、关系、方式四条准则，违反准则即产生会话含义。',
  b: '[[格赖斯]]1975 年提出。准则是[[会话含义]]推导的基础：说话人故意违反某条准则，听者据此推出言外之意。\n\n[[关联理论]]是对它的认知主义改造：用一个关联原则取代四条准则。',
  br: 'br-pragmatics', by: 'sc-grice', dm: 'dm-context', cn: 'cp-implicature',
});
T('th-relevance', '关联理论', {
  a: ['Relevance Theory', 'RT'],
  y: 1986, p: '1986—',
  s: '人类认知倾向于以最小加工努力获得最大关联，交际即明示—推理过程。',
  b: '[[斯珀伯]]与[[威尔逊]]1986 年提出。它用"关联"取代[[合作原则]]的四条准则，把[[认知语境]]当作动态建构的心理表征。\n\n它同时是[[语用学]]与[[认知语言学]]之间的桥梁。',
  br: 'br-pragmatics', by: ['sc-sperber', 'sc-wilson'], dm: 'dm-context', cr: 'th-cooperation',
  cn: 'cp-cognitive-context', wk: 'wk-relevance',
});
T('th-politeness', '礼貌理论', {
  a: ['Politeness Theory'],
  y: 1987, p: '1983—',
  s: '礼貌是对[[面子]]威胁的补偿性策略，策略选择取决于权力、距离与强加程度。',
  b: '[[布朗]]与[[列文森]]1987 年系统提出，[[利奇]]1983 年提出礼貌原则作为补充。核心是把[[言语行为]]放进社会关系中考察。\n\n跨文化语用学对它的普遍性提出批评。',
  br: 'br-pragmatics', by: ['sc-brown', 'sc-levinson', 'sc-leech'], dm: 'dm-function', dm2: 'dm-society',
  cn: ['cp-face', 'cp-indirect-speech-act'],
});
T('th-conversation-analysis', '会话分析', {
  a: ['Conversation Analysis', 'CA'],
  y: 1974, p: '1970s—',
  s: '通过自然会话录音的精细转写，揭示会话的秩序与结构。',
  b: '[[萨克斯]]、[[谢格洛夫]]与[[杰斐逊]]1974 年奠定。它源于[[人类语言学]]的民族志方法，核心发现是[[话轮转换]]、[[相邻对]]与[[修补]]。\n\n它反对把语言结构与社会结构直接类比，主张从互动数据本身出发。',
  br: 'br-discourse', by: ['sc-sacks', 'sc-schegloff', 'sc-jefferson'], dm: 'dm-structure', dm2: 'dm-society',
  cn: ['cp-turn-taking', 'cp-adjacency-pair', 'cp-repair'], mt: 'mt-observation',
});
T('th-cda', '批评话语分析', {
  a: ['CDA', 'Critical Discourse Analysis'],
  y: 1989, p: '1989—',
  s: '话语是社会实践，分析话语如何再生产权力与意识形态。',
  b: '以[[费尔克劳]]、[[范戴克]]、[[沃达克]]为代表。它把[[系统功能语法]]的[[功能分析]]和[[语域理论]]当作分析工具，追问话语如何建构、再生产权力关系与意识形态。\n\n1989 年 [[语言与权力]] 出版标志学科成形。对[[语域理论]]的批评是：它对权力关系不够敏感。',
  br: 'br-discourse', by: 'sc-fairclough', sc: 'sm-functionalism', dm: 'dm-society',
  up: 'th-sfg', cn: ['cp-discourse', 'cp-register'], mt: ['mt-corpus', 'mt-functional'], wk: 'wk-power',
});
T('th-genre-analysis', '体裁分析', {
  a: ['Genre Analysis'],
  y: 1990, p: '1990—',
  s: '把体裁作为话语分析单位，揭示特定交际社群的写作与说话常规。',
  b: '[[斯威尔斯]]1990 年提出。它把[[体裁]]定义为具有共同交际目的的话语类型，广泛用于学术英语与专门用途语言教学。',
  br: 'br-discourse', by: 'sc-swales', dm: 'dm-function', cn: 'cp-genre',
});
T('th-adaptation', '顺应论', {
  a: ['Adaptation Theory', '语言顺应论'],
  y: 1999, p: '1999—',
  s: '语言使用是说话人不断选择并顺应语境与认知的过程。',
  b: '[[弗舒伦]]1999 年提出。它提供了一种整合[[语用学]]各流派的宏观框架：变异性、商讨性与顺应性是语言的三个特征。',
  br: 'br-pragmatics', by: 'sc-verschueren', dm: 'dm-context',
});

// ───────── 学者 ─────────
S('sc-austin', '奥斯汀', {
  a: ['J. L. Austin', 'Austin'],
  y: 1911, p: '1911-1960',
  s: '言语行为理论的提出者，语用学的思想源头之一。',
  b: '英国哲学家。1962 年《如何以言行事》提出[[言语行为]]概念，区分表述句与施为句以及言内、言外、言后行为，[[语用学]]由此成形。',
  br: 'br-pragmatics', dm: 'dm-function',
});
S('sc-searle', '塞尔', {
  a: ['John Searle', 'Searle'],
  y: 1932, p: '1932-',
  s: '言语行为理论的系统化者。',
  b: '美国哲学家。1969 年《言语行为》提出间接言语行为与适切条件，1975 年提出[[间接言语行为]]，把[[言语行为理论]]系统化。',
  br: 'br-pragmatics', dm: 'dm-function',
});
S('sc-grice', '格赖斯', {
  a: ['H. P. Grice', 'Grice'],
  y: 1913, p: '1913-1988',
  s: '合作原则与会话含义理论的提出者。',
  b: '英国哲学家。1957 年区分自然意义与非自然意义，1975 年提出[[合作原则]]与[[会话含义]]，成为[[语用学]]的核心理论。',
  br: 'br-pragmatics', dm: 'dm-context',
});
S('sc-sperber', '斯珀伯', {
  a: ['Dan Sperber', 'Sperber'],
  y: 1955, p: '1955-',
  s: '关联理论的共同提出者。',
  b: '法国人类学家、认知科学家。1986 年与[[威尔逊]]提出[[关联理论]]，把[[语用学]]重新建立在认知科学基础上。',
  br: 'br-pragmatics', dm: 'dm-context',
});
S('sc-wilson', '威尔逊', {
  a: ['Deirdre Wilson', 'Wilson'],
  y: 1954, p: '1954-',
  s: '关联理论的共同提出者。',
  b: '英国语言学家。与[[斯珀伯]]1986 年合著《关联性》，提出[[关联理论]]与[[认知语境]]。',
  br: 'br-pragmatics', dm: 'dm-context',
});
S('sc-leech', '利奇', {
  a: ['Geoffrey Leech', 'Leech'],
  y: 1936, p: '1936-2014',
  s: '礼貌原则与语用学的系统化者。',
  b: '英国语言学家。1983 年《语用学原则》提出礼貌原则与反讽原则，补充[[礼貌理论]]；在[[文体学]]与语料库研究上也有贡献。',
  br: 'br-pragmatics', dm: 'dm-function',
});
S('sc-brown', '布朗', {
  a: ['Penelope Brown', 'Brown'],
  y: 1943, p: '1943-',
  s: '礼貌理论的共同提出者。',
  b: '美国语言学家。1987 年与[[列文森]]合著《礼貌：语言使用中的一些普遍现象》，提出[[面子]]威胁行为与礼貌策略。',
  br: 'br-pragmatics', dm: 'dm-function',
});
S('sc-levinson', '列文森', {
  a: ['Stephen Levinson', 'Levinson'],
  y: 1947, p: '1947-',
  s: '礼貌理论提出者，也是指示语与预设研究的权威。',
  b: '英国语言学家。1983 年《语用学》是该领域的标准教材；1987 年与[[布朗]]提出[[礼貌理论]]。',
  br: 'br-pragmatics', dm: 'dm-function',
});
S('sc-goffman', '戈夫曼', {
  a: ['Erving Goffman', 'Goffman'],
  y: 1922, p: '1922-1982',
  s: '面子与互动秩序概念的提出者。',
  b: '美国社会学家。1967 年提出[[面子]]概念，1974 年提出"框架分析"，对[[会话分析]]与[[话语分析]]影响深远。',
  br: 'br-discourse', dm: 'dm-society',
});
S('sc-sacks', '萨克斯', {
  a: ['Harvey Sacks', 'Sacks'],
  y: 1935, p: '1935-1975',
  s: '会话分析的创立者。',
  b: '美国社会学家。1974 年与[[谢格洛夫]]、[[杰斐逊]]提出[[话轮转换]]规则，奠定[[会话分析]]。',
  br: 'br-discourse', dm: 'dm-structure',
});
S('sc-schegloff', '谢格洛夫', {
  a: ['Emanuel Schegloff', 'Schegloff'],
  y: 1937, p: '1937-',
  s: '会话分析的共同创立者。',
  b: '美国社会学家。与[[萨克斯]]、[[杰斐逊]]提出[[话轮转换]]规则，1974 年提出[[修补]]机制。',
  br: 'br-discourse', dm: 'dm-structure',
});
S('sc-jefferson', '杰斐逊', {
  a: ['Gail Jefferson', 'Jefferson'],
  y: 1938, p: '1938-2008',
  s: '会话转写体系的设计者。',
  b: '美国社会语言学家。设计了会话分析的精细转写符号系统，使[[话轮转换]]与[[修补]]的细节可被记录与分析。',
  br: 'br-discourse', dm: 'dm-structure',
});
S('sc-fairclough', '费尔克劳', {
  a: ['Norman Fairclough', 'Fairclough'],
  y: 1952, p: '1952-',
  s: '批评话语分析的建立者。',
  b: '英国语言学家，1989 年出版 [[语言与权力]]，标志[[批评话语分析]]成形。把[[系统功能语法]]的[[功能分析]]用于揭示话语中的权力与意识形态。',
  br: 'br-discourse', sc: 'sm-functionalism', dm: 'dm-society',
});
S('sc-vandijk', '范戴克', {
  a: ['Teun van Dijk', 'van Dijk'],
  y: 1943, p: '1943-',
  s: '批评话语分析与社会认知研究的重要代表。',
  b: '荷兰语言学家。研究新闻话语与意识形态，提出话语的社会认知模型，是[[批评话语分析]]的主要奠基者之一。',
  br: 'br-discourse', dm: 'dm-society',
});
S('sc-wodak', '沃达克', {
  a: ['Ruth Wodak', 'Wodak'],
  y: 1950, p: '1950-',
  s: '话语—历史分析法的提出者。',
  b: '奥地利语言学家。提出话语—历史分析法（DHA），研究政治话语、移民话语与身份建构。',
  br: 'br-discourse', dm: 'dm-society',
});
S('sc-swales', '斯威尔斯', {
  a: ['John Swales', 'Swales'],
  y: 1938, p: '1938-',
  s: '体裁分析的提出者。',
  b: '英国应用语言学家。1990 年《体裁分析》提出[[体裁]]与[[体裁分析]]，推动学术英语与专门用途语言研究。',
  br: 'br-discourse', dm: 'dm-function',
});
S('sc-verschueren', '弗舒伦', {
  a: ['Jef Verschueren', 'Verschueren'],
  y: 1952, p: '1952-',
  s: '顺应论的提出者。',
  b: '比利时语言学家。1999 年《语用学理解》提出[[顺应论]]，试图为[[语用学]]提供统一的宏观理论框架。',
  br: 'br-pragmatics', dm: 'dm-context',
});

// ───────── 经典著作 ─────────
W('wk-howtodo', '如何以言行事', {
  a: ['How to Do Things with Words'],
  y: 1962, p: '1962',
  s: '言语行为理论的奠基之作。',
  b: '[[奥斯汀]]著。区分表述句与施为句，提出言内、言外、言后三分，奠定[[言语行为理论]]。',
  br: 'br-pragmatics', by: 'sc-austin',
});
W('wk-relevance', '关联性', {
  a: ['Relevance: Communication and Cognition'],
  y: 1986, p: '1986',
  s: '关联理论的奠基之作。',
  b: '[[斯珀伯]]与[[威尔逊]]著。提出关联原则与明示—推理交际，奠定[[关联理论]]。',
  br: 'br-pragmatics', by: ['sc-sperber', 'sc-wilson'],
});
W('wk-power', '语言与权力', {
  a: ['Language and Power'],
  y: 1989, p: '1989',
  s: '批评话语分析的奠基之作。',
  b: '[[费尔克劳]]著。提出话语与权力相互建构，标志[[批评话语分析]]成形。',
  br: 'br-discourse', by: 'sc-fairclough', sc: 'sm-functionalism',
});
W('wk-cohesion', '英语的衔接', {
  a: ['Cohesion in English'],
  y: 1976, p: '1976',
  s: '衔接理论的奠基之作。',
  b: '[[韩礼德]]与[[哈桑]]著。提出[[衔接]]的五类手段与[[连贯]]概念，是[[语篇语言学]]的经典。',
  br: 'br-textling', by: ['sc-halliday', 'sc-hasan'], sc: 'sm-functionalism',
});

// ───────── 补充学者（由结构化正文引用） ─────────
S('sc-buhler', '布勒', {
  a: ['Karl Bühler', 'Buhler'],
  y: 1879, p: '1879—1963',
  s: '德国心理学家与语言学家，提出语言三功能模型与指示语理论。',
  b: '1934 年在《语言理论》中提出语言的表达（Ausdruck）、呼告（Appell）与表述（Darstellung）三功能，并区分"指示"与"符号"，是[[指示语]]研究与功能主义语言学的源头。',
  br: 'br-pragmatics', dm: 'dm-context',
});
S('sc-lambrecht', '兰布雷希特', {
  a: ['Knud Lambrecht'],
  y: 1994, p: '1994—',
  s: '美国语言学家，信息结构与焦点研究的代表人物。',
  b: '1994 年在《信息结构与句子形式》中系统提出[[信息结构]]的分析框架，区分话题、焦点与预设，并讨论它们与句法语序、语音重音的对应关系。',
  br: 'br-pragmatics', dm: 'dm-context',
});
