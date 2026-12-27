// 补遗：散落在各分支、但在前面的模块里被正文引用却尚未定义的条目。
// 归位原则：按学科分支挂靠，内容与所在分支的模块保持一致。
import { T, S, C, R } from './kit.js';

// ───────── 音系学 ─────────
C('cp-feature-geometry', '特征几何', {
  a: ['feature geometry'],
  y: 1985, p: '1980s—',
  s: '把区别特征组织成有层级的树状结构，节点之间可以独立扩散或删除。',
  b: '[[克莱门茨]]1985 年提出。它解决了[[自主音段音系学]]中"一组特征一起变化"的难题：特征按层级聚成节点（如喉部节点、软腭节点）。\n\n是当代音系表征的标准框架之一。',
  br: 'br-phonology', dm: 'dm-sound', cn: 'cp-distinctive-feature',
});
T('th-prosodic-phonology', '韵律音系学', {
  a: ['Prosodic Phonology', '韵律音系学理论'],
  y: 1986, p: '1980s—',
  s: '音系规则的作用域由韵律层级（音步、音系词、音系短语）决定，而非由句法成分决定。',
  b: '[[塞尔柯克]]与内斯波尔 1986 年提出。它把[[韵律层级]]当作音系与句法之间的接口，解释为什么同样的规则在词内、词间、短语间表现不同。\n\n与[[优选论]]结合后成为当代音系学的主流框架之一。',
  br: 'br-phonology', by: 'sc-selkirk', dm: 'dm-sound', cn: 'cp-prosodic-hierarchy',
});

// ───────── 句法学 ─────────
C('cp-theta-criterion', '题元准则', {
  a: ['theta criterion', 'θ-准则'],
  y: 1981, p: '1981—',
  s: '每个题元角色必须被指派给一个论元，每个论元也只能承担一个题元角色。',
  b: '[[管辖与约束理论]]的核心原则之一。它把[[题元角色]]与句法位置一一对应，是[[移位]]与[[语迹]]分析的依据。\n\n[[最简方案]]保留了"论元结构必须被满足"的精神，但不再把它当作独立的句法层面。',
  br: 'br-syntax', dm: 'dm-structure', cn: 'cp-theta-role',
});
T('th-interpretive-semantics', '解释语义学', {
  a: ['Interpretive Semantics'],
  y: 1963, p: '1960s—',
  s: '语义不由深层结构生成，而由表层结构按解释规则读出。',
  b: '[[卡茨]]与[[福多]]1963 年提出语义标记理论，[[乔姆斯基]]1965 年标准理论采纳其基本立场。\n\n它与[[生成语义学]]的争论（语义在深层还是表层）是 60—70 年代形式语言学最激烈的论战，最终以生成语义学阵营分裂告终。',
  br: 'br-syntax', by: ['sc-katz', 'sc-fodor'], sc: 'sm-formalism', dm: 'dm-meaning',
  rv: 'th-generative-semantics',
});
T('th-conceptual-semantics', '概念语义学', {
  a: ['Conceptual Semantics'],
  y: 1983, p: '1980s—',
  s: '句法结构由概念结构（语义表征）生成，意义就是心智中的概念结构。',
  b: '[[杰肯道夫]]1983 年提出。它反对[[形式语义学]]的真值条件路径，主张语义表征与[[心理词典]]中的概念结构同构。\n\n它与[[认知语义学]]立场接近，但坚持形式化与可计算性。',
  br: 'br-semantics', by: 'sc-jackendoff', dm: 'dm-meaning', cn: 'cp-mental-lexicon',
});

// ───────── 文体学 ─────────
T('th-poetics', '诗学', {
  a: ['poetics', '诗学功能'],
  y: 1960, p: '1960—',
  s: '语言指向自身形式与结构的功能，是文学语言与语言艺术的根本特征。',
  b: '[[雅各布森]]1960 年六功能模型中的"诗学功能"：讯息指向讯息本身。它把[[文体学]]与文学研究接到语言学基础上。\n\n诗学功能并不限于诗歌，广告、谜语、双关都靠它运作。',
  br: 'br-stylistics', by: 'sc-jakobson', dm: 'dm-function', cn: 'cp-foregrounding',
});

