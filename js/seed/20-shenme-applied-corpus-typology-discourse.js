// 《什么是语料库语言学》（梁茂成）、《什么是应用语言学》（俞理明）、
// 《什么是语言类型学》（金立鑫）、《什么是话语研究》（施旭）、
// 《什么是功能语法》（黄国文、辛志英）、《什么是生成语法》（宁春岩）、
// 《什么是词汇-语法》（郑定欧）、《什么是语言学》（戴炜栋）里的知识点。
import { C, T, M, R } from './kit.js';

// ═════════ 《什么是语料库语言学》（梁茂成） ═════════

C('cp-corpus-representativeness', '代表性与平衡性', {
  a: ['representativeness', 'balance', '语料库代表性'],
  y: 1990, p: '1990—',
  s: '语料库能否代表它所声称描写的语言总体，以及各类文本在库中占比是否与总体一致。',
  b: '代表性与平衡性是两个不同问题：代表性关"像不像"，平衡性关"配比对不对"。\n\n这是[[语料库]]构建的核心难题，也是语料库语言学最常被质疑之处——任何结论都受限于库的构成。',
  br: 'br-corpus', dm: 'dm-structure', wk: 'wk-shenme-corpus',
});
C('cp-concordance', '索引', {
  a: ['concordance', 'KWIC', '语境共现'],
  y: 1960, p: '20世纪后期—',
  s: '把某个检索词的所有出现连同其上下文按行排列出来的语料库检索结果。',
  b: 'KWIC（关键词在语境中）是语料库最基本的研究界面。\n\n[[语料库驱动范式]]主张从索引行里"看出"模式，而不是先有假设再验证——[[搭配]]、[[类联接]]、[[语义韵]]都是这样被发现的。',
  br: 'br-corpus', dm: 'dm-structure', wk: 'wk-shenme-corpus', cn: 'cp-collocation',
});
C('cp-parallel-corpus', '平行语料库', {
  a: ['parallel corpus', '双语语料库'],
  y: 1990, p: '1990—',
  s: '收录同一文本的两种或多种语言版本、且可按句对齐的[[语料库]]。',
  b: '是[[语料库翻译学]]与翻译对比研究的基础设施，也可用于[[对比语言学]]的[[对比基础]]判定。\n\n对齐质量直接决定可用性；机器对齐的错误会系统性污染结论。',
  br: 'br-corpus', dm: 'dm-application', wk: 'wk-shenme-corpus',
});
C('cp-keyword-analysis', '关键词分析', {
  a: ['keyword analysis', '关键词表'],
  y: 1995, p: '1995—',
  s: '把研究语料与参照语料的词频做统计比较，找出在研究语料中异常高频或低频的词。',
  b: '常用卡方、对数似然比等统计量。它能快速揭示语域或体裁的词汇特征。\n\n注意：关键词是统计显著而非语义重要，仍需人工解释其功能。',
  br: 'br-corpus', dm: 'dm-structure', wk: 'wk-shenme-corpus',
});
C('cp-corpus-based-driven', '基于语料库与语料库驱动', {
  a: ['corpus-based', 'corpus-driven', '基于语料库', '语料库驱动'],
  y: 1991, p: '1991—',
  s: '两种取向：基于语料库用语料验证既有理论，语料库驱动则从语料中直接发现范畴与模式。',
  b: '[[辛克莱]]的[[语料库驱动范式]]主张后者：范畴（如[[扩展意义单位]]）应从语料中浮现，而非先验设定。\n\nTognini-Bonelli 的区分被广泛接受，但它也引发"完全无理论预设是否可能"的争论。',
  br: 'br-corpus', dm: 'dm-structure', wk: 'wk-shenme-corpus', by: 'sc-sinclair',
});

// ═════════ 《什么是应用语言学》（俞理明） ═════════

