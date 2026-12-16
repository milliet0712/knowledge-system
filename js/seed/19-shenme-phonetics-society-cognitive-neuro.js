// 《什么是语音学》（梁磊、石锋，2015）、《什么是社会语言学》（游汝杰，2014）、
// 《什么是认知语言学》（王寅，2011）、《什么是神经语言学》（张辉）里的知识点。
import { C, T, M, R } from './kit.js';

// ═════════ 《什么是语音学》（梁磊、石锋，四部分） ═════════

C('cp-pure-complex-tone', '纯音与复合音', {
  a: ['pure tone', 'complex tone', '乐音与噪音'],
  y: 1800, p: '19世纪—',
  s: '纯音是单一频率的声波，复合音由多个频率叠加而成；语音都是复合音。',
  b: '周期性振动产生乐音（浊音），非周期性振动产生噪音（清辅音、气流噪声）。\n\n复合音可分解为基频与若干谐波，这是[[傅里叶变换]]与[[语图]]分析的基础。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics',
});
C('cp-loudness', '响度', {
  a: ['loudness'],
  y: 1900, p: '20世纪—',
  s: '人耳对声音强弱的主观感受，与声强的物理量不成正比。',
  b: '响度取决于声强与频率两者：同样声强下人耳对 1—4 kHz 最敏感。\n\n[[语音]]的"强弱"在物理上是声强，在感知上是响度，描写时不能混用。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics',
});
C('cp-sound-quality', '音质与音色', {
  a: ['sound quality', 'timbre'],
  y: 1900, p: '20世纪—',
  s: '音质是声音区别于其他声音的物理属性，音色是听感上对这种差别的心理对应。',
  b: '音质由[[共振峰]]的频率分布决定：同一音高、同一响度的两个音之所以听起来不同，在于共振峰结构不同。\n\n声学语音学把"音色"操作化为共振峰模式，感知语音学则关注听者如何从共振峰还原[[元音]]舌位。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-formant',
});
C('cp-vowel-chart', '元音舌位图与声学元音图', {
  a: ['vowel chart', '声学元音图'],
  y: 1928, p: '20世纪—',
  s: '舌位图按舌位高低前后描写[[元音]]，声学元音图按第一、第二[[共振峰]]的频率关系描写同一批元音。',
  b: '舌位图是生理描写，声学元音图是声学描写；二者高度相关但不完全重合——这是语音学里"生理—声学—感知"三层对应的经典例证。\n\n[[石锋]]的"语音格局"研究正是用声学元音图做方言与普通话的系统比较。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-formant',
});
C('cp-intrinsic-pitch', '内在音高与内在音长', {
  a: ['intrinsic F0', 'intrinsic duration', '内在音高', '内在音长', '内在音强'],
  y: 1960, p: '20世纪后期—',
  s: '由[[元音]]自身的舌位高低决定的固有基频、音长与音强差异，与具体声调无关。',
  b: '高元音 /i/、/u/ 的内在基频高于低元音 /a/；低元音的内在音长更长。\n\n在[[声调]]研究中必须先扣除内在音高，否则会把元音固有的音高误读成声调差异。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-f0',
});
C('cp-wide-narrow-spectrogram', '宽带语图与窄带语图', {
  a: ['wideband spectrogram', 'narrowband spectrogram', '宽带语图', '窄带语图'],
  y: 1945, p: '1945—',
  s: '[[语图]]的两种带宽设置：宽带时间分辨率高、窄带频率分辨率高。',
  b: '宽带语图（约 300 Hz 带宽）能看清[[共振峰]]的过渡与爆破音的冲直条，用于切分音段。\n\n窄带语图（约 45 Hz 带宽）能看清基频与各次谐波，用于分析[[声调]]与[[语调]]。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-spectrogram',
});
C('cp-fourier-transform', '傅里叶变换', {
  a: ['Fourier transform', 'FFT'],
  y: 1822, p: '19世纪—',
  s: '把复合声波分解为若干正弦分量的数学方法，是[[语图]]分析的基础。',
  b: '快速傅里叶变换（FFT）使实时[[声学分析]]成为可能。\n\n语音信号经 FFT 得到频谱，再按时间排列即成[[语图]]——语音学的"显微镜"。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-spectrogram',
});
C('cp-phonation-type', '发声类型', {
  a: ['phonation types', '发声态'],
  y: 1970, p: '20世纪后期—',
  s: '声门开合方式不同而形成的发声状态：常态浊音、气声、嘎裂声、假声等。',
  b: '发声与发音不同：发音是口腔形状变化（[[发音部位]]、[[发音方法]]），发声是声门动作。\n\n汉语方言的"浊音清化""嘎裂化"以及东南亚语言的声调发声态，都是发声类型研究的经典课题。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics',
});
C('cp-phonetic-pattern', '语音格局', {
  a: ['phonetic pattern', '语音格局'],
  y: 2000, p: '21世纪—',
  s: '一种语言或方言的语音系统在各[[元音]]、[[辅音]]、[[声调]]层面呈现出的整体分布结构。',
  b: '由[[石锋]]提出并应用于汉语方言研究：用声学数据画出元音格局图、辅音格局图、声调格局图，比较不同方言的系统差异。\n\n它把[[标记性]]与系统性问题引入语音描写，是国内语音学有代表性的方法论。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', by: 'sc-shifeng',
});
C('cp-tone-shape', '调形、调型、调类与调值', {
  a: ['tone shape', 'tone pattern', '调形', '调型', '调类', '调值'],
  y: 1950, p: '20世纪中期—',
  s: '声调描写的四个概念：调类是音系上的类别，调值是具体音高，调型是调值的归类模式，调形是单个音节的音高曲线。',
  b: '普通话四个调类（阴平、阳平、上声、去声）各对应一个调值（55、35、214、51）。\n\n同一调类在不同方言调值可以完全不同，所以调类比较必须先区分[[共时与历时]]层次。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-tone',
});
C('cp-neutral-tone', '轻声', {
  a: ['neutral tone', '轻声'],
  y: 1900, p: '20世纪—',
  s: '汉语中某些音节失去原调、读得又轻又短的现象。',
  b: '轻声不只是音强减弱，还伴随音长缩短、元音央化甚至辅音浊化，"东西"（dōngxi）与"东西"（dōngxī）靠它区别。\n\n它与[[连读变调]]同属[[超音段特征]]层面的韵律现象。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics',
});
C('cp-tone-sandhi', '连读变调', {
  a: ['tone sandhi', '变调'],
  y: 1900, p: '20世纪—',
  s: '语流中相邻声调相互影响而发生的调值变化。',
  b: '普通话上声连读变调（两个上声相连，前一个变 35）、"一""不"变调；闽南语有复杂的连读变调系统。\n\n变调规则的形态化（变调与否取决于词界）是[[词汇音系学]]与[[形态音位]]研究的重要素材。',
  br: 'br-phonetics', dm: 'dm-sound', wk: 'wk-shenme-phonetics', cn: 'cp-tone',
});

