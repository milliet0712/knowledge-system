// 语义学。参考：胡壮麟《语言学教程》第 5 章、上外《什么是语义学》、叶蜚声《语言学纲要》第 4 章。
import { T, S, C, R } from './kit.js';

// ───────── 词义与词义关系 ─────────
C('cp-sense-reference', '涵义与指称', {
  a: ['sense and reference', '涵义与指称'],
  y: 1892, p: '1892—',
  s: '意义（sense）是表达式本身的涵义，指称（reference）是它所指向的对象。',
  b: '[[弗雷格]]1892 年《论意义与指称》区分二者。同一指称可以有不同意义（晨星与暮星），因此意义不等于指称。\n\n这一区分是[[语义学]]与[[语言哲学]]的共同起点。',
  br: 'br-semantics', by: 'sc-frege', dm: 'dm-meaning',
});
C('cp-semantic-field', '语义场', {
  a: ['semantic field'],
  y: 1931, p: '1931—',
  s: '意义相互关联的词项构成的系统，词义由它在系统中的位置决定。',
  b: '[[特里尔]]1931 年提出。它把[[组合关系与聚合关系]]中的聚合轴用到词义层面：颜色词、亲属词、军衔词各自成场。\n\n是[[结构主义语义学]]的核心概念，[[语料库语言学]]的[[搭配]]研究可以看作它的动态版本。',
  br: 'br-semantics', by: 'sc-trier', dm: 'dm-meaning',
});
C('cp-componential', '成分分析', {
  a: ['componential analysis', '义素分析'],
  y: 1963, p: '1963—',
  s: '把词义分解为一组语义特征，如 [+人类] [+男性] [-成年]。',
  b: '[[卡茨]]与[[福多]]1963 年提出。它是[[音位]]的[[区别特征]]在语义层面的类比，属[[结构主义语义学]]。\n\n局限在于难以处理模糊性与文化知识。',
  br: 'br-semantics', by: 'sc-katz', dm: 'dm-meaning',
});
C('cp-hyponymy', '上下位关系', {
  a: ['hyponymy'],
  y: 1963, p: '1960s—',
  s: '下位词的词义包含上位词的词义，如"狗"是"动物"的下位词。',
  b: '词义关系之一，与[[同义关系]]、[[反义关系]]共同构成词义系统。上下位层级是[[原型理论]]讨论[[范畴化]]层级的基础。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-synonymy', '同义关系', {
  a: ['synonymy'],
  y: 1933, p: '1930s—',
  s: '词义相同或相近的关系。',
  b: '完全同义极少见，同义词多在语体、搭配或情感色彩上有差别。[[语料库语言学]]通过[[搭配]]与[[语义韵]]揭示这些差别。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-antonymy', '反义关系', {
  a: ['antonymy'],
  y: 1933, p: '1930s—',
  s: '词义相反或相对的关系。',
  b: '分绝对反义（死/活）与相对反义（高/矮，有中间项）。反义关系是[[标记性]]在词汇层面的体现。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-polysemy', '多义', {
  a: ['polysemy'],
  y: 1933, p: '1930s—',
  s: '一个词有多个相互关联的意义。',
  b: '多义与[[同音]]的区分标准是意义之间是否有理据。[[原型理论]]与[[概念隐喻]]为多义提供了认知解释：多个义项围绕原型或隐喻映射组织。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-homonymy', '同音', {
  a: ['homonymy'],
  y: 1933, p: '1930s—',
  s: '形式相同但意义毫无关联的词。',
  b: '与[[多义]]的差别是意义之间有无关联。同音是[[歧义]]的常见来源。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-ambiguity', '歧义', {
  a: ['ambiguity'],
  y: 1957, p: '1950s—',
  s: '一个表达式可以有两种以上解释。',
  b: '分词汇歧义与结构歧义。[[直接成分分析]]与[[短语结构规则]]用不同的树形结构刻画结构歧义，是[[句法学]]的经典问题。',
  br: 'br-semantics', dm: 'dm-meaning',
});

// ───────── 句子意义 ─────────
C('cp-presupposition', '预设', {
  a: ['presupposition'],
  y: 1952, p: '1950s—',
  s: '说话人认为听者已知的背景命题，否定句中通常保持不变。',
  b: '斯特劳森 1952 年提出。预设触发语（定冠词、事实性动词、疑问句）触发预设。\n\n预设既属于[[语义学]]也属于[[语用学]]：语义预设是逻辑关系，语用预设涉及说话人信念与[[认知语境]]。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-entailment', '蕴涵', {
  a: ['entailment'],
  y: 1968, p: '1960s—',
  s: '一个命题为真则另一命题必然为真的语义关系。',
  b: '与[[预设]]的区别：否定主句时蕴涵不成立，预设仍成立。[[真值条件语义学]]的基础关系之一。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-proposition', '命题', {
  a: ['proposition'],
  y: 1921, p: '20世纪—',
  s: '可以判断真假的意义单位，是句子去除语气后的内容。',
  b: '[[真值条件语义学]]以命题为语义表征的基本单位，[[形式语义学]]用逻辑式表达命题。',
  br: 'br-semantics', dm: 'dm-meaning',
});
C('cp-truth-condition', '真值条件', {
  a: ['truth condition'],
  y: 1967, p: '1960s—',
  s: '使一个句子为真的世界状态条件，即句子的意义。',
  b: '[[戴维森]]1967 年提出"意义即真值条件"。它把[[语义学]]与逻辑、可能世界语义学连接起来。',
  br: 'br-semantics', by: 'sc-davidson', dm: 'dm-meaning',
});
C('cp-quantifier', '量词', {
  a: ['quantifier'],
  y: 1879, p: '1879—',
  s: '表示数量范围的逻辑成分：全称、存在、多数等。',
  b: '[[弗雷格]]1879 年把量词引入逻辑。[[形式语义学]]用广义量词理论刻画自然语言量词。',
  br: 'br-semantics', by: 'sc-frege', dm: 'dm-meaning',
});
C('cp-description', '摹状词', {
  a: ['definite description'],
  y: 1905, p: '1905—',
  s: '以"那个唯一的 X"形式指称对象的表达式。',
  b: '[[罗素]]1905 年提出摹状词理论，主张"法国国王是秃子"这类句子包含存在断言，因而可判定真假。\n\n它直接引发[[预设]]与[[指称]]问题的讨论。',
  br: 'br-philosophy', by: 'sc-russell', dm: 'dm-meaning',
});

// ───────── 认知语义学概念 ─────────
C('cp-frame', '框架', {
  a: ['frame'],
  y: 1982, p: '1982—',
  s: '与某个情景相关的概念结构，词义依赖整个框架而非孤立特征。',
  b: '[[菲尔莫尔]]1982 年提出。经典案例是"商业交易"框架：买、卖、付钱、顾客、货物都在同一框架中。\n\n[[框架语义学]]的核心单位，[[语料库语言学]]的[[搭配]]分析可以视为框架的经验证据。',
  br: 'br-semantics', by: 'sc-fillmore', sc: 'sm-cognitive', dm: 'dm-meaning',
});
C('cp-prototype', '原型', {
  a: ['prototype'],
  y: 1975, p: '1975—',
  s: '范畴中最具代表性、认知上最突显的成员。',
  b: '[[罗施]]1975 年通过实验提出。范畴边界是模糊的，成员有典型性梯度。\n\n它直接反驳经典范畴理论，是[[原型范畴理论]]的核心概念，也影响了[[音位]]与[[词类]]的认知研究。',
  br: 'br-cognitive', by: 'sc-rosch', sc: 'sm-cognitive', dm: 'dm-meaning',
});
C('cp-categorization', '范畴化', {
  a: ['categorization'],
  y: 1978, p: '1970s—',
  s: '把经验归入范畴的认知过程，是语言与思维的基础。',
  b: '经典范畴理论主张充分必要条件，[[原型范畴理论]]主张[[原型]]与家族相似。范畴层级中有基本层次（椅子比家具、摇椅更基本）。',
  br: 'br-cognitive', by: 'sc-rosch', sc: 'sm-cognitive', dm: 'dm-mind',
});
C('cp-image-schema', '意象图式', {
  a: ['image schema'],
  y: 1987, p: '1987—',
  s: '由身体经验抽象出的空间—动觉结构，如容器、路径、平衡、力量。',
  b: '[[约翰逊]]1987 年《心中之身》系统提出。意象图式是[[概念隐喻]]的源域基础：抽象概念通过它们被理解。',
  br: 'br-cognitive', by: 'sc-johnson', sc: 'sm-cognitive', dm: 'dm-mind',
});
C('cp-metonymy', '转喻', {
  a: ['metonymy'],
  y: 1980, p: '1980—',
  s: '用同一认知域中突显的部分指代整体或另一部分。',
  b: '[[莱考夫]]与[[约翰逊]]1980 年把它与[[概念隐喻]]并列为基本认知机制。区别是：转喻在同一域内映射，隐喻跨域映射。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-meaning',
});
C('cp-mental-space', '心理空间', {
  a: ['mental space'],
  y: 1985, p: '1985—',
  s: '话语理解中临时建构的局部概念结构。',
  b: '[[福柯涅]]1985 年提出。心理空间是[[概念整合理论]]的基础构件，也是解释[[预设]]与反事实推理的重要工具。',
  br: 'br-cognitive', by: 'sc-fauconnier', sc: 'sm-cognitive', dm: 'dm-mind',
});
C('cp-construal', '识解', {
  a: ['construal'],
  y: 1987, p: '1987—',
  s: '说话人以不同方式组织同一场景的认知能力：视角、凸显、精细度。',
  b: '[[兰盖克]]1987 年提出。识解是[[认知语法]]的核心机制：同一场景的不同表达方式源于不同的识解方式，而非不同的语义内容。',
  br: 'br-cognitive', by: 'sc-langacker', sc: 'sm-cognitive', dm: 'dm-meaning',
});
C('cp-icm', '理想化认知模型', {
  a: ['Idealized Cognitive Model', 'ICM'],
  y: 1987, p: '1987—',
  s: '由多个认知模型组成的、理想化了的知识结构。',
  b: '[[莱考夫]]1987 年提出。它解释[[原型]]效应的来源，也解释"单身汉""母亲"这类词的文化性多义。',
  br: 'br-cognitive', by: 'sc-lakoff', sc: 'sm-cognitive', dm: 'dm-mind',
});
C('cp-embodiment', '具身性', {
  a: ['embodiment'],
  y: 1987, p: '1980s—',
  s: '语言与概念系统植根于身体经验与感知运动系统。',
  b: '[[认知语言学]]的基本主张，也是[[体验哲学]]的核心。[[意象图式]]、[[概念隐喻]]、空间表达研究都建立在具身性之上。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-mind',
});

// ───────── 理论 ─────────
T('th-structural-semantics', '结构主义语义学', {
  a: ['Structural Semantics'],
  y: 1931, p: '1930s—1970s',
  s: '词义由语义系统内部的对立关系决定，可用成分分析刻画。',
  b: '以[[特里尔]]的[[语义场]]、[[卡茨]]的[[成分分析]]与[[莱昂斯]]的词义关系研究为代表。它把[[结构主义]]的方法搬到意义层面。',
  br: 'br-semantics', by: 'sc-trier', sc: 'sm-structuralism', dm: 'dm-meaning',
  cn: ['cp-semantic-field', 'cp-componential'],
});
T('th-formal-semantics', '形式语义学', {
  a: ['Formal Semantics', '蒙塔古语法'],
  y: 1970, p: '1970—',
  s: '用逻辑与模型论方法刻画自然语言意义，意义即真值条件。',
  b: '[[蒙塔古]]1970 年代提出。它把[[范畴语法]]与逻辑语义学结合，主张自然语言与人工语言在形式上并无本质区别。\n\n核心概念有[[命题]]、[[量词]]、[[预设]]、[[真值条件]]；与[[认知语义学]]在"意义是否可完全形式化"上对立。',
  br: 'br-semantics', by: 'sc-montague', sc: 'sm-formalism', dm: 'dm-meaning',
  cn: ['cp-proposition', 'cp-quantifier', 'cp-truth-condition'], rv: 'th-cognitive-semantics',
});
T('th-truth-conditional', '真值条件语义学', {
  a: ['Truth-conditional Semantics'],
  y: 1967, p: '1967—',
  s: '知道一个句子的意义就是知道它为真的条件。',
  b: '[[戴维森]]1967 年提出。它是[[形式语义学]]的哲学基础，也把[[语言哲学]]与[[语义学]]连接起来。',
  br: 'br-semantics', by: 'sc-davidson', dm: 'dm-meaning', cn: 'cp-truth-condition',
});
T('th-frame-semantics', '框架语义学', {
  a: ['Frame Semantics'],
  y: 1982, p: '1982—',
  s: '词义由它所激活的[[框架]]决定，意义依赖百科知识。',
  b: '[[菲尔莫尔]]1982 年提出。它源于[[格语法]]，主张理解一个词就是理解它所在的整个情景框架。\n\n它直接影响[[构式语法]]与词典编纂，也是[[语料库语言学]][[搭配]]研究的理论支撑。',
  br: 'br-semantics', by: 'sc-fillmore', sc: 'sm-cognitive', dm: 'dm-meaning', up: 'th-case-grammar',
  cn: 'cp-frame',
});
T('th-cognitive-semantics', '认知语义学', {
  a: ['Cognitive Semantics'],
  y: 1987, p: '1980s—',
  s: '意义是概念化的结果，与认知过程不可分离，不能完全形式化。',
  b: '[[莱考夫]]、[[杰肯道夫]]等提出。核心主张：意义是[[识解]]与[[范畴化]]的产物，[[意象图式]]、[[心理空间]]、[[概念整合理论]]是主要分析工具。\n\n它明确反对[[形式语义学]]的客观主义语义观。',
  br: 'br-semantics', by: ['sc-lakoff', 'sc-jackendoff'], sc: 'sm-cognitive', dm: 'dm-meaning',
  cn: ['cp-construal', 'cp-image-schema', 'cp-mental-space'],
});
T('th-prototype-theory', '原型范畴理论', {
  a: ['Prototype Theory', '原型理论'],
  y: 1975, p: '1975—',
  s: '范畴由[[原型]]与家族相似性组织，边界模糊、成员有典型性梯度。',
  b: '[[罗施]]1975 年提出，[[莱考夫]]1987 年扩展为[[理想化认知模型]]。它是对经典范畴理论的替代，也是[[认知语言学]]的起点之一。\n\n它对[[词类]]、[[音位]]、[[构式]]等语言单位的边界问题都有解释力。',
  br: 'br-cognitive', by: 'sc-rosch', sc: 'sm-cognitive', dm: 'dm-mind', dm2: 'dm-meaning',
  cn: ['cp-prototype', 'cp-categorization'],
});
T('th-conceptual-metaphor', '概念隐喻理论', {
  a: ['Conceptual Metaphor Theory', '概念隐喻'],
  y: 1980, p: '1980—',
  s: '隐喻不是修辞装饰，而是用一个概念域理解另一个概念域的认知机制。',
  b: '[[莱考夫]]与[[约翰逊]]1980 年《我们赖以生存的隐喻》提出。经典例子：争论是战争、时间是金钱。\n\n隐喻由[[意象图式]]提供源域结构，[[转喻]]则是同一域内的映射。',
  br: 'br-cognitive', by: ['sc-lakoff', 'sc-johnson'], sc: 'sm-cognitive', dm: 'dm-meaning',
  cn: ['cp-metonymy', 'cp-image-schema'], wk: 'wk-metaphors',
});
T('th-blending', '概念整合理论', {
  a: ['Conceptual Blending Theory', '融合理论', '概念整合'],
  y: 2002, p: '2002—',
  s: '两个或多个[[心理空间]]整合成新的合成空间，产生浮现意义。',
  b: '[[福柯涅]]与[[透纳]]2002 年《我们思考的方式》系统提出。它解释了隐喻、反事实、幽默与语法构式的在线建构过程。',
  br: 'br-cognitive', by: ['sc-fauconnier', 'sc-turner'], sc: 'sm-cognitive', dm: 'dm-mind',
  cn: 'cp-mental-space',
});

// ───────── 学者 ─────────
S('sc-frege', '弗雷格', {
  a: ['Gottlob Frege', 'Frege'],
  y: 1848, p: '1848-1925',
  s: '现代逻辑与分析哲学的奠基者，区分意义与指称。',
  b: '德国逻辑学家。1892 年《论意义与指称》区分 sense 与 reference，1879 年把[[量词]]引入逻辑，直接奠基[[形式语义学]]与[[语言哲学]]。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-russell', '罗素', {
  a: ['Bertrand Russell', 'Russell'],
  y: 1872, p: '1872-1970',
  s: '摹状词理论与逻辑原子主义的提出者。',
  b: '英国哲学家。1905 年提出[[摹状词]]理论，主张表面主语并非真正指称表达式，引发[[预设]]与指称问题的长期讨论。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-montague', '蒙塔古', {
  a: ['Richard Montague', 'Montague'],
  y: 1930, p: '1930-1971',
  s: '形式语义学的创立者。',
  b: '美国逻辑学家。1970 年代提出蒙塔古语法，主张自然语言意义可以用模型论方法严格刻画，奠定[[形式语义学]]。',
  br: 'br-semantics', sc: 'sm-formalism', dm: 'dm-meaning',
});
S('sc-davidson', '戴维森', {
  a: ['Donald Davidson', 'Davidson'],
  y: 1917, p: '1917-2003',
  s: '真值条件意义论的提出者。',
  b: '美国哲学家。1967 年提出"意义即[[真值条件]]"，并发展事件语义学与[[语言哲学]]中的解释理论。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-katz', '卡茨', {
  a: ['Jerrold Katz', 'Katz'],
  y: 1932, p: '1932-2002',
  s: '成分分析与解释语义学的代表。',
  b: '美国语言学家。1963 年与[[福多]]提出[[成分分析]]，后主张语义由解释规则处理，与[[生成语义学]]展开论战。',
  br: 'br-semantics', sc: 'sm-formalism', dm: 'dm-meaning',
});
S('sc-trier', '特里尔', {
  a: ['Jost Trier', 'Trier'],
  y: 1884, p: '1884-1970',
  s: '语义场理论的提出者。',
  b: '德国语言学家。1931 年提出[[语义场]]，主张词义由它在词汇系统中的位置决定，是[[结构主义语义学]]的奠基者。',
  br: 'br-semantics', sc: 'sm-structuralism', dm: 'dm-meaning',
});
S('sc-rosch', '罗施', {
  a: ['Eleanor Rosch', 'Rosch'],
  y: 1938, p: '1938-',
  s: '原型范畴理论的提出者。',
  b: '美国认知心理学家。1975 年通过颜色词与范畴实验提出[[原型]]与基本层次范畴，奠定[[原型范畴理论]]。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-mind',
});
S('sc-johnson', '约翰逊', {
  a: ['Mark Johnson', 'Johnson'],
  y: 1949, p: '1949-',
  s: '意象图式理论与体验哲学的提出者之一。',
  b: '美国哲学家。1987 年《心中之身》提出[[意象图式]]，1999 年与[[莱考夫]]合著《体验哲学》，共同奠定[[认知语言学]]的哲学基础。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-mind',
});
S('sc-fauconnier', '福柯涅', {
  a: ['Gilles Fauconnier', 'Fauconnier'],
  y: 1951, p: '1951-',
  s: '心理空间与概念整合理论的提出者。',
  b: '法国语言学家。1985 年提出[[心理空间]]，2002 年与[[透纳]]提出[[概念整合理论]]。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-mind',
});
S('sc-turner', '透纳', {
  a: ['Mark Turner', 'Turner'],
  y: 1952, p: '1952-',
  s: '概念整合理论的共同提出者。',
  b: '美国认知语言学家。与[[福柯涅]]2002 年提出[[概念整合理论]]，研究隐喻、叙事与思维的关系。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-mind',
});
S('sc-talmy', '泰尔米', {
  a: ['Leonard Talmy', 'Talmy'],
  y: 1942, p: '1942-',
  s: '认知语义学与事件结构研究的代表。',
  b: '美国语言学家。研究[[意象图式]]、力量动态与事件框架，提出动词框架语言与卫星框架语言的类型区分，直接影响[[语言类型学]]。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-meaning',
});
