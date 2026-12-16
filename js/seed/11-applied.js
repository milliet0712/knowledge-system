// 应用语言学：二语习得、语言教学、语言测试、翻译学、语料库语言学、计算语言学。
// 参考：戴炜栋《新编简明英语语言学教程》第 10–13 章、上外《什么是应用语言学》《什么是语料库语言学》、
// 胡壮麟《语言学教程》第 9–10 章。
import { T, S, C, R } from './kit.js';

// ───────── 二语习得 ─────────
C('cp-interlanguage', '中介语', {
  a: ['interlanguage'],
  y: 1972, p: '1972—',
  s: '学习者介于母语与目的语之间的过渡性语言系统。',
  b: '[[塞林格]]1972 年提出。中介语有自己的规则，会系统性地产出错误，也可能[[石化]]。\n\n它使二语习得研究从"对比母语与目的语"转向"描写学习者语言"。',
  br: 'br-sla', by: 'sc-selinker', dm: 'dm-sla',
});
C('cp-fossilization', '石化', {
  a: ['fossilization'],
  y: 1972, p: '1972—',
  s: '中介语在达到一定水平后停止发展，某些错误长期固定。',
  b: '[[塞林格]]1972 年提出。石化是[[第二语言习得]]最难解释的现象之一，与[[关键期假说]]、[[情感过滤]]和输入质量都有关。',
  br: 'br-sla', by: 'sc-selinker', dm: 'dm-sla',
});
C('cp-comprehensible-input', '可理解性输入', {
  a: ['comprehensible input', 'i+1'],
  y: 1981, p: '1981—',
  s: '略高于学习者当前水平、但仍可被理解的输入。',
  b: '[[克拉申]][[输入假说]]的核心概念。[[互动假说]]补充说：输入的可理解性主要靠互动中的意义协商实现。',
  br: 'br-sla', by: 'sc-krashen', dm: 'dm-sla',
});
C('cp-affective-filter', '情感过滤', {
  a: ['affective filter'],
  y: 1981, p: '1981—',
  s: '焦虑、动机、自信心等情感因素构成的屏障，会阻碍输入进入语言习得机制。',
  b: '[[克拉申]]1981 年提出，是[[监控模型]]的组成部分。它解释了为什么同样的输入对不同学习者效果不同。',
  br: 'br-sla', by: 'sc-krashen', dm: 'dm-sla',
});
C('cp-noticing', '注意', {
  a: ['noticing'],
  y: 1990, p: '1990—',
  s: '学习者有意识地注意到输入中某个语言形式。',
  b: '[[施密特]]1990 年提出注意假说：没有注意就没有习得。它把二语习得与[[认知语言学]]、[[工作记忆]]研究连接起来。',
  br: 'br-sla', by: 'sc-schmidt', dm: 'dm-sla',
});
C('cp-transfer', '语言迁移', {
  a: ['language transfer'],
  y: 1957, p: '1950s—',
  s: '母语或已学语言对目的语习得的影响。',
  b: '[[拉多]]1957 年从对比分析出发提出。分正迁移与负迁移，是[[对比分析假说]]与[[错误分析]]的核心概念。',
  br: 'br-sla', by: 'sc-lado', dm: 'dm-sla',
});
C('cp-error-analysis', '错误分析', {
  a: ['error analysis'],
  y: 1967, p: '1967—',
  s: '系统描写与分析学习者错误，以揭示习得过程。',
  b: '[[科德]]1967 年提出。它把错误从"必须消除的问题"重新定义为"理解习得机制的窗口"，直接推动[[中介语]]研究。',
  br: 'br-sla', by: 'sc-corder', dm: 'dm-sla',
});

