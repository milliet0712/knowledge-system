// 历史语言学、语言接触、语言类型学、对比语言学、文字学、手语语言学、语言哲学。
// 参考：叶蜚声、徐通锵《语言学纲要》第 7—8 章；刘润清《西方语言学流派》第 2—3 章；
// 胡壮麟《语言学教程》第 12 章；上外《什么是语言类型学》《什么是对比语言学》。
import { S, C, W, R } from './kit.js';

// ───────── 历史语言学概念 ─────────
C('cp-grimm-law', '格里姆定律', {
  a: ["Grimm's law", '第一次日耳曼音变'],
  y: 1822, p: '1822—',
  s: '印欧语辅音的第一次规律性音变：清塞音变擦音、浊塞音变清塞音、送气浊塞音变浊塞音。',
  b: '[[格里姆]]1822 年在《德语语法》中系统表述。它第一次证明语音变化不是杂乱无章的，而是有规律的。\n\n[[拉斯克]]更早发现了其中的对应关系；[[维尔纳定律]]则解释了看似例外的现象。',
  br: 'br-historical', by: 'sc-grimm', dm: 'dm-change', cn: 'cp-sound-change',
});
C('cp-verners-law', '维尔纳定律', {
  a: ["Verner's law"],
  y: 1875, p: '1875—',
  s: '日耳曼语清擦音的例外由原始印欧语重音位置决定：重音不在前一音节时清擦音浊化。',
  b: '[[维尔纳]]1875 年提出。它解释了[[格里姆定律]]的例外，并揭示重音与辅音变化的条件关系，是"语音变化有规律"这一信念的关键证据。\n\n它也是[[新语法学派]]"规律无例外"口号的直接来源。',
  br: 'br-historical', by: 'sc-verner', dm: 'dm-change', cn: 'cp-sound-change',
});
C('cp-analogy', '类推', {
  a: ['analogy'],
  y: 1878, p: '19世纪—',
  s: '按已有的模式改造不规则形式，使语言形式趋于整齐。',
  b: '[[奥斯托霍夫]]与[[布鲁格曼]]把它当作与语音规律并列的变化机制：英语过去式 went 被 wented/goed 类推，[[逆成]]也是类推的一种。\n\n[[新语法学派]]承认类推是规律的干扰因素，但坚持语音规律本身无例外。',
  br: 'br-historical', dm: 'dm-change', cn: 'cp-backformation',
});
C('cp-family-tree', '谱系树', {
  a: ['family tree', '谱系树模型'],
  y: 1853, p: '1853—',
  s: '把语言之间的亲属关系画成一棵分叉的树：共同祖先语分化成若干子语。',
  b: '[[施莱歇尔]]1853 年提出，1861—1862 年绘制印欧语系谱系树。它是[[历史比较法]]的直观表述，隐含"语言分化后不再接触"的假设。\n\n[[波浪说]]正是针对这一假设提出的替代模型。',
  br: 'br-historical', by: 'sc-schleicher', dm: 'dm-change', mt: 'mt-comparative',
});
C('cp-wave-model', '波浪说', {
  a: ['wave model', '波浪理论'],
  y: 1872, p: '1872—',
  s: '语言变化像波浪一样从某个中心向外扩散，不同创新可以在不同区域叠加。',
  b: '[[约翰内斯·施密特]]1872 年提出，用来解释[[谱系树]]无法说明的交叉对应与[[语言联盟]]现象。\n\n它强调地理扩散而非谱系分化，与[[语言接触]]研究直接相通。',
  br: 'br-historical', by: 'sc-j-schmidt', dm: 'dm-change', dm2: 'dm-contact',
});
C('cp-reconstruction', '重建', {
  a: ['reconstruction'],
  y: 1870, p: '19世纪—',
  s: '根据后代语言的对应关系推导出未见于文献的祖先语形式。',
  b: '分外部重建（比较亲属语言）与内部重建（比较同一语言内的交替形式）。[[历史比较法]]的核心操作，[[谱系树]]上的每个节点都是一个重建形式。\n\n重建形式带星号（*）表示未经文献证实，这是[[新语法学派]]确立的惯例。',
  br: 'br-historical', dm: 'dm-change', mt: 'mt-comparative',
});
C('cp-cognate-word', '同源词', {
  a: ['cognate'],
  y: 1850, p: '19世纪—',
  s: '从同一祖先语形式继承下来、因而形式与意义都对应的词。',
  b: '判断同源要看语音对应是否规律（如英语 father、德语 Vater、拉丁语 pater）。[[历史比较法]]正是靠同源词建立[[谱系树]]。\n\n注意与[[借词]]区分：借词来自接触，不构成谱系证据。',
  br: 'br-historical', dm: 'dm-change',
});
C('cp-grammaticalization', '语法化', {
  a: ['grammaticalization', '语法化（虚化）'],
  y: 1912, p: '1912—',
  s: '实词逐渐失去词汇意义、获得语法功能的过程，如"will"从"意愿"变成将来时标记。',
  b: '梅耶 1912 年提出术语。典型路径：实词 → 虚词 → 词缀 → 屈折形式，常伴随语音弱化。\n\n它与[[词汇化]]方向相反，两者构成语言演变的两个方向；[[语言类型学]]据此解释形态类型的历时来源。',
  br: 'br-historical', by: 'sc-meillet', dm: 'dm-change', cn: 'cp-lexicalization',
});
C('cp-lexical-diffusion', '词汇扩散', {
  a: ['lexical diffusion'],
  y: 1969, p: '1969—',
  s: '语音变化不是整类音同时变，而是先出现在少数词上，再逐步扩散到全部词。',
  b: '[[王士元]]1969 年提出，直接挑战[[新语法学派]]"规律无例外"的假设。\n\n它把[[语言变异]]的共时观察与[[语言演变]]的历时过程连了起来：变化在完成之前表现为共时变异。',
  br: 'br-historical', by: 'sc-wang', dm: 'dm-change', cn: 'cp-variation',
});