// ═════════ 《什么是社会语言学》（游汝杰，80 问） ═════════

M('mt-matched-guise', '配对变法', {
  a: ['matched-guise technique', '配对伪装法'],
  y: 1970, p: '1970—',
  s: '同一说话人用两种语言变体朗读同一段材料，让听者评价说话人形象，从而测出[[语言态度]]。',
  b: '由 Lambert 等人在加拿大双语研究中创立。同一人的两种"伪装"（guise）差异只来自语言变体，因此听者的评价差异即语言态度。\n\n它是社会语言学里把"语言偏见"变成可测量数据的关键方法。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling',
});
M('mt-rapid-anonymous-survey', '快速隐秘调查法', {
  a: ['rapid and anonymous survey', '快速匿名调查'],
  y: 1966, p: '1966—',
  s: '[[拉波夫]]在纽约百货公司做的调查法：假装成顾客提问，趁被试不备记录其语音变体。',
  b: '优点是自然、样本大、可比性强；缺点是只能问极短的问题、无法控制变量。\n\n经典成果即《[[纽约市英语的社会分层]]》中 /r/ 的分层数据。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling', by: 'sc-labov',
});
M('mt-social-network-survey', '社会网络调查法', {
  a: ['social network survey'],
  y: 1980, p: '1980—',
  s: '通过访谈绘制被试的社会关系网，分析网络密度与结构如何影响[[语言变异]]的扩散。',
  b: '[[米尔罗伊]]在贝尔法斯特的研究是典范：网络越密集、对外联系越少，越倾向维持地方变体。\n\n它把"社会结构"从阶层这种粗粒度指标细化到日常互动关系。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling', by: 'sc-milroy',
});
C('cp-apparent-real-time', '真实时间与显象时间', {
  a: ['real time', 'apparent time', '显象时间', '真实时间'],
  y: 1966, p: '1966—',
  s: '研究语言变化的两种时间尺度：真实时间是隔若干年重做调查，显象时间是用不同年龄组的差异推断变化。',
  b: '显象时间假设"年轻人说的就是语言未来的样子"。[[拉波夫]]用纽约 /r/ 的年龄分层验证了这一假设。\n\n风险是年龄差异可能其实是"年龄阶段差异"（人老了改回保守说法），需用真实时间重测检验。',
  br: 'br-socioling', dm: 'dm-change', wk: 'wk-shenme-socioling', by: 'sc-labov',
});
C('cp-change-in-progress', '正在进行的变化', {
  a: ['change in progress'],
  y: 1966, p: '1966—',
  s: '当下正在发生、尚未完成的[[语言演变]]，可从年龄分层与变体频率的中间状态观察到。',
  b: '判据：某变体在年轻人中频率更高、且在社会阶层上呈曲线分布（中间阶层最高）。\n\n这是[[变异社会语言学]]对历史语言学最大的方法贡献——把"看不见的变化过程"变成可观测对象。',
  br: 'br-socioling', dm: 'dm-change', wk: 'wk-shenme-socioling', by: 'sc-labov',
});
C('cp-speaker-initiated-style', '说话人自主语体', {
  a: ['speaker-initiated style', '主动语体'],
  y: 1984, p: '1984—',
  s: '说话人在没有外部压力时主动选择的语体层级，与因听众压力而调整的语体相对。',
  b: '[[拉波夫]]后期提出的"决策树"模型：说话人先按自身社会属性选定基准语体，再按情境与[[听众设计]]调整。\n\n它修正了早期"语体只是情境反应"的看法。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling', by: 'sc-labov',
});
C('cp-baby-talk', '娃娃腔', {
  a: ['baby talk', '儿语', '妈妈语'],
  y: 1964, p: '20世纪中期—',
  s: '成人对幼儿说话时使用的特殊语体：音高升高、语速放慢、句式简化、大量重复与昵称。',
  b: '又称"妈妈语"（motherese）。它并非"说错的话"，而是一套系统性的简化与夸张规则。\n\n在[[第一语言习得]]中它为儿童提供了可加工的输入，是"输入如何塑造习得"研究的核心材料。',
  br: 'br-socioling', dm: 'dm-acquisition', wk: 'wk-shenme-socioling',
});
C('cp-ethnography-speaking', '言语交际民俗学', {
  a: ['ethnography of speaking', '言语交际民俗学', '交际民族志'],
  y: 1962, p: '1962—',
  s: '[[海姆斯]]提出：把"说话的方式"当作文化习俗来考察，分析言语事件、参与者、场合与规范。',
  b: '核心概念是"言语事件"与"交际能力"：说话不仅需要语法能力，还需要知道在何种场合对谁说什么。\n\n它把[[人类语言学]]的田野传统与语言学分析结合起来。',
  br: 'br-anthro', dm: 'dm-society', wk: 'wk-shenme-socioling', by: 'sc-hymes',
});
C('cp-language-social-class', '语言与社会阶层', {
  a: ['language and social class', '语言阶层差异'],
  y: 1966, p: '1966—',
  s: '不同社会阶层的说话人在[[语言变异]]上呈现系统差异，差异既体现在变体频率上也体现在语体敏感性上。',
  b: '[[伯恩斯坦]]的"限制语码与精致语码"把阶层差异归到语言功能上；[[拉波夫]]则用实证频率数据反驳了"工人阶层语言有缺陷"的偏见。\n\n阶层差异不是能力差异，而是社会评价差异——这正是[[语言态度]]研究要揭示的。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling', by: 'sc-labov',
});
C('cp-dialect-continuum', '方言与语言', {
  a: ['dialect continuum', '语言与方言的划分'],
  y: 1900, p: '20世纪—',
  s: '"语言"与"方言"的界线往往不是语言学问题，而是政治与认同问题。',
  b: '判据之争：互通度（互相听得懂）、社会标准、有无书面标准、是否同一政治实体。\n\n"一个国家的语言是另一个国家的方言"——这说明划分标准本身是社会建构的。',
  br: 'br-socioling', dm: 'dm-society', wk: 'wk-shenme-socioling',
});