C('cp-learning-strategy', '学习策略', {
  a: ['learning strategies'],
  y: 1975, p: '1975—',
  s: '学习者为提高二语学习效率而有意识采取的操作与步骤。',
  b: '经典分类：元认知策略（规划、监控、评估）、认知策略（推理、归类、笔记）、社会情感策略（合作、求助）。\n\n它与[[注意假说]]、动机研究共同构成[[第二语言习得]]中"学习者主观因素"的一支。',
  br: 'br-sla', dm: 'dm-sla', wk: 'wk-shenme-applied',
});
C('cp-l2-motivation', '学习动机', {
  a: ['motivation', '二语学习动机'],
  y: 1972, p: '1972—',
  s: '推动并维持二语学习行为的内在与外在驱动力。',
  b: '经典区分：工具型动机（为了考试、工作）与融合型动机（为了融入目标语社团）。\n\n后来发展出"自我决定理论"的三分：内在动机、外在动机、无动机。动机与[[情感过滤]]直接相关。',
  br: 'br-sla', dm: 'dm-sla', wk: 'wk-shenme-applied', cn: 'cp-affective-filter',
});
C('cp-learner-difference', '学习者个体差异', {
  a: ['individual differences', '学习者差异'],
  y: 1970, p: '20世纪后期—',
  s: '年龄、性别、认知风格、性格、语言学能、动机、策略等造成二语学习结果差异的因素。',
  b: '语言学能（aptitude）研究可追溯到 Carroll 的四成分模型；认知风格分场独立/场依存、冲动型/审慎型。\n\n个体差异研究提醒：任何二语理论都必须解释"为什么同样的输入产生不同结果"。',
  br: 'br-sla', dm: 'dm-sla', wk: 'wk-shenme-applied',
});
C('cp-syllabus-design', '大纲设计', {
  a: ['syllabus design', '课程大纲设计'],
  y: 1970, p: '20世纪后期—',
  s: '决定"教什么、按什么顺序教"的课程规划工作，是[[语言教学]]的核心环节。',
  b: '主要类型：语法大纲（按语法项目排序）、情景大纲、意念—功能大纲（[[交际法]]的基础）、任务型大纲（[[任务型教学法]]）。\n\n大纲类型的选择本质上是在回答"语言是什么、学语言是为了什么"这个理论问题。',
  br: 'br-teaching', dm: 'dm-application', wk: 'wk-shenme-applied',
});
C('cp-needs-analysis', '需求分析', {
  a: ['needs analysis', '需求分析'],
  y: 1978, p: '1978—',
  s: '在设计课程前系统收集学习者的目标需求与学习需求，作为[[大纲设计]]的依据。',
  b: '目标需求 = 学习者将来要用语言做什么；学习需求 = 学习者目前的水平与学习条件。\n\n它是[[特殊用途英语]]课程开发的起点，也是[[应用语言学]]"从真实需求出发"原则的体现。',
  br: 'br-teaching', dm: 'dm-application', wk: 'wk-shenme-applied', cn: 'cp-esp',
});
C('cp-language-planning-types', '语言规划的类型', {
  a: ['status planning', 'corpus planning', 'acquisition planning', '地位规划', '本体规划', '习得规划'],
  y: 1959, p: '1959—',
  s: '[[语言规划]]的三个层面：地位规划（决定某变体的社会地位）、本体规划（改造语言系统本身）、习得规划（推广与教学）。',
  b: '[[豪根]]提出地位/本体二分，[[费什曼]]补充了习得规划。\n\n地位规划的例子：确立普通话为国语；本体规划的例子：文字改革、术语审定、词典规范。',
  br: 'br-planning', dm: 'dm-society', wk: 'wk-shenme-applied', by: 'sc-haugen',
});

// ═════════ 《什么是语言类型学》（金立鑫） ═════════