// ───────── 概念 ─────────
C('cp-rule', '规则', {
  a: ['rule'],
  y: 1957, p: '1950s—',
  s: '语言中"如果出现 X 就变成 Y"的条件性操作，是语法与音系描写的核心单位。',
  b: '[[音系规则]]与[[短语结构规则]]是两种基本形态。[[转换生成语法]]把规则系统当作语法的全部内容。\n\n[[儿童语言]]中的[[过度规则化]]证明儿童习得的正是规则，而不是逐条记忆的形式。',
  br: 'br-syntax', dm: 'dm-structure', cn: 'cp-phonological-rule',
});

// ───────── 学者 ─────────
S('sc-ross', '罗斯', {
  a: ['John Robert Ross', 'J. R. Ross'],
  y: 1938, p: '1938-',
  s: '以研究句法移位中的岛屿限制著称。',
  b: '美国语言学家。1967 年在麻省理工学院提交博士论文 Constraints on Variables in Syntax，讨论哪些句法结构会限制成分移出，提出多种岛屿限制。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-rose', '戴维·罗斯', {
  a: ['David Rose', 'D. Rose'],
  y: 1957, p: '1957-',
  s: '评价系统与语域研究的重要发展者。',
  b: '澳大利亚语言学家。与[[马丁]]合作发展[[评价系统]]与[[语域理论]]，并把系统功能语言学用于读写教育与[[批评话语分析]]。',
  br: 'br-textling', sc: 'sm-functionalism', dm: 'dm-function',
});
S('sc-barhillel', '巴尔—希勒尔', {
  a: ['Yehoshua Bar-Hillel', 'Bar-Hillel'],
  y: 1915, p: '1915-1975',
  s: '范畴语法与机器翻译早期研究的代表。',
  b: '以色列逻辑学家、语言学家。1953 年用形式记号描述[[范畴语法]]中的句法组合。1960 年以歧义消解为例，讨论全自动高质量机器翻译为何需要语言之外的知识。',
  br: 'br-syntax', dm: 'dm-structure', dm2: 'dm-computation',
});
S('sc-fodor', '福多', {
  a: ['Jerry Fodor', 'Fodor'],
  y: 1935, p: '1935-2017',
  s: '心理模块性与思想语言假说的提出者。',
  b: '美国哲学家、认知科学家。1963 年与[[卡茨]]提出语义标记理论（[[解释语义学]]），1983 年提出心智模块性与"思想语言"假说，主张思维有独立的表征系统。',
  br: 'br-philosophy', dm: 'dm-mind', dm2: 'dm-meaning',
});
S('sc-lyons', '莱昂斯', {
  a: ['John Lyons', 'Lyons'],
  y: 1932, p: '1932-2020',
  s: '结构主义语义学与语义学教科书作者。',
  b: '英国语言学家。1963 年《结构主义语义学》把[[语义场]]与[[成分分析]]系统化，1977 年《语义学》两卷本长期是英语世界语义学标准教材。',
  br: 'br-semantics', dm: 'dm-meaning',
});
S('sc-jackson', '杰克逊', {
  a: ['Frank Jackson', 'Jackson'],
  y: 1943, p: '1943-',
  s: '二维语义学与"玛丽房间"论证的提出者。',
  b: '澳大利亚哲学家。1986 年提出"玛丽房间"思想实验，论证物理知识不等于关于体验的知识；1998 年提出二维语义学，用"认识论上的可能性"补充可能世界语义学。',
  br: 'br-philosophy', dm: 'dm-meaning', dm2: 'dm-mind',
});
S('sc-clements', '克莱门茨', {
  a: ['George N. Clements', 'Clements'],
  y: 1940, p: '1940-',
  s: '特征几何与音系表征理论的代表。',
  b: '美国音系学家。1985 年与休伊森提出[[特征几何]]，1990 年代研究音系与语音的接口问题。',
  br: 'br-phonology', dm: 'dm-sound',
});
S('sc-selkirk', '塞尔柯克', {
  a: ['Elisabeth Selkirk', 'Selkirk'],
  y: 1943, p: '1943-',
  s: '韵律音系学与音系—句法接口研究的代表。',
  b: '美国语言学家。1980 年代与内斯波尔提出[[韵律音系学]]，论证[[韵律层级]]是音系规则的作用域。',
  br: 'br-phonology', dm: 'dm-sound', dm2: 'dm-structure',
});

// ───────── 补充关系 ─────────
R('concept', 'th-gb', 'cp-theta-criterion');
R('concept', 'th-autosegmental', 'cp-feature-geometry');
R('influence', 'sc-fodor', 'sc-chomsky');
R('influence', 'sc-lyons', 'sc-trier');