T('th-monitor', '监控模型', {
  a: ['Monitor Model'],
  y: 1981, p: '1981—',
  s: '用五个假说解释二语习得：习得—学习、监控、自然顺序、输入、情感过滤。',
  b: '[[克拉申]]1981–1982 年提出。它区分无意识的习得与有意识的学习，认为产出只起监控作用，真正的习得靠[[可理解性输入]]。\n\n它是[[第二语言习得]]影响最大的理论之一，也因难以证伪而受到批评。',
  br: 'br-sla', by: 'sc-krashen', dm: 'dm-sla', cn: ['cp-comprehensible-input', 'cp-affective-filter'],
});
T('th-input-hypothesis', '输入假说', {
  a: ['Input Hypothesis'],
  y: 1981, p: '1981—',
  s: '习得发生于理解略高于当前水平的输入之时。',
  b: '[[克拉申]]提出，是[[监控模型]]的核心。[[可理解性输入]]（i+1）是它的关键表述，直接影响[[自然法]]与[[任务型教学法]]的设计。',
  br: 'br-sla', by: 'sc-krashen', dm: 'dm-sla', up: 'th-monitor', cn: 'cp-comprehensible-input',
});
T('th-output-hypothesis', '输出假说', {
  a: ['Output Hypothesis'],
  y: 1985, p: '1985—',
  s: '产出语言会促使学习者注意到自身不足，从而推动习得。',
  b: '[[斯温]]1985 年提出。它是对[[输入假说]]的补充：输出不仅反映习得，还会改变习得。\n\n它为[[任务型教学法]]和课堂互动设计提供了理论依据。',
  br: 'br-sla', by: 'sc-swain', dm: 'dm-sla', cr: 'th-input-hypothesis',
});
T('th-interaction-hypothesis', '互动假说', {
  a: ['Interaction Hypothesis'],
  y: 1983, p: '1983—',
  s: '意义协商使输入变得可理解，互动本身促进习得。',
  b: '[[朗]]1983 年提出，后被扩展为"输入—互动—输出"模型。它连接了[[输入假说]]与[[输出假说]]，也是[[会话分析]]与二语课堂研究结合的接口。',
  br: 'br-sla', by: 'sc-long', dm: 'dm-sla', cp: 'th-output-hypothesis',
});
T('th-noticing-hypothesis', '注意假说', {
  a: ['Noticing Hypothesis'],
  y: 1990, p: '1990—',
  s: '注意是习得的必要条件，形式教学的作用在于把形式推入注意范围。',
  b: '[[施密特]]1990 年提出。它为"聚焦形式"教学提供依据，也把[[第二语言习得]]与[[认知语言学]]、[[工作记忆]]研究连接起来。',
  br: 'br-sla', by: 'sc-schmidt', dm: 'dm-sla', cn: 'cp-noticing',
});
T('th-contrastive-analysis', '对比分析假说', {
  a: ['Contrastive Analysis Hypothesis'],
  y: 1957, p: '1957—',
  s: '母语与目的语的差异就是学习难点，差异越大越难学。',
  b: '[[拉多]]1957 年提出。它是[[对比语言学]]在教学上的应用，催生[[语言迁移]]研究。\n\n后来被[[错误分析]]修正：差异不一定导致错误，错误也不一定来自迁移。',
  br: 'br-sla', by: 'sc-lado', dm: 'dm-sla', cn: ['cp-transfer', 'cp-error-analysis'],
});