C('cp-language-sample', '语种样本', {
  a: ['language sample', '语种抽样', '采样'],
  y: 1970, p: '1970—',
  s: '类型学研究中为控制亲缘与地域干扰而系统选取的一批语言。',
  b: '问题：语言之间并非独立样本——同源语言与同一区域的接触都会造成偏差。\n\n对策有"分层抽样"（按语系与区域分层）与统计上的" phylogenetic control"。样本偏差是类型学结论最常见的质疑点。',
  br: 'br-typology', dm: 'dm-universals', wk: 'wk-shenme-typology',
});
C('cp-implicational-scale', '蕴含序列', {
  a: ['implicational scale', '蕴含量表'],
  y: 1963, p: '1963—',
  s: '把[[蕴含共性]]按蕴含强度排成序列，用于刻画语言变异的可能空间。',
  b: '[[格林伯格]]的"优势语序"就是蕴含序列的雏形：SOV 语言倾向有后置词，VSO 语言倾向有前置词。\n\n蕴含序列把"有/无"的对立变成"等级"刻画，是类型学最有力的分析工具。',
  br: 'br-typology', dm: 'dm-universals', wk: 'wk-shenme-typology', by: 'sc-greenberg', cn: 'cp-implicational-universal',
});
C('cp-dominant-order', '优势语序', {
  a: ['dominant order', '基本语序', '优势语序'],
  y: 1963, p: '1963—',
  s: '一种语言中无标记、最常见的语序类型，是[[语序类型]]分类的依据。',
  b: '[[格林伯格]]的 45 条共性中大量以优势语序为条件。\n\n确定优势语序需排除标记语境（疑问、强调、诗歌）的干扰，通常取频率最高且分布最广的语序。',
  br: 'br-typology', dm: 'dm-universals', wk: 'wk-shenme-typology', by: 'sc-greenberg', cn: 'cp-word-order',
});
C('cp-typological-universal', '绝对共性与倾向共性', {
  a: ['absolute universal', 'tendency universal', '绝对共性', '倾向共性'],
  y: 1963, p: '1963—',
  s: '无例外的共性是绝对共性；允许例外、表现为统计偏向的是倾向共性。',
  b: '[[格林伯格]]的共性多属倾向共性；[[乔姆斯基]]的[[普遍语法]]追求的是绝对共性。\n\n这个区分是类型学与形式语言学在"共性"这一概念上的根本分歧点。',
  br: 'br-typology', dm: 'dm-universals', wk: 'wk-shenme-typology', by: 'sc-greenberg',
});
C('cp-areal-feature', '区域特征', {
  a: ['areal feature', '语言区域', '区域类型学'],
  y: 1936, p: '1936—',
  s: '因长期接触而在同一地理区域的多种语言中共同出现的结构特征。',
  b: '巴尔干语言区（后置定冠词）、南亚语言区（卷舌音）都是典型案例。\n\n区域特征与[[语言联盟]]是同一现象的两种表述，它提醒类型学必须区分"共同来源"与"共同接触"。',
  br: 'br-typology', dm: 'dm-contact', wk: 'wk-shenme-typology', cn: 'cp-language-union',
});

// ═════════ 《什么是话语研究》（施旭） ═════════

