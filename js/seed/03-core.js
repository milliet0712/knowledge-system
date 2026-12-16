// 总论与语言学思想史：语言的定义特征、索绪尔、结构主义诸学派、生成与功能两大理论。
// 思想史线索参考刘润清《西方语言学流派》与胡壮麟《语言学教程》末章。
import { T, S, C, W, R } from './kit.js';

// ───────── 语言的定义特征（Hockett 1960）─────────
C('cp-arbitrariness', '任意性', {
  a: ['arbitrariness'],
  y: 1916, p: '1916',
  s: '符号与所指之间没有天然联系，"狗"叫 dog 只是约定俗成。',
  b: '[[索绪尔]]语言符号的第一原则。任意性不等于随意：符号一旦进入系统就受社会约束。\n\n[[象似性]]研究正是对任意性的修正——很多语言形式其实有动因。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism',
});
C('cp-duality', '二重性', {
  a: ['duality', '双重分节'],
  y: 1960, p: '1960',
  s: '语言有两层结构：无意义的音位组成有意义的语素，再组成句子。',
  b: '[[霍凯特]]1960 年提出的设计特征之一。二重性使人类语言可以用有限手段生成无限表达，是[[能产性]]的基础。',
  br: 'br-theoretical', by: 'sc-hockett', dm: 'dm-nature',
});
C('cp-discreteness', '离散性', {
  a: ['discreteness'],
  y: 1960, p: '1960',
  s: '语言单位彼此界限分明，可以切分与替换。',
  b: '[[霍凯特]]设计特征之一。离散性使[[音位]]与[[语素]]成为可计数的单位，也让[[直接成分分析]]成为可能。',
  br: 'br-theoretical', by: 'sc-hockett', dm: 'dm-nature',
});
C('cp-displacement', '移位性', {
  a: ['displacement'],
  y: 1960, p: '1960',
  s: '可以谈论不在眼前、不在此时的事物，甚至谈论不存在的东西。',
  b: '[[霍凯特]]设计特征之一。移位性是人类语言区别于动物交际系统的关键，也是[[语言与思维]]关系讨论的起点。',
  br: 'br-theoretical', by: 'sc-hockett', dm: 'dm-nature',
});
C('cp-productivity', '能产性', {
  a: ['productivity', '生成性'],
  y: 1960, p: '1960',
  s: '用有限规则造出无限多的新句子，且能被别人理解。',
  b: '[[霍凯特]]设计特征之一。[[转换生成语法]]的"生成"正是对这一特征的刻画。',
  br: 'br-theoretical', by: 'sc-hockett', dm: 'dm-nature',
});
C('cp-cultural', '文化传递性', {
  a: ['cultural transmission'],
  y: 1960, p: '1960',
  s: '语言不是靠基因遗传，而是靠社会文化代际传递。',
  b: '[[霍凯特]]设计特征之一。它解释了为什么语言会[[语言演变]]、为什么方言会分化。',
  br: 'br-theoretical', by: 'sc-hockett', dm: 'dm-nature',
});

// ───────── 索绪尔的核心概念 ─────────
C('cp-signifier', '能指与所指', {
  a: ['signifier and signified'],
  y: 1916, p: '1916',
  s: '语言符号由声音形象（能指）与概念（所指）两面构成，两面不可分离。',
  b: '[[索绪尔]]提出。符号不是"词与物"的关系，而是"声音形象与概念"的关系——这使语言学摆脱了命名论的陷阱。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism',
});
C('cp-langue', '语言与言语', {
  a: ['langue and parole'],
  y: 1916, p: '1916',
  s: '语言（langue）是社会共享的符号系统，言语（parole）是个人说话的行为与产物。',
  b: '[[索绪尔]]区分二者，主张语言学研究前者。这一区分后来被[[乔姆斯基]]改写为[[语言能力与语言运用]]。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism', dm: 'dm-nature',
});
C('cp-synchronic', '共时与历时', {
  a: ['synchronic and diachronic'],
  y: 1916, p: '1916',
  s: '共时研究语言在某一时刻的系统状态，历时研究语言在时间中的变化。',
  b: '[[索绪尔]]主张共时优先：系统中的关系才是价值的来源。[[历史语言学]]则坚持历时的合法性，两者的张力贯穿 20 世纪。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism',
});
C('cp-syntagm', '组合关系与聚合关系', {
  a: ['syntagmatic and paradigmatic relations'],
  y: 1916, p: '1916',
  s: '组合关系是语言单位在话语中前后相接的关系，聚合关系是同一位置上可替换单位之间的关系。',
  b: '[[索绪尔]]提出，后来被[[雅各布森]]概括为"选择与组合"。这两条轴至今是语言描写的基本框架：[[语料库语言学]]的[[搭配]]与[[类联接]]正是它们的操作化。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism', dm: 'dm-structure',
});

