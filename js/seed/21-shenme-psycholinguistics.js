// 《什么是心理语言学》（桂诗春，2011）里的知识点。
// 该书十章：心理语言学的前世今生、语言是人类独有的吗、记忆和语言、心理词汇、
// 语言感知、句子理解、语篇理解、语言产生、语言和思维、余问。
import { C, R } from './kit.js';

C('cp-working-memory-language', '记忆与语言', {
  a: ['memory and language', '语言记忆'],
  y: 1974, p: '1974—',
  s: '语言加工依赖的工作记忆系统：语音回路负责语音形式的保持，中央执行负责注意控制。',
  b: '[[巴德利]]与 Hitch 的工作记忆模型中，语音回路（phonological loop）专门处理语音与语言信息。\n\n语音相似性效应、词长效应是语音回路存在的经典证据。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', by: 'sc-baddeley',
});
C('cp-language-uniqueness', '语言是人类独有的吗', {
  a: ['language uniqueness', '语言的独特性'],
  y: 1960, p: '20世纪中期—',
  s: '围绕"语言是否人类独有"的争论，涉及动物交流系统与人类语言的本质差异。',
  b: '[[霍凯特]]提出二重性、移位性、离散性等设计特征来刻画人类语言的独特性。\n\n动物交流系统（如蜜蜂舞蹈、鸟鸣）虽复杂，但一般不具备[[二重性]]与[[递归性]]。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-language-perception', '语言感知', {
  a: ['speech perception', '言语感知'],
  y: 1950, p: '20世纪中期—',
  s: '听者如何把连续的声学信号切分并识别为[[音位]]与词的心理过程。',
  b: '核心难题是"切分问题"：语流中音段之间没有物理边界，听者却能瞬间切分。\n\n[[范畴感知]]是这一领域的核心发现，[[语音错觉]]则说明感知大量依赖语境预期。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-text-comprehension', '语篇理解', {
  a: ['discourse comprehension', 'text comprehension'],
  y: 1978, p: '1978—',
  s: '读者如何把一串句子整合成连贯心理表征的过程。',
  b: '核心是"情境模型"（situation model）：读者不只是记住字面，而是建构事件、人物、时空的心理模型。\n\n[[衔接]]与[[连贯]]是文本层面的条件，情境模型是读者层面的结果。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-sentence-processing-model', '句子加工模型', {
  a: ['sentence processing model', '花园路径句'],
  y: 1970, p: '20世纪后期—',
  s: '关于读者如何实时建构句法结构的理论：即时加工与延迟加工之争。',
  b: '花园路径句（"The horse raced past the barn fell"）表明读者会立即做出句法分析并在此后修正。\n\n即时加工派主张边读边建结构，延迟加工派主张先做浅层分析、遇困难再深入。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-language-thought-relation', '语言与思维的关系', {
  a: ['language and thought', '语言与思维'],
  y: 1956, p: '1956—',
  s: '语言是否决定或影响思维，是心理语言学与语言哲学的经典问题。',
  b: '强版本（[[萨丕尔—沃尔夫假说]]的语言决定论）已被证伪；弱版本（语言影响认知倾向）得到颜色词、空间方位等实验支持。\n\n[[维果茨基]]则主张思维与语言在发展中相互塑造，而非单向决定。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-mental-lexicon-organization', '心理词汇的组织', {
  a: ['mental lexicon organization', '心理词汇组织'],
  y: 1969, p: '1969—',
  s: '[[心理词典]]中的词项如何组织：按语义网络、按语音特征还是按频率。',
  b: 'Collins & Loftus 1975 的激活扩散模型主张语义网络组织；语音启动效应则显示语音特征也参与组织。\n\n[[词汇通达]]的快慢受词频、具体性、语义邻域密度等因素影响。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-speech-error-types', '言语错误的类型', {
  a: ['speech errors', '口误', '失言'],
  y: 1973, p: '1973—',
  s: '说话人在产出过程中发生的系统性差错，是窥探[[语言产出]]内部过程的窗口。',
  b: 'Fromkin 1973 指出言语错误不是随机的：首音互换（"barn door" → "darn bore"）保持音位位置与韵律框架。\n\n这一"位置与框架"的分离支持了产出过程分阶段进行的模型。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', 
});
C('cp-psycholinguistics-history', '心理语言学的形成', {
  a: ['history of psycholinguistics'],
  y: 1953, p: '1953—',
  s: '心理语言学作为独立学科的形成过程：从行为主义到认知革命。',
  b: '1953 年在印第安纳大学召开的"语言与心理学"研讨会通常被视为学科起点。\n\n[[斯金纳]]的《言语行为》代表行为主义立场，[[乔姆斯基]]1959 年的书评是对它的致命一击，认知革命由此开启。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', by: 'sc-chomsky',
});
C('cp-language-origins-evolution', '语言的起源与进化', {
  a: ['language origins', '语言起源', '语言进化'],
  y: 1860, p: '19世纪—',
  s: '人类语言如何产生与演化，是心理语言学、人类学与进化生物学的交叉问题。',
  b: '1866 年巴黎语言学会曾禁止讨论语言起源，20 世纪后期禁令解除、研究复兴。\n\n主要假说：手势起源说、发音器官演化说、基因突变说（FOXP2）。证据来自[[人类语言学]]与比较神经科学。',
  br: 'br-psycholing', dm: 'dm-mind', wk: 'wk-shenme-psycholing', dm: 'dm-nature',
});

R('influence', 'cp-working-memory-language', 'cp-working-memory');
R('influence', 'cp-language-uniqueness', 'cp-duality');
R('influence', 'cp-language-uniqueness', 'cp-recursion');
R('influence', 'cp-sentence-processing-model', 'cp-sentence-comprehension');
R('influence', 'cp-language-thought-relation', 'th-sapir-whorf');
R('influence', 'cp-mental-lexicon-organization', 'cp-mental-lexicon');
R('influence', 'cp-speech-error-types', 'cp-language-production');
R('influence', 'cp-text-comprehension', 'cp-coherence');
R('influence', 'cp-language-perception', 'cp-categorical-perception');