// ───────── 语言接触概念 ─────────
C('cp-borrowing', '借词', {
  a: ['loanword', '外来词'],
  y: 1953, p: '1950s—',
  s: '从另一种语言借入的词，是语言接触最常见、最表层的结果。',
  b: '[[魏因赖希]]1953 年《语言接触》系统分析。借词可以进一步发生[[语法化]]，甚至被重新分析成固有词缀。\n\n与[[同源词]]不同：借词证明的是接触而非亲属关系。',
  br: 'br-contact', by: 'sc-weinreich', dm: 'dm-contact',
});
C('cp-language-union', '语言联盟', {
  a: ['Sprachbund', '语言区域'],
  y: 1928, p: '1920s—',
  s: '若干语言长期接触，在结构上趋同，却不构成亲属关系。',
  b: '典型例子是巴尔干语言联盟：保加利亚语、罗马尼亚语、希腊语、阿尔巴尼亚语共享后置定冠词等特征。\n\n[[波浪说]]为解释这类现象提供了模型；它是[[语言接触]]与[[语言类型学]]的交汇点。',
  br: 'br-contact', dm: 'dm-contact', dm2: 'dm-universals',
});
C('cp-pidgin', '皮钦语', {
  a: ['pidgin'],
  y: 1971, p: '1970s—',
  s: '接触中临时形成的、词汇与语法都高度简化的交际系统，通常没有母语使用者。',
  b: '词汇多来自主导语言，语法则混合多种来源并大幅简化（无屈折、少虚词）。\n\n当皮钦语被下一代当作母语习得并扩展出完整语法时，就成为[[克里奥尔语]]。',
  br: 'br-contact', dm: 'dm-contact',
});
C('cp-creole', '克里奥尔语', {
  a: ['creole'],
  y: 1971, p: '1970s—',
  s: '由皮钦语被母语化后发展出的、语法完整的混合语言。',
  b: '海地克里奥尔语、牙买加克里奥尔语是典型例子。[[底层]]假说认为克里奥尔语的语法主要来自被奴役者的母语。\n\n它是[[语言接触]]研究中最具争议的领域，也直接关系到[[第一语言习得]]与[[普遍语法]]的争论。',
  br: 'br-contact', dm: 'dm-contact', cn: 'cp-pidgin',
});
C('cp-substrate', '底层', {
  a: ['substrate', '底层语言'],
  y: 1933, p: '1930s—',
  s: '在语言转用中，被放弃的语言在胜利语言里留下的痕迹。',
  b: '与"上层"（superstrate，施加影响的强势语言）相对。[[克里奥尔语]]的语法常被归因于底层。\n\n底层痕迹是[[语言接触]]最隐蔽也最持久的证据。',
  br: 'br-contact', dm: 'dm-contact',
});
C('cp-language-shift', '语言转用', {
  a: ['language shift', '语言替换'],
  y: 1972, p: '1970s—',
  s: '一个言语社区放弃原有语言、改用另一种语言的过程。',
  b: '通常伴随[[语言态度]]的转变与双语过渡阶段。[[费什曼]]用"代际语言转用"刻画其节奏。\n\n它直接决定[[濒危语言]]的命运，也是[[语言规划与语言政策]]要处理的核心问题。',
  br: 'br-contact', by: 'sc-fishman', dm: 'dm-contact', dm2: 'dm-society',
  cn: ['cp-language-attitude', 'cp-endangered-language'],
});