// ───────── 原有概念（扩写）─────────
C('cp-situation', '情景语境', {
  a: ['context of situation'],
  y: 1923, p: '1923',
  s: '语言使用时所处的具体社会情境。',
  b: '[[马林诺夫斯基]]提出。指话语发生的具体场合、参与者与活动，是意义得以确定的外部条件。[[弗思]]把它引入语言学，[[韩礼德]]进一步分解为[[语场]]、[[语旨]]、[[语式]]。',
  br: 'br-pragmatics', by: 'sc-malinowski', sc: 'sm-london', dm: 'dm-context',
});
C('cp-register', '语域', {
  a: ['register'],
  y: 1964, p: '1964',
  s: '与特定情景类型相联系的语言变体。',
  b: '[[韩礼德]]提出。[[语场]]、[[语旨]]、[[语式]]三者的组合构成一个语域，同一语言系统在不同语域下激活不同的语法选择。\n\n语域是连接"社会语境"与"语法形式"的中间层，[[文体学]]与[[社会语言学]]都借用这一概念。',
  br: 'br-pragmatics', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-context',
});
C('cp-field', '语场', {
  a: ['field'],
  y: 1964, p: '1964',
  s: '话语所涉及的社会活动内容。',
  b: '[[语域理论]]三变量之一，回答"发生什么事"。对应[[元功能]]中的概念功能。',
  br: 'br-pragmatics', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-context',
});
C('cp-tenor', '语旨', {
  a: ['tenor'],
  y: 1964, p: '1964',
  s: '交际参与者之间的关系与角色。',
  b: '[[语域理论]]三变量之一，回答"谁对谁说"。对应[[元功能]]中的人际功能，与[[礼貌理论]]的[[面子]]概念直接相关。',
  br: 'br-pragmatics', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-context',
});
C('cp-mode', '语式', {
  a: ['mode'],
  y: 1964, p: '1964',
  s: '交际的渠道与修辞方式。',
  b: '[[语域理论]]三变量之一，回答"用什么渠道说"（口语／书面、即时／延时）。对应[[元功能]]中的语篇功能。',
  br: 'br-pragmatics', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-context',
});
C('cp-metafunction', '元功能', {
  a: ['metafunction'],
  y: 1967, p: '1967-68',
  s: '语言同时实现的三种功能：概念、人际、语篇。',
  b: '[[韩礼德]]提出。概念功能建构经验世界，人际功能建立并维持社会关系，语篇功能把前两者组织成连贯话语。\n\n三种功能分别对应[[语场]]、[[语旨]]、[[语式]]，是[[系统功能语法]]的骨架。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-function',
});
C('cp-system', '系统', {
  a: ['system'],
  y: 1961, p: '1961',
  s: '语法描写的单位：一组相互排斥的选项。',
  b: '[[韩礼德]]提出。[[系统功能语法]]把语法描写为系统网络，描写"有哪些选择"而不是"有哪些规则"。\n\n这一思路与[[语料库语言学]]的概率描写可以对话：系统是选择，频率是选择倾向。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-structure',
});
C('cp-deep', '深层结构', {
  a: ['deep structure'],
  y: 1965, p: '1965',
  s: '句子的语义与语法关系结构。',
  b: '[[乔姆斯基]]提出。[[转换生成语法]]早期假定句子有两个结构层次，深层结构决定语义解释，转换规则把它映射为[[表层结构]]。最简方案后这一层级设定被放弃。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-surface', '表层结构', {
  a: ['surface structure'],
  y: 1965, p: '1965',
  s: '句子实际呈现的语音形式结构。',
  b: '[[乔姆斯基]]提出。与[[深层结构]]相对，是转换规则作用后输出的结构层次。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-ug', '普遍语法', {
  a: ['UG', 'Universal Grammar'],
  y: 1965, p: '1965—',
  s: '人类先天具有的语言结构原则系统。',
  b: '[[乔姆斯基]]提出。认为儿童凭借[[普遍语法]]和有限输入就能习得语言，这是[[转换生成语法]]在[[第一语言习得]]问题上的核心解释。\n\n第二语言习得中的"可及性之争"就是问：成人学外语时这套原则还在不在。',
  br: 'br-acquisition', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-acquisition',
});
C('cp-competence', '语言能力与语言运用', {
  a: ['competence and performance'],
  y: 1965, p: '1965',
  s: '语言能力是说话人内在的语言知识，语言运用是实际说出话语的行为。',
  b: '[[乔姆斯基]]对[[语言与言语]]的改写。主张语法研究的是能力，因此[[内省法]]的语法性判断才是证据，[[语料库方法]]只反映运用。\n\n[[海姆斯]]的[[交际能力]]是对这一区分的社会化修正。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-nature',
});

// ───────── 理论：索绪尔与结构主义 ─────────
T('th-saussure', '索绪尔语言学', {
  a: ['Saussurean linguistics', '结构主义语言学理论'],
  y: 1916, p: '1916—',
  s: '语言是由关系构成的符号系统，价值来自系统内部的对立。',
  b: '[[索绪尔]]1916 年《普通语言学教程》确立。核心主张：语言是符号系统，符号由[[能指与所指]]构成，具有[[任意性]]；研究应区分[[语言与言语]]、[[共时与历时]]；单位价值由[[组合关系与聚合关系]]决定。\n\n它奠定了[[结构主义]]，也把语言学从历史比较的附庸地位中解放出来。[[转换生成语法]]与[[认知语言学]]都在批判或改造它的前提下前进。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism', dm: 'dm-nature', dm2: 'dm-structure',
  cn: ['cp-signifier', 'cp-langue', 'cp-synchronic', 'cp-syntagm', 'cp-arbitrariness'],
  wk: 'wk-cours',
});
T('th-glossematics', '语符学', {
  a: ['Glossematics'],
  y: 1943, p: '1943—',
  s: '语言是形式（关系）的系统，语音与意义都只是"实体"层面的表现。',
  b: '[[叶尔姆斯列夫]]1943 年《语言理论绪论》提出。主张语言学应像逻辑学一样建立纯粹形式系统，表达层与内容层各自有形式与实体。\n\n它是[[结构主义]]最抽象的一翼，后来的[[形式语义学]]与[[生成语法]]都受其"形式优先"思路影响。',
  br: 'br-theoretical', by: 'sc-hjelmslev', sc: 'sm-copenhagen', dm: 'dm-structure', wk: 'wk-prolegomena',
});
T('th-distributionalism', '分布主义', {
  a: ['Distributionalism', '美国描写语言学方法'],
  y: 1933, p: '1933—',
  s: '用分布与替换方法描写语言单位，不依赖意义。',
  b: '[[布龙菲尔德]]1933 年《语言论》确立框架，[[哈里斯]]把方法系统化。核心操作是[[分布分析]]与[[直接成分分析]]：单位由它能出现的位置定义，而不是由意义定义。\n\n[[乔姆斯基]]批判它"只描写不解释"，但[[语料库语言学]]的频率与搭配分析在方法上与它一脉相承。',
  br: 'br-theoretical', by: 'sc-bloomfield', sc: 'sm-american', dm: 'dm-structure',
  mt: ['mt-distribution', 'mt-substitution'], wk: 'wk-language-bloomfield',
});
T('th-sapir-whorf', '萨丕尔—沃尔夫假说', {
  a: ['Sapir-Whorf hypothesis', '语言相对论'],
  y: 1929, p: '1929—',
  s: '语言的结构会影响甚至决定说话人的思维与世界观。',
  b: '[[萨丕尔]]1929 年提出语言影响思维的设想，[[沃尔夫]]以霍皮语研究加以发挥。强版本（语言决定论）已被证伪，弱版本（语言影响认知倾向）在颜色词、空间认知、语法性等实验中仍有支持。\n\n它把[[语言与思维]]的关系变成可实证的问题，是[[人类语言学]]与[[认知语言学]]共同关注的议题。',
  br: 'br-anthro', by: ['sc-sapir', 'sc-whorf'], dm: 'dm-mind', cn: 'cp-relativity',
});
C('cp-relativity', '语言相对论', {
  a: ['linguistic relativity'],
  y: 1929, p: '1929—',
  s: '不同语言的结构会塑造说话人感知与思维的倾向。',
  b: '[[萨丕尔—沃尔夫假说]]的弱版本。强版本（语言决定思维）已被证伪，弱版本在颜色词、空间参照、语法性等实验中获得部分支持。\n\n与[[语言与思维]]问题直接相关，是[[人类语言学]]与[[认知语言学]]共同的研究议题。',
  br: 'br-anthro', by: 'sc-whorf', dm: 'dm-mind',
});
C('cp-iconicity', '象似性', {
  a: ['iconicity'],
  y: 1985, p: '1980s—',
  s: '语言形式与其所指之间存在可解释的相似或理据关系。',
  b: '对[[任意性]]的修正。[[皮尔士]]的符号三分（象似、指示、象征）是理论来源；[[海曼]]、[[莱考夫]]等用大量跨语言证据论证句法象似性。\n\n[[认知语言学]]把象似性当作核心论据：形式与意义之间有动因，不是纯约定。',
  br: 'br-cognitive', dm: 'dm-nature',
});
C('cp-language-thought', '语言与思维', {
  a: ['language and thought'],
  y: 1929, p: '1920s—',
  s: '语言是思维的载体、工具，还是塑造者？',
  b: '三条主要立场：语言决定思维（[[萨丕尔—沃尔夫假说]]强版本）、语言影响思维倾向（弱版本）、语言只是思维的载体与工具（[[维果茨基]]的社会文化论、[[皮亚杰]]的认知发展论）。\n\n这是[[语言本质]]问题在认知层面的延伸，也是[[心理语言学]]与[[认知语言学]]的交叉地带。',
  br: 'br-psycholing', dm: 'dm-mind',
});
S('sc-hockett', '霍凯特', {
  a: ['Charles F. Hockett', 'Hockett'],
  y: 1916, p: '1916-2000',
  s: '提出语言的定义特征清单。',
  b: '美国语言学家，[[布龙菲尔德]]的学生。1960 年提出语言的若干设计特征：[[任意性]]、[[二重性]]、[[离散性]]、[[移位性]]、[[能产性]]、[[文化传递性]]等，成为讨论"人类语言区别于动物交际"的标准参照。',
  br: 'br-theoretical', sc: 'sm-american', dm: 'dm-nature',
});
T('th-situation', '情景语境理论', {
  a: ['Context of Situation', '马林诺夫斯基语境观'],
  y: 1923, p: '1923—',
  s: '语言的意义离不开使用场景，原始语言尤其如此。',
  b: '[[马林诺夫斯基]]基于人类学[[田野调查]]提出。他发现特罗布里恩群岛居民的话若脱离当时的情境就无法理解，因此主张意义必须结合[[情景语境]]来考察。\n\n这是语境进入语言学的起点，[[弗思]]的[[语境理论]]和[[韩礼德]]的[[语域理论]]都在此基础上推进。',
  br: 'br-anthro', by: 'sc-malinowski', dm: 'dm-context', cn: 'cp-situation', wk: 'wk-meaning',
});
T('th-context', '语境理论', {
  a: ['弗思语境观', 'Firthian context theory'],
  y: 1935, p: '1935—',
  s: '意义即功能：一个形式的意义就是它在具体语境中的作用。',
  b: '[[弗思]]提出的意义理论。意义不能只在语言系统内部确定，必须放到[[情景语境]]中考察；一个语言形式的意义就是它在语境中所起的作用。\n\n[[马林诺夫斯基]]在特罗布里恩群岛的[[田野调查]]中提出[[情景语境]]，[[弗思]]把这个人类学概念引入语言学，1935 年《语义学的技术》给出系统表述，后收入 [[语言学论文集]]。\n\n谱系链：[[情景语境理论]] → 语境理论 → [[语域理论]] → [[系统功能语法]]。',
  br: 'br-pragmatics', by: 'sc-firth', sc: 'sm-london', dm: 'dm-context', up: 'th-situation', cn: 'cp-situation',
  mt: 'mt-fieldwork', wk: 'wk-papers',
});
T('th-register', '语域理论', {
  a: ['Register Theory'],
  y: 1964, p: '1964—',
  s: '语境可用语场、语旨、语式三个变量描写，语域是意义潜势的变体。',
  b: '[[韩礼德]]在[[弗思]][[语境理论]]基础上提出。用三个变量描写语境类型如何决定语言选择：[[语场]]（发生什么事）、[[语旨]]（谁对谁说）、[[语式]]（用什么渠道说）。三者的组合就是一个[[语域]]。\n\n三个变量分别对应[[元功能]]中的概念功能、人际功能、语篇功能，因此语域描写是连接"社会语境"与"语法形式"的中间层。',
  br: 'br-pragmatics', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-context', dm2: 'dm-function',
  up: 'th-context', ct: ['cp-field', 'cp-tenor', 'cp-mode'], cn: 'cp-register', mt: ['mt-functional', 'mt-corpus'], wk: 'wk-ifg',
});
T('th-sfg', '系统功能语法', {
  a: ['SFG', '系统功能语言学', 'Systemic Functional Grammar'],
  y: 1961, p: '1961—',
  s: '语言是社会符号系统，语法是意义潜势的系统网络。',
  b: '由[[韩礼德]]建立。它把语言看作社会符号系统：语法不是形式规则的集合，而是意义潜势的[[系统]]网络，使用者在其中做选择。\n\n语言同时实现三种[[元功能]]：概念功能、人际功能、语篇功能。语言的使用受语境约束，语境通过[[语域理论]]进入语法描写。\n\n理论来源是[[弗思]]的[[语境理论]]，并明确批判[[转换生成语法]]把语言从社会语境中抽离。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-function', dm2: 'dm-structure',
  up: 'th-context', ct: 'th-register', cn: ['cp-metafunction', 'cp-system', 'cp-register'],
  mt: ['mt-corpus', 'mt-functional'], wk: 'wk-ifg', rv: 'th-tg', cr: 'th-tg',
});
T('th-tg', '转换生成语法', {
  a: ['TG', '生成语法', 'Transformational-Generative Grammar'],
  y: 1957, p: '1957—',
  s: '语言是自治的形式系统，语法是一套能生成无限句子的规则装置。',
  b: '以[[乔姆斯基]]为代表的形式主义语法理论。核心主张：[[语言能力与语言运用]]不同，语法研究的是前者；语法是形式化的规则系统，用有限规则生成无限句子。\n\n1957 年 [[句法结构]] 出版标志理论诞生，1965 年《句法理论面面观》确立[[深层结构]]与[[表层结构]]的二分，1980 年代转向[[管辖与约束理论]]，1990 年代后进入[[最简方案]]。\n\n主要证据来自[[内省法]]，对[[语料库方法]]持保留态度。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-nature', dm2: 'dm-structure',
  cn: ['cp-deep', 'cp-surface', 'cp-ug'], mt: 'mt-introspection',
  wk: ['wk-syntactic', 'wk-aspects', 'wk-gb', 'wk-mp'],
});

// ───────── 学者 ─────────
S('sc-saussure', '索绪尔', {
  a: ['Ferdinand de Saussure', 'Saussure'],
  y: 1857, p: '1857-1913',
  s: '现代语言学之父，结构主义的奠基者。',
  b: '瑞士语言学家。1916 年《普通语言学教程》（由学生整理讲稿出版）提出[[语言与言语]]、[[共时与历时]]、[[能指与所指]]、[[任意性]]、[[组合关系与聚合关系]]等概念，奠定[[结构主义]]。\n\n他的符号学思想还影响了人类学、文学理论与哲学。',
  br: 'br-theoretical', sc: 'sm-structuralism', dm: 'dm-nature', dm2: 'dm-structure',
  cr: 'sc-brugmann',
});
S('sc-humboldt', '洪堡特', {
  a: ['Wilhelm von Humboldt', 'Humboldt'],
  y: 1767, p: '1767-1835',
  s: '提出语言类型三分与"语言世界观"，是语言哲学与类型学的先驱。',
  b: '德国语言学家、哲学家。主张语言不是成品而是活动（energeia），每种语言都体现一种独特的世界观。\n\n他按形态把语言分为[[孤立语]]、[[黏着语]]、[[屈折语]]，这一分类至今是[[语言类型学]]的起点。',
  br: 'br-philosophy', dm: 'dm-universals', ig: ['sc-saussure', 'sc-chomsky'],
});
S('sc-bopp', '博普', {
  a: ['Franz Bopp', 'Bopp'],
  y: 1791, p: '1791-1867',
  s: '历史比较语言学的开创者。',
  b: '德国语言学家，1816 年《论梵语动词变位系统》通过梵语与希腊语、拉丁语的比较证明其亲属关系，标志[[历史比较语言学]]诞生。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
});
S('sc-rask', '拉斯克', {
  a: ['Rasmus Rask', 'Rask'],
  y: 1787, p: '1787-1832',
  s: '发现日耳曼语与希腊语、拉丁语的规则对应。',
  b: '丹麦语言学家，1818 年提出日耳曼语辅音与希腊语、拉丁语的对应规律，即后来[[格里姆定律]]的雏形。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
});
S('sc-grimm', '格里姆', {
  a: ['Jacob Grimm', 'Grimm'],
  y: 1785, p: '1785-1863',
  s: '提出格里姆定律，确立日耳曼语辅音变化的规律性。',
  b: '德国语言学家（格林童话收集者之兄）。1822 年系统表述[[格里姆定律]]，证明语音变化不是杂乱无章而是有规律可循。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
});
S('sc-verner', '维尔纳', {
  a: ['Karl Verner', 'Verner'],
  y: 1847, p: '1847-1896',
  s: '提出维尔纳定律，解释格里姆定律的例外。',
  b: '丹麦语言学家。1875 年发现例外取决于原始印欧语的重音位置，[[维尔纳定律]]是"语音变化有规律"的经典例证。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
});
S('sc-schleicher', '施莱歇尔', {
  a: ['August Schleicher', 'Schleicher'],
  y: 1821, p: '1821-1868',
  s: '提出语言谱系树模型，并尝试重建原始印欧语。',
  b: '德国语言学家。1853 年用[[谱系树]]模型描述印欧语系的分化，1861 年出版《印欧语比较语法纲要》，首次以星号形式重建原始语形式。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
});
S('sc-osthoff', '奥斯托霍夫', {
  a: ['Hermann Osthoff', 'Osthoff'],
  y: 1847, p: '1847-1909',
  s: '新语法学派代表人物。',
  b: '德国语言学家。1878 年与[[布鲁格曼]]合写宣言性论文，主张语音变化规律无例外，[[类推]]与借用是例外的原因。',
  br: 'br-historical', sc: 'sm-neogrammarian', dm: 'dm-change',
});
S('sc-brugmann', '布鲁格曼', {
  a: ['Karl Brugmann', 'Brugmann'],
  y: 1849, p: '1849-1919',
  s: '新语法学派代表人物，主编《形态学研究》。',
  b: '德国语言学家。与[[奥斯托霍夫]]共同确立[[新语法学派]]的纲领，把[[历史比较语言学]]推向以规律为中心的研究。',
  br: 'br-historical', sc: 'sm-neogrammarian', dm: 'dm-change',
});
S('sc-boas', '博厄斯', {
  a: ['Franz Boas', 'Boas'],
  y: 1858, p: '1858-1942',
  s: '美国人类语言学的开创者。',
  b: '美国人类学家。1911 年主编《美洲印第安语言手册》，强调每种语言都应按自身的结构来描写，直接催生[[美国结构主义]]。\n\n[[萨丕尔]]与[[沃尔夫]]都是他的学生。',
  br: 'br-anthro', sc: 'sm-american', dm: 'dm-society', ig: ['sc-sapir', 'sc-bloomfield'],
});
S('sc-sapir', '萨丕尔', {
  a: ['Edward Sapir', 'Sapir'],
  y: 1884, p: '1884-1939',
  s: '人类语言学家，提出语言影响思维的设想。',
  b: '美国语言学家，1921 年《语言论》从心智与文化角度研究语言。他提出语言影响思维的观点，后由学生[[沃尔夫]]发挥为[[萨丕尔—沃尔夫假说]]。',
  br: 'br-anthro', sc: 'sm-american', dm: 'dm-mind', ig: 'sc-whorf',
});
S('sc-whorf', '沃尔夫', {
  a: ['Benjamin Lee Whorf', 'Whorf'],
  y: 1897, p: '1897-1941',
  s: '以霍皮语研究论证语言相对论。',
  b: '美国语言学家，[[萨丕尔]]的学生。通过霍皮语的时间与空间表达，提出语言结构影响思维习惯，成为[[萨丕尔—沃尔夫假说]]的命名来源。',
  br: 'br-anthro', dm: 'dm-mind',
});
S('sc-bloomfield', '布龙菲尔德', {
  a: ['Leonard Bloomfield', 'Bloomfield'],
  y: 1887, p: '1887-1949',
  s: '美国结构主义的代表，用行为主义框架建立描写语言学。',
  b: '美国语言学家，1933 年《语言论》是[[美国结构主义]]的圣经。他主张用[[分布分析]]与[[直接成分分析]]取代意义标准，用刺激—反应框架解释语言行为。',
  br: 'br-theoretical', sc: 'sm-american', dm: 'dm-structure', ig: 'sc-harris',
});
S('sc-harris', '哈里斯', {
  a: ['Zellig Harris', 'Harris'],
  y: 1909, p: '1909-1992',
  s: '把分布方法推到极致，也是乔姆斯基的老师。',
  b: '美国语言学家。1951 年《结构语言学的方法》系统化[[分布分析]]，1952 年提出"话语分析"术语；1957 年提出转换分析，直接启发了[[转换生成语法]]。',
  br: 'br-theoretical', sc: 'sm-american', dm: 'dm-structure', ig: 'sc-chomsky',
});
S('sc-hjelmslev', '叶尔姆斯列夫', {
  a: ['Louis Hjelmslev', 'Hjelmslev'],
  y: 1899, p: '1899-1965',
  s: '哥本哈根学派代表，语符学的创立者。',
  b: '丹麦语言学家。1943 年《语言理论绪论》提出[[语符学]]，把语言系统抽象为表达层与内容层的形式关系网络。',
  br: 'br-theoretical', sc: 'sm-copenhagen', dm: 'dm-structure',
});
S('sc-trubetzkoy', '特鲁别茨柯依', {
  a: ['Nikolai Trubetzkoy', 'Trubetzkoy'],
  y: 1890, p: '1890-1938',
  s: '布拉格学派核心，音位学的奠基者。',
  b: '俄裔语言学家。1939 年《音位学原理》确立[[音系学]]的学科框架，系统论述[[音位]]、音位对立、[[区别特征]]与[[标记性]]。',
  br: 'br-phonology', sc: 'sm-prague', dm: 'dm-sound',
});
S('sc-jakobson', '雅各布森', {
  a: ['Roman Jakobson', 'Jakobson'],
  y: 1896, p: '1896-1982',
  s: '布拉格学派核心，提出区别特征与语言六功能模型。',
  b: '俄裔美国语言学家。1938 年提出[[区别特征]]的雏形，1960 年提出语言六功能模型（所指、表情、意动、寒暄、元语言、诗学）。\n\n他在[[结构主义]]、[[诗学]]与[[儿童语言]]研究之间搭建了桥梁。',
  br: 'br-phonology', sc: 'sm-prague', dm: 'dm-function', dm2: 'dm-sound',
});
S('sc-mathesius', '马泰休斯', {
  a: ['Vilém Mathesius', 'Mathesius'],
  y: 1882, p: '1882-1945',
  s: '布拉格学派创始人，提出功能句子观。',
  b: '捷克语言学家，1926 年参与创立布拉格语言学会。提出[[主位与述位]]的功能句子观，区分句子功能与句子形式，是[[语篇语言学]]的源头之一。',
  br: 'br-textling', sc: 'sm-prague', dm: 'dm-structure',
});
S('sc-dionysius', '狄奥尼修斯', {
  a: ['Dionysius Thrax', '色雷斯人狄奥尼修斯'],
  y: -170, p: '约公元前170-前90',
  s: '《语法术》作者，奠定西方传统语法的词类体系。',
  b: '古希腊语法学家。其《语法术》把词分为八类（名词、动词、分词、冠词、代词、介词、副词、连词），这一框架经拉丁语法传入欧洲，成为[[传统语法]]的基础。',
  br: 'br-syntax', sc: 'sm-traditional',
});
S('sc-priscian', '普里西安', {
  a: ['Priscian', 'Priscianus'],
  y: 500, p: '约500-570',
  s: '《语法原理》作者，拉丁语传统语法的集大成者。',
  b: '古罗马语法学家。18 卷《语法原理》系统描写拉丁语语法，是中世纪与文艺复兴欧洲语法教育的主要依据。',
  br: 'br-syntax', sc: 'sm-traditional',
});
S('sc-panini', '波你尼', {
  a: ['Pāṇini', '潘尼尼'],
  y: -400, p: '约公元前4世纪',
  s: '《八章书》作者，古代印度语法的巅峰。',
  b: '古印度语法学家。《八章书》用约四千条极简规则生成梵语的全部形式，包含元语言、规则排序与递归技术，被现代语言学家视为形式语法与生成语法的先声。',
  br: 'br-syntax', sc: 'sm-traditional', ig: 'sc-chomsky',
});
S('sc-ma', '马建忠', {
  a: ['马建忠'],
  y: 1845, p: '1845-1900',
  s: '《马氏文通》作者，中国现代语法学的开端。',
  b: '清末学者。1898 年《马氏文通》首次用西方[[传统语法]]框架系统描写汉语语法，提出"字类"与"句读"分析，开启中国现代语言学。',
  br: 'br-syntax', sc: 'sm-traditional',
});
S('sc-chomsky', '乔姆斯基', {
  a: ['Noam Chomsky', 'N. Chomsky'],
  y: 1928, p: '1928-',
  s: '转换生成语法的创立者，形式主义阵营的核心人物。',
  b: '美国语言学家，1957 年出版 [[句法结构]]，掀起语言学革命。主张语言是自治的形式系统，人类具有先天的[[普遍语法]]。\n\n长期对[[语料库方法]]持批评态度，强调[[内省法]]与语法性判断才是主要证据。其理论先后经历标准理论、[[管辖与约束理论]]与[[最简方案]]几个阶段。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-nature', dm2: 'dm-acquisition',
});
S('sc-halliday', '韩礼德', {
  a: ['M. A. K. Halliday', 'Halliday'],
  y: 1925, p: '1925-2018',
  s: '系统功能语法的建立者，功能主义阵营的核心人物。',
  b: '英国语言学家，[[弗思]]的学生。1961 年《语法理论范畴》建立系统语法，1967–68 年《及物性与主位札记》确立[[元功能]]框架，1985 年出版 [[功能语法导论]]。\n\n提出[[语域理论]]，把[[弗思]]的[[语境理论]]系统化为[[语场]]、[[语旨]]、[[语式]]三分。后期关注[[语法隐喻]]与教育语言学。',
  br: 'br-syntax', sc: 'sm-functionalism', dm: 'dm-function', dm2: 'dm-society',
});
S('sc-firth', '弗思', {
  a: ['J. R. Firth', 'Firth'],
  y: 1890, p: '1890-1960',
  s: '伦敦学派创始人，提出意义即功能的语境理论。',
  b: '英国语言学家，[[伦敦学派]]的奠基者。把[[马林诺夫斯基]]的[[情景语境]]引入语言学，主张意义即功能、语言是行为方式，并提出[[韵律分析]]。\n\n代表作 [[语言学论文集]]（1957）。对[[语用学]]和[[社会语言学]]都有影响。',
  br: 'br-pragmatics', sc: 'sm-london', dm: 'dm-context', ig: 'sc-halliday',
});
S('sc-malinowski', '马林诺夫斯基', {
  a: ['Bronisław Malinowski', 'Malinowski'],
  y: 1884, p: '1884-1942',
  s: '人类学家，情景语境概念的提出者。',
  b: '波兰裔英国人类学家，在特罗布里恩群岛做[[田野调查]]，1923 年发表 [[原始语言中的意义问题]]，提出[[情景语境]]。\n\n他的工作是人类学与语言学交汇的起点，[[弗思]]的[[语境理论]]直接受其影响。',
  br: 'br-anthro', dm: 'dm-context', ig: 'sc-firth',
});

// ───────── 经典著作 ─────────
W('wk-cours', '普通语言学教程', {
  a: ['Cours de linguistique générale'],
  y: 1916, p: '1916',
  s: '索绪尔讲稿整理而成，结构主义的奠基文本。',
  b: '[[索绪尔]]著（由巴利与薛施霭整理出版）。提出[[语言与言语]]、[[共时与历时]]、[[能指与所指]]、[[组合关系与聚合关系]]等核心概念。',
  br: 'br-theoretical', by: 'sc-saussure', sc: 'sm-structuralism',
});
W('wk-language-bloomfield', '语言论（布龙菲尔德）', {
  a: ['Language (Bloomfield)'],
  y: 1933, p: '1933',
  s: '美国结构主义的方法论经典。',
  b: '[[布龙菲尔德]]著。确立[[分布主义]]的行为主义框架，是[[美国结构主义]]的代表作。',
  br: 'br-theoretical', by: 'sc-bloomfield', sc: 'sm-american',
});
W('wk-language-sapir', '语言论（萨丕尔）', {
  a: ['Language (Sapir)'],
  y: 1921, p: '1921',
  s: '从心智与文化角度研究语言的经典。',
  b: '[[萨丕尔]]著。论述语言与文化、思维的关系，是[[萨丕尔—沃尔夫假说]]的思想来源。',
  br: 'br-anthro', by: 'sc-sapir', sc: 'sm-american',
});
W('wk-prolegomena', '语言理论绪论', {
  a: ['Omkring Sprogteoriens Grundlæggelse', 'Prolegomena to a Theory of Language'],
  y: 1943, p: '1943',
  s: '语符学的系统表述。',
  b: '[[叶尔姆斯列夫]]著。提出表达层／内容层、形式／实体的区分，确立[[语符学]]。',
  br: 'br-theoretical', by: 'sc-hjelmslev', sc: 'sm-copenhagen',
});
W('wk-mashiwen', '马氏文通', {
  a: [],
  y: 1898, p: '1898',
  s: '中国第一部系统的汉语语法著作。',
  b: '[[马建忠]]著。仿照拉丁语法框架描写文言语法，开启中国现代语法学。',
  br: 'br-syntax', by: 'sc-ma', sc: 'sm-traditional',
});
W('wk-papers', '语言学论文集', {
  a: ['Papers in Linguistics 1934-1951'],
  y: 1957, p: '1957',
  s: '弗思语境理论的文集。',
  b: '[[弗思]]著，收录其 1934–1951 年论文，系统阐述意义即功能与[[情景语境]]的分析层次。',
  br: 'br-pragmatics', by: 'sc-firth', sc: 'sm-london',
});
W('wk-meaning', '原始语言中的意义问题', {
  a: ['The Problem of Meaning in Primitive Languages'],
  y: 1923, p: '1923',
  s: '情景语境概念的出处。',
  b: '[[马林诺夫斯基]]著。基于特罗布里恩群岛[[田野调查]]，提出[[情景语境]]，是[[情景语境理论]]的奠基文献。',
  br: 'br-anthro', by: 'sc-malinowski',
});
W('wk-ifg', '功能语法导论', {
  a: ['An Introduction to Functional Grammar', 'IFG'],
  y: 1985, p: '1985',
  s: '系统功能语法的标准参考书。',
  b: '[[韩礼德]]著。系统陈述[[系统功能语法]]的[[元功能]]、[[系统]]网络与[[语域理论]]，是理论成熟的标志。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism',
});
W('wk-syntactic', '句法结构', {
  a: ['Syntactic Structures'],
  y: 1957, p: '1957',
  s: '转换生成语法的奠基之作。',
  b: '[[乔姆斯基]]著。提出语法是生成装置，并用形式化方法论证转换规则的必要性，标志[[转换生成语法]]诞生。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism',
});
W('wk-aspects', '句法理论面面观', {
  a: ['Aspects of the Theory of Syntax'],
  y: 1965, p: '1965',
  s: '标准理论时期的核心文本。',
  b: '[[乔姆斯基]]著。确立[[深层结构]]与[[表层结构]]、[[语言能力与语言运用]]与[[普遍语法]]的框架。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism',
});
W('wk-gb', '管辖与约束理论讲座', {
  a: ['Lectures on Government and Binding'],
  y: 1981, p: '1981',
  s: '管辖与约束理论的系统表述。',
  b: '[[乔姆斯基]]著。提出原则与参数框架、约束原则、移位与语迹，标志生成语法进入[[管辖与约束理论]]阶段。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism',
});
W('wk-mp', '最简方案（1995）', {
  a: ['The Minimalist Program'],
  y: 1995, p: '1995',
  s: '生成语法最新阶段的纲领性著作。',
  b: '[[乔姆斯基]]著。把语法装置压缩到[[合并]]与移位两项操作，用界面条件与经济性原则约束推导。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism',
});