// ───────── 语言教学 ─────────
T('th-grammar-translation', '语法翻译法', {
  a: ['Grammar-Translation Method', 'GTM'],
  y: 1880, p: '19世纪—',
  s: '以语法讲解与翻译练习为主要手段的教学法。',
  b: '源于[[传统语法]]与拉丁语教学传统。它培养阅读与翻译能力，但忽视口语交际。\n\n对它的反叛催生了[[直接法]]与[[听说法]]。',
  br: 'br-teaching', sc: 'sm-traditional', dm: 'dm-application',
});
T('th-direct-method', '直接法', {
  a: ['Direct Method'],
  y: 1882, p: '1880s—',
  s: '用目的语直接教学，不借助翻译与母语。',
  b: '1880 年代兴起。它主张语言是习惯而非知识，因此模仿与情境练习优先。\n\n它是[[听说法]]的直接前身。',
  br: 'br-teaching', dm: 'dm-application',
});
T('th-audio-lingual', '听说法', {
  a: ['Audio-Lingual Method'],
  y: 1945, p: '1940s—1960s',
  s: '以句型操练为核心的教学法，建立在结构主义与行为主义之上。',
  b: '[[拉多]]等推动，理论基础是[[美国结构主义]]与[[行为主义语言观]]。核心是句型对话与重复操练。\n\n[[乔姆斯基]]对行为主义的批判直接动摇了它的理论基础。',
  br: 'br-teaching', sc: 'sm-american', dm: 'dm-application', up: 'th-direct-method',
});
T('th-communicative', '交际法', {
  a: ['Communicative Language Teaching', 'CLT'],
  y: 1972, p: '1970s—',
  s: '以培养[[交际能力]]为目标，让学习者在真实任务中运用语言。',
  b: '理论基础是[[海姆斯]]的[[交际能力]]与[[语言功能]]研究。它把教学重心从形式转向意义与任务。\n\n它与[[系统功能语法]]的功能观、[[语用学]]的语境观是同一时代思潮的产物。',
  br: 'br-teaching', by: 'sc-hymes', dm: 'dm-application', cn: 'cp-communicative-competence',
});
T('th-task-based', '任务型教学法', {
  a: ['Task-Based Language Teaching', 'TBLT'],
  y: 1987, p: '1980s—',
  s: '以完成真实任务为教学核心，形式教学嵌入任务之中。',
  b: '1980 年代兴起，理论基础是[[互动假说]]与[[输出假说]]。任务成为[[第二语言习得]]机制与课堂设计的连接点。',
  br: 'br-teaching', dm: 'dm-application', up: 'th-communicative',
});
T('th-natural-approach', '自然法', {
  a: ['Natural Approach'],
  y: 1983, p: '1980s—',
  s: '以可理解性输入为核心、强调低情感过滤的教学法。',
  b: '[[克拉申]]与特雷尔 1983 年提出。它把[[输入假说]]与[[情感过滤]]直接转成教学原则。',
  br: 'br-teaching', by: 'sc-krashen', dm: 'dm-application', up: 'th-input-hypothesis',
});

// ───────── 语言测试 ─────────
C('cp-reliability', '信度', {
  a: ['reliability'],
  y: 1961, p: '1960s—',
  s: '测试结果的一致性与稳定性程度。',
  b: '与[[效度]]并列为语言测试的两大质量指标。信度是效度的必要条件但非充分条件。',
  br: 'br-testing', dm: 'dm-application',
});
C('cp-validity', '效度', {
  a: ['validity'],
  y: 1961, p: '1960s—',
  s: '测试是否测到了它声称要测的能力。',
  b: '与[[信度]]并列。当代效度概念包含内容效度、效标效度与构念效度。[[交际语言测试]]把效度与[[交际能力]]模型直接挂钩。',
  br: 'br-testing', dm: 'dm-application',
});
C('cp-cloze', '完形填空', {
  a: ['cloze test'],
  y: 1953, p: '1950s—',
  s: '按固定间隔删除语篇中的词，要求受试者补全，以测量整体语言能力。',
  b: '源于泰勒 1953 年。它同时涉及词汇、句法与[[衔接]]知识，是[[语言测试]]中最常用的客观题型之一。',
  br: 'br-testing', dm: 'dm-application',
});
C('cp-washback', '反拨效应', {
  a: ['washback', '反拨作用'],
  y: 1990, p: '1990s—',
  s: '测试对教学与学习产生的反向影响。',
  b: '测试会塑造教学重点与学习方式。[[语言测试]]研究的核心议题，也是[[语言规划与语言政策]]关注的对象。',
  br: 'br-testing', dm: 'dm-application',
});
T('th-communicative-testing', '交际语言测试', {
  a: ['Communicative Language Testing'],
  y: 1990, p: '1990—',
  s: '以交际能力模型为基础设计测试任务与评分标准。',
  b: '[[巴赫曼]]1990 年《语言测试要略》系统提出。它把语言能力分解为语言知识、策略能力与心理生理机制，与[[交际能力]]概念直接对接。',
  br: 'br-testing', by: 'sc-bachman', dm: 'dm-application', cn: ['cp-validity', 'cp-reliability'],
});

