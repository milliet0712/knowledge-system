// 《什么是句法学》（张伯江，2013）、《什么是篇章语言学》（刘辰诞、赵秀凤，2011）、
// 《什么是文体学》（刘世生，2016）、《什么是对比语言学》（王菊泉，2011）里的知识点。
import { C, T, M, R } from './kit.js';

// ═════════ 《什么是句法学》（张伯江，五部分） ═════════

C('cp-determiner', '限定词', {
  a: ['determiner', 'D'],
  y: 1986, p: '1986—',
  s: '名词短语里位于核心名词之前、规定其指称性质的词类，如冠词、指示词、所有格。',
  b: '在[[X-bar 理论]]与[[最简方案]]里，DP 假设把限定词当作名词短语真正的核心，NP 只是它的补足语。\n\n汉语没有冠词，"这/那""一""每"承担部分限定功能，这使汉语的 DP 结构成为句法学争论的焦点。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-possessive', '领属结构', {
  a: ['possessive construction', '领格短语'],
  y: 1900, p: '20世纪—',
  s: '表示领有关系的结构，如"我的书""张三的哥哥"。',
  b: '汉语的"的"在领属结构里是否构成一个独立的[[限定词]]投射，是汉语句法学的长期争论。\n\n跨语言差异：英语用 s-所有格与 of-短语两套手段；日语用「の」；这些差异是[[语言类型学]]的观察点。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-tense', '时', {
  a: ['tense'],
  y: 1900, p: '20世纪—',
  s: '把事件时间与说话时刻（或其他参照时间）相对定位的[[语法范畴]]，典型对立是过去/现在/将来。',
  b: '汉语没有语法化的时标记，"了""过""着"主要承担[[体]]的功能，时间定位多靠[[时间指示]]词与语境。\n\n时与体的区别：时定位事件在时间轴上的位置，体刻画事件内部的结构（完成、持续、起始）。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-aspect', '体', {
  a: ['aspect', '体貌'],
  y: 1900, p: '20世纪—',
  s: '刻画事件内部时间结构的[[语法范畴]]：完成体、进行体、起始体、持续体。',
  b: '汉语"了"（完成）、"着"（持续）、"过"（经历）是典型体标记。\n\n体与[[时]]是两个独立维度：英语过去时（时）+ 完成体（体）可以叠加，汉语则主要靠体标记加时间副词。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-modality', '情态', {
  a: ['modality', '语气与情态'],
  y: 1955, p: '20世纪中期—',
  s: '表达说话人对命题真实性或行为必要性的态度：认识情态、义务情态、动力情态。',
  b: '"可能/一定"是认识情态（我认为如此），"必须/应该"是义务情态（规定如此），"能/愿意"是动力情态（主语能力或意愿）。\n\n[[韩礼德]]把情态系统放在[[元功能]]的人际功能下；汉语助动词"能、可以、应该、必须"是情态的主要载体。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax', by: 'sc-halliday',
});
C('cp-evidentiality', '传信范畴', {
  a: ['evidentiality', '示证范畴'],
  y: 1957, p: '20世纪中期—',
  s: '标明信息来源的[[语法范畴]]：亲见、听说、推断、引用。',
  b: '许多美洲与藏缅语言有强制性的传信标记：说错传信形式等于说错话，而不是"表达不准确"。\n\n汉语用"听说、据说、看来、显然"等词汇手段，是非强制性的。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-finite-verb', '定式动词', {
  a: ['finite verb', '定式动词与非定式动词'],
  y: 1900, p: '20世纪—',
  s: '带[[时]]、[[一致关系]]等限定性范畴的动词形式；与之相对的非定式动词（不定式、分词、动名词）不带这些范畴。',
  b: '英语 "He goes"（定式）vs "to go / going"（非定式）。定式性是[[标句语]]选择补足语时最关键的形态标准。\n\n汉语是否有定式/非定式之分长期存疑——因为汉语动词本身不带这些形态。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-complementizer', '标句语', {
  a: ['complementizer', 'C', '标句词'],
  y: 1970, p: '1970—',
  s: '引导从句、标示其性质的成分，如英语 that / whether / for。',
  b: '在[[X-bar 理论]]里，CP 是句子层级的投射：that 位于 C 位置，其补足语是 IP/TP。\n\n汉语的"的""是否""的话"常被分析为标句语，汉语 CP 是否有独立地位是形式句法与功能语法争论的焦点。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax',
});
C('cp-relative-clause', '关系小句', {
  a: ['relative clause', '关系从句'],
  y: 1900, p: '20世纪—',
  s: '修饰名词、并在其中含一个与该名词关联的缺位的小句。',
  b: '类型学按关系小句与核心名词的相对位置分：前置（汉语、日语、土耳其语）与后置（英语、俄语）。\n\n汉语关系小句一律前置并以"的"结尾，不使用关系代词，[[移位]]是否发生是形式句法学界争论的核心。',
  br: 'br-syntax', dm: 'dm-universals', wk: 'wk-shenme-syntax',
});
C('cp-head-dependent', '核心与依附语', {
  a: ['head', 'dependent', '核心', '依附语'],
  y: 1987, p: '1987—',
  s: '[[依存语法]]的基本对立：核心决定整个结构的语法性质，依附语依附于核心。',
  b: '[[特斯尼耶]]的依存语法主张一切句法关系都是"核心—依附语"二元，不设短语结构层级。\n\n在[[X-bar 理论]]里，核心的特征向上传递给短语，使短语获得与核心同类的分布。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax', by: 'sc-tesniere',
});
C('cp-complement', '补足语', {
  a: ['complement', '补语'],
  y: 1965, p: '1965—',
  s: '核心词所选择的、用来饱和其[[配价]]的成分；与修饰语（附加语）相对。',
  b: '动词 "put" 要求两个补足语（宾语 + 地点），少一个就不成句；副词 "quickly" 则只是附加语，去掉不影响合法性。\n\n"补足语 vs 附加语"的区分是[[配价]]理论与[[X-bar 理论]]共同依赖的基础。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax', cn: 'cp-valence',
});
C('cp-causative', '致使式', {
  a: ['causative', '使令结构'],
  y: 1900, p: '20世纪—',
  s: '表达"使某事发生"的句式，如"使/让/叫/被"结构。',
  b: '汉语"让"既可表致使又可表被动，是[[题元角色]]重分配与论元增容的经典案例。\n\n[[及物性]]系统把"致使"作为一个重要的过程类型，与物质过程、心理过程、关系过程并列。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-syntax', cn: 'cp-transitivity',
});
C('cp-agent-patient', '施事与受事', {
  a: ['agent', 'patient', '施事', '受事'],
  y: 1966, p: '1966—',
  s: '[[题元角色]]中最基本的一对：动作的发起者与动作所及并受影响的对象。',
  b: '[[菲尔莫尔]]的[[格语法]]把施事、受事、与事、工具等作为深层结构的核心关系。\n\n争论焦点：它们是概念角色还是句法角色？[[题元准则]]要求每个论元恰好得一个角色，但被动句的施事被降级后是否还占位置，仍在争论。',
  br: 'br-syntax', dm: 'dm-meaning', wk: 'wk-shenme-syntax', by: 'sc-fillmore', cn: 'cp-theta-role',
});
C('cp-topic', '话题', {
  a: ['topic', '话题与述题'],
  y: 1970, p: '1970—',
  s: '句中作为已知信息、被说话人用作起点的那一部分，与述题（comment）相对。',
  b: '[[主位与述位]]是语篇层面的表述，话题—述题是句法—语用层面的表述，二者常被混用但分析层次不同。\n\n汉语是典型的话题优先语言："这本书我已经看过了"里"这本书"是话题而非主语，这是[[语言类型学]]的重要分类。',
  br: 'br-syntax', dm: 'dm-context', wk: 'wk-shenme-syntax', cn: 'cp-theme-rheme',
});

// ═════════ 《什么是篇章语言学》（刘辰诞、赵秀凤，五编） ═════════

C('cp-textuality', '篇章性', {
  a: ['textuality'],
  y: 1981, p: '1981—',
  s: '使一段语言成为"篇章"而非一串句子的七项标准：衔接、连贯、意图性、可接受性、信息性、情景性、互文性。',
  b: '由 Robert-Alain de Beaugrande 与 Wolfgang U. Dressler 在 1981 年的 Introduction to Text Linguistics 中提出，是[[语篇语言学]]的经典框架。\n\n七项标准中，衔接与连贯是语言学讨论最多的两项，但作者强调七项缺一不可。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});
C('cp-intentionality', '意图性', {
  a: ['intentionality'],
  y: 1981, p: '1981—',
  s: '作者把一串句子组织成篇章所要达到的目的，是[[篇章性]]七标准之一。',
  b: '[[言语行为理论]]与[[合作原则]]都从"说话人意图"出发解释[[连贯]]：读者之所以能把句子连起来，是因为他推断作者有统一的意图。\n\n这也是为什么"衔接不是篇章的决定性标准"——形式衔接齐全的句子仍可能读不懂。',
  br: 'br-textling', dm: 'dm-context', wk: 'wk-shenme-textling', cn: 'cp-textuality',
});
C('cp-acceptability', '可接受性', {
  a: ['acceptability'],
  y: 1981, p: '1981—',
  s: '读者愿意接受并按篇章来处理该文本的倾向，与[[语法性判断]]所测的语法性相对。',
  b: '[[乔姆斯基]]的语法性是语言能力层面的判断，可接受性是语言运用层面的判断，两者可以分离：语法正确却不可接受的句子大量存在。\n\n[[语法性判断]]实验常用可接受性量表来间接测量语法性。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-textuality',
});
C('cp-situationality', '情景性', {
  a: ['situationality'],
  y: 1981, p: '1981—',
  s: '篇章与其发生情景的适配程度，是[[篇章性]]七标准之一。',
  b: '一段话是否"适合此时此地"直接影响其[[可接受性]]。同一条标语在婚礼与葬礼上情景性完全不同。\n\n[[语域]]理论把情景性形式化为语场、语旨、语式三个变量。',
  br: 'br-textling', dm: 'dm-context', wk: 'wk-shenme-textling', cn: 'cp-register',
});
C('cp-informativity', '信息性', {
  a: ['informativity'],
  y: 1981, p: '1981—',
  s: '篇章所含信息的新颖程度与密度，是[[篇章性]]七标准之一。',
  b: '信息性过低则沉闷冗余，过高则难以处理。写作教学中的"信息密度"训练即基于此。\n\n与[[信息结构]]理论直接相关：已知信息与新信息的配置决定了语篇的推进节奏。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-information-structure',
});
C('cp-intertextuality', '互文性', {
  a: ['intertextuality'],
  y: 1966, p: '1966—',
  s: '任何文本都与其他文本相互指涉、借用与改写，无法独立存在。',
  b: '由巴赫金与克里斯蒂娃提出。引用、戏仿、体裁套用都是互文的具体形态。\n\n在[[体裁]]分析中，互文性是识别体裁归属的重要线索。',
  br: 'br-textling', dm: 'dm-context', wk: 'wk-shenme-textling', cn: 'cp-genre',
});
C('cp-reference-cohesion', '指称关系', {
  a: ['referential cohesion', '指称衔接'],
  y: 1976, p: '1976—',
  s: '通过代词、指示词、比较成分等回指前文事物而建立的[[衔接]]手段。',
  b: '[[哈桑]]与[[韩礼德]]分三类：人称指称（he / she / 你）、指示指称（this / that / 这）、比较指称（the same / similarly）。\n\n与[[指示语]]的区别：指示语以说话人为原点，指称关系以篇章上文为原点。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});
C('cp-ellipsis-substitution', '省略与替代', {
  a: ['ellipsis', 'substitution', '省略', '替代'],
  y: 1976, p: '1976—',
  s: '两种"留空式"[[衔接]]：省略是直接删掉已知成分，替代是用一个占位词顶替已知成分。',
  b: '"Mary bought a book, and John ∅ too"（省略）；"John bought one"（替代，用 one 顶替 a book）。\n\n区别：省略是零形式，替代是有形式但语义空洞。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});
C('cp-conjunction-cohesion', '连接', {
  a: ['conjunction', '逻辑连接'],
  y: 1976, p: '1976—',
  s: '用连词、副词等标明小句之间逻辑关系的[[衔接]]手段。',
  b: '[[韩礼德]]与[[哈桑]]分四类：添加（and / furthermore）、转折（but / however）、因果（so / therefore）、时间（then / finally）。\n\n注意"连接"标的是逻辑关系，不是语法上的从属关系。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});
C('cp-lexical-cohesion', '词汇衔接', {
  a: ['lexical cohesion'],
  y: 1976, p: '1976—',
  s: '通过词语的重复、同义、上下位、搭配关系建立起来的[[衔接]]，是唯一跨越句法层的衔接手段。',
  b: '两类：复现（重复、同义词、上下义词、概括词）与搭配（同属一个[[语义场]]的词共现，如"医生—护士—病房—手术"）。\n\n[[语料库]]研究把词汇衔接量化为词项共现的统计显著性，是[[语篇分析]]最可操作的入口。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});
C('cp-thematic-progression', '主位推进', {
  a: ['thematic progression', '主位述位推进'],
  y: 1974, p: '1974—',
  s: '篇章中[[主位与述位]]逐句接续的方式，决定信息如何流动。',
  b: '[[马泰休斯]]提出主位概念，弗巴斯（Daneš）归纳出三种基本模式：平行推进（主位不变）、线性推进（前句述位作后句主位）、派生推进（从超主位派生多个主位）。\n\n主位推进模式是判断[[体裁]]与语篇类型的重要指标。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', by: 'sc-mathesius', cn: 'cp-theme-rheme',
});
C('cp-text-grammar', '篇章语法学', {
  a: ['text grammar'],
  y: 1970, p: '1970—',
  s: '把[[衔接]]手段系统化为一套超出句子范围的语法规则，尝试描写篇章的形式结构。',
  b: '它把指称、省略、替代、连接、词汇衔接整理成"语法依存网络"。\n\n局限：形式规则难以覆盖[[连贯]]这类语义—语用现象，因此后来重心转向认知与语用。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-textling', cn: 'cp-cohesion',
});

// ═════════ 《什么是文体学》（刘世生，五部分） ═════════

C('cp-style-text', '文体', {
  a: ['style'],
  y: 1900, p: '20世纪—',
  s: '语言在特定语境中形成的系统性选择特征，是文体学的研究对象。',
  b: '三种经典文体观：选择说（文体即选择）、变异说（文体即对常规的偏离）、突出说（文体即[[前景化]]）。\n\n文体不是装饰，而是语言形式与语境功能的对应关系。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-foregrounding',
});
C('cp-deviation', '偏离', {
  a: ['deviation', '变异'],
  y: 1933, p: '1933—',
  s: '对语言常规的系统性违反，是形成[[前景化]]的主要手段之一。',
  b: '分实现层偏离（语音、词汇、句法）与语义层偏离（超常搭配、比喻）。\n\n[[利奇]]把偏离与[[前景化]]区分开：偏离是形式上的反常，前景化是读者注意力的效果。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-foregrounding',
});
C('cp-literary-stylistics', '文学文体学', {
  a: ['literary stylistics'],
  y: 1960, p: '20世纪后期—',
  s: '用语言学方法分析文学作品语言特征与艺术效果的文体学分支。',
  b: '三大块：诗歌文体学、小说文体学、戏剧文体学。\n\n核心方法：先观察[[前景化]]与语言形式，再考察本义与比喻语言，最后应用具体分析技术（形态分析、词类分析、短语模式分析、变异结构辨认、改写对比、词义结构分析、语境分析、修辞格识别）。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-foregrounding',
});
C('cp-poetry-stylistics', '诗歌文体学', {
  a: ['poetry stylistics', '诗学'],
  y: 1960, p: '20世纪后期—',
  s: '分析诗歌的音律、意象、句法偏离与[[前景化]]效果的文体学分支。',
  b: '典型对象：格律与韵式、语音象征、句法倒装、跨行、隐喻密度。\n\n[[雅各布森]]的"诗歌功能"（聚焦于信息本身）是这一分支的理论起点。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics',
});
C('cp-fictional-stylistics', '小说文体学', {
  a: ['fictional stylistics', '小说文体学'],
  y: 1960, p: '20世纪后期—',
  s: '分析小说叙述语言、视角与人物话语的文体学分支。',
  b: '核心工具是[[韩礼德]]的[[及物性]]系统（分析人物如何被"做"或"发生"）与[[评价系统]]（分析叙述声音的态度）。\n\n"思维风格"（mind style）研究是小说文体学与[[认知文体学]]的交汇点。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-transitivity',
});
C('cp-drama-stylistics', '戏剧文体学', {
  a: ['drama stylistics', '戏剧文体学'],
  y: 1980, p: '20世纪后期—',
  s: '把[[会话分析]]与语用学方法用于剧本对白分析的文体学分支。',
  b: '20 世纪 80 年代随语用学与[[话语文体学]]兴起而形成。\n\n分析对象：[[话轮转换]]、[[相邻对]]、打断与沉默、礼貌策略——剧本对白虽非真实会话，但按会话结构组织。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-turn-taking',
});
C('cp-discourse-stylistics', '话语文体学', {
  a: ['discourse stylistics'],
  y: 1980, p: '20世纪后期—',
  s: '以[[话语分析]]与语用学为工具的文体学分支，关注语言在交际中的互动功能。',
  b: '与形式文体学（关注语言形式本身）相对，话语文体学关注"谁在什么情境下对谁说了什么、产生什么效果"。\n\n它使文体分析从静态文本走向动态交际。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics', cn: 'cp-discourse',
});
C('cp-cognitive-stylistics', '认知文体学', {
  a: ['cognitive stylistics', '认知诗学'],
  y: 1990, p: '20世纪后期—',
  s: '用[[认知语言学]]的[[意象图式]]、[[概念隐喻理论]]、[[心智空间]]解释文学效果如何产生。',
  b: '又称"认知诗学"。它问的不是"文本有什么特征"，而是"读者如何加工这个文本才产生审美效果"。\n\n思维风格、意识流、不可靠叙述都是其典型课题。',
  br: 'br-stylistics', dm: 'dm-mind', wk: 'wk-shenme-stylistics',
});
C('cp-multimodal-stylistics', '多模态文体学', {
  a: ['multimodal stylistics'],
  y: 2000, p: '21世纪—',
  s: '把图像、声音、版式、字体等非语言模态纳入文体分析的分支。',
  b: '研究图文关系、镜头语言与文字的配合、网页与电子语篇的多模态[[前景化]]。\n\n它把文体学从"语言选择"扩展到"符号资源选择"，与多模态话语分析互相支撑。',
  br: 'br-stylistics', dm: 'dm-function', wk: 'wk-shenme-stylistics',
});
C('cp-esp', '特殊用途英语', {
  a: ['ESP', 'English for Specific Purposes'],
  y: 1960, p: '20世纪后期—',
  s: '为特定职业或学科需求设计的英语教学与研究领域。',
  b: '分支：科技英语、商务英语、新闻英语、法律英语、体育英语、学术英语。\n\n核心方法是[[语域]]分析与[[语料库]]驱动的专门语料描写——先描写目标语域的语言特征，再据此设计教学。',
  br: 'br-stylistics', dm: 'dm-application', wk: 'wk-shenme-stylistics', cn: 'cp-register',
});

// ═════════ 《什么是对比语言学》（王菊泉，六部分） ═════════

C('cp-comparability', '可比性', {
  a: ['comparability'],
  y: 1957, p: '1957—',
  s: '对比研究的前提：两种语言的哪些项目可以拿来对比、以什么为共同尺度。',
  b: '对应"比较"与"比附"的区别：比附是拿甲语言的范畴硬套乙语言，可比性要求先确立[[对比基础]]。\n\n可比性判定是[[对比语言学]]方法论的第一道关口，也是它与[[语言类型学]]的差别所在。',
  br: 'br-contrastive', dm: 'dm-universals', wk: 'wk-shenme-contrastive',
});
C('cp-tertium-comparationis', '对比基础', {
  a: ['tertium comparationis', '对比的中项'],
  y: 1957, p: '1957—',
  s: '对比两种语言时作为共同参照的第三方尺度，通常是语义功能或翻译对等。',
  b: '以语义为对比基础最稳妥：先确定"同一功能"，再比较两种语言用什么形式表达它。\n\n"翻译对等"是另一种常用基础，但受翻译传统干扰较大。',
  br: 'br-contrastive', dm: 'dm-universals', wk: 'wk-shenme-contrastive', cn: 'cp-comparability',
});
C('cp-micro-macro-contrastive', '微观对比与宏观对比', {
  a: ['micro-contrastive', 'macro-contrastive'],
  y: 1970, p: '20世纪后期—',
  s: '微观对比比较语音、词汇、语法等语言系统内部项目；宏观对比比较篇章、语用、语言表现法等更高层级。',
  b: '微观对比：音素、音节结构、超音段、构词法、词的理据、搭配、[[语义场]]、[[词化程度]]。\n\n宏观对比：篇章结构、语用策略、语体风格、思维与语言表现法的差异。宏观对比更能揭示两种语言的总体倾向。',
  br: 'br-contrastive', dm: 'dm-universals', wk: 'wk-shenme-contrastive',
});
C('cp-lexicalization-contrast', '词化程度对比', {
  a: ['lexicalization contrast'],
  y: 1980, p: '20世纪后期—',
  s: '比较两种语言把同一语义内容"打包"成一个词的程度差异。',
  b: '英语 "to drop" 一个动词涵盖汉语"掉下来/落下来/降下来"的不同侧重点；汉语"踢"对应英语 kick。\n\n词化程度差异直接影响翻译时的"词量对不上"，也是[[词化程度]]概念在对比研究中的直接应用。',
  br: 'br-contrastive', dm: 'dm-universals', wk: 'wk-shenme-contrastive', cn: 'cp-lexicalization-degree',
});
C('cp-language-expression-mode', '语言表现法', {
  a: ['mode of language expression', '语言表现法对比'],
  y: 1980, p: '20世纪后期—',
  s: '一种语言在长期使用中形成的总体表达倾向，如英语重形合、汉语重意合。',
  b: '英语用连词、关系代词、形态标记把逻辑关系显性化（形合）；汉语更多依靠语序、语境与语义关联（意合）。\n\n这是宏观对比中最有解释力的一层，也常被用来解释翻译中的"欧化"与"汉化"现象。',
  br: 'br-contrastive', dm: 'dm-universals', wk: 'wk-shenme-contrastive',
});

// ── 交叉引用（概念 → 理论，用 influence 边）───
R('influence', 'cp-head-dependent', 'th-dependency-grammar');
R('influence', 'cp-agent-patient', 'th-case-grammar');
R('influence', 'cp-fictional-stylistics', 'th-appraisal');
R('influence', 'cp-cognitive-stylistics', 'th-conceptual-metaphor');
R('influence', 'cp-poetry-stylistics', 'th-poetics');
R('influence', 'cp-complementizer', 'th-xbar');