C('cp-discourse-ideology', '话语与意识形态', {
  a: ['discourse and ideology', '话语意识形态'],
  y: 1979, p: '1979—',
  s: '话语不只是反映世界，也参与建构权力关系、社会身份与主流意识形态。',
  b: '福柯的"话语即权力"是这一命题的哲学来源；[[批评话语分析]]把它操作化为文本分析工具。\n\n关键点：意识形态常以"常识"的面貌出现——越自然、越不被注意的表述，越承载意识形态。',
  br: 'br-discourse', dm: 'dm-society', wk: 'wk-shenme-discourse',
});
C('cp-discourse-practice', '话语实践', {
  a: ['discursive practice', '话语实践'],
  y: 1995, p: '1995—',
  s: '[[费尔克劳]]三维分析中的中间层：话语的生产、分配与消费过程。',
  b: '三维框架：文本（语言形式）→ 话语实践（生产消费过程）→ 社会实践（权力与意识形态）。\n\n它把"谁写的、给谁看、怎么流通"纳入话语分析，避免了纯文本形式分析的局限。',
  br: 'br-discourse', dm: 'dm-society', wk: 'wk-shenme-discourse', by: 'sc-fairclough',
});
C('cp-discourse-community', '话语共同体', {
  a: ['discourse community', '话语社区'],
  y: 1988, p: '1988—',
  s: '因共同目标、共同语体规范与共同评价标准而形成的语言使用群体。',
  b: '与[[言语社区]]不同：言语社区强调成员资格与共享变体，话语共同体强调共同目标与文本常规。\n\n学术共同体、专业社群是典型的话语共同体，[[体裁]]是它的主要识别标志。',
  br: 'br-discourse', dm: 'dm-society', wk: 'wk-shenme-discourse', cn: 'cp-genre',
});
C('cp-critical-discourse-analysis-method', '批评话语分析的操作步骤', {
  a: ['CDA procedure', '批评话语分析步骤'],
  y: 1995, p: '1995—',
  s: '[[批评话语分析]]从文本到社会实践的具体分析流程。',
  b: '典型步骤：① 描写文本的语言形式（词汇、语法、衔接）；② 解释话语实践（谁生产、给谁、如何理解）；③ 说明社会实践（与权力、意识形态的关系）。\n\n[[费尔克劳]]强调分析必须"以问题为导向"，而非为分析而分析。',
  br: 'br-discourse', dm: 'dm-society', wk: 'wk-shenme-discourse', by: 'sc-fairclough',
});

// ═════════ 《什么是功能语法》（黄国文、辛志英） ═════════

C('cp-rank-scale', '级阶', {
  a: ['rank scale', '级阶', 'rank'],
  y: 1961, p: '1961—',
  s: '[[系统功能语法]]把语言单位按层级排列：语素—词—词组—小句—小句复合体。',
  b: '级阶是"体现关系"的层级：高一级的单位由低一级单位构成。\n\n[[韩礼德]]用它取代了传统语法的"句子—词组—词"三级，并强调每一级都有自己的结构。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-functional', by: 'sc-halliday',
});
C('cp-delicacy', '精密度', {
  a: ['delicacy', '精密度'],
  y: 1961, p: '1961—',
  s: '[[系统功能语法]]中系统网络的细分程度：精密度越高，选择越具体。',
  b: '"及物性"是一个系统，往下可细分为物质过程、心理过程、关系过程，再往下细分到具体动词类。\n\n精密度与[[级阶]]一起构成系统网络的两个维度：横向是系统选择，纵向是精密度。',
  br: 'br-textling', dm: 'dm-structure', wk: 'wk-shenme-functional', by: 'sc-halliday',
});
C('cp-system-network', '系统网络', {
  a: ['system network', '系统网络'],
  y: 1961, p: '1961—',
  s: '[[系统功能语法]]中由一组相互关联的系统与选择项构成的网络，描写说话人可做的全部语义选择。',
  b: '系统网络是"意义潜势"的模型：语言被看作一组选择，而不是一组结构。\n\n它与[[语域]]理论直接相连：语场、语旨、语式的取值决定了系统网络中哪些选项被激活。',
  br: 'br-textling', dm: 'dm-function', wk: 'wk-shenme-functional', by: 'sc-halliday',
});
C('cp-ideational-interpersonal', '概念功能与人际功能', {
  a: ['ideational function', 'interpersonal function', '概念功能', '人际功能'],
  y: 1970, p: '1970—',
  s: '[[韩礼德]][[元功能]]中的两项：概念功能用语言表述经验，人际功能用语言建立与维持社会关系。',
  b: '概念功能由[[及物性]]系统与语态系统实现；人际功能由[[情态]]、语气与[[评价系统]]实现。\n\n第三项是语篇功能（[[主位与述位]]、信息结构、衔接），负责把前两者组织成连贯篇章。',
  br: 'br-textling', dm: 'dm-function', wk: 'wk-shenme-functional', by: 'sc-halliday',
});
C('cp-textual-function', '语篇功能', {
  a: ['textual function', '语篇功能'],
  y: 1970, p: '1970—',
  s: '[[韩礼德]][[元功能]]之一：把概念意义与人际意义组织成连贯语篇的功能。',
  b: '由[[主位与述位]]结构、[[信息结构]]与[[衔接]]系统共同实现。\n\n语篇功能是前两种功能得以"成文"的条件——没有它，句子只是一串无序的意义。',
  br: 'br-textling', dm: 'dm-function', wk: 'wk-shenme-functional', by: 'sc-halliday',
});

