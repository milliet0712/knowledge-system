// 《什么是语义学》（束定芳，2014）、《什么是语用学》（俞东明，2011）里的知识点。
import { C, T, R } from './kit.js';

// ═════════ 《什么是语义学》（束定芳，86 问） ═════════

C('cp-motivation', '词的理据', {
  a: ['motivation', '理据性'],
  y: 1900, p: '20世纪—',
  s: '词的音义或结构形式之所以如此的可解释依据；与[[任意性]]相对。',
  b: '分语音理据、形态理据、语义理据、词源理据四类。拟声词（cuckoo、喵）是语音理据，复合词（blackboard）是形态理据。\n\n[[象似性]]研究把理据问题从个别词提升到语言系统的普遍层面。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics', cn: 'cp-arbitrariness',
});
C('cp-open-closed-class', '开放类词汇与封闭类词汇', {
  a: ['open class', 'closed class', '开放类词', '封闭类词'],
  y: 1933, p: '1933—',
  s: '可以不断新造新成员的词类（名词、动词、形容词）与成员固定、难以增补的词类（介词、连词、冠词、代词）。',
  b: '开放类词承担概念内容，封闭类词承担语法关系与[[指示语]]功能。\n\n这个区分在[[语料库]]研究里被形式化为"词频分布的斜率差异"，也是判断语言亲缘与类型的重要指标。',
  br: 'br-semantics', dm: 'dm-structure', wk: 'wk-shenme-semantics',
});
C('cp-grammatical-meaning', '语法义', {
  a: ['grammatical meaning'],
  y: 1933, p: '1933—',
  s: '由[[语法范畴]]与语法形式承载的意义，如时体、性数格、语气。',
  b: '与词汇义相对：语法义是封闭的、系统的、强制性更强的。\n\n"他去了"与"他去"的意义差别不在词汇，而在"了"所承载的体貌语法义。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics',
});
C('cp-nominalization', '名词化', {
  a: ['nominalization'],
  y: 1960, p: '20世纪后期—',
  s: '把动词、形容词或小句转成名词性成分的过程与结果。',
  b: '英语 "the destruction of the city" 来自 "destroy the city"。\n\n[[韩礼德]]的[[语法隐喻]]理论认为名词化是书面语最典型的隐喻手段——把过程打包成事物，使信息密度大增、语气更客观。',
  br: 'br-semantics', dm: 'dm-structure', wk: 'wk-shenme-semantics', by: 'sc-halliday', cn: 'cp-grammatical-metaphor',
});
C('cp-verb-satellite-frame', '动词框架语言与卫星框架语言', {
  a: ['verb-framed language', 'satellite-framed language'],
  y: 1985, p: '1985—',
  s: '[[泰尔米]]的运动事件类型学：是把路径编码进动词，还是编码进动词之外的"卫星"成分。',
  b: '动词框架（西班牙语、法语、日语）："entró"（进入）本身含路径，方式常被省略或另用状语。卫星框架（英语、德语、汉语）："ran into"，动词只给方式，路径由 into / 进 承担。\n\n这是[[语言类型学]]里影响最大的语义—形态接口分类之一。',
  br: 'br-semantics', dm: 'dm-universals', wk: 'wk-shenme-semantics', by: 'sc-talmy',
});
C('cp-universal-quantifier', '全称量词', {
  a: ['universal quantifier', '∀'],
  y: 1879, p: '1879—',
  s: '形式语义学中表示"所有"的量词，记作 ∀；与[[存在量词]]相对。',
  b: '弗雷格在《概念文字》里引入。逻辑式 "∀x (P(x) → Q(x))" 读作"所有满足 P 的 x 都满足 Q"。\n\n自然语言的"所有""每""都"并不完全等同于 ∀——它们有辖域歧义（"每个学生都读了一本书"）。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-frege',
});
C('cp-existential-quantifier', '存在量词', {
  a: ['existential quantifier', '∃'],
  y: 1879, p: '1879—',
  s: '形式语义学中表示"存在至少一个"的量词，记作 ∃。',
  b: '"∃x P(x)" 读作"存在某个 x 使 P 成立"。自然语言里由"有""某个"承载。\n\n量词的辖域与[[预设]]是形式语义学处理自然语言的两个核心难题。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-frege',
});
C('cp-logical-operation', '逻辑运算', {
  a: ['logical operation', '逻辑联结词'],
  y: 1879, p: '1879—',
  s: '否定、合取、析取、蕴涵、等价等命题之间的运算，形式语义学用它组合[[命题]]。',
  b: '"不是"对应 ¬，"并且"对应 ∧，"或者"对应 ∨，"如果…就"对应 →。\n\n自然语言的"或者"可以是相容析取也可以是不相容析取，形式化时必须靠语境补足——这正是[[语用学]]与语义学的接口。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics',
});
C('cp-predicate', '谓词', {
  a: ['predicate'],
  y: 1879, p: '1879—',
  s: '逻辑与语义学中表示属性或关系的符号，把个体映射为真值。',
  b: '一元谓词表属性（P(x)："x 是学生"），多元谓词表关系（R(x,y)："x 爱 y"）。\n\n[[题元角色]]可以看作谓词对其论元提出的语义要求；[[配价]]则是同一要求的另一种表述。',
  br: 'br-semantics', dm: 'dm-meaning', wk: 'wk-shenme-semantics', cn: 'cp-theta-role',
});
C('cp-basic-level-category', '基本层次范畴', {
  a: ['basic-level category', '基本层级范畴'],
  y: 1976, p: '1976—',
  s: '[[原型范畴理论]]中位于"椅子"这一层级的范畴：内部成员最相似、与其他范畴区别最明显、最先被儿童习得。',
  b: '"椅"比"家具"具体、比"扶手椅"概括，是人日常认知与命名最自然的层级。\n\n[[罗施]]的实验证据：基本层次上范畴成员的属性共享度最高。[[莱考夫]]用它解释为什么语言里的基本词汇多集中在这一层。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-rosch',
});
C('cp-conceptualization', '概念化', {
  a: ['conceptualization'],
  y: 1987, p: '1987—',
  s: '[[兰盖克]]认知语法中，意义不是客观情景本身，而是说话人对情景的认知加工结果。',
  b: '同一情景可以概念化为不同意象："杯子里的水洒了"与"水从杯子里洒了"是同一事件的不同[[识解]]。\n\n它是[[认知语义学]]"意义即概念化"这一核心主张的落脚点。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-langacker',
});
C('cp-subjectivity', '主观性', {
  a: ['subjectivity'],
  y: 1990, p: '20世纪后期—',
  s: '说话人在话语中留下的自我印记：视角、情感、认识情态。',
  b: '语言手段：指示语（我/这里/现在）、情态词（也许/显然）、认识动词（我认为）、语序与焦点。\n\n[[兰盖克]]把主观性形式化为"观察者与被观察情景的相对位置"，是[[识解]]理论的重要维度。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-langacker',
});
C('cp-domain-cognitive', '域', {
  a: ['domain', '认知域'],
  y: 1987, p: '1987—',
  s: '[[认知语义学]]中意义所依赖的背景知识结构；一个词的意义要在某个域里才能刻画。',
  b: '"结婚"要靠"婚姻制度"这个域，"买"要靠"交易"这个域。域可以层层嵌套，"手指"依赖"手"这个域。\n\n[[框架语义学]]的"框架"、[[理想化认知模型]]的"模型"是同一思想的不同命名。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-langacker',
});
C('cp-windowing', '注意力的窗口化', {
  a: ['windowing of attention', '注意窗口'],
  y: 1996, p: '1996—',
  s: '[[泰尔米]]提出：语言把运动事件中的一部分置于注意焦点（窗口），其余部分被背景化。',
  b: '"我进了屋"只窗口化了路径的终点；"我穿过院子进了屋"则把路径中段也窗口化。\n\n它是[[识解]]理论中"详略度"维度的直接来源，也解释了同义句式的语篇功能差异。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics', by: 'sc-talmy', cn: 'cp-construal',
});
C('cp-encyclopedic-knowledge', '百科全书式知识', {
  a: ['encyclopedic knowledge', '百科语义观'],
  y: 1987, p: '1987—',
  s: '词义不限于词典式的必要充分特征，而是与该词相关的全部世界知识。',
  b: '"大象"的意义不止"有长鼻的厚皮动物"，还包括"动物园里很常见""怕老鼠"这类百科知识，它们同样参与隐喻与推理。\n\n这是[[认知语义学]]与[[形式语义学]]最根本的分歧：语言知识与世界知识没有界限。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-semantics',
});
C('cp-gestalt', '完形', {
  a: ['gestalt', '格式塔'],
  y: 1912, p: '20世纪初—',
  s: '整体大于部分之和的知觉组织原则：邻近、相似、连续、封闭。',
  b: '完形心理学由韦特海默等人创立，[[认知语言学]]把它借来解释构式的整体义：[[构式]]的意义不能从成分简单相加得到。\n\n"你给我等着"整体是警告，不是"给"+"等"的组合。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-semantics', cn: 'cp-construction',
});
C('cp-euphemism', '委婉语', {
  a: ['euphemism'],
  y: 1900, p: '20世纪—',
  s: '用较温和、含蓄或悦耳的说法代替直接、刺耳或禁忌的说法。',
  b: '分"避讳型"（死 → 去世、长眠）与"美化型"（解雇 → 优化、战争 → 军事行动）。\n\n[[批评话语分析]]特别关注政治委婉语：它通过改变措辞来遮蔽行为责任，是[[语言与权力]]关系的典型样本。',
  br: 'br-semantics', dm: 'dm-society', wk: 'wk-shenme-semantics',
});

