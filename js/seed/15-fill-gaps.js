// 补齐自检暴露的空缺：分支下无条目、问题域/流派下无理论。
// 每次跑 node tools/check.mjs 后，把提醒里点到的空缺补在这里，直到提醒清空。
import { T, S, C, W, R } from './kit.js';

// ───────── 词典学 ─────────
C('cp-dictionary', '词典', {
  a: ['dictionary'],
  y: 1755, p: '18世纪—',
  s: '按一定原则编排词条、供查检的工具书，是词汇描写的成品形态。',
  b: '按用途分语文词典、双语词典、专科词典与教学词典。[[释义]]方式、义项划分与例证来源是编纂的核心决策。\n\n当代主流是[[语料库词典编纂]]：用真实语料的频率与搭配决定义项与例证。',
  br: 'br-lexicography', dm: 'dm-meaning',
});
C('cp-definition', '释义', {
  a: ['definition', '词典释义'],
  y: 1755, p: '18世纪—',
  s: '用同义语、描写或用例句说明词义的方法。',
  b: '主要方式：属加种差定义、同义词对释、描写式定义、语境例证。\n\n[[框架语义学]]主张释义必须激活整个[[框架]]，这直接影响了当代学习词典的"语义菜单"写法。',
  br: 'br-lexicography', dm: 'dm-meaning', cn: 'cp-frame',
});
C('cp-sense-division', '义项划分', {
  a: ['sense division'],
  y: 1850, p: '19世纪—',
  s: '把一个词位的多个[[多义]]义项切分开来并排序。',
  b: '按历史顺序（词源顺序）或按频率顺序排列是两种基本策略。语料库频率让频率排序有了客观依据。\n\n义项划分的颗粒度直接影响词典规模与可读性。',
  br: 'br-lexicography', dm: 'dm-meaning', cn: 'cp-polysemy',
});
C('cp-corpus-lexicography', '语料库词典编纂', {
  a: ['corpus lexicography'],
  y: 1987, p: '1987—',
  s: '以语料库的频率、搭配与分布为依据编纂词典。',
  b: '1987 年 COBUILD 词典是里程碑：首次完全基于语料库，例证全部取自真实文本。\n\n它把[[语料库方法]]与[[扩展意义单位]]直接变成产品，也改变了[[释义]]的写法。',
  br: 'br-lexicography', dm: 'dm-meaning', mt: 'mt-corpus', wk: 'wk-sinclair',
});
S('sc-johnson-s', '塞缪尔·约翰逊', {
  a: ['Samuel Johnson', '约翰逊（词典）'],
  y: 1709, p: '1709-1784',
  s: '《英语词典》编者，现代词典编纂的开创者。',
  b: '英国作家、学者。1755 年出版《英语词典》，用大量作家作品中的引文说明词义与用法，配合分义项的[[释义]]。',
  br: 'br-lexicography', dm: 'dm-meaning',
});
W('wk-johnson-dict', '英语词典', {
  a: ['A Dictionary of the English Language'],
  y: 1755, p: '1755',
  s: '以文学引文展示词语用法的英语词典。',
  b: '[[塞缪尔·约翰逊]]编。收词约四万，用文学引证说明[[义项划分]]与词义演变，是[[词典学]]的里程碑。',
  br: 'br-lexicography', by: 'sc-johnson-s',
});