// ───────── 语言类型学概念 ─────────
C('cp-word-order', '语序类型', {
  a: ['word order typology'],
  y: 1963, p: '1963—',
  s: '按基本语序把语言分成 SVO、SOV、VSO 等类型，并考察相关语序的关联。',
  b: '[[格林伯格]]1963 年提出基本语序类型与 45 条共性，其中最著名的是蕴含共性：前置词语言多为 VO，后置词语言多为 OV。\n\n语序类型是[[语言类型学]]最成熟的领域，也直接影响[[对比语言学]]与[[翻译学]]。',
  br: 'br-typology', by: 'sc-greenberg', dm: 'dm-universals', mt: 'mt-contrastive',
});
C('cp-language-universal', '语言共性', {
  a: ['linguistic universal'],
  y: 1963, p: '1963—',
  s: '人类所有语言（或绝大多数语言）共有的结构特征。',
  b: '分绝对共性（无一例外）与倾向性共性（统计显著）。[[格林伯格]]走归纳路线，[[乔姆斯基]]的[[普遍语法]]走演绎路线。\n\n[[标记性]]是共性研究中最重要的概念之一。',
  br: 'br-typology', by: 'sc-greenberg', dm: 'dm-universals', cn: 'cp-markedness',
});
C('cp-implicational-universal', '蕴含共性', {
  a: ['implicational universal'],
  y: 1963, p: '1963—',
  s: '形如"如果语言有特征 A，就一定有特征 B"的条件性共性。',
  b: '[[格林伯格]]的 45 条共性大多是蕴含共性。它把类型学从"分类"推进到"解释"，并且天然带有[[标记性]]含义：\n\n无标记项分布更广、更容易被借用。',
  br: 'br-typology', by: 'sc-greenberg', dm: 'dm-universals', cn: 'cp-language-universal',
});
C('cp-ergative', '作格', {
  a: ['ergative', '作格性'],
  y: 1935, p: '20世纪—',
  s: '不及物动词的主语与及物动词的宾语用同一格标记，及物动词的主语另用"作格"。',
  b: '藏语、格鲁吉亚语、巴斯克语是典型作格语言。作格—通格配列与[[题元角色]]的施事—受事划分并不一一对应，是[[语言类型学]]与[[句法学]]共同关注的问题。',
  br: 'br-typology', dm: 'dm-universals', dm2: 'dm-structure', cn: 'cp-theta-role',
});

