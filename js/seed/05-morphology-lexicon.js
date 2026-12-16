// 形态学与词汇学。参考：胡壮麟《语言学教程》第 3 章、上外《什么是形态学》《什么是词汇-语法》、
// 叶蜚声《语言学纲要》第 3 章。
import { T, S, C, R } from './kit.js';

// ───────── 形态学 ─────────
C('cp-morpheme', '语素', {
  a: ['morpheme', '词素'],
  y: 1895, p: '1890s—',
  s: '语言中最小的音义结合单位。',
  b: '[[博杜恩]]提出概念。分自由语素与黏着语素；按功能分[[词根]]与[[词缀]]。\n\n汉语"有没有形态"的争论，实质是语素与词的划界问题。',
  br: 'br-morphology', by: 'sc-baudouin', dm: 'dm-structure',
});
C('cp-morph', '形素', {
  a: ['morph'],
  y: 1933, p: '1930s—',
  s: '语素在具体词中的语音实现形式。',
  b: '语素是抽象单位，形素是它的具体表现；同一语素的不同形素互为[[语素变体]]。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-allomorph', '语素变体', {
  a: ['allomorph'],
  y: 1933, p: '1930s—',
  s: '同一语素在不同环境中出现的不同形式。',
  b: '如英语复数语素 -s / -es / -en / 零形式。变体的选择由[[形态音位学]]规则决定。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-root', '词根', {
  a: ['root'],
  y: 1895, p: '19世纪—',
  s: '词中承载基本词汇意义的语素。',
  b: '分自由词根（可独立成词）与非自由词根（必须与[[词缀]]结合）。与[[词干]]不同：词干可以包含词根与派生词缀。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-affix', '词缀', {
  a: ['affix'],
  y: 1895, p: '19世纪—',
  s: '附加在词根或词干上改变意义或语法功能的黏着语素。',
  b: '按位置分前缀、后缀、中缀；按功能分[[屈折]]词缀与[[派生]]词缀。类词缀是词汇化的过渡形态。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-stem', '词干', {
  a: ['stem'],
  y: 1895, p: '19世纪—',
  s: '去掉屈折词缀后剩下的部分，是屈折变化所依附的基础。',
  b: '与[[词根]]的区别：词干可以包含派生词缀（如英语 "national" 是 "nationally" 的词干）。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-inflection', '屈折', {
  a: ['inflection', '屈折变化'],
  y: 1895, p: '19世纪—',
  s: '改变词的语法形式但不改变词类与词汇意义的过程。',
  b: '英语的时、体、数、格、级都属于屈折。屈折词缀是封闭类、规则性强。\n\n与[[派生]]的经典区别：屈折不改变词类，派生改变词类或意义。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-derivation', '派生', {
  a: ['derivation'],
  y: 1895, p: '19世纪—',
  s: '通过加词缀或内部变化产生新词的过程。',
  b: '派生可以改变词类（nation → national）或只改变意义（happy → unhappy）。与[[屈折]]相对。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-compounding', '复合', {
  a: ['compounding'],
  y: 1895, p: '19世纪—',
  s: '把两个或多个词根组合成新词。',
  b: '复合词有递归性，内部存在句法与语义关系，是[[词汇化]]研究的重点，也是[[认知语言学]]讨论"今天的词法曾是昨天的句法"的证据。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-abbreviation', '缩略', {
  a: ['abbreviation', '缩略词'],
  y: 1900, p: '20世纪—',
  s: '通过截短、首字母拼合等方式构成的简略形式。',
  b: '包括截短词（ad → advertisement）、首字母缩略词（UFO）、拼合词（coronasomnia）。是构词中受社会因素影响最明显的一类。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-backformation', '逆成', {
  a: ['back-formation'],
  y: 1890, p: '19世纪—',
  s: '从已有名词去掉词缀"逆向"造出新动词。',
  b: '如 editor → edit、babysitter → babysit。它说明[[派生]]的方向可以与历史方向相反，是[[类推]]在构词中的体现。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-conversion', '转类', {
  a: ['conversion', '零派生'],
  y: 1890, p: '19世纪—',
  s: '词形不变而词类改变。',
  b: '如英语 water 由名词转作动词。零派生是[[派生]]的一种极端情形，也说明[[词类]]边界并非绝对。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-morphophonology', '形态音位学', {
  a: ['morphophonology'],
  y: 1933, p: '1930s—',
  s: '研究形态变化中语音交替规律的分支。',
  b: '处于[[形态学]]与[[音系学]]的交界：[[语素变体]]的选择规则、[[底层形式]]的确定都属此列。',
  br: 'br-morphology', dm: 'dm-structure',
});
C('cp-isolating', '孤立语', {
  a: ['isolating language', '词根语'],
  y: 1836, p: '1836—',
  s: '词形不变化、语法关系靠语序与虚词表示的语言类型。',
  b: '[[洪堡特]]形态三分之一。典型代表是汉语、越南语。与[[黏着语]]、[[屈折语]]、[[复综语]]共同构成[[形态类型]]。',
  br: 'br-typology', by: 'sc-humboldt', dm: 'dm-universals',
});
C('cp-agglutinative', '黏着语', {
  a: ['agglutinative language'],
  y: 1836, p: '1836—',
  s: '每个语法意义由一个可分离的词缀表示、词缀之间界限分明的语言类型。',
  b: '[[洪堡特]]形态三分之一。典型代表是土耳其语、日语、芬兰语。',
  br: 'br-typology', by: 'sc-humboldt', dm: 'dm-universals',
});
C('cp-inflectional-lang', '屈折语', {
  a: ['inflectional language', '融合语'],
  y: 1836, p: '1836—',
  s: '一个词缀同时表示多个语法范畴、词干与词缀融合的语言类型。',
  b: '[[洪堡特]]形态三分之一。典型代表是拉丁语、俄语、德语。',
  br: 'br-typology', by: 'sc-humboldt', dm: 'dm-universals',
});
C('cp-polysynthetic', '复综语', {
  a: ['polysynthetic language', '多式综合语'],
  y: 1836, p: '1836—',
  s: '一个词可以包含多个词根与大量词缀、相当于其他语言里一个句子的语言类型。',
  b: '[[洪堡特]]形态三分之一。典型代表是因纽特语、许多美洲印第安语言。',
  br: 'br-typology', by: 'sc-humboldt', dm: 'dm-universals',
});
C('cp-morphological-type', '形态类型', {
  a: ['morphological typology'],
  y: 1836, p: '1836—',
  s: '按词的内部结构给语言分类：孤立、黏着、屈折、复综。',
  b: '[[洪堡特]]1836 年提出三分法，后人补入复综语。[[语言类型学]]的经典框架，但现实语言多处于连续统上。',
  br: 'br-typology', by: 'sc-humboldt', dm: 'dm-universals',
  ct: ['cp-isolating', 'cp-agglutinative', 'cp-inflectional-lang', 'cp-polysynthetic'],
});

T('th-distributed-morphology', '分布形态学', {
  a: ['Distributed Morphology', 'DM'],
  y: 1993, p: '1993—',
  s: '词法与句法由同一套运算完成，词是在句法推导中生成的。',
  b: '[[哈勒]]与[[马兰茨]]1993 年提出。主张[[语素]]不是[[词库]]里的现成单位，而是在句法推导中由特征束与词汇插入生成。\n\n它是[[形式主义]]内部对[[词库]]与[[形态学]]关系的重新安排。',
  br: 'br-morphology', by: ['sc-halle', 'sc-marantz'], sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-lexicon', '词库', {
  a: ['lexicon'],
  y: 1965, p: '1960s—',
  s: '说话人头脑中储存的词汇与形态信息的总和。',
  b: '在[[形式主义]]中指词项与词法规则的集合；在[[心理语言学]]中对应[[心理词典]]。[[分布形态学]]主张词库几乎为空，词由句法生成。',
  br: 'br-lexicology', dm: 'dm-structure',
});
T('th-natural-morphology', '自然形态学', {
  a: ['Natural Morphology'],
  y: 1985, p: '1985—',
  s: '形态过程有认知与交际上的自然基础，形态类型可按自然度排列。',
  b: '[[德雷斯勒]]1985 年提出。主张形态变化受普遍倾向制约（构词优先于屈折、类推优先于规则），与[[自然音系学]]思路一致。',
  br: 'br-morphology', by: 'sc-dressler', dm: 'dm-structure',
});

// ───────── 词汇学 ─────────
C('cp-word', '词', {
  a: ['word'],
  y: 1933, p: '1930s—',
  s: '能独立运用的最小音义结合单位。',
  b: '词是[[语素]]与[[词位]]之间的中间层级：语素是最小意义单位，词位是抽象的词，词是具体形式。\n\n汉语的"字"与词的关系是汉语研究的基本问题之一。',
  br: 'br-lexicology', dm: 'dm-structure',
});
C('cp-lexeme', '词位', {
  a: ['lexeme'],
  y: 1933, p: '1930s—',
  s: '抽象的词汇单位，一个词位的不同屈折形式属于同一个词位。',
  b: '如 run、runs、ran、running 是同一词位的不同形式。[[词典学]]的词条以词位为单位，[[语料库语言学]]的[[型次比]]统计也以词位为基准。',
  br: 'br-lexicology', dm: 'dm-structure',
});
C('cp-collocation', '搭配', {
  a: ['collocation'],
  y: 1961, p: '1960s—',
  s: '词与词在真实语料中反复共现的倾向。',
  b: '[[语料库语言学]]的核心概念，[[辛克莱]]的[[扩展意义单位]]模型的起点。搭配是[[组合关系与聚合关系]]中组合轴的操作化。\n\n词典编纂与二语教学都直接依赖搭配信息。',
  br: 'br-lexicology', dm: 'dm-structure',
});
C('cp-idiom', '习语', {
  a: ['idiom'],
  y: 1933, p: '1930s—',
  s: '整体意义不能由组成部分意义推出的固定表达。',
  b: '习语是[[词汇化]]的典型产物，也是[[构式语法]]讨论的经典材料：形式—意义配对不可拆解。',
  br: 'br-lexicology', dm: 'dm-meaning',
});
C('cp-lexicalization', '词汇化', {
  a: ['lexicalization'],
  y: 1971, p: '1970s—',
  s: '某个概念或句法组合被打包成词汇单位的过程。',
  b: '与[[语法化]]方向相反：语法化是实词变虚，词汇化是组合凝固成词。"今天的词法曾是昨天的句法"说的正是词汇化。',
  br: 'br-lexicology', dm: 'dm-change',
});
C('cp-type-token', '型次比', {
  a: ['type-token ratio', 'TTR'],
  y: 1930, p: '1930s—',
  s: '语料中不同词形（型）数与总词次（次）数之比，衡量词汇丰富度。',
  b: '[[语料库语言学]]的基本统计量。受文本长度影响，跨语料比较需用标准化型次比。',
  br: 'br-corpus', dm: 'dm-structure',
});

S('sc-marantz', '马兰茨', {
  a: ['Alec Marantz', 'Marantz'],
  y: 1958, p: '1958-',
  s: '分布形态学的共同提出者。',
  b: '美国语言学家。1993 年与[[哈勒]]提出[[分布形态学]]，主张[[语素]]在句法推导中生成。',
  br: 'br-morphology', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-dressler', '德雷斯勒', {
  a: ['Wolfgang Dressler', 'Dressler'],
  y: 1939, p: '1939-',
  s: '自然形态学与文本语言学的代表。',
  b: '奥地利语言学家。1985 年提出[[自然形态学]]，主张形态过程有认知与交际上的自然基础；后期推动[[语篇语言学]]的跨学科研究。',
  br: 'br-morphology', dm: 'dm-structure',
});
