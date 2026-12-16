// 社会语言学、人类语言学、语言规划。
// 参考：胡壮麟《语言学教程》第 7 章、上外《什么是社会语言学》、游汝杰《什么是社会语言学》。
import { T, S, C, W, R } from './kit.js';

C('cp-variety', '语言变体', {
  a: ['variety'],
  y: 1966, p: '1966—',
  s: '与说话人社会身份、地区或情境相关的系统性语言差异。',
  b: '[[社会语言学]]的核心单位。[[拉波夫]]的变异研究证明[[语言变体]]不是随意的错误，而是有社会意义的系统模式。\n\n变体可以按地区（方言）、社会阶层（社会方言）、情境（[[语域]]）划分。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society',
});
C('cp-variation', '语言变异', {
  a: ['variation'],
  y: 1966, p: '1966—',
  s: '同一语言系统内部有规律可循的形式差异。',
  b: '变异是系统的：[[语言变项]]与[[社会变项]]相关，变异是有结构的。[[拉波夫]]的纽约市研究确立了这一点，也使[[语料库方法]]与定量分析成为必需。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society',
});
C('cp-variable', '语言变项', {
  a: ['linguistic variable'],
  y: 1966, p: '1966—',
  s: '一组可交替出现的语言形式，分析时作为可计量的变量。',
  b: '[[拉波夫]]提出。变项与[[社会变项]]（阶层、年龄、性别）相关，是[[变异社会语言学]]的基本分析单位。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society',
});
C('cp-social-variable', '社会变项', {
  a: ['social variable'],
  y: 1966, p: '1966—',
  s: '影响语言使用的社会因素：阶层、年龄、性别、职业、族群。',
  b: '与[[语言变项]]配对使用。[[拉波夫]]的经典做法是用社会变项解释[[语言变异]]的分布。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society',
});
C('cp-speech-community', '言语社区', {
  a: ['speech community'],
  y: 1933, p: '1933—',
  s: '共享同一套语言规范与交际惯例的说话人群体。',
  b: '[[布龙菲尔德]]1933 年提出，[[甘柏兹]]1968 年、[[拉波夫]]1972 年重新定义。它是[[社会语言学]]的基本分析单位，划界标准是共享规范而非地理边界。',
  br: 'br-socioling', by: 'sc-bloomfield', dm: 'dm-society',
});
C('cp-code-switching', '语码转换', {
  a: ['code-switching'],
  y: 1972, p: '1970s—',
  s: '同一交际中在不同语言或变体之间切换。',
  b: '[[甘柏兹]]1982 年《话语策略》系统研究。语码转换不是随意混杂，而是有社会与语用功能的策略。\n\n它是[[语言接触]]在共时层面的表现。',
  br: 'br-socioling', by: 'sc-gumperz', dm: 'dm-society', dm2: 'dm-contact',
});
C('cp-diglossia', '双言制', {
  a: ['diglossia'],
  y: 1959, p: '1959—',
  s: '同一社区内两种变体按功能分工：高变体用于正式场合，低变体用于日常。',
  b: '[[弗格森]]1959 年提出。经典案例是阿拉伯语书面语与方言、瑞士德语与标准德语。\n\n双言制是[[语言规划与语言政策]]的重要对象。',
  br: 'br-socioling', by: 'sc-ferguson', dm: 'dm-society',
});
C('cp-language-attitude', '语言态度', {
  a: ['language attitude'],
  y: 1970, p: '1970s—',
  s: '说话人对某种语言或变体的评价、情感与行为倾向。',
  b: '常用配对变法、自我评测法测量。语言态度直接影响[[语言转用]]、[[语言规划]]与[[濒危语言]]的存续。',
  br: 'br-socioling', dm: 'dm-society',
});
C('cp-style', '语体', {
  a: ['style'],
  y: 1979, p: '1970s—',
  s: '说话人根据情境与听众调整语言形式的现象。',
  b: '[[拉波夫]]发现同一说话人在不同语体下的变异幅度不同；[[贝尔]]1984 年用[[听众设计]]解释语体转换。\n\n语体是[[语言变异]]研究中与情境相关的维度，与[[语域]]概念交叉。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society',
});
C('cp-audience-design', '听众设计', {
  a: ['audience design'],
  y: 1984, p: '1984—',
  s: '说话人根据听众的身份与关系调整自己的语言形式。',
  b: '[[贝尔]]1984 年提出。它解释了[[语体]]转换的机制：说话人参照听众来设计自己的语言风格，评价性与回应性转换是两种基本类型。',
  br: 'br-socioling', by: 'sc-bell', dm: 'dm-society',
});
C('cp-social-network', '社会网络', {
  a: ['social network'],
  y: 1980, p: '1980—',
  s: '说话人的人际关系网络，网络密度与结构影响语言规范。',
  b: '[[米尔罗伊]]1980 年在贝尔法斯特研究中提出。密集网络维持地方规范，稀疏网络有利于[[语言演变]]扩散。',
  br: 'br-socioling', by: 'sc-milroy', dm: 'dm-society',
});
C('cp-endangered-language', '濒危语言', {
  a: ['endangered language'],
  y: 1992, p: '1990s—',
  s: '使用者数量持续减少、面临消失危险的语言。',
  b: '克劳斯 1992 年提出分级框架。濒危语言保护是[[语言规划与语言政策]]与[[田野调查]]的重要议题，记录语言学（语言档案）由此兴起。',
  br: 'br-planning', dm: 'dm-society',
});
C('cp-communicative-competence', '交际能力', {
  a: ['communicative competence'],
  y: 1972, p: '1972—',
  s: '在具体社会情境中恰当、有效地使用语言的能力。',
  b: '[[海姆斯]]1972 年提出，是对[[语言能力与语言运用]]区分的社会化修正：能力不仅包括语法知识，还包括社会文化知识。\n\n它直接奠基[[交际法]]与[[交际语言测试]]。',
  br: 'br-socioling', by: 'sc-hymes', dm: 'dm-function',
});
C('cp-ethnography', '交际民族志', {
  a: ['ethnography of communication'],
  y: 1972, p: '1960s—',
  s: '研究言语事件及其在文化中的组织方式的民族志方法。',
  b: '[[海姆斯]]1964–1972 年提出。它把[[田野调查]]从人类学引入语言研究，分析单位是[[言语事件]]，关注谁在什么场合对谁说了什么。',
  br: 'br-anthro', by: 'sc-hymes', dm: 'dm-society',
});
C('cp-speech-event', '言语事件', {
  a: ['speech event'],
  y: 1972, p: '1972—',
  s: '受文化规范制约的完整交际活动，如课堂、葬礼、求职面试。',
  b: '[[海姆斯]]提出，是[[交际民族志]]的基本分析单位，由参与者、目的、场合、渠道、话题等要素构成。',
  br: 'br-anthro', by: 'sc-hymes', dm: 'dm-society',
});
C('cp-language-gender', '语言与性别', {
  a: ['language and gender'],
  y: 1975, p: '1970s—',
  s: '语言使用中的性别差异及其社会建构。',
  b: '[[莱考夫]]1975 年提出女性语言特征假说，开启这一研究领域。当代研究强调差异是社会建构的，而非生物决定。',
  br: 'br-socioling', by: 'sc-lakoff', dm: 'dm-society',
});

