// 语音学与音系学。参考：胡壮麟《语言学教程》第 2 章、上外《什么是语音学》《什么是音系学》、
// 叶蜚声《语言学纲要》第 2 章。
import { T, S, C, W, R } from './kit.js';

// ───────── 语音学 ─────────
C('cp-phone', '音素', {
  a: ['phone', '语音'],
  y: 1886, p: '1886—',
  s: '从语音的物理与生理属性切分出的最小单位，不涉及它在某语言中的功能。',
  b: '语音学的最小单位。[[元音]]与[[辅音]]是两大类；音素用[[国际音标]]转写。\n\n与[[音位]]的区别是本学科的第一课：音素是语音事实，音位是系统功能。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-vowel', '元音', {
  a: ['vowel'],
  y: 1886, p: '1886—',
  s: '气流不受阻碍、声带振动发出的音，按舌位高低、前后与唇形圆展描写。',
  b: '元音舌位图（四边形）是语音学的基本工具。声学上元音由[[共振峰]]分布决定：F1 反映开口度，F2 反映舌位前后。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-consonant', '辅音', {
  a: ['consonant'],
  y: 1886, p: '1886—',
  s: '气流在口腔或咽腔受到阻碍发出的音，按发音部位与发音方法描写。',
  b: '描写三维：[[发音部位]]、[[发音方法]]、[[清浊]]。塞音、擦音、塞擦音、鼻音、边音、颤音是主要类别。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-place', '发音部位', {
  a: ['place of articulation'],
  y: 1886, p: '1886—',
  s: '发音时气流受阻的位置：双唇、唇齿、齿龈、硬腭、软腭、小舌、咽、喉。',
  b: '与[[发音方法]]共同构成辅音描写的主轴。部位对立是[[区别特征]]的重要来源。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-manner', '发音方法', {
  a: ['manner of articulation'],
  y: 1886, p: '1886—',
  s: '发音时气流受阻的方式：完全阻塞、形成窄缝、鼻腔通路等。',
  b: '与[[发音部位]]共同构成辅音描写的主轴，决定塞音、擦音、塞擦音、鼻音、边音的分类。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-voicing', '清浊', {
  a: ['voicing'],
  y: 1886, p: '1886—',
  s: '发音时声带是否振动：振动为浊音，不振动为清音。',
  b: '清浊对立在许多语言里是[[区别特征]]，也是[[标记性]]讨论的经典案例（浊音通常有标记）。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-ipa', '国际音标', {
  a: ['IPA', 'International Phonetic Alphabet'],
  y: 1888, p: '1888—',
  s: '国际语音协会制定的一套一符一音的语音转写符号。',
  b: '1888 年公布初版，至今多次修订。它保证同一符号在所有语言里代表同一语音，是[[田野调查]]与语音描写的通用工具。\n\n汉语拼音是音素文字方案，与国际音标不是一回事。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-formant', '共振峰', {
  a: ['formant'],
  y: 1948, p: '1948—',
  s: '声腔共鸣在频谱上形成的能量集中带，元音音色主要由前两个共振峰决定。',
  b: '[[声学语音学]]的核心概念。[[声源—滤波器理论]]用"声源（声带）+ 滤波器（声腔）"解释共振峰的形成。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-f0', '基频', {
  a: ['F0', 'fundamental frequency'],
  y: 1948, p: '1948—',
  s: '声带振动的基本频率，听感上对应音高。',
  b: '基频是[[声调]]与[[语调]]的声学基础。汉语声调的[[五度标记法]]正是把基频高低折算成五级。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-spectrogram', '语图', {
  a: ['spectrogram'],
  y: 1940, p: '1940s—',
  s: '把语音的频率、强度随时间变化画成图谱的声学分析结果。',
  b: '宽带语图看时间细节（辅音爆破、共振峰过渡），窄带语图看频率细节（[[基频]]与谐波）。[[声学分析]]的基本产出。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-categorical-perception', '范畴感知', {
  a: ['categorical perception'],
  y: 1957, p: '1957—',
  s: '听者把连续变化的语音刺激切分成若干离散范畴的现象。',
  b: '[[利伯曼]]1957 年用合成语音实验证明。它说明语音感知不是连续的物理映射，而与语言系统有关——同一物理差异在不同语言里被切分的位置不同。\n\n这是[[感知语音学]]与[[音系学]]之间的关键证据。',
  br: 'br-phonetics', by: 'sc-liberman', dm: 'dm-sound',
});
C('cp-speech-chain', '言语链', {
  a: ['speech chain'],
  y: 1950, p: '1950s—',
  s: '从说话人意图到听者理解的全过程：编码、发音、传播、感知、解码。',
  b: '语音学把这一链条拆成[[发音语音学]]、[[声学语音学]]、[[感知语音学]]三段研究。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-articulatory-phonetics', '发音语音学', {
  a: ['articulatory phonetics'],
  y: 1886, p: '19世纪—',
  s: '研究发音器官如何协同动作产生语音。',
  b: '语音学的三分之一。产出[[发音部位]]、[[发音方法]]、[[清浊]]等描写维度。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-acoustic-phonetics', '声学语音学', {
  a: ['acoustic phonetics'],
  y: 1948, p: '20世纪—',
  s: '研究语音的物理属性：频率、强度、时长与频谱结构。',
  b: '语音学的三分之一。核心概念有[[共振峰]]、[[基频]]、[[语图]]，方法依赖[[声学分析]]。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-perceptual-phonetics', '感知语音学', {
  a: ['perceptual phonetics', '听觉语音学'],
  y: 1957, p: '20世纪—',
  s: '研究听觉系统如何接收与解析语音。',
  b: '语音学的三分之一。核心发现是[[范畴感知]]，方法依赖[[语音感知实验]]。',
  br: 'br-phonetics', dm: 'dm-sound',
});
T('th-source-filter', '声源—滤波器理论', {
  a: ['source-filter theory'],
  y: 1960, p: '1960—',
  s: '语音由声源（声带振动）与滤波器（声腔共鸣）共同产生。',
  b: '[[范特]]1960 年系统提出。它把[[发音语音学]]与[[声学语音学]]连接起来：声源决定[[基频]]，声腔形状决定[[共振峰]]分布。\n\n语音合成技术直接建立在这一理论上。',
  br: 'br-phonetics', by: 'sc-fant', dm: 'dm-sound', cn: ['cp-formant', 'cp-f0'],
});

// ───────── 音系学 ─────────
C('cp-phoneme', '音位', {
  a: ['phoneme'],
  y: 1895, p: '1890s—',
  s: '特定语言中能区别意义的最小语音单位。',
  b: '[[博杜恩]]提出概念，[[特鲁别茨柯依]]系统化。判定靠对立与[[互补分布]]；同一音位在不同位置上的实际发音是[[音位变体]]。\n\n[[音素]]与音位的区别是语音学与[[音系学]]分工的基础。',
  br: 'br-phonology', by: 'sc-baudouin', sc: 'sm-prague', dm: 'dm-sound',
});
C('cp-allophone', '音位变体', {
  a: ['allophone'],
  y: 1939, p: '1930s—',
  s: '同一音位在不同语音环境中的具体实现形式。',
  b: '分条件变体（分布互补、可预测）与自由变体（可互换而不区别意义）。归纳音位变体是[[音系学]]描写的基本操作。',
  br: 'br-phonology', sc: 'sm-prague', dm: 'dm-sound',
});
C('cp-distinctive-feature', '区别特征', {
  a: ['distinctive feature'],
  y: 1938, p: '1938—',
  s: '把音位分解成的最小对立属性，如清浊、鼻音性、延续性。',
  b: '[[雅各布森]]1938 年提出雏形，[[乔姆斯基]]与[[哈勒]]1968 年在 [[英语语音模式]] 中系统化。\n\n区别特征使音系描写具有普遍性：不同语言的音位系统可以用同一套特征刻画。',
  br: 'br-phonology', by: 'sc-jakobson', sc: 'sm-prague', dm: 'dm-sound',
});
C('cp-complementary', '互补分布', {
  a: ['complementary distribution'],
  y: 1939, p: '1930s—',
  s: '两个语音从不出现在同一环境中，因而可以归并为一个音位。',
  b: '归纳[[音位]]的核心判据（与"对立"相对）。[[美国结构主义]]把它发展成[[分布分析]]的一般方法。',
  br: 'br-phonology', sc: 'sm-prague', dm: 'dm-sound',
});
C('cp-markedness', '标记性', {
  a: ['markedness'],
  y: 1931, p: '1931—',
  s: '语言形式在系统中呈现有标记／无标记的对立，无标记项更常见、更自然。',
  b: '[[特鲁别茨柯依]]提出，[[雅各布森]]推广到形态与语法。[[语言类型学]]用它解释[[语言共性]]，[[优选论]]则把标记性制约条件化。',
  br: 'br-phonology', by: 'sc-trubetzkoy', sc: 'sm-prague', dm: 'dm-universals',
});
C('cp-underlying', '底层形式', {
  a: ['underlying form', '底层'],
  y: 1968, p: '1968—',
  s: '音系规则作用前假设的抽象形式，经规则推导得到表层实际形式。',
  b: '[[生成音系学]]的核心设定。底层形式应当抽象到什么程度，是生成音系学内部长期争论的问题。\n\n注意：与[[语言接触]]里的"[[底层]]"是同名不同义的两个概念。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
C('cp-phonological-rule', '音系规则', {
  a: ['phonological rule'],
  y: 1968, p: '1968—',
  s: '把底层形式映射为表层形式的规则，形式为 A → B / C _ D。',
  b: '[[生成音系学]]的描写工具。规则有排序、循环应用、别处条件等问题；[[优选论]]正是用制约条件排序取代规则排序。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
C('cp-suprasegmental', '超音段特征', {
  a: ['suprasegmental features'],
  y: 1943, p: '1940s—',
  s: '跨越单个音段起作用的语音属性：重音、声调、音长、语调。',
  b: '派克 1943 年提出。与音段音位相对，超音段特征通常以[[音节]]或更大单位为载体。',
  br: 'br-phonology', dm: 'dm-sound',
});
C('cp-syllable', '音节', {
  a: ['syllable'],
  y: 1939, p: '1930s—',
  s: '由音节核与音节首、尾构成的发音单位，是超音段特征的载体。',
  b: '[[音系学]]的重要单位。[[韵律层级]]以音节为起点向上组织音步、韵律词；[[自主音段音系学]]的声调表征也依赖音节结构。',
  br: 'br-phonology', dm: 'dm-sound',
});
C('cp-stress', '重音', {
  a: ['stress'],
  y: 1939, p: '1930s—',
  s: '音节在词或句中相对突出的程度，由音强、音长、音高共同体现。',
  b: '[[超音段特征]]之一。词重音与句子重音的分布规律是[[音系学]]与[[语音学]]共同的研究对象。',
  br: 'br-phonology', dm: 'dm-sound',
});
C('cp-tone', '声调', {
  a: ['tone'],
  y: 1930, p: '1930—',
  s: '音节层面上具有区别意义作用的音高变化。',
  b: '[[超音段特征]]之一。汉语是典型的声调语言，[[赵元任]]1930 年提出[[五度标记法]]描写声调。\n\n声调的自主音段性质是[[自主音段音系学]]的经典证据。',
  br: 'br-phonology', by: 'sc-zhao', dm: 'dm-sound',
});
C('cp-five-level', '五度标记法', {
  a: ['five-level tone scale', '五度制'],
  y: 1930, p: '1930',
  s: '用 1–5 五级相对音高描写声调的标记方法。',
  b: '[[赵元任]]1930 年提出。把[[基频]]高低折算成五级，用数字串表示调值（如普通话阴平 55、阳平 35）。',
  br: 'br-phonology', by: 'sc-zhao', dm: 'dm-sound',
});
C('cp-length', '音长', {
  a: ['length'],
  y: 1939, p: '1930s—',
  s: '音段的持续时间，在许多语言里具有区别意义。',
  b: '[[超音段特征]]之一，也是[[语音学]]四要素（音高、音强、音长、音质）之一。',
  br: 'br-phonetics', dm: 'dm-sound',
});
C('cp-intonation', '语调', {
  a: ['intonation'],
  y: 1939, p: '1930s—',
  s: '句子层面的音高变化，表达语气、焦点与态度。',
  b: '[[超音段特征]]之一。语调与[[信息结构]]密切相关：焦点位置常伴随音高突显。',
  br: 'br-phonology', dm: 'dm-sound',
});
C('cp-sound-change', '语流音变', {
  a: ['connected speech processes', '音变'],
  y: 1939, p: '1930s—',
  s: '语音在连续话语中因环境而发生的变化：同化、异化、脱落、增音、换位。',
  b: '[[音系学]]描写共时语音配列的基本内容，也是[[语言演变]]中历时音变的共时缩影。',
  br: 'br-phonology', dm: 'dm-sound',
});
C('cp-prosodic-hierarchy', '韵律层级', {
  a: ['prosodic hierarchy'],
  y: 1986, p: '1980s—',
  s: '音节、音步、韵律词、韵律短语、语调短语、话语组成的层级结构。',
  b: '[[韵律音系学]]的核心假设：句法与音系通过韵律层级接口。[[音节]]是它的最底层单位。',
  br: 'br-phonology', dm: 'dm-sound',
});

T('th-generative-phonology', '生成音系学', {
  a: ['Generative Phonology', 'SPE 音系学'],
  y: 1968, p: '1968—',
  s: '用形式化规则把底层形式推导为表层语音形式。',
  b: '[[乔姆斯基]]与[[哈勒]]1968 年《英语语音模式》（SPE）确立。核心是[[底层形式]]、[[音系规则]]与[[区别特征]]的规则系统。\n\n它把[[美国结构主义]]的描写方法改造为有生成能力的规则装置，后被[[优选论]]取代主流地位。',
  br: 'br-phonology', by: ['sc-chomsky', 'sc-halle'], sc: 'sm-formalism', dm: 'dm-sound',
  cn: ['cp-underlying', 'cp-phonological-rule', 'cp-distinctive-feature'], wk: 'wk-spe',
});
T('th-ot', '优选论', {
  a: ['Optimality Theory', 'OT'],
  y: 1993, p: '1993—',
  s: '音系输出由一组可违反的制约条件的排序决定，而非由规则推导。',
  b: '[[普林斯]]与[[斯莫伦斯基]]1993 年提出。制约条件分忠实性与标记性两类，候选形式经评估选出最优者。\n\n它解决了[[生成音系学]]的规则排序与不透明问题，并扩展到句法与语言习得领域。',
  br: 'br-phonology', by: ['sc-prince', 'sc-smolensky'], sc: 'sm-formalism', dm: 'dm-sound',
  cr: 'th-generative-phonology', cn: 'cp-markedness',
});
T('th-autosegmental', '自主音段音系学', {
  a: ['Autosegmental Phonology'],
  y: 1976, p: '1976—',
  s: '音段与超音段特征各自成层，通过联结线相互关联。',
  b: '[[戈德史密斯]]1976 年提出。最初为解决声调的线性表征问题：声调是独立于音段的自主层。\n\n它奠定了[[韵律层级]]与[[特征几何]]等后续理论的基础。',
  br: 'br-phonology', by: 'sc-goldsmith', sc: 'sm-formalism', dm: 'dm-sound', cn: ['cp-tone', 'cp-syllable'],
});
T('th-lexical-phonology', '词汇音系学', {
  a: ['Lexical Phonology'],
  y: 1968, p: '1968—',
  s: '音系规则在词库与后词汇两个阶段分层应用，词汇规则按循环方式运作。',
  b: '[[基帕尔斯基]]提出。把[[生成音系学]]的规则分为词汇规则与后词汇规则，并引入严格循环性条件与别处条件。',
  br: 'br-phonology', by: 'sc-kiparsky', sc: 'sm-formalism', dm: 'dm-sound', up: 'th-generative-phonology',
});
T('th-natural-phonology', '自然音系学', {
  a: ['Natural Phonology'],
  y: 1969, p: '1969—',
  s: '音系过程是人类发音与感知倾向的自然体现，可以被抑制或强化。',
  b: '[[斯坦普]]1969 年提出。主张音系规则有自然基础（发音省力、感知清晰），语言习得即规则的抑制与排序过程。\n\n与[[优选论]]共享"制约条件"的思路，但更强调生理与认知动因。',
  br: 'br-phonology', by: 'sc-stampe', dm: 'dm-sound', cp: 'th-ot',
});
T('th-prosodic-analysis', '韵律分析', {
  a: ['Prosodic Analysis'],
  y: 1948, p: '1948—',
  s: '把语音看作在长短不等的韵律单位上展开的多层次系统。',
  b: '[[弗思]]1948 年提出。主张音系分析不应只切分成音段，而应在音节、词、短语等不同层级的韵律单位上描写。\n\n它是[[伦敦学派]]的标志性方法，与[[韵律层级]]的现代理论有渊源关系。',
  br: 'br-phonology', by: 'sc-firth', sc: 'sm-london', dm: 'dm-sound',
});

// ───────── 学者 ─────────
S('sc-baudouin', '博杜恩', {
  a: ['Jan Baudouin de Courtenay', '库尔德内'],
  y: 1845, p: '1845-1929',
  s: '音位概念与交替理论的提出者。',
  b: '波兰语言学家。19 世纪 90 年代提出[[音位]]与[[语素]]交替的概念，是[[音系学]]与[[形态学]]的先驱。',
  br: 'br-phonology', dm: 'dm-sound',
});
S('sc-halle', '哈勒', {
  a: ['Morris Halle', 'Halle'],
  y: 1928, p: '1928-',
  s: '生成音系学的共同创立者。',
  b: '美国语言学家，[[乔姆斯基]]的长期合作者。1968 年与乔姆斯基合著 [[英语语音模式]]，确立[[生成音系学]]与[[区别特征]]系统。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
S('sc-prince', '普林斯', {
  a: ['Alan Prince', 'Prince'],
  y: 1942, p: '1942-',
  s: '优选论的共同提出者。',
  b: '美国语言学家。1993 年与[[斯莫伦斯基]]提出[[优选论]]，用制约条件排序取代音系规则排序。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
S('sc-smolensky', '斯莫伦斯基', {
  a: ['Paul Smolensky', 'Smolensky'],
  y: 1953, p: '1953-',
  s: '优选论的共同提出者，也是联结主义语言观的代表。',
  b: '美国认知科学家。与[[普林斯]]共同提出[[优选论]]；早期用联结主义模型解释音系与句法习得，与[[联结主义]]关系密切。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
S('sc-goldsmith', '戈德史密斯', {
  a: ['John Goldsmith', 'Goldsmith'],
  y: 1951, p: '1951-',
  s: '自主音段音系学的提出者。',
  b: '美国语言学家。1976 年博士论文提出[[自主音段音系学]]，把声调等[[超音段特征]]处理为独立表征层。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
S('sc-kiparsky', '基帕尔斯基', {
  a: ['Paul Kiparsky', 'Kiparsky'],
  y: 1941, p: '1941-',
  s: '词汇音系学与规则排序研究的代表。',
  b: '美国语言学家。提出[[词汇音系学]]，并研究音系规则的不透明性与规则排序，是[[生成音系学]]内部的重要批评者。',
  br: 'br-phonology', sc: 'sm-formalism', dm: 'dm-sound',
});
S('sc-stampe', '斯坦普', {
  a: ['David Stampe', 'Stampe'],
  y: 1937, p: '1937-',
  s: '自然音系学的提出者。',
  b: '美国语言学家。1969 年提出[[自然音系学]]，主张音系过程有发音与感知的自然基础。',
  br: 'br-phonology', dm: 'dm-sound',
});
S('sc-fant', '范特', {
  a: ['Gunnar Fant', 'Fant'],
  y: 1919, p: '1919-2009',
  s: '声学语音学的奠基者。',
  b: '瑞典语音学家。1960 年《语音声学理论》提出[[声源—滤波器理论]]，是现代[[声学语音学]]与语音合成的基础。',
  br: 'br-phonetics', dm: 'dm-sound',
});
S('sc-liberman', '利伯曼', {
  a: ['Alvin Liberman', 'Liberman'],
  y: 1917, p: '1917-2000',
  s: '范畴感知与运动理论的开创者。',
  b: '美国心理学家。1957 年用合成语音实验发现[[范畴感知]]，并提出语音感知的运动理论。',
  br: 'br-phonetics', dm: 'dm-sound',
});
S('sc-zhao', '赵元任', {
  a: ['Yuen Ren Chao', 'Chao'],
  y: 1892, p: '1892-1982',
  s: '中国现代语言学奠基人之一，提出五度标记法。',
  b: '中国语言学家。1930 年提出[[五度标记法]]描写汉语[[声调]]，1968 年《汉语口语语法》是汉语语法描写的经典。\n\n他同时在[[语音学]]、[[音系学]]与汉语语法领域都有开创性贡献。',
  br: 'br-phonology', dm: 'dm-sound',
});

// ───────── 经典著作 ─────────
W('wk-trubetzkoy', '音位学原理', {
  a: ['Grundzüge der Phonologie'],
  y: 1939, p: '1939',
  s: '音位学的奠基之作。',
  b: '[[特鲁别茨柯依]]著。系统确立[[音位]]、音位对立、[[区别特征]]、[[标记性]]等概念，是[[音系学]]的学科基础。',
  br: 'br-phonology', by: 'sc-trubetzkoy', sc: 'sm-prague',
});
W('wk-spe', '英语语音模式', {
  a: ['The Sound Pattern of English', 'SPE'],
  y: 1968, p: '1968',
  s: '生成音系学的奠基之作。',
  b: '[[乔姆斯基]]与[[哈勒]]著。用[[区别特征]]与[[音系规则]]对英语音系做形式化描写，确立[[生成音系学]]。',
  br: 'br-phonology', by: ['sc-chomsky', 'sc-halle'], sc: 'sm-formalism',
});