// ───────── 临床语言学 ─────────
C('cp-dysarthria', '构音障碍', {
  a: ['dysarthria'],
  y: 1960, p: '1960s—',
  s: '因神经或肌肉损伤导致发音器官运动受限，语音清晰度下降。',
  b: '与[[失语症]]不同：语言知识本身完好，问题出在发声与发音的执行环节。\n\n评估依赖[[声学分析]]与[[语音感知实验]]，康复训练建立在[[发音语音学]]的音段与韵律描写之上。',
  br: 'br-clinical', dm: 'dm-brain', cn: 'cp-articulatory-phonetics',
});
C('cp-stuttering', '口吃', {
  a: ['stuttering', '言语流畅性障碍'],
  y: 1950, p: '1950s—',
  s: '言语产出中反复出现重复、拖长与阻塞的流畅性障碍。',
  b: '与[[语言产出]]的语音编码与监看环节相关，常伴伴随行为与回避策略。\n\n它是[[临床语言学]]与[[心理语言学]]交叉的典型案例。',
  br: 'br-clinical', dm: 'dm-brain', dm2: 'dm-mind', cn: 'cp-language-production',
});
C('cp-language-delay', '语言发育迟缓', {
  a: ['language delay', '语言发育障碍'],
  y: 1970, p: '1970s—',
  s: '儿童语言发展明显落后于同龄水平，但智力与听力正常。',
  b: '与[[儿童语言]]的正常发展序列对照即可判断。它是[[第一语言习得]]研究的临床出口。\n\n干预越早效果越好，这也是[[关键期假说]]在临床上的应用。',
  br: 'br-clinical', dm: 'dm-acquisition', cn: 'cp-child-language',
});
C('cp-speech-therapy', '言语康复', {
  a: ['speech therapy', '言语治疗'],
  y: 1970, p: '1970s—',
  s: '针对言语与语言障碍的评估、训练与辅助沟通干预。',
  b: '方法上依赖[[神经语言学]]与[[心理语言学]]的评估工具，目标是把语言学描写转成可操作的训练方案。\n\n它是[[应用语言学]]中最"临床"的一支。',
  br: 'br-clinical', dm: 'dm-brain',
});

// ───────── 语言接触理论 ─────────
T('th-contact', '语言接触理论', {
  a: ['language contact theory'],
  y: 1953, p: '1953—',
  s: '语言接触通过借用、混合与转用三条路径改变语言系统。',
  b: '[[魏因赖希]]1953 年《语言接触》奠基。它把[[借词]]、[[语言联盟]]、[[皮钦语]]、[[克里奥尔语]]、[[底层]]与[[语言转用]]放进同一个框架。\n\n它同时是历时的（[[历史语言学]]）与共时的（双语社区的[[语码转换]]），因此也被[[社会语言学]]吸收。',
  br: 'br-contact', by: 'sc-weinreich', dm: 'dm-contact',
  cn: ['cp-borrowing', 'cp-language-union', 'cp-substrate', 'cp-language-shift'],
});
T('th-creole-genesis', '克里奥尔语生成理论', {
  a: ['creole genesis'],
  y: 1981, p: '1980s—',
  s: '克里奥尔语的语法从何而来：底层语言、普遍语法还是语言生物程序。',
  b: '三条路径：[[底层]]假说（来自被奴役者母语）、[[普遍语法]]可及性假说（儿童重构语法）、生物程序假说（[[贝克尔顿]]1981 年提出"语言生物程序"）。\n\n它是[[语言接触]]与[[第一语言习得]]的交汇点，至今没有定论。',
  br: 'br-contact', by: 'sc-bickerton', dm: 'dm-contact', dm2: 'dm-acquisition',
  cn: 'cp-creole',
});
S('sc-bickerton', '贝克尔顿', {
  a: ['Derek Bickerton', 'Bickerton'],
  y: 1926, p: '1926-2018',
  s: '语言生物程序假说与克里奥尔语研究的代表。',
  b: '英国语言学家。1981 年《根》提出：[[克里奥尔语]]的语法特征来自人类先天的"语言生物程序"，[[普遍语法]]在缺少完整输入时就会显现。',
  br: 'br-contact', dm: 'dm-contact', dm2: 'dm-acquisition',
});

// ───────── 文字学理论 ─────────
T('th-writing-typology', '文字类型与演变理论', {
  a: ['theory of writing systems'],
  y: 1930, p: '20世纪—',
  s: '文字按所记录的语言单位分类，并沿着"语素 → 音节 → 音素"的方向演进。',
  b: '[[语素文字]]、[[音节文字]]、[[音素文字]]构成类型三分。主流观点认为文字演变有方向性：表意成分逐渐让位于表音成分。\n\n但汉字长期维持[[语素文字]]类型，说明文字类型还受语言结构与文化传统制约。',
  br: 'br-writing', dm: 'dm-writing',
  cn: ['cp-morphemic-writing', 'cp-syllabic-writing', 'cp-alphabetic-writing'],
});