T('th-variationist', '变异社会语言学', {
  a: ['Variationist Sociolinguistics'],
  y: 1966, p: '1966—',
  s: '语言变异是系统的，变异模式与说话人的社会属性相关。',
  b: '[[拉波夫]]1966 年《纽约市英语的社会分层》确立。它主张[[语言变异]]是系统的，[[语言变体]]承载社会意义，证据来自[[田野调查]]式访谈与[[语料库方法]]。\n\n它批评[[形式主义]]忽视语言使用中的变异，同时为[[语言演变]]的共时研究提供了"显象时间"方法。',
  br: 'br-socioling', by: 'sc-labov', dm: 'dm-society', dm2: 'dm-change',
  cn: ['cp-variety', 'cp-variation', 'cp-variable', 'cp-social-variable', 'cp-style'],
  mt: ['mt-fieldwork', 'mt-corpus', 'mt-statistics'], cr: 'th-tg', wk: 'wk-labov',
});
T('th-accommodation', '言语适应理论', {
  a: ['Speech Accommodation Theory', 'SAT'],
  y: 1973, p: '1973—',
  s: '说话人通过趋同或偏离对方的语言特征来调节社会距离。',
  b: '[[贾尔斯]]1973 年提出。趋同表示认同与亲近，偏离表示保持距离。它为[[语体]]转换、[[语言态度]]与[[语码转换]]提供了社会心理学解释。',
  br: 'br-socioling', by: 'sc-giles', dm: 'dm-society', cn: 'cp-style',
});
T('th-language-planning', '语言规划', {
  a: ['Language Planning'],
  y: 1959, p: '1959—',
  s: '社会有意识地干预语言的选择、使用与地位的过程。',
  b: '[[豪根]]1959 年提出框架，后分为地位规划、本体规划与习得规划。内容包括规范化、术语建设、文字改革、双语教育与[[濒危语言]]保护。\n\n它连接[[社会语言学]]与[[应用语言学]]，也是[[语言规划与语言政策]]分支的核心内容。',
  br: 'br-planning', by: 'sc-haugen', dm: 'dm-society', cn: 'cp-endangered-language',
});

