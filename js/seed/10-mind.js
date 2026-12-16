// 心理语言学、神经语言学、语言习得、认知语言学的哲学基础。
// 参考：胡壮麟《语言学教程》第 6 章、戴炜栋《新编简明英语语言学教程》第 12 章、上外《什么是心理语言学》。
import { T, S, C, W, R } from './kit.js';

// ───────── 心理语言学概念 ─────────
C('cp-mental-lexicon', '心理词典', {
  a: ['mental lexicon'],
  y: 1965, p: '1960s—',
  s: '人脑中储存词汇信息并支持快速检索的记忆系统。',
  b: '心理语言学的核心对象。[[词汇通达]]研究如何从中提取词项。\n\n它对应[[词库]]在认知层面的实现，是[[神经语言学]]研究[[失语症]]的重要窗口。',
  br: 'br-psycholing', dm: 'dm-mind',
});
C('cp-lexical-access', '词汇通达', {
  a: ['lexical access'],
  y: 1976, p: '1970s—',
  s: '从[[心理词典]]中检索并激活词项的过程。',
  b: '主要模型有搜索模型、特征比较模型与激活扩散模型。[[启动效应]]与反应时实验是主要证据来源。',
  br: 'br-psycholing', dm: 'dm-mind',
});
C('cp-sentence-comprehension', '句子理解', {
  a: ['sentence comprehension'],
  y: 1970, p: '1970s—',
  s: '把连续的词串解析为句法结构并建构意义的实时过程。',
  b: '花园幽径句（如"马儿骑过了谷仓倒下了"）显示解析是即时、增量的。[[事件相关电位]]提供了时程证据。',
  br: 'br-psycholing', dm: 'dm-mind',
});
C('cp-language-production', '语言产出', {
  a: ['language production'],
  y: 1989, p: '1980s—',
  s: '从概念意图到说出或写出话语的加工过程。',
  b: '[[莱维尔特]]1989 年《说话》提出五阶段模型：概念化、语法编码、语音编码、发声、监看。[[言语错误]]是这一过程的主要证据。',
  br: 'br-psycholing', by: 'sc-levelt', dm: 'dm-mind',
});
C('cp-speech-error', '言语错误', {
  a: ['speech error', '口误'],
  y: 1971, p: '1970s—',
  s: '说话人非有意的替换、换位、遗漏或混合。',
  b: '弗罗姆金 1971 年系统分析。它揭示[[语言产出]]的阶段结构：换位发生在音系编码层，替换发生在词汇层。',
  br: 'br-psycholing', dm: 'dm-mind',
});
C('cp-priming', '启动效应', {
  a: ['priming'],
  y: 1965, p: '1960s—',
  s: '先呈现的刺激会加快或改变后续刺激的加工。',
  b: '实验心理学的基本方法，用于研究[[词汇通达]]、[[句子理解]]与[[心理词典]]的结构。',
  br: 'br-psycholing', dm: 'dm-mind',
});
C('cp-working-memory', '工作记忆', {
  a: ['working memory'],
  y: 1974, p: '1974—',
  s: '在短时间内保持并加工信息的容量有限系统。',
  b: '[[巴德利]]1974 年提出多成分模型（中央执行、语音回路、视空间画板）。工作记忆容量是[[句子理解]]与二语阅读的重要制约。',
  br: 'br-psycholing', by: 'sc-baddeley', dm: 'dm-mind',
});

// ───────── 语言习得概念 ─────────
C('cp-lad', '语言习得装置', {
  a: ['Language Acquisition Device', 'LAD'],
  y: 1965, p: '1965—',
  s: '乔姆斯基假设的儿童先天语言学习机制。',
  b: '[[乔姆斯基]]1965 年提出。它是[[普遍语法]]的习得机制假设：儿童凭此装置从有限输入中抽取语法规则。\n\n[[联结主义]]与基于使用的观点都反对这一假设。',
  br: 'br-acquisition', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-acquisition',
});
C('cp-child-language', '儿童语言', {
  a: ['child language'],
  y: 1960, p: '1960s—',
  s: '儿童在习得过程中产出的语言形式。',
  b: '发展阶段：咿呀学语、单词句、双词句、语法化阶段。[[过度规则化]]（如"goed"）是[[规则]]习得的典型证据。',
  br: 'br-acquisition', dm: 'dm-acquisition',
});
C('cp-overregularization', '过度规则化', {
  a: ['overregularization'],
  y: 1973, p: '1970s—',
  s: '儿童把规则过度应用到不该应用的词上，如把 go 变成 goed。',
  b: '布朗 1973 年系统记录。它证明儿童习得的是[[规则]]而非单纯模仿，是[[普遍语法]]与[[联结主义]]争论的关键证据。',
  br: 'br-acquisition', dm: 'dm-acquisition',
});