// ───────── 文字学概念 ─────────
C('cp-morphemic-writing', '语素文字', {
  a: ['morphemic writing', '表意文字'],
  y: 100, p: '古代—',
  s: '一个字符对应一个语素（词或词素），不直接记录语音。',
  b: '汉字是典型的语素文字：字符与语素对应，同一个字符在不同方言里读音不同。\n\n它与[[音节文字]]、[[音素文字]]构成文字类型的三分。',
  br: 'br-writing', dm: 'dm-writing',
});
C('cp-syllabic-writing', '音节文字', {
  a: ['syllabic writing'],
  y: 100, p: '古代—',
  s: '一个字符对应一个音节。',
  b: '日文假名、彝文、克里线形文字是代表。音节文字适合音节结构简单、音节数量有限的语言。\n\n与[[语素文字]]、[[音素文字]]构成文字类型三分。',
  br: 'br-writing', dm: 'dm-writing',
});
C('cp-alphabetic-writing', '音素文字', {
  a: ['alphabetic writing', '拼音文字'],
  y: 100, p: '古代—',
  s: '一个字符对应一个音素，用少量字母拼写全部语音。',
  b: '希腊字母、拉丁字母、西里尔字母属此类。腓尼基字母是源头。\n\n音素文字要求对[[音位]]系统有分析能力，它的产生常被视为语音分析成熟的标志。',
  br: 'br-writing', dm: 'dm-writing', cn: 'cp-phoneme',
});
C('cp-liushu', '六书', {
  a: ['六书', 'six principles of Chinese characters'],
  y: 100, p: '汉代—',
  s: '汉代总结的汉字造字与用字六原则：象形、指事、会意、形声、转注、假借。',
  b: '[[许慎]]《说文解字》系统阐述。形声字占汉字绝大多数，是[[语素文字]]中唯一带表音成分的类型。\n\n它是汉语音韵学与文字学的共同起点。',
  br: 'br-writing', by: 'sc-xushen', dm: 'dm-writing',
});
C('cp-written-language', '书面语', {
  a: ['written language'],
  y: 100, p: '古代—',
  s: '以文字为载体、有规范形式与独立词汇语法系统的语言变体。',
  b: '书面语一旦形成就会与口语拉开距离，形成[[双言制]]式的分工（如文言与白话）。\n\n[[语篇语言学]]与[[文体学]]主要研究书面语；[[文字学]]研究它的物质形式。',
  br: 'br-writing', dm: 'dm-writing', cn: 'cp-diglossia',
});

// ───────── 手语语言学 ─────────
C('cp-sign-language', '手语', {
  a: ['sign language'],
  y: 1960, p: '1960s—',
  s: '以手势、面部表情与身体动作构成的自然语言，具备与有声语言同等的结构复杂度。',
  b: '[[斯托科]]1960 年证明美国手语具有音系结构（手形、位置、运动），手语语言学由此成立。\n\n手语研究直接冲击"语言必须有声音"的假设，也是[[普遍语法]]与[[语言类型学]]的重要证据来源。',
  br: 'br-sign', by: 'sc-stokoe', dm: 'dm-nature', dm2: 'dm-structure',
});

// ───────── 语言哲学概念 ─────────
C('cp-reference', '指称', {
  a: ['reference', '所指'],
  y: 1892, p: '1892—',
  s: '语言表达式与世界中的对象之间的关联。',
  b: '[[弗雷格]]1892 年区分意义与指称：同一对象可以有不同表达式（"晨星"与"暮星"）。[[罗素]]用[[摹状词]]理论处理不存在的对象。\n\n[[克里普克]]与[[普特南]]的因果指称理论主张名称直接指向对象，不经由意义。',
  br: 'br-philosophy', dm: 'dm-meaning', cn: 'cp-sense-reference',
});
C('cp-language-game', '语言游戏', {
  a: ['language game', 'Sprachspiel'],
  y: 1953, p: '1953—',
  s: '语言的意义在于它在具体活动形式中的使用，脱离使用情境谈意义没有意义。',
  b: '[[维特根斯坦]]后期《哲学研究》提出。"意义即使用"是这一立场的口号，它直接启发了[[言语行为理论]]与[[语用学]]的诞生。\n\n与[[家族相似]]一起构成对本质主义意义观的否定。',
  br: 'br-philosophy', by: 'sc-wittgenstein', dm: 'dm-meaning', dm2: 'dm-context',
});
C('cp-family-resemblance', '家族相似', {
  a: ['family resemblance'],
  y: 1953, p: '1953—',
  s: '一个范畴的成员之间只有重叠交错的相似性，没有共同的本质属性。',
  b: '[[维特根斯坦]]以"游戏"为例：没有哪一条特征为所有游戏共有。\n\n它与[[原型范畴理论]]、[[范畴化]]研究直接呼应，是[[认知语言学]]反本质主义的哲学来源。',
  br: 'br-philosophy', by: 'sc-wittgenstein', dm: 'dm-meaning', cn: 'cp-prototype',
});
C('cp-translation-indeterminacy', '翻译不确定性', {
  a: ['indeterminacy of translation'],
  y: 1960, p: '1960—',
  s: '两种语言之间不存在唯一确定的翻译对应，经验证据无法裁决不同的翻译手册。',
  b: '[[奎因]]1960 年《语词与对象》提出。它把[[萨丕尔—沃尔夫假说]]的温和版本推到极致，也对[[翻译学]]的"等值"假设构成哲学挑战。',
  br: 'br-philosophy', by: 'sc-quine', dm: 'dm-meaning', cn: 'cp-relativity',
});