S('sc-labov', '拉波夫', {
  a: ['William Labov', 'Labov'],
  y: 1927, p: '1927-',
  s: '社会语言学变异研究的奠基者。',
  b: '美国语言学家，1966 年《纽约市英语的社会分层》确立变异研究范式。主张[[语言变异]]是系统性的，[[语言变体]]承载社会意义。\n\n批评[[转换生成语法]]忽视语言使用中的变异，主张用[[田野调查]]式访谈和[[语料库方法]]获取证据。',
  br: 'br-socioling', dm: 'dm-society', dm2: 'dm-change',
});
S('sc-hymes', '海姆斯', {
  a: ['Dell Hymes', 'Hymes'],
  y: 1928, p: '1928-2009',
  s: '交际能力与交际民族志的提出者。',
  b: '美国人类语言学家。1972 年提出[[交际能力]]，1964–1972 年发展[[交际民族志]]，是[[人类语言学]]与[[社会语言学]]的桥梁。',
  br: 'br-anthro', dm: 'dm-society', dm2: 'dm-function',
});
S('sc-gumperz', '甘柏兹', {
  a: ['John Gumperz', 'Gumperz'],
  y: 1922, p: '1922-2013',
  s: '互动社会语言学的开创者。',
  b: '美国语言学家。1968 年重新定义[[言语社区]]，1982 年《话语策略》系统研究[[语码转换]]与语境化线索。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-fishman', '费什曼', {
  a: ['Joshua Fishman', 'Fishman'],
  y: 1926, p: '1926-',
  s: '语言规划与语言复兴研究的代表。',
  b: '美国社会语言学家。研究[[语言规划]]、双语社会与语言复兴，提出"域"（domain）概念分析语言选择。',
  br: 'br-planning', dm: 'dm-society',
});
S('sc-bell', '贝尔', {
  a: ['Allan Bell', 'Bell'],
  y: 1952, p: '1952-',
  s: '听众设计理论的提出者。',
  b: '新西兰社会语言学家。1984 年提出[[听众设计]]，解释[[语体]]转换的机制。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-milroy', '米尔罗伊', {
  a: ['Lesley Milroy', 'Milroy'],
  y: 1936, p: '1936-',
  s: '社会网络方法的开创者。',
  b: '英国社会语言学家。1980 年在贝尔法斯特研究中提出[[社会网络]]方法，解释地方语言规范的维持与扩散。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-trudgill', '特鲁德吉尔', {
  a: ['Peter Trudgill', 'Trudgill'],
  y: 1943, p: '1943-',
  s: '方言学与社会语言学的重要代表。',
  b: '英国语言学家。研究英语方言、方言接触与语言变化，提出"新方言形成"理论，是[[社会语言学]]与[[语言接触]]的交汇点。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-ferguson', '弗格森', {
  a: ['Charles Ferguson', 'Ferguson'],
  y: 1921, p: '1921-1998',
  s: '双言制概念的提出者。',
  b: '美国语言学家。1959 年提出[[双言制]]，长期研究阿拉伯语与双语社会。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-haugen', '豪根', {
  a: ['Einar Haugen', 'Haugen'],
  y: 1924, p: '1924-2009',
  s: '语言规划研究的开创者。',
  b: '美国语言学家。1959 年提出[[语言规划]]框架（选择、编码、实施、扩展），是[[语言规划与语言政策]]的奠基者。',
  br: 'br-planning', dm: 'dm-society',
});
S('sc-giles', '贾尔斯', {
  a: ['Howard Giles', 'Giles'],
  y: 1944, p: '1944-',
  s: '言语适应理论的提出者。',
  b: '英国社会心理学家。1973 年提出[[言语适应理论]]，研究语言趋同与偏离的社会心理机制。',
  br: 'br-socioling', dm: 'dm-society',
});
S('sc-bernstein', '伯恩斯坦', {
  a: ['Basil Bernstein', 'Bernstein'],
  y: 1925, p: '1925-2000',
  s: '语言编码理论与社会语言学的重要来源。',
  b: '英国社会学家。提出限制性编码与精致性编码理论，讨论社会阶层与语言使用的关系，对教育语言学影响深远。',
  br: 'br-socioling', dm: 'dm-society',
});

W('wk-labov', '纽约市英语的社会分层', {
  a: ['The Social Stratification of English in New York City'],
  y: 1966, p: '1966',
  s: '变异社会语言学的奠基之作。',
  b: '[[拉波夫]]著。通过百货公司调查与快速隐秘调查法，证明[[语言变异]]与社会阶层系统相关，确立[[变异社会语言学]]。',
  br: 'br-socioling', by: 'sc-labov',
});