// ═════════ 《什么是认知语言学》（王寅，80 问） ═════════

C('cp-classical-category', '经典范畴理论', {
  a: ['classical theory of categories', '经典范畴论'],
  y: 1900, p: '20世纪—',
  s: '范畴由一组必要充分特征界定，成员资格是全有或全无的，范畴边界清晰。',
  b: '源自亚里士多德，长期被视为唯一可能的范畴理论。\n\n[[原型范畴理论]]的兴起正是为了反驳它：真实范畴有边界模糊地带、成员有典型性差异。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive',
});
C('cp-kinesthetic-schema', '动觉意象图式', {
  a: ['kinesthetic image schema', '动觉图式'],
  y: 1987, p: '1987—',
  s: '由身体运动与空间感知反复体验而形成的[[意象图式]]，如容器、路径、力、平衡。',
  b: '[[约翰逊]]在《[[女人、火与危险事物]]》中系统论述。\n\n它们是[[概念隐喻理论]]的底层素材："理解是 grasping"（抓握）之所以成立，正因为有"抓握"这个动觉图式。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-johnson', cn: 'cp-image-schema',
});
C('cp-spatialization-form', '形式空间化假设', {
  a: ['spatialization of form hypothesis', '形式空间化假设'],
  y: 1987, p: '1987—',
  s: '[[莱考夫]]提出：抽象语法结构（句法形式）是通过把[[意象图式]]空间结构映射到语言形式上而获得意义的。',
  b: '据此，主语—宾语的对立被解释为"图形—背景"关系的语法化，[[语言相对论]]也获得认知层面的重新表述。\n\n这是[[认知语言学]]对"句法为何如此"给出的一种非形式化的答案。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-lakoff', cn: 'cp-image-schema',
});
C('cp-billiard-stage-model', '弹子球模型与舞台模型', {
  a: ['billiard-ball model', 'stage model', '弹子球模型', '舞台模型'],
  y: 1987, p: '1987—',
  s: '[[兰盖克]]用两个认知模型解释句法结构的成因：弹子球模型刻画能量传递，舞台模型刻画观察者视角。',
  b: '弹子球模型：一个物体撞击另一个物体并传递能量——这是"施事—动作—受事"结构的身体经验来源。\n\n舞台模型：观众只看到台上被灯光照亮的部分——这是[[识解]]中"侧显"的来源。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-langacker',
});
C('cp-event-domain-model', '事件域认知模型', {
  a: ['event domain cognitive model', 'ECM', '事件域认知模型'],
  y: 2005, p: '2005—',
  s: '[[王寅]]提出的认知模型：事件由"行为"与"事体"两个要素构成，层层分解为层级结构。',
  b: '用于统一解释[[转类]]、[[名词化]]、[[语法化]]、[[构式]]乃至语篇[[连贯]]。\n\n它是对[[理想化认知模型]]的本土化扩展，强调事件域内部的多层级要素分解。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-wangyin', cn: 'cp-icm',
});
C('cp-figure-ground', '图形—背景', {
  a: ['figure-ground', '图形背景'],
  y: 1921, p: '20世纪—',
  s: '知觉组织原则：被突出注意的实体是图形，其余是背景；在语言里常被语法化为主语—宾语的对立。',
  b: '源自[[完形]]心理学。"猫在垫子上"里猫是图形；"垫子在猫下面"里垫子成了图形。\n\n[[兰盖克]]的"射体—界标"（trajector / landmark）是它在认知语法中的对应术语。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', cn: 'cp-gestalt',
});
C('cp-profile-base', '侧显—基体', {
  a: ['profile', 'base', '侧显', '基体'],
  y: 1987, p: '1987—',
  s: '[[兰盖克]]认知语法的核心对立：基体是概念所依托的整个认知域，侧显是其中被突显出来的那一部分。',
  b: '"半径"以"圆"为基体，侧显圆心到圆周的那条线；"弧"侧显的则是圆周上的一段。\n\n词义差别往往不在基体，而在侧显——这为[[多义]]与[[语义场]]研究提供了统一框架。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-cognitive', by: 'sc-langacker',
});
C('cp-trajector-landmark', '射体—界标', {
  a: ['trajector', 'landmark', '射体', '界标'],
  y: 1987, p: '1987—',
  s: '[[兰盖克]]认知语法中表示关系性概念的两个角色：射体是被定位的实体，界标是定位所参照的实体。',
  b: '"A 在 B 上面"与"B 在 A 下面"是同一场景的不同[[识解]]，区别只在射体与界标的分配。\n\n[[图形—背景]]是它的知觉基础，[[主位与述位]]是它在语篇层面的对应。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-cognitive', by: 'sc-langacker', cn: 'cp-figure-ground',
});
C('cp-cognitive-reference-point', '认知参照点', {
  a: ['cognitive reference point', '认知参照点'],
  y: 1993, p: '1993—',
  s: '[[兰盖克]]提出：人们通过先定位一个显著的实体，再以它为参照点去定位其他实体。',
  b: '解释领属结构（"张三的哥哥"以张三为参照点）、话题的统领性、语篇[[连贯]]。\n\n它是[[认知语言学]]把语篇现象纳入认知框架的重要桥梁。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-langacker',
});
C('cp-construction-coercion', '构式压制', {
  a: ['construction coercion', '压制', 'coercion'],
  y: 1995, p: '1995—',
  s: '[[构式]]整体强行改变其成分的语义或语法特征，使原本不合规的组合变得可接受。',
  b: '"他笑了笑"里"笑"被压制为持续体；"很女人"里"女人"被压制为形容词性。\n\n压制是[[构式语法]]解释"整体义大于部分之和"的核心机制，也是[[激进构式语法]]讨论的焦点。',
  br: 'br-cognitive', dm: 'dm-meaning', wk: 'wk-shenme-cognitive', cn: 'cp-construction',
});
C('cp-conduit-metaphor', '管道隐喻', {
  a: ['conduit metaphor', '管道隐喻'],
  y: 1980, p: '1980—',
  s: '把交际理解为"把思想装进语言容器、通过管道传给听话人、再从容器里取出"的隐喻。',
  b: '日常表达里随处可见："你的意思我收到了""把话说清楚""话里有话"。\n\n[[莱考夫]]与[[约翰逊]]用它说明[[概念隐喻理论]]如何塑造我们对抽象活动的日常理解。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-lakoff',
});
C('cp-phonetic-metaphor', '语音隐喻', {
  a: ['phonetic metaphor', '语音隐喻'],
  y: 2000, p: '21世纪—',
  s: '以语音形式相似或音义联想为基础的隐喻，跨越词汇语义层面直接在音层建立映射。',
  b: '汉语的"谐音双关"（年年有余 / 年年有鱼）、广告语中的同音替换，都属此类。\n\n它对"隐喻只发生在概念层"的经典假设构成补充。',
  br: 'br-cognitive', dm: 'dm-sound', wk: 'wk-shenme-cognitive',
});
C('cp-connectionism', '连通论', {
  a: ['connectionism', '联结主义'],
  y: 1986, p: '1986—',
  s: '用大量简单单元与带权连接构成的网络来模拟认知加工的理论取向。',
  b: '与符号主义的"规则 + 表征"相对：知识存在连接权重里，而非显式规则里。\n\n[[鲁梅尔哈特]]与[[麦克莱兰]]的英语过去式模型是经典案例——它能学会不规则形式而不需要显式规则。',
  br: 'br-cognitive', dm: 'dm-mind', wk: 'wk-shenme-cognitive', by: 'sc-rumelhart',
});