// ═════════ 《什么是生成语法》（宁春岩） ═════════

C('cp-standard-theory', '标准理论', {
  a: ['Standard Theory', 'ST', '标准理论'],
  y: 1965, p: '1965—1980',
  s: '[[乔姆斯基]]《句法理论面面观》时期的理论：[[深层结构]]决定语义，[[表层结构]]决定语音。',
  b: '模型：基础部分生成深层结构 → 转换 → 表层结构 → 语音；深层结构 → 语义解释。\n\n后来因[[生成语义学]]的挑战而修正为扩展标准理论、[[管辖与约束理论]]，最终走向[[最简方案]]。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-generative', by: 'sc-chomsky',
});
C('cp-formalization-generative', '形式化方法', {
  a: ['formalization', '形式化'],
  y: 1957, p: '1957—',
  s: '用形式系统（改写规则、树结构、逻辑式）明确刻画语法，使理论可被检验与推导。',
  b: '生成语法区别于其他语言学流派的最显著标志。[[短语结构规则]]、转换规则、[[X-bar 理论]]都是形式化工具。\n\n形式化的代价是必须对大量现象做理想化处理，这也是它长期受批评的原因。',
  br: 'br-syntax', dm: 'dm-structure', wk: 'wk-shenme-generative',
});
C('cp-universal-grammar-hypothesis', '普遍语法假设', {
  a: ['Universal Grammar hypothesis', 'UG'],
  y: 1965, p: '1965—',
  s: '[[乔姆斯基]]假设：人类天生具有一组构成任何可能语法的基础原则与[[参数]]。',
  b: '原则是全人类共有的，参数是各语言可调的开关（如中心词在前还是在后）。\n\n与[[语言共性]]的类型学取向不同：[[普遍语法]]追求的是心智内部的先天结构，而非跨语言统计分布。',
  br: 'br-syntax', dm: 'dm-mind', wk: 'wk-shenme-generative', by: 'sc-chomsky',
});

// ═════════ 《什么是词汇-语法》（郑定欧） ═════════

C('cp-lexicon-grammar-continuum', '词汇-语法连续统', {
  a: ['lexicon-grammar continuum', '词汇语法连续统'],
  y: 1990, p: '1990—',
  s: '词库与语法不是两个分离模块，而是从"高度词汇化"到"高度语法化"的连续体。',
  b: '[[词汇功能语法]]与构式语法都持类似立场：[[词库]]里存的不只是词，还有大量半固定结构。\n\n这一观点对"生成语法把词库当作例外清单"的假设构成直接挑战。',
  br: 'br-lexicology', dm: 'dm-structure', wk: 'wk-shenme-lexgrammar',
});
C('cp-lexical-entry-syntax', '词项的语法信息', {
  a: ['lexical entry syntactic information', '词项语法信息'],
  y: 1990, p: '1990—',
  s: '词项本身携带的语法信息：[[配价]]、[[题元角色]]、次范畴化框架、选择限制。',
  b: '动词 "give" 的词项里就写明了它要两个论元、且一个是与事——这些信息不是句法层"算"出来的，而是词项自带的。\n\n这是[[词汇-语法连续统]]最直接的证据。',
  br: 'br-lexicology', dm: 'dm-structure', wk: 'wk-shenme-lexgrammar', cn: 'cp-valence',
});
C('cp-phraseology', '熟语性', {
  a: ['phraseology', '熟语性', '预制语块'],
  y: 1990, p: '1990—',
  s: '语言中大量存在预制的、半固定的词串，说话人整体存取而非逐词组合。',
  b: '英语 "kick the bucket"、"by the way"、"I am afraid that…"；汉语"说到底""一言难尽"。\n\n[[语料库]]研究通过高频共现量化熟语性，是[[基于使用的语言观]]的直接证据。',
  br: 'br-lexicology', dm: 'dm-structure', wk: 'wk-shenme-lexgrammar', cn: 'cp-phrasal-word',
});