// ───────── 学者 ─────────
S('sc-meillet', '梅耶', {
  a: ['Antoine Meillet', 'Meillet'],
  y: 1866, p: '1866-1936',
  s: '历史比较语言学与语言社会学的奠基者。',
  b: '法国语言学家，索绪尔的学生。1912 年提出[[语法化]]概念，主张语言变化的原因在于社会结构而非纯语言内部。',
  br: 'br-historical', dm: 'dm-change',
});
S('sc-j-schmidt', '约翰内斯·施密特', {
  a: ['Johannes Schmidt', 'J. Schmidt'],
  y: 1843, p: '1843-1901',
  s: '波浪说的提出者。',
  b: '德国语言学家。1872 年《印欧语系亲属关系》提出[[波浪说]]，反对[[施莱歇尔]]的[[谱系树]]模型。',
  br: 'br-historical', dm: 'dm-change',
});
S('sc-wang', '王士元', {
  a: ['William S.-Y. Wang', '王士元'],
  y: 1933, p: '1933-',
  s: '词汇扩散理论与中国语言学的推动者。',
  b: '美籍华裔语言学家。1969 年提出[[词汇扩散]]，1980 年代起推动中国大陆语言学与认知科学、语音实验的结合。',
  br: 'br-historical', dm: 'dm-change',
});
S('sc-weinreich', '魏因赖希', {
  a: ['Uriel Weinreich', 'Weinreich'],
  y: 1926, p: '1926-1967',
  s: '语言接触研究的奠基者。',
  b: '美国语言学家。1953 年《语言接触》建立[[借词]]与双语研究的分析框架，并主编《语言学中的语言接触》文集。',
  br: 'br-contact', dm: 'dm-contact',
});
S('sc-greenberg', '格林伯格', {
  a: ['Joseph H. Greenberg', 'Greenberg'],
  y: 1915, p: '1915-2001',
  s: '语言类型学与共性研究的开创者。',
  b: '美国语言学家。1963 年《某些主要语法结构的共性》提出 45 条蕴含共性与基本[[语序类型]]，奠定现代[[语言类型学]]；也是非洲语言分类与克里奥尔语研究的权威。',
  br: 'br-typology', dm: 'dm-universals',
});
S('sc-comrie', '科米里', {
  a: ['Bernard Comrie', 'Comrie'],
  y: 1947, p: '1947-',
  s: '当代语言类型学的代表学者。',
  b: '英国语言学家。1981 年《语言共性与语言类型》系统整理类型学成果，主张共性来自跨语言比较而非先天语法。',
  br: 'br-typology', dm: 'dm-universals',
});
S('sc-xushen', '许慎', {
  a: ['许慎', 'Xu Shen'],
  y: 58, p: '约58-约147',
  s: '《说文解字》作者，汉字六书理论的系统阐述者。',
  b: '东汉经学家。所著《说文解字》首创部首检字法，系统说明[[六书]]，是汉代文字学与音韵学的奠基之作。',
  br: 'br-writing', dm: 'dm-writing',
});
S('sc-stokoe', '斯托科', {
  a: ['William Stokoe', 'Stokoe'],
  y: 1919, p: '1919-2000',
  s: '手语语言学的开创者。',
  b: '美国学者。1960 年《手语的结构》证明[[手语]]具有音系结构，推翻"手语只是姿势系统"的偏见。',
  br: 'br-sign', dm: 'dm-nature',
});
S('sc-wittgenstein', '维特根斯坦', {
  a: ['Ludwig Wittgenstein', 'Wittgenstein'],
  y: 1889, p: '1889-1951',
  s: '前期逻辑原子主义、后期日常语言哲学的代表。',
  b: '奥地利哲学家。前期《逻辑哲学论》主张语言是世界的图像；后期《哲学研究》转向[[语言游戏]]与[[家族相似]]，认为意义在于使用。这一转向直接催生[[语用学]]与[[言语行为理论]]。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-quine', '奎因', {
  a: ['Willard Van Orman Quine', 'Quine'],
  y: 1908, p: '1908-2000',
  s: '翻译不确定性与整体主义意义论的提出者。',
  b: '美国哲学家。1960 年《语词与对象》提出[[翻译不确定性]]，主张意义理论必须整体看待，与[[戴维森]]的真值理论形成对话。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-kripke', '克里普克', {
  a: ['Saul Kripke', 'Kripke'],
  y: 1940, p: '1940-',
  s: '因果指称理论与可能世界语义学的代表。',
  b: '美国哲学家。1980 年《命名与必然性》主张专名是严格指示词，通过因果链条确定[[指称]]，反对[[弗雷格]]式的描述主义。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-putnam', '普特南', {
  a: ['Hilary Putnam', 'Putnam'],
  y: 1926, p: '1926-2016',
  s: '语义外在论与"孪生地球"论证的提出者。',
  b: '美国哲学家。1975 年提出"意义不在头脑中"：词的意义部分取决于外部环境与社会分工，[[指称]]是集体劳动分工的产物。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
S('sc-peirce', '皮尔士', {
  a: ['Charles Sanders Peirce', 'Peirce'],
  y: 1839, p: '1839-1914',
  s: '符号学与象似性研究的奠基者。',
  b: '美国哲学家、符号学家。提出符号三分（象似符、指示符、象征符），[[象似性]]研究由此而来；也是语用学"推理"路线的源头之一。',
  br: 'br-philosophy', dm: 'dm-meaning', dm2: 'dm-nature',
});
S('sc-haiman', '海曼', {
  a: ['John Haiman', 'Haiman'],
  y: 1942, p: '1942-',
  s: '象似性与语法化研究的代表。',
  b: '美国语言学家。1985 年《自然语法》系统论证[[象似性]]：语言结构在多个层面上临摹概念结构，是[[认知语言学]]的重要证据。',
  br: 'br-cognitive', dm: 'dm-nature', dm2: 'dm-structure',
});
S('sc-vygotsky', '维果茨基', {
  a: ['Lev Vygotsky', 'Vygotsky'],
  y: 1896, p: '1896-1934',
  s: '社会文化历史理论与语言思维关系研究的开创者。',
  b: '苏联心理学家。1934 年《思维与语言》主张语言与思维相互建构：语言先是社会交际工具，随后内化为思维工具。\n\n"最近发展区"概念对[[语言教学]]影响深远。',
  br: 'br-psycholing', dm: 'dm-mind', dm2: 'dm-society',
});
S('sc-piaget', '皮亚杰', {
  a: ['Jean Piaget', 'Piaget'],
  y: 1896, p: '1896-1980',
  s: '发生认识论与儿童认知发展阶段的提出者。',
  b: '瑞士心理学家。主张思维先于语言、语言只是思维的表达工具之一，与[[维果茨基]]的观点相反。\n\n他的认知发展阶段论为[[儿童语言]]与[[第一语言习得]]研究提供了参照框架。',
  br: 'br-psycholing', dm: 'dm-mind', dm2: 'dm-acquisition',
});

// ───────── 著作 ─────────
W('wk-comrie', '语言共性与语言类型', {
  a: ['Language Universals and Linguistic Typology'],
  y: 1981, p: '1981',
  s: '语言类型学的标准参考书。',
  b: '[[科米里]]著。系统整理[[语言共性]]、[[语序类型]]与形态类型，是[[语言类型学]]入门必读。',
  br: 'br-typology', by: 'sc-comrie',
});

// ───────── 补充关系 ─────────
R('influence', 'cp-wave-model', 'cp-language-union');
R('influence', 'sc-meillet', 'sc-saussure');
R('influence', 'sc-peirce', 'th-saussure');
R('influence', 'th-cognitive-semantics', 'cp-family-resemblance');
R('influence', 'cp-language-game', 'th-speech-act');
R('influence', 'sc-vygotsky', 'th-usage-based');

// ───────── 补充概念（由结构化正文引用） ─────────
C('cp-possible-world', '可能世界', {
  a: ['possible world'],
  y: 1963, p: '1960s—',
  s: '与现实世界不同、但逻辑上可能的情形，用于刻画必然性与模态意义。',
  b: '可能世界语义学用"在哪些可能世界中为真"刻画句子的意义，是模态逻辑与[[形式语义学]]的标准工具。[[克里普克]]用它区分"必然"与"偶然"，[[普特南]]的孪生地球论证也依赖这一框架。',
  br: 'br-philosophy', dm: 'dm-meaning',
});