// ───────── 翻译学 ─────────
C('cp-dynamic-equivalence', '动态对等', {
  a: ['dynamic equivalence'],
  y: 1964, p: '1964—',
  s: '译文在目标语读者中产生的效果应与原文在源语读者中产生的效果相当。',
  b: '[[奈达]]1964 年提出。它把翻译评价从形式对应转向功能对等，直接影响圣经翻译与翻译教学。',
  br: 'br-translation', by: 'sc-nida', dm: 'dm-application',
});
T('th-skopos', '目的论', {
  a: ['Skopos Theory'],
  y: 1978, p: '1978—',
  s: '翻译行为由译文预期目的决定，目的决定策略。',
  b: '[[弗米尔]]1978 年提出。它把翻译从"对等"转向"功能"，是功能主义翻译学的核心。',
  br: 'br-translation', by: 'sc-vermeer', dm: 'dm-application', cr: 'cp-dynamic-equivalence',
});
T('th-descriptive-translation', '描写翻译学', {
  a: ['Descriptive Translation Studies', 'DTS'],
  y: 1995, p: '1990s—',
  s: '以经验数据描写翻译规范与翻译行为，而非规定标准。',
  b: '[[图里]]1995 年系统提出。它把翻译研究从规范转向描写，直接催生[[语料库翻译学]]。',
  br: 'br-translation', by: 'sc-toury', dm: 'dm-application',
});
T('th-corpus-translation', '语料库翻译学', {
  a: ['Corpus Translation Studies'],
  y: 1993, p: '1993—',
  s: '用双语语料库描写翻译语言的共性特征。',
  b: '[[贝克]]1993 年提出。它用[[语料库方法]]研究翻译共性（简化、显化、规范化），是[[描写翻译学]]的实证化。',
  br: 'br-translation', by: 'sc-baker', dm: 'dm-application', up: 'th-descriptive-translation',
});

