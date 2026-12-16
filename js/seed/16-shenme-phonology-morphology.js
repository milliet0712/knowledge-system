// 《什么是音系学》（马秋武）、《什么是形态学》（王文斌）里的知识点。
// 写法同其他模块：条目 + 顺手声明归属（br 分支 / dm 问题域 / wk 出处著作）。
import { C, T, R } from './kit.js';

// ═════════ 《什么是音系学》（马秋武，2015） ═════════

C('cp-phonemic-contrast', '音位对立', {
  a: ['phonemic contrast', '对立关系'],
  y: 1933, p: '1933—',
  s: '两个音段在同一语音环境中出现而引起意义差别，即构成音位对立。',
  b: '布拉格学派用它作为归纳[[音位]]的核心标准：能出现在相同环境并区别意义的才是两个音位。\n\n对立关系可分：单边对立（只在一处对立）、多边对立、等价对立。[[互补分布]]是"不对立"的典型情形。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-morphophoneme', '形态音位', {
  a: ['morphophoneme'],
  y: 1933, p: '1933—',
  s: '同一[[语素]]在不同形态环境中的语音交替形式，处在形态与音系的交界。',
  b: '英语复数语素 /z/ 在不同环境实现为 [s]、[z]、[ɪz]（books / dogs / boxes），这三个音是同一形态音位的变体。\n\n[[形态音位学]]要解决的核心问题：这些交替是音系规则的结果，还是词库里直接存储的？',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-rewrite-rule', '改写规则', {
  a: ['rewrite rule', '音系改写规则'],
  y: 1968, p: '1968—',
  s: '用 A → B / X _ Y 形式描写的音系规则，把[[底层形式]]映射成表层形式。',
  b: '标准生成音系学的核心工具。斜线右边是环境：X _ Y 表示"在 X 之后、Y 之前"。\n\n英语清化规则可写作：/z/ → [s] / [-voice] _ #（清音后词尾浊音清化）。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-rule-ordering', '规则排序', {
  a: ['rule ordering'],
  y: 1968, p: '1968—',
  s: '多条音系规则按特定次序依次应用；次序不同会得出不同表层形式。',
  b: '顺序应用（先 A 后 B）、同时应用、循环应用是三种基本模式。\n\n排序是生成音系学用来处理"表层形式怎么来的"的关键机制，但也因此背上"规则次序无法从表层直接验证"的争议。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-rule-interaction', '规则交互关系', {
  a: ['feeding', 'bleeding', '馈给', '逆馈给', '逆 bleeding'],
  y: 1968, p: '1968—',
  s: '规则之间因应用次序产生的四种关系：馈给、逆馈给、截断（bleeding）、逆截断。',
  b: '馈给：规则 A 造出规则 B 的适用环境（先 A 后 B 才能推出正确形式）。截断：A 消灭了 B 的适用环境。\n\n"逆"关系（counterfeeding / counterbleeding）指表层上看不出这种因果，需要靠[[音系不透明现象]]来刻画。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-phonological-opacity', '音系不透明现象', {
  a: ['opacity', 'opaque rule'],
  y: 1973, p: '1973—',
  s: '规则的应用既非表层可见（表层非显），也非表层真实（表层非真）的现象。',
  b: '表层非真（surface untrue）：底层有而表层看不出规则的痕迹。表层非显（surface nonapparent）：表层有某个结构却看不出规则为何没应用。\n\n不透明现象是 SPE 式规则体系的经典难题，[[优选论]]正是为绕开它而提出的。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-strict-cyclicity', '严格循环性条件', {
  a: ['strict cyclicity', '严格循环条件'],
  y: 1979, p: '1979—',
  s: '词汇规则只能在由[[派生]]或复合新创出的语素环境里应用，不得回头改动已存在的词项。',
  b: '由[[基帕尔斯基]]提出，用来解释为什么英语 "singing" 读 /ŋ/ 而 "singer" 不读 [ŋg]：后者是已词汇化的词项，不能再套用词尾鼻音规则。\n\n它给[[词汇音系学]]划出了"词库内部规则不改动既有词项"的边界。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology', by: 'sc-kiparsky',
});
C('cp-elsewhere-condition', '别处条件', {
  a: ['elsewhere condition', 'Pāṇini 原则'],
  y: 1968, p: '1968—',
  s: '当两条规则都可应用时，适用面更窄（更具体）的那条优先，另一条只在"别处"使用。',
  b: '又称"波你尼原则"，最早由[[波你尼]]在梵语语法中系统运用。\n\n英语过去式：规则动词加 -ed，而不规则动词走词库——后者规则更具体，所以优先。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-postlexical-rule', '后词汇规则', {
  a: ['postlexical rule'],
  y: 1982, p: '1982—',
  s: '在[[词汇音系学]]中，词汇规则全部跑完之后才应用的规则，作用于完整词项拼接成的结构。',
  b: '与词汇规则的区别：后词汇规则可以越过词界、不受[[严格循环性条件]]约束、可以引入[[标记性]]值。\n\n英语的"辅音丛清化"（宽式音标里不标出）通常算后词汇规则。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-wfc', '合格条件', {
  a: ['well-formedness condition', 'WFC'],
  y: 1985, p: '1985—',
  s: '[[自主音段音系学]]中约束音层与音段层关联方式的条件，规定什么样的表征算合格。',
  b: '经典表述（Goldsmith）：① 每个音段至少关联一个音层位置；② 每个音层位置至少关联一个音段；③ 关联线不得交叉。\n\n合格条件是否具有普遍性一直有争议——[[强制性曲折原则]]就是围绕它能否成立展开的。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology',
});
C('cp-ocp', '强制性曲折原则', {
  a: ['obligatory contour principle', 'OCP'],
  y: 1986, p: '1986—',
  s: '同一音层上相邻的相同音韵元素不得出现。',
  b: '原本是为[[声调]]表征提出的：相邻的相同声调必须合并成一个长声调。\n\n争议在于它是否普遍有效——非洲声调语言里有大量相邻同调并存的事实，迫使理论不断修正。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology', cn: 'cp-tone',
});
C('cp-speech-illusion', '语音错觉', {
  a: ['speech illusion', 'phonemic restoration'],
  y: 1970, p: '1970—',
  s: '听话人在缺失或被替换的语音处仍"听到"完整音节的现象。',
  b: '经典实验：把句子里的一个音素换成噪声，被试仍报告听到原音素。\n\n意义在于它说明语音感知不是自下而上逐段解码，而是大量依赖语境与[[范畴感知]]的预期。',
  br: 'br-phonology', dm: 'dm-sound', wk: 'wk-shenme-phonology', cn: 'cp-categorical-perception',
});

// ═════════ 《什么是形态学》（王文斌，2011） ═════════

C('cp-affixoid', '类词缀', {
  a: ['affixoid', '半词缀'],
  y: 1970, p: '20世纪后期—',
  s: '语义已虚化、构词位置固定，但形式上仍与自由词相同的成分，处于词与[[词缀]]的过渡地带。',
  b: '英语 -like、-wise、-proof；汉语"化""性""者""手"。"类词缀化"伴随词义抽象化，是[[语法化]]在词法层面的表现。\n\n它说明词与词缀之间没有绝对界限，只有连续统。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-grammaticalization',
});
C('cp-infix', '中缀', {
  a: ['infix'],
  y: 1900, p: '20世纪—',
  s: '插入词根内部而非首尾的[[词缀]]。',
  b: '典型见于东南亚与美洲语言：马来语 "patuk"（啄）→ "pelatuk"（啄木鸟），词缀插在首辅音之后。\n\n英语一般认为没有真中缀，但 "abso-bloody-lutely" 这类"中缀式"插入可算语用性的类推。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-affix',
});
C('cp-bound-root', '黏着词根', {
  a: ['bound root', '非自由词根'],
  y: 1900, p: '20世纪—',
  s: '不能独立成词、必须与[[词缀]]或其他词根结合的[[词根]]。',
  b: '英语 "receive / perceive / conceive" 里的 -ceive，拉丁语源的 "turb-"（如 disturb、turbine）。\n\n与自由词根（book、walk）相对。黏着词根多的语言，[[语素]]的识别更依赖分布分析。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-root',
});
C('cp-word-base', '词基', {
  a: ['base', '词基'],
  y: 1900, p: '20世纪—',
  s: '词缀所依附的那个成分，可以是[[词根]]，也可以是已含词缀的[[词干]]。',
  b: '"unfriendliness" 的词基是 "friendly"，而不是 "friend"——词缀逐层贴上去，每一步的附着对象都叫词基。\n\n与[[词干]]的差别：词干用于屈折，词基用于派生，术语上分属不同层面。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology',
});
C('cp-backronym', '逆向首字母缩拼词', {
  a: ['backronym'],
  y: 1980, p: '20世纪后期—',
  s: '先有缩略形式，后人再给它补编一套首字母展开式的词。',
  b: '与普通首字母缩略词（先有全称后缩写）方向相反。"SOS" 常被解释为 "Save Our Souls"，但它原本只是求救信号，没有全称。\n\n属于[[缩略]]中社会心理因素最突出的一类。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-abbreviation',
});
C('cp-folk-etymology', '流俗词源', {
  a: ['folk etymology', '民间词源', '俗词源'],
  y: 1870, p: '19世纪—',
  s: '人们按熟悉的词形重新解释陌生词的来源，从而改变其形式或意义。',
  b: '英语 "asparagus" 被读成 "sparrow grass"；"crayfish"（小龙虾）被理解成含 "fish"，其实与鱼无关（来自古法语 crevice）。\n\n它体现的是说话人对"词应当有理据"的心理诉求，与词项理据问题直接相关。',
  br: 'br-morphology', dm: 'dm-change', wk: 'wk-shenme-morphology',
});
C('cp-blend', '析取词', {
  a: ['blend', '拼合词', '合成词'],
  y: 1900, p: '20世纪—',
  s: '取两个词的部分音形拼成一个新词，两个来源各贡献一部分。',
  b: 'smoke + fog → smog；breakfast + lunch → brunch；motor + hotel → motel。\n\n与[[复合]]的区别：复合是整词相加，析取是片段剪接，中间形式介于词与[[短语词]]之间。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-compounding',
});
C('cp-phrasal-word', '短语词', {
  a: ['phrasal word', '短语式复合词'],
  y: 1960, p: '20世纪后期—',
  s: '形式上是一个[[短语]]，但整体作为一个[[词位]]使用、意义不可从成分直接推出。',
  b: '"spick and span"（崭新的）、"to and fro"（来回）、"by and large"（大体上）。\n\n它对"词与短语能否划清界限"这个经典问题构成了直接压力。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology',
});
C('cp-endocentric-compound', '向心结构与离心结构', {
  a: ['endocentric', 'exocentric', '向心复合词', '离心复合词'],
  y: 1933, p: '1933—',
  s: '复合词的核心是否在词内：向心复合词的语义核心是其中一个成分，离心复合词的核心不在词内。',
  b: '向心：blackbird（核心是 bird）、houseboat（核心是 boat）。离心：pickpocket（不是口袋也不是 pick）、redhead（不是头）。\n\n离心结构的认知动因：整体先于部分被范畴化，这正是[[原型范畴理论]]在词法上的体现。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-compounding',
});
C('cp-neoclassical-compound', '新古典类复合词', {
  a: ['neoclassical compound'],
  y: 1900, p: '20世纪—',
  s: '由希腊语、拉丁语的黏着[[词根]]构成的复合词，成分在现代语言中已不独立成词。',
  b: 'bio-、geo-、tele-、-logy、-cracy：biology、geography、telephone、democracy。\n\n它们是学术语汇扩容的主要通道，也说明词法能直接从古典语言"借零件"。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-bound-root',
});
C('cp-lexicalization-degree', '词化程度', {
  a: ['degree of lexicalization'],
  y: 1980, p: '20世纪后期—',
  s: '一个[[复合]]或[[短语]]在多大程度上已固化为单一[[词位]]、不再透明。',
  b: '英语 "blackboard" 词化程度高（可指任何深色板）；"black board" 只是描写。汉语"电脑""手机"词化程度高，"木头""桌腿"较低。\n\n词化程度是比较语言学里衡量"某概念是否已打包成词"的量化尺度。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology', cn: 'cp-lexicalization',
});
C('cp-amorphous-morphology', '无定型形态学', {
  a: ['amorphous morphology'],
  y: 1970, p: '20世纪后期—',
  s: '主张[[语素]]切分在许多语言中并不成立，词与词之间是渐变的、没有清晰边界的形态学观点。',
  b: '与[[分布形态学]]（把形态句法全部交给句法）方向相反：无定型形态学认为形态本身就是模糊的。\n\n它对"语素是最小音义结合体"这一经典定义提出了根本质疑。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology',
});
C('cp-morphosemantics', '形态语义学', {
  a: ['morphosemantics'],
  y: 1980, p: '20世纪后期—',
  s: '研究[[语素]]的语义：词缀的意义如何与词根组合、为什么会产生[[多义]]与[[歧义]]。',
  b: '英语 -er 可表施事（worker）、工具（toaster）、处所（diner），这种多义是语素层面的系统现象，不是偶然。\n\n它与[[形态句法学]]、[[形态语用学]]一起构成形态学的三个交叉接口。',
  br: 'br-morphology', dm: 'dm-meaning', wk: 'wk-shenme-morphology',
});
C('cp-morphosyntax', '形态句法学', {
  a: ['morphosyntax'],
  y: 1980, p: '20世纪后期—',
  s: '研究形态标记如何承担句法功能，以及句法结构如何反过来塑造形态。',
  b: '[[一致关系]]、[[一致关系]]标记、[[语法范畴]]都是典型接口：它们既在词内（形态），又跨词实现句法关系。\n\n[[分布形态学]]把这个接口彻底推给句法，是这一方向最激进的方案。',
  br: 'br-morphology', dm: 'dm-structure', wk: 'wk-shenme-morphology',
});
C('cp-morphopragmatics', '形态语用学', {
  a: ['morphopragmatics'],
  y: 1990, p: '20世纪后期—',
  s: '研究[[语素]]在语境中承载的语用意义，如礼貌、亲昵、正式程度。',
  b: '日语的敬语前缀 "お-"、汉语的"您"与"你"、德语的 "du / Sie" 都是形态层面的语用选择。\n\n它说明形态不只是语法装置，也直接参与[[指示语]]式的人际关系编码。',
  br: 'br-morphology', dm: 'dm-context', wk: 'wk-shenme-morphology',
});
C('cp-morphological-processing', '形态加工', {
  a: ['morphological processing'],
  y: 1990, p: '20世纪后期—',
  s: '人在阅读或听辨时如何切分并识别[[语素]]，即[[心理词典]]里的形态分解过程。',
  b: '核心争论：复杂词是"整词存储"还是"语素分解"？实验表明两者并存——高频词倾向整词，低频词倾向分解。\n\n它把形态学与[[词汇通达]]、[[工作记忆]]的实验研究连在一起。',
  br: 'br-morphology', dm: 'dm-mind', wk: 'wk-shenme-morphology', cn: 'cp-lexical-access',
});

// ── 交叉引用（概念 → 理论，用 influence 边，端点类型合法）───
R('influence', 'cp-phonological-opacity', 'th-ot');
R('influence', 'cp-wfc', 'th-autosegmental');
R('influence', 'cp-morphosyntax', 'th-distributed-morphology');