// ───────── 计算语言学理论 ─────────
T('th-distributional-semantics', '分布式语义', {
  a: ['distributional semantics', '分布语义学'],
  y: 1954, p: '1950s—',
  s: '词的意义由它的分布语境决定，可以用向量空间中的位置来表征。',
  b: '[[哈里斯]]1954 年提出分布结构假说，[[弗思]]的搭配研究是经验基础。\n\n当代实现是[[词向量]]：语义相近的词在向量空间里距离更近。它把[[分布分析]]从音系学推广到了语义学。',
  br: 'br-computational', by: 'sc-harris', dm: 'dm-computation', dm2: 'dm-meaning',
  cn: 'cp-word-embedding',
});
T('th-transformer', '注意力与预训练语言模型', {
  a: ['Transformer', '预训练语言模型'],
  y: 2017, p: '2017—',
  s: '用自注意力机制建模长距离依赖，并通过大规模预训练获得通用语言表征。',
  b: '2017 年 Transformer 架构提出，2018 年后 BERT、GPT 系列把它推向主流。\n\n核心机制是[[注意力机制]]，产物是[[大语言模型]]。它把[[统计语言模型]]从 n 元语法推进到上下文表征，也重新提出了"语言能力是否等于语言理解"这一老问题。',
  br: 'br-computational', dm: 'dm-computation',
  cn: ['cp-attention', 'cp-llm', 'cp-word-embedding'],
});

// ───────── 流派下的理论 ─────────
T('th-comparative', '历史比较语言学理论', {
  a: ['comparative linguistics'],
  y: 1816, p: '19世纪—',
  s: '语言之间存在亲属关系，可以通过系统比较重建共同祖先语。',
  b: '[[博普]]、[[拉斯克]]、[[格里姆]]奠基，[[施莱歇尔]]用[[谱系树]]把它模型化。核心方法是比较[[同源词]]的语音对应，用[[历史比较法]]做[[重建]]。\n\n它确立了"语言变化有规律"这一现代语言学的基本信念。',
  br: 'br-historical', sc: 'sm-comparative', dm: 'dm-change',
  cn: ['cp-cognate-word', 'cp-family-tree', 'cp-reconstruction'], mt: 'mt-comparative',
});
T('th-neogrammarian', '新语法学派音变理论', {
  a: ['Neogrammarian theory of sound change'],
  y: 1876, p: '1870s—',
  s: '语音变化按规律进行、无例外；看似例外的现象由[[类推]]或借用造成。',
  b: '[[奥斯托霍夫]]与[[布鲁格曼]]1876 年《形态学研究》提出。它把[[格里姆定律]]、[[维尔纳定律]]背后的规律性推到极致。\n\n[[词汇扩散]]与[[语言接触]]研究后来对"无例外"提出修正。',
  br: 'br-historical', sc: 'sm-neogrammarian', dm: 'dm-change',
  cn: ['cp-analogy', 'cp-sound-change'], cr: 'th-comparative',
});
T('th-prague', '布拉格学派音位理论', {
  a: ['Prague school phonology'],
  y: 1939, p: '1930s—',
  s: '音位是语言系统中的功能单位，音位之间靠对立关系构成系统。',
  b: '[[特鲁别茨柯依]]1939 年《音位学原理》确立，[[雅各布森]]发展出[[区别特征]]。核心主张：[[标记性]]与无标记项的对立、语音变化受系统平衡驱动。\n\n它把[[结构主义]]从描写推进到功能解释。',
  br: 'br-phonology', by: ['sc-trubetzkoy', 'sc-jakobson'], sc: 'sm-prague', dm: 'dm-sound',
  cn: ['cp-phoneme', 'cp-distinctive-feature', 'cp-markedness'], wk: 'wk-trubetzkoy',
});

// ───────── 补充关系 ─────────
R('influence', 'th-distributional-semantics', 'th-transformer');
R('apply', 'th-transformer', 'br-computational');
R('influence', 'sc-bickerton', 'sc-chomsky');
R('influence', 'th-writing-typology', 'br-typology');
R('influence', 'cp-corpus-lexicography', 'br-lexicography');