// ───────── 语料库语言学 ─────────
C('cp-corpus', '语料库', {
  a: ['corpus'],
  y: 1961, p: '1961—',
  s: '按照代表性原则收集、可被机器处理的真实语言数据集合。',
  b: '1961 年布朗语料库是第一个现代语料库。语料库必须具有代表性与可机读性。\n\n[[语料库语言学]]以它为证据基础，与[[内省法]]形成方法论对立。',
  br: 'br-corpus', dm: 'dm-structure',
});
C('cp-colligation', '类联接', {
  a: ['colligation'],
  y: 1961, p: '1960s—',
  s: '词与词在语法层面的共现关系，即词类的搭配模式。',
  b: '与[[搭配]]（具体词项的共现）相对。[[辛克莱]]把它纳入[[扩展意义单位]]模型，是[[语料库语言学]]从词项描写走向语法描写的关键概念。',
  br: 'br-corpus', dm: 'dm-structure',
});
C('cp-semantic-prosody', '语义韵', {
  a: ['semantic prosody'],
  y: 1993, p: '1990s—',
  s: '某个词在与特定词搭配时反复呈现的语义色彩倾向。',
  b: '与[[搭配]]、[[类联接]]共同构成[[扩展意义单位]]。语义韵证明词义不能脱离它的共现环境，是[[语料库语言学]]对[[词汇学]]的重要贡献。',
  br: 'br-corpus', dm: 'dm-meaning',
});
C('cp-extended-unit', '扩展意义单位', {
  a: ['Extended Unit of Meaning', 'EUM'],
  y: 1996, p: '1990s—',
  s: '以核心词为中心、由搭配、类联接、语义倾向与语义韵组成的意义单位。',
  b: '[[辛克莱]]1996 年提出。它把意义单位从单词扩展到短语，是[[语料库语言学]]的核心成果，也改变了[[词典学]]的释义方式。',
  br: 'br-corpus', by: 'sc-sinclair', dm: 'dm-meaning',
  ct: ['cp-collocation', 'cp-colligation', 'cp-semantic-prosody'],
});
T('th-corpus-driven', '语料库驱动范式', {
  a: ['corpus-driven approach'],
  y: 1991, p: '1990s—',
  s: '理论从语料中浮现，不预设分析范畴。',
  b: '[[辛克莱]]1991 年提出，与"基于语料库"的验证式研究相对。它主张[[扩展意义单位]]这类范畴来自数据，而非来自既有语法理论。',
  br: 'br-corpus', by: 'sc-sinclair', dm: 'dm-structure', cn: 'cp-extended-unit', wk: 'wk-sinclair',
});
T('th-multidimensional', '多维度分析', {
  a: ['Multidimensional Analysis', 'MD analysis'],
  y: 1988, p: '1988—',
  s: '用因子分析归纳语域变异的多维模式。',
  b: '[[比伯]]1988 年提出。它把语域变异分解为若干维度（如"参与性与信息性"），是[[语料库语言学]]与[[文体学]]、[[语域理论]]的交汇点。',
  br: 'br-corpus', by: 'sc-biber', dm: 'dm-structure', dm2: 'dm-function', mt: ['mt-corpus', 'mt-statistics'],
});

// ───────── 计算语言学 ─────────
C('cp-formal-language', '形式语言', {
  a: ['formal language', '乔姆斯基层级'],
  y: 1959, p: '1959—',
  s: '按生成能力分级的文法与自动机体系。',
  b: '[[乔姆斯基]]1959 年提出四种类型：正则、上下文无关、上下文有关、递归可枚举。\n\n自然语言至少需要上下文无关文法，这既是[[句法学]]的形式化基础，也是[[计算语言学]]复杂度的依据。',
  br: 'br-computational', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-computation',
});
C('cp-parsing', '句法分析', {
  a: ['parsing'],
  y: 1959, p: '1950s—',
  s: '为输入句子自动建构句法结构的过程。',
  b: '核心算法有 CYK、Earley、移进—归约。[[依存语法]]因结构扁平而在实用系统里更受欢迎。\n\n[[句法分析]]是[[机器翻译]]与问答系统的前端模块。',
  br: 'br-computational', dm: 'dm-computation',
});
C('cp-pos-tagging', '词性标注', {
  a: ['POS tagging', 'part-of-speech tagging'],
  y: 1971, p: '1970s—',
  s: '给语篇中每个词标上词类的任务。',
  b: '早期用规则方法，后转为统计方法（隐马尔可夫模型、条件随机场）。它是[[语料库标注]]的基础环节。',
  br: 'br-computational', dm: 'dm-computation',
});
C('cp-statistical-lm', '统计语言模型', {
  a: ['statistical language model'],
  y: 1948, p: '1948—',
  s: '用概率刻画词序列出现可能性的模型。',
  b: '[[香农]]1948 年提出 n-gram 模型。它是[[机器翻译]]与语音识别的基础，当代被[[大语言模型]]的神经网络模型取代。',
  br: 'br-computational', by: 'sc-shannon', dm: 'dm-computation',
});
C('cp-word-embedding', '词向量', {
  a: ['word embedding', '分布式语义'],
  y: 2013, p: '2013—',
  s: '把词表示为低维连续向量，语义相近的词在空间中相近。',
  b: '2013 年 word2vec 普及。它把[[语义场]]这类关系变成向量运算，是[[大语言模型]]的输入基础。',
  br: 'br-computational', dm: 'dm-computation',
});
C('cp-attention', '注意力机制', {
  a: ['attention mechanism'],
  y: 2017, p: '2017—',
  s: '让模型在处理序列时动态关注不同位置的信息。',
  b: '2017 年 Transformer 架构提出。它解决了长距离依赖问题，是[[大语言模型]]的核心机制。',
  br: 'br-computational', dm: 'dm-computation',
});
C('cp-llm', '大语言模型', {
  a: ['Large Language Model', 'LLM'],
  y: 2017, p: '2017—',
  s: '基于大规模语料预训练、能够生成与理解自然语言的神经网络模型。',
  b: '基于[[注意力机制]]与海量[[语料库]]训练。它把[[统计语言模型]]推向极致，也重新引发"语言知识是否必须先天"的争论。\n\n它同时是[[语料库语言学]]与[[计算语言学]]的交汇点，对[[语言测试]]与[[语言教学]]也产生直接影响。',
  br: 'br-computational', dm: 'dm-computation', dm2: 'dm-nature',
  ct: ['cp-word-embedding', 'cp-attention', 'cp-statistical-lm'],
});
C('cp-machine-translation', '机器翻译', {
  a: ['machine translation', 'MT'],
  y: 1954, p: '1950s—',
  s: '用程序把一种自然语言自动译成另一种。',
  b: '1954 年 IBM 首次公开演示。经历规则方法、统计方法与神经方法三代。\n\n它是[[计算语言学]]与[[翻译学]]的交汇点，也是[[语料库方法]]最早的工业应用。',
  br: 'br-computational', dm: 'dm-computation', dm2: 'dm-application',
});