// ───────── 神经语言学概念 ─────────
C('cp-broca', '布洛卡区', {
  a: ["Broca's area"],
  y: 1861, p: '1861—',
  s: '大脑左半球额下回后部，与语言产出密切相关。',
  b: '[[布洛卡]]1861 年通过病例报告发现。受损导致运动性失语：能听懂但说话困难、电报式语言。\n\n当代脑成像显示它的功能比"语言产出区"更复杂。',
  br: 'br-neuro', by: 'sc-broca', dm: 'dm-brain',
});
C('cp-wernicke', '韦尼克区', {
  a: ["Wernicke's area"],
  y: 1874, p: '1874—',
  s: '大脑左半球颞上回后部，与语言理解密切相关。',
  b: '[[韦尼克]]1874 年提出。受损导致感觉性失语：说话流利但内容空洞、听不懂别人说话。',
  br: 'br-neuro', by: 'sc-wernicke', dm: 'dm-brain',
});
C('cp-aphasia', '失语症', {
  a: ['aphasia'],
  y: 1861, p: '19世纪—',
  s: '因脑损伤导致的语言能力部分或全部丧失。',
  b: '经典分类：运动性（[[布洛卡区]]受损）、感觉性（[[韦尼克区]]受损）、传导性（弓状束受损）。\n\n失语症研究是[[神经语言学]]与[[临床语言学]]的核心，也是检验[[语言本质]]假设的天然实验。',
  br: 'br-neuro', by: 'sc-broca', dm: 'dm-brain',
});
C('cp-lateralization', '语言侧化', {
  a: ['lateralization'],
  y: 1865, p: '19世纪—',
  s: '语言功能主要定位在左半球的现象。',
  b: '由[[布洛卡]]与[[韦尼克]]的病例确立。侧化程度与年龄、用手习惯相关，是[[关键期假说]]的生理依据之一。',
  br: 'br-neuro', dm: 'dm-brain',
});
C('cp-erp', '事件相关电位', {
  a: ['Event-Related Potential', 'ERP'],
  y: 1964, p: '1960s—',
  s: '与特定认知事件同步的脑电变化，提供毫秒级时程证据。',
  b: 'N400 与语义违例相关，P600 与句法违例相关，是[[神经语言学]]研究[[句子理解]]的主要工具。',
  br: 'br-neuro', dm: 'dm-brain', mt: 'mt-neuroimaging',
});

// ───────── 理论 ─────────
T('th-behaviorist', '行为主义语言观', {
  a: ['Behaviorist language theory', '刺激—反应论'],
  y: 1957, p: '1950s—',
  s: '语言是通过刺激—反应与强化逐步形成的习惯系统。',
  b: '[[斯金纳]]1957 年《言语行为》系统表述。[[乔姆斯基]]1959 年对它展开著名批判，直接催生[[转换生成语法]]与[[语言习得装置]]假设。',
  br: 'br-acquisition', by: 'sc-skinner', dm: 'dm-acquisition', cr: 'th-tg',
});
T('th-connectionism', '联结主义', {
  a: ['Connectionism', '并行分布加工'],
  y: 1986, p: '1986—',
  s: '语言知识由大量简单单元的联结权重表征，无需先天语法装置。',
  b: '[[鲁梅尔哈特]]与[[麦克莱兰]]1986 年用 past tense 模型证明：[[过度规则化]]这类现象可以由网络学习产生。\n\n它是对[[普遍语法]]与[[语言习得装置]]最有力的经验主义挑战。',
  br: 'br-psycholing', by: ['sc-rumelhart', 'sc-mcclelland'], dm: 'dm-mind', dm2: 'dm-acquisition',
  cr: 'th-tg', cn: 'cp-overregularization',
});
T('th-usage-based', '基于使用的语言观', {
  a: ['Usage-Based Theory'],
  y: 2003, p: '2000s—',
  s: '语言知识来自实际使用，语法是从经验中概括出的构式网络。',
  b: '[[托马塞洛]]2003 年提出。它反对[[普遍语法]]，主张儿童通过意图理解、模仿与构式概括习得语言。\n\n它与[[构式语法]]、[[认知语言学]]和[[语料库语言学]]（频率效应）形成同盟。',
  br: 'br-acquisition', by: 'sc-tomasello', sc: 'sm-cognitive', dm: 'dm-acquisition',
  cn: 'cp-construction', rv: 'th-tg',
});
T('th-critical-period', '关键期假说', {
  a: ['Critical Period Hypothesis', 'CPH'],
  y: 1967, p: '1967—',
  s: '语言习得存在一个生理关键期，错过则难以达到母语水平。',
  b: '[[伦内伯格]]1967 年《语言的生物学基础》提出。它以[[语言侧化]]的生理成熟过程为依据。\n\n它对[[第二语言习得]]与[[语言教学]]的年龄政策影响深远，证据至今仍有争议。',
  br: 'br-acquisition', by: 'sc-lenneberg', dm: 'dm-acquisition', dm2: 'dm-brain',
  cn: 'cp-lateralization',
});
T('th-embodied-philosophy', '体验哲学', {
  a: ['Embodied Philosophy', '体验主义'],
  y: 1999, p: '1999—',
  s: '心智本质上是具身的，意义与概念系统植根于身体经验。',
  b: '[[莱考夫]]与[[约翰逊]]1999 年提出三条原则：心智的体验性、认知的无意识性、思维的隐喻性。\n\n它是[[认知语言学]]的哲学基础，也是对[[形式主义]]客观主义语义观的根本否定。',
  br: 'br-cognitive', by: ['sc-lakoff', 'sc-johnson'], sc: 'sm-cognitive', dm: 'dm-mind', dm2: 'dm-nature',
  cn: ['cp-embodiment', 'cp-image-schema'], cr: 'th-tg',
});