// ═════════ 《什么是语用学》（俞东明，80 问） ═════════

C('cp-micro-macro-pragmatics', '微观语用学与宏观语用学', {
  a: ['micropragmatics', 'macropragmatics'],
  y: 1987, p: '1987—',
  s: '微观语用学研究具体语境下的话语意义，宏观语用学研究语言使用在社会文化层面的总体规律。',
  b: '微观：[[指示语]]、[[会话含义]]、[[言语行为理论]]的推理机制。宏观：语言与权力、礼貌规范、跨文化交际、话语意识形态。\n\n[[批评话语分析]]、跨文化语用学属于宏观一支。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics',
});
C('cp-utterance-sentence-meaning', '话语意义与句子意义', {
  a: ['utterance meaning', 'sentence meaning'],
  y: 1969, p: '1969—',
  s: '句子意义是语言系统内的字面义，话语意义是具体语境中说话人实际要传达的义。',
  b: '"外面冷"字面是天气陈述，语境里可以是"请关窗"。\n\n这个区分是语用学与[[语义学]]分界的起点：语义学管句子意义，语用学管话语意义。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics',
});
C('cp-deictic-center', '指示中心', {
  a: ['deictic centre', '指示中心', 'origami'],
  y: 1934, p: '1934—',
  s: '[[指示语]]的参照原点，通常是说话人所在的"我—这里—现在"。',
  b: '"我明天去那儿"的全部坐标都由说话人当下位置决定。\n\n[[指示投射]]指说话人把指示中心转移到听话人或第三人称位置，如"你先把这份放这儿"里的"这儿"其实是说话人的位置。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-deictic-projection', '指示投射', {
  a: ['deictic projection'],
  y: 1974, p: '1974—',
  s: '指示中心从说话人转移到听话人或他人的心理操作。',
  b: '日语的"行く/来る"选择取决于说话人把指示中心放在自己还是听话人一方。\n\n它说明[[指示语]]不是机械的坐标编码，而是说话人视角与共情立场的外化。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deictic-center',
});
C('cp-person-deixis', '人称指示', {
  a: ['person deixis'],
  y: 1934, p: '1934—',
  s: '用人称代词、呼语等编码说话人、听话人与第三方的角色关系。',
  b: '不只"我/你/他"：日语的敬称、德语的 du/Sie、汉语的"您"都同时编码人称与社会关系。\n\n[[社会指示]]是人称指示的社会维度延伸。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-time-deixis', '时间指示', {
  a: ['time deixis', '时间指示语'],
  y: 1934, p: '1934—',
  s: '用"现在、昨天、明年、已经、将要"等把事件时间锚定到说话时刻。',
  b: '分编码型（昨天、明年）与推导型（"我马上回来"）。\n\n时体语法范畴与时间指示相互配合：体范畴标示事件相对参照点的内部结构，指示词标示参照点本身。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-place-deixis', '方位指示', {
  a: ['place deixis', '空间指示'],
  y: 1934, p: '1934—',
  s: '用"这里、那里、这、那、来、去"等把事物位置锚定到说话人所在处。',
  b: '汉语"来/去"的选择取决于说话人是否把目标位置纳入自己的心理空间，[[指示投射]]在其中起关键作用。\n\n英语 here/there 与 this/that 的近远二分，在多数语言里还会叠加"可见/不可见""近说话人/近听话人"等维度。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-discourse-deixis', '篇章指示', {
  a: ['discourse deixis', '话语指示'],
  y: 1974, p: '1974—',
  s: '用"这、那、以上、如下、这一点"等指向话语本身的前后部分。',
  b: '"这一点我不同意"里的"这一点"不是指向外部世界，而是指向刚才那段话。\n\n[[指示语]]的五类之一，与[[衔接]]中的指称关系有重叠，但语用学关注的是它的推理功能。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-social-deixis', '社会指示', {
  a: ['social deixis'],
  y: 1974, p: '1974—',
  s: '用称谓、敬语、语体等编码说话人与听话人的社会地位、亲疏关系与角色。',
  b: '汉语的"您/你"、日语的敬体与谦体、英语的姓名称呼（Mr. / 名字）都是社会指示。\n\n它把[[指示语]]从空间时间维度扩展到社会关系维度，与[[礼貌理论]]、[[面子]]直接相连。',
  br: 'br-pragmatics', dm: 'dm-society', wk: 'wk-shenme-pragmatics', cn: 'cp-deixis',
});
C('cp-constative-performative', '表述句与施为句', {
  a: ['constative', 'performative', '述事句', '施为句'],
  y: 1955, p: '1955—',
  s: '[[奥斯汀]]早期区分：表述句说某事为真，施为句则是在说这句话的同时实施一个行为。',
  b: '"我承诺明天还你钱"不是描述承诺，而是完成承诺；说出即生效。\n\n奥斯汀后来发现这个二分站不住（"我陈述…"同样是在实施陈述行为），于是转向[[言语行为理论]]三分说。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', by: 'sc-austin',
});
C('cp-locutionary-act', '言语行为三分说', {
  a: ['locutionary act', 'illocutionary act', 'perlocutionary act', '言内行为', '言外行为', '言后行为'],
  y: 1962, p: '1962—',
  s: '[[奥斯汀]]把一次说话拆成三层：说出有意义的话（言内）、带着某种意图（言外）、对听者产生效果（言后）。',
  b: '"你把门关上"：言内是说出这句话；言外是命令；言后是听话人真的去关门。\n\n三分说是[[言语行为理论]]的骨架，后来的[[塞尔]]主要在言外行为这一层做分类与条件化。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', by: 'sc-austin',
});
C('cp-felicity-condition', '恰当性条件', {
  a: ['felicity conditions', '适切性条件'],
  y: 1969, p: '1969—',
  s: '[[塞尔]]提出：言语行为要成功实施必须满足的一组条件，否则行为"不成立"而非"不真实"。',
  b: '四类：命题内容条件、预备条件（说话人有权这么做）、真诚条件、根本条件。\n\n"我命令你把门关上"若说话人无此权限，则命令无效——不是假，而是"不恰当"。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', by: 'sc-searle',
});
C('cp-indirect-directive', '间接指令', {
  a: ['indirect directive', '间接请求'],
  y: 1975, p: '1975—',
  s: '用疑问、陈述等形式实施指令行为的[[间接言语行为]]，是礼貌策略的主要载体。',
  b: '"你能把盐递给我吗"字面是询问能力，实际是请求。\n\n[[礼貌理论]]解释其动因：直接指令威胁对方[[面子]]，间接形式给双方留出拒绝空间。',
  br: 'br-pragmatics', dm: 'dm-context', wk: 'wk-shenme-pragmatics', cn: 'cp-indirect-speech-act',
});
C('cp-natural-non-natural-meaning', '自然意义与非自然意义', {
  a: ['natural meaning', 'non-natural meaning', 'meaning NN'],
  y: 1957, p: '1957—',
  s: '[[格赖斯]]区分：自然意义是因果性的（乌云意味着要下雨），非自然意义是有意图的交际意义。',
  b: '"红灯意味着停"是非自然意义——它不是自然征兆，而是一种约定。\n\n格赖斯正是从"说话人意图 + 听话人识别意图"出发，才推出[[会话含义]]与[[合作原则]]。',
  br: 'br-pragmatics', dm: 'dm-meaning', wk: 'wk-shenme-pragmatics', by: 'sc-grice',
});
C('cp-conventional-implicature', '规约性含义', {
  a: ['conventional implicature'],
  y: 1975, p: '1975—',
  s: '由特定词语的常规意义直接带出、不依赖语境推理的[[会话含义]]，无法被取消。',
  b: '"他很穷，但很诚实"里的"但"规约性地暗示前后对比；即便上下文不对比，这层含义仍在。\n\n与[[会话含义]]中的非规约性（可取消、可推导）含义相对。',
  br: 'br-pragmatics', dm: 'dm-meaning', wk: 'wk-shenme-pragmatics', by: 'sc-grice', cn: 'cp-implicature',
});
C('cp-neo-gricean', '新格赖斯语用学', {
  a: ['neo-Gricean pragmatics', '新格莱斯语用学'],
  y: 1984, p: '1984—',
  s: '在[[格赖斯]][[合作原则]]基础上用更少的原则（数量、关系、方式）重做推理机制的方案。',
  b: '代表：霍恩的两原则（Q 原则、R 原则）、[[列文森]]的三原则（数量、信息、方式）。\n\n思路是把"含义"尽量归入语义与常规推导，减少对语境推理的依赖，[[关联理论]]则走了相反的极简路线。',
  br: 'br-pragmatics', dm: 'dm-meaning', wk: 'wk-shenme-pragmatics', by: 'sc-levinson',
});

// ── 交叉引用（概念 → 理论，用 influence 边）───
R('influence', 'cp-domain-cognitive', 'th-frame-semantics');
R('influence', 'cp-encyclopedic-knowledge', 'th-cognitive-semantics');
R('influence', 'cp-basic-level-category', 'th-prototype-theory');
R('influence', 'cp-neo-gricean', 'th-cooperation');
R('influence', 'cp-locutionary-act', 'th-speech-act');