// ───────── 学者 ─────────
S('sc-selinker', '塞林格', {
  a: ['Larry Selinker', 'Selinker'],
  y: 1937, p: '1937-',
  s: '中介语与石化概念的提出者。',
  b: '美国应用语言学家。1972 年提出[[中介语]]与[[石化]]，使[[第二语言习得]]成为独立学科。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-krashen', '克拉申', {
  a: ['Stephen Krashen', 'Krashen'],
  y: 1941, p: '1941-',
  s: '监控模型与输入假说的提出者。',
  b: '美国语言学家。1981–1982 年提出[[监控模型]]与[[输入假说]]，1983 年与特雷尔提出[[自然法]]。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-swain', '斯温', {
  a: ['Merrill Swain', 'Swain'],
  y: 1947, p: '1947-',
  s: '输出假说的提出者。',
  b: '加拿大语言学家。1985 年基于法语沉浸式教学研究提出[[输出假说]]，推动任务型教学设计。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-long', '朗', {
  a: ['Michael Long', 'Long'],
  y: 1945, p: '1945-',
  s: '互动假说的提出者。',
  b: '美国应用语言学家。1983 年提出[[互动假说]]，把意义协商与[[可理解性输入]]联系起来。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-schmidt', '施密特', {
  a: ['Richard Schmidt', 'Schmidt'],
  y: 1942, p: '1942-',
  s: '注意假说的提出者。',
  b: '美国应用语言学家。1990 年提出[[注意假说]]，并以自身学习巴西葡语的经历作为证据。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-corder', '科德', {
  a: ['S. Pit Corder', 'Corder'],
  y: 1918, p: '1918-1990',
  s: '错误分析的提出者。',
  b: '英国应用语言学家。1967 年提出[[错误分析]]，把学习者错误重新定义为研究习得机制的窗口。',
  br: 'br-sla', dm: 'dm-sla',
});
S('sc-lado', '拉多', {
  a: ['Robert Lado', 'Lado'],
  y: 1915, p: '1915-1995',
  s: '对比分析与语言测试的奠基者。',
  b: '美国语言学家。1957 年《跨文化语言学》提出[[对比分析假说]]与[[语言迁移]]，1961 年《语言测试》是[[语言测试]]的奠基之作。',
  br: 'br-sla', dm: 'dm-sla', dm2: 'dm-application',
});
S('sc-bachman', '巴赫曼', {
  a: ['Lyle Bachman', 'Bachman'],
  y: 1947, p: '1947-',
  s: '语言能力模型与交际语言测试的提出者。',
  b: '美国语言测试学家。1990 年《语言测试要略》提出语言能力模型，奠定[[交际语言测试]]。',
  br: 'br-testing', dm: 'dm-application',
});
S('sc-nida', '奈达', {
  a: ['Eugene Nida', 'Nida'],
  y: 1914, p: '1914-2011',
  s: '动态对等理论的提出者。',
  b: '美国翻译学家。1964 年《翻译科学探索》提出[[动态对等]]，把翻译评价从形式转向功能。',
  br: 'br-translation', dm: 'dm-application',
});
S('sc-catford', '卡特福德', {
  a: ['J. C. Catford', 'Catford'],
  y: 1917, p: '1917-2009',
  s: '翻译的语言学理论的奠基者。',
  b: '英国语言学家。1965 年《翻译的语言学理论》用[[系统功能语法]]的范畴分析翻译中的转换现象。',
  br: 'br-translation', dm: 'dm-application',
});
S('sc-toury', '图里', {
  a: ['Gideon Toury', 'Toury'],
  y: 1942, p: '1942-2016',
  s: '描写翻译学的提出者。',
  b: '以色列翻译学家。1995 年《描写翻译学及其他》系统提出[[描写翻译学]]与翻译规范概念。',
  br: 'br-translation', dm: 'dm-application',
});
S('sc-vermeer', '弗米尔', {
  a: ['Hans Vermeer', 'Vermeer'],
  y: 1928, p: '1928-2010',
  s: '目的论的提出者。',
  b: '德国翻译学家。1978 年提出[[目的论]]，把翻译行为的目的置于对等要求之上。',
  br: 'br-translation', dm: 'dm-application',
});
S('sc-baker', '贝克', {
  a: ['Mona Baker', 'Baker'],
  y: 1947, p: '1947-',
  s: '语料库翻译学的开创者。',
  b: '英国翻译学家。1993 年提出[[语料库翻译学]]，用[[语料库方法]]研究翻译共性。',
  br: 'br-translation', dm: 'dm-application',
});
S('sc-sinclair', '辛克莱', {
  a: ['John Sinclair', 'Sinclair'],
  y: 1933, p: '1933-2007',
  s: '语料库语言学的奠基者。',
  b: '英国语言学家。1991 年《语料库、索引与搭配》确立[[语料库驱动范式]]，1996 年提出[[扩展意义单位]]，并主持 COBUILD 词典项目。',
  br: 'br-corpus', dm: 'dm-structure', dm2: 'dm-meaning',
});
S('sc-biber', '比伯', {
  a: ['Douglas Biber', 'Biber'],
  y: 1952, p: '1952-',
  s: '多维度分析的提出者。',
  b: '美国语言学家。1988 年用因子分析提出[[多维度分析]]，1999 年《朗文英语口语与书面语语法》用该方法描写语域变异。',
  br: 'br-corpus', dm: 'dm-structure',
});
S('sc-turing', '图灵', {
  a: ['Alan Turing', 'Turing'],
  y: 1912, p: '1912-1954',
  s: '计算机科学与人工智能的奠基者。',
  b: '英国数学家。1950 年提出图灵测试，为[[计算语言学]]与机器智能研究提供了最初的判据。',
  br: 'br-computational', dm: 'dm-computation',
});
S('sc-shannon', '香农', {
  a: ['Claude Shannon', 'Shannon'],
  y: 1916, p: '1916-2001',
  s: '信息论与统计语言模型的奠基者。',
  b: '美国数学家。1948 年《通信的数学理论》创立信息论，并提出[[统计语言模型]]的 n-gram 思想。',
  br: 'br-computational', dm: 'dm-computation',
});