// ═════════ 《什么是语言学》（戴炜栋，68 问）里的研究方法 ═════════

C('cp-variable-research', '变量', {
  a: ['variable', '研究变量'],
  y: 1960, p: '20世纪后期—',
  s: '研究中可以取不同值、并可能影响结果的因素，分自变量、因变量与控制变量。',
  b: '语言学实验里"句法复杂度"可以是自变量，"反应时"是因变量，"被试语言水平"必须控制。\n\n变量界定不清是语言学实验最常见的效度问题来源。',
  br: 'br-theoretical', dm: 'dm-structure', wk: 'wk-shenme-ling',
});
C('cp-control-group', '实验组与控制组', {
  a: ['experimental group', 'control group', '控制组'],
  y: 1960, p: '20世纪后期—',
  s: '实验设计中接受自变量处理的组与不接受处理、作为对照的组。',
  b: '没有控制组就无法把结果归因于自变量。语言学实验常用"同一被试的两种条件"作为自身对照。\n\n与"前实验、真实验、准实验"的区分一起构成实验设计的核心。',
  br: 'br-theoretical', dm: 'dm-structure', wk: 'wk-shenme-ling',
});
C('cp-quasi-experiment', '准实验研究', {
  a: ['quasi-experimental design', '准实验', '前实验', '真实验'],
  y: 1963, p: '1963—',
  s: '无法随机分配被试、因而只能部分控制无关变量的实验设计。',
  b: '按控制程度分前实验（无对照组）、准实验（有对照组但非随机）、真实验（随机分配）。\n\n语言学与教育研究大量使用准实验——因为班级、年龄组无法随机分配，只能接受这一限制。',
  br: 'br-theoretical', dm: 'dm-structure', wk: 'wk-shenme-ling',
});
C('cp-quantitative-qualitative', '定量研究与定性研究', {
  a: ['quantitative research', 'qualitative research', '定量与定性'],
  y: 1970, p: '20世纪后期—',
  s: '两种研究取向：定量用可测量的数值与统计检验，定性用访谈、观察、文本细读理解意义。',
  b: '语言学里两者常配合：[[语料库]]频率统计是定量，[[田野调查]]与[[访谈法]]的民族志描写是定性。\n\n"混合方法"已成为当代语言学研究的常见主张——问题性质决定方法选择。',
  br: 'br-theoretical', dm: 'dm-structure', wk: 'wk-shenme-ling',
});
C('cp-participant-observation', '参与性观察与非参与性观察', {
  a: ['participant observation', 'non-participant observation', '参与观察'],
  y: 1920, p: '20世纪—',
  s: '观察者是否作为成员参与被观察群体的活动，是田野研究的基本方法区分。',
  b: '参与性观察能获得内部视角与自然语料，但有"观察者效应"与伦理问题。\n\n[[田野调查]]与[[交际民族志]]主要依赖参与性观察。',
  br: 'br-anthro', dm: 'dm-society', wk: 'wk-shenme-ling',
});

// ── 交叉引用（概念 → 理论/方法/著作，用 influence 边）───