// ═════════ 《什么是神经语言学》（张辉） ═════════

C('cp-hemodynamic-method', '血液动力学技术', {
  a: ['hemodynamic technique', 'PET', 'fMRI', 'fNIRS'],
  y: 1990, p: '1990—',
  s: '通过测量脑血流与血氧变化间接反映神经活动的成像技术，包括 PET、fMRI、fNIRS。',
  b: '优势是空间分辨率高，能精确定位语言活动涉及的脑区。\n\n根本局限是血流滞后：认知活动以毫秒计，而血流响应需要数秒——因此必须与电生理技术互补。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro',
});
C('cp-electromagnetic-method', '电磁技术', {
  a: ['EEG', 'MEG', 'electrophysiological technique', '脑电图', '脑磁图'],
  y: 1970, p: '1970—',
  s: '直接记录神经活动的电或磁信号的技术，包括脑电图（EEG）与脑磁图（MEG）。',
  b: '优势是时间分辨率极高、无滞后，能追踪语言加工的时程。\n\n局限是空间定位差，难以确定信号来自哪个脑区——与[[血液动力学技术]]正好互补。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-erp',
});
C('cp-n400', 'N400', {
  a: ['N400'],
  y: 1980, p: '1980—',
  s: '刺激后约 400 毫秒出现的负电位，与语义整合困难相关。',
  b: '经典实验：句末词与语境语义不协调时 N400 幅度增大（"我喝咖啡加牛奶和袜子"）。\n\n它为语义加工的时间进程提供了直接证据，是[[事件相关电位]]中研究最充分的成分。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-erp',
});
C('cp-p600', 'P600', {
  a: ['P600', 'SPS', '句法正偏移'],
  y: 1992, p: '1992—',
  s: '刺激后约 600 毫秒出现的正电位，与句法结构违反后的重新分析相关。',
  b: '经典实验：违反[[一致关系]]的句子（"the child were playing"）引发 P600。\n\n它与 N400 的分离是"语义加工与句法加工在时间上可分离"的关键证据。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-erp',
});
C('cp-mmn', 'MMN', {
  a: ['mismatch negativity', 'MMN', '失匹配负波'],
  y: 1978, p: '1978—',
  s: '听觉刺激序列中出现偏离时自动产生的负电位，反映大脑的自动听觉记忆与[[音位]]范畴加工。',
  b: '它不需要被试主动注意，因此特别适合研究婴儿与动物的语音范畴加工。\n\n[[范畴感知]]的神经基础大量来自 MMN 研究。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-erp',
});
C('cp-elan', 'ELAN', {
  a: ['early left anterior negativity', 'ELAN', '早期左前负波'],
  y: 1998, p: '1998—',
  s: '刺激后约 100—200 毫秒在左前额出现的负电位，与句法结构建立的早期阶段相关。',
  b: '出现在[[P600]]之前，说明句法结构违反在极早阶段就被检测到。\n\nELAN 与 P600 的时序分离支持"句法加工分阶段进行"的模型。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-erp',
});
C('cp-subtraction-paradigm', '减法范式', {
  a: ['subtraction paradigm', '减法设计'],
  y: 1968, p: '1968—',
  s: '神经影像实验设计：把两个任务条件下的大脑活动相减，剩余差异即该认知成分的神经相关物。',
  b: '例如"读真词"减"读随机字母串"，剩余激活即[[词汇通达]]相关脑区。\n\n风险：基线条件选得不当会得出错误结论（纯插入问题）——这正是影像研究方法论争议的焦点。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro',
});
C('cp-violation-paradigm', '违例范式', {
  a: ['violation paradigm', '违例设计'],
  y: 1990, p: '1990—',
  s: '通过构造违反某一语言规则的句子，观察大脑对其的反应，从而定位该规则的加工时程与脑区。',
  b: '与[[语法性判断]]任务常配合使用，是神经语言学验证句法理论的核心手段。\n\n[[N400]]（语义违例）与 [[P600]]（句法违例）的分离就是这一范式的经典成果。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', cn: 'cp-n400',
});
C('cp-broca-aphasia', '布洛卡失语', {
  a: ['Broca aphasia', '表达性失语', '运动性失语'],
  y: 1861, p: '1861—',
  s: '[[布洛卡区]]损伤导致的失语：说话缓慢、电报式、语法成分大量缺失，但理解相对保留。',
  b: '[[布洛卡]]1861 年报告的病例。患者能说出"tan"却无法组织完整句子。\n\n"电报式语言"（telegraphic speech）说明句法编码与词汇提取在脑内是可分离的。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', by: 'sc-broca', cn: 'cp-aphasia',
});
C('cp-wernicke-aphasia', '韦尼克失语', {
  a: ['Wernicke aphasia', '接受性失语', '感觉性失语'],
  y: 1874, p: '1874—',
  s: '[[韦尼克区]]损伤导致的失语：说话流利但内容空洞混乱、充满错语，理解严重受损。',
  b: '[[韦尼克]]1874 年报告。患者语速正常、语调正常，却答非所问。\n\n它与[[布洛卡失语]]形成镜像对照，是[[语言侧化]]与语言网络定位的经典证据。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', by: 'sc-wernicke', cn: 'cp-aphasia',
});
C('cp-conduction-aphasia', '传导性失语', {
  a: ['conduction aphasia', '传导性失语'],
  y: 1874, p: '1874—',
  s: '弓状束损伤导致的失语：说话相对流利、理解较好，但复述能力严重受损。',
  b: '[[韦尼克]]预判过这一类型，后来得到证实。\n\n"能听懂却复述不出来"说明听觉输入与言语输出之间存在独立的传导通路，是语言网络而非单一脑区的有力证据。',
  br: 'br-neuro', dm: 'dm-brain', wk: 'wk-shenme-neuro', by: 'sc-wernicke', cn: 'cp-aphasia',
});

// ── 交叉引用（概念 → 理论/方法，用 influence 边）───
R('influence', 'cp-conduit-metaphor', 'th-conceptual-metaphor');
R('influence', 'cp-phonetic-metaphor', 'th-conceptual-metaphor');
R('influence', 'cp-hemodynamic-method', 'mt-neuroimaging');
R('influence', 'cp-electromagnetic-method', 'mt-neuroimaging');