// ───────── 学者 ─────────
S('sc-skinner', '斯金纳', {
  a: ['B. F. Skinner', 'Skinner'],
  y: 1904, p: '1904-1990',
  s: '行为主义语言观的代表。',
  b: '美国心理学家。1957 年《言语行为》把语言解释为受强化控制的[[行为主义语言观]]操作。[[乔姆斯基]]1959 年的批判使行为主义语言观在语言学中失势。',
  br: 'br-acquisition', dm: 'dm-acquisition',
});
S('sc-lenneberg', '伦内伯格', {
  a: ['Eric Lenneberg', 'Lenneberg'],
  y: 1927, p: '1927-1975',
  s: '关键期假说的提出者。',
  b: '美国语言学家。1967 年《语言的生物学基础》从脑成熟与[[语言侧化]]角度提出[[关键期假说]]。',
  br: 'br-acquisition', dm: 'dm-acquisition', dm2: 'dm-brain',
});
S('sc-tomasello', '托马塞洛', {
  a: ['Michael Tomasello', 'Tomasello'],
  y: 1954, p: '1954-',
  s: '基于使用的语言观与比较认知研究的代表。',
  b: '美国发展心理学家。2003 年《建构语言》提出[[基于使用的语言观]]，研究儿童与黑猩猩的认知差异。',
  br: 'br-acquisition', sc: 'sm-cognitive', dm: 'dm-acquisition',
});
S('sc-rumelhart', '鲁梅尔哈特', {
  a: ['David Rumelhart', 'Rumelhart'],
  y: 1942, p: '1942-2011',
  s: '联结主义模型的奠基者。',
  b: '美国认知心理学家。与[[麦克莱兰]]1986 年提出并行分布加工模型，用[[联结主义]]解释[[过度规则化]]等语言习得现象。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-mcclelland', '麦克莱兰', {
  a: ['James McClelland', 'McClelland'],
  y: 1948, p: '1948-',
  s: '联结主义模型的共同提出者。',
  b: '美国认知心理学家。与[[鲁梅尔哈特]]共同提出[[联结主义]]的并行分布加工模型。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-levelt', '莱维尔特', {
  a: ['Willem Levelt', 'Levelt'],
  y: 1940, p: '1940-',
  s: '语言产出模型的提出者。',
  b: '荷兰心理语言学家。1989 年《说话》提出[[语言产出]]的五阶段模型，是该领域的标准框架。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-miller', '米勒', {
  a: ['George Miller', 'Miller'],
  y: 1920, p: '1920-2012',
  s: '工作记忆容量与心理语言学的开创者。',
  b: '美国心理学家。1956 年提出短时记忆容量"7±2"，1960 年代开创[[心理语言学]]的实验研究。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-baddeley', '巴德利', {
  a: ['Alan Baddeley', 'Baddeley'],
  y: 1934, p: '1934-',
  s: '工作记忆模型的提出者。',
  b: '英国心理学家。1974 年提出[[工作记忆]]多成分模型，2000 年加入情景缓冲器。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-broca', '布洛卡', {
  a: ['Paul Broca', 'Broca'],
  y: 1824, p: '1824-1880',
  s: '发现语言产出脑区的医生。',
  b: '法国医生。1861 年通过"坦"病例报告发现[[布洛卡区]]，开创[[失语症]]的定位研究。',
  br: 'br-neuro', dm: 'dm-brain',
});
S('sc-wernicke', '韦尼克', {
  a: ['Carl Wernicke', 'Wernicke'],
  y: 1848, p: '1848-1905',
  s: '发现语言理解脑区的医生。',
  b: '德国医生。1874 年提出[[韦尼克区]]与感觉性失语，并构建了经典的语言加工脑模型。',
  br: 'br-neuro', dm: 'dm-brain',
});

W('wk-levelt', '说话', {
  a: ['Speaking: From Intention to Articulation'],
  y: 1989, p: '1989',
  s: '语言产出研究的标准参考书。',
  b: '[[莱维尔特]]著。提出[[语言产出]]的五阶段模型，是[[心理语言学]]的经典著作。',
  br: 'br-psycholing', by: 'sc-levelt',
});
