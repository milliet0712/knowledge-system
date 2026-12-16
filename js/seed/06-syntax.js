// 句法学。参考：胡壮麟《语言学教程》第 4 章、上外《什么是句法学》《什么是生成语法》、
// 戴炜栋《新编简明英语语言学教程》第 4 章。
import { T, S, C, R } from './kit.js';

// ───────── 传统与结构主义句法的概念 ─────────
C('cp-word-class', '词类', {
  a: ['word class', 'part of speech'],
  y: -170, p: '古代—',
  s: '按词的语法功能与形态特征划分的类别。',
  b: '[[狄奥尼修斯]]的八类划分经拉丁语法成为[[传统语法]]的骨架。[[直接成分分析]]与[[短语结构规则]]都以词类为终端符号。\n\n汉语词类划分争议的根源是缺乏形态标记，划分标准难以统一。',
  br: 'br-syntax', by: 'sc-dionysius', sc: 'sm-traditional', dm: 'dm-structure',
});
C('cp-grammatical-category', '语法范畴', {
  a: ['grammatical category'],
  y: 1895, p: '19世纪—',
  s: '词或短语上成系统的形态—语法对立类别：性、数、格、时、体、态、式、人称。',
  b: '语法范畴是[[屈折]]所编码的内容。[[一致关系]]正是不同词类之间在语法范畴上的匹配。',
  br: 'br-syntax', dm: 'dm-structure',
});
C('cp-agreement', '一致关系', {
  a: ['agreement', '呼应'],
  y: 1965, p: '1960s—',
  s: '句中相关成分在语法范畴上相互匹配，如主谓数一致。',
  b: '在[[管辖与约束理论]]中，一致被处理为特征核查；在[[系统功能语法]]中则是[[及物性]]系统与人称系统的体现。',
  br: 'br-syntax', dm: 'dm-structure',
});
C('cp-ic', '直接成分分析', {
  a: ['immediate constituent analysis', 'IC 分析'],
  y: 1947, p: '1940s—',
  s: '把句子层层切分为直接成分，揭示结构的层次性。',
  b: '[[美国结构主义]]的核心方法，[[布龙菲尔德]]与[[哈里斯]]推进。它是[[短语结构规则]]的经验基础。\n\n[[转换生成语法]]继承了这一方法，但指出层次切分本身不提供解释。',
  br: 'br-syntax', sc: 'sm-american', dm: 'dm-structure',
});
C('cp-phrase-structure', '短语结构规则', {
  a: ['phrase structure rule', 'PS 规则'],
  y: 1957, p: '1957—',
  s: '形如 S → NP VP 的改写规则，用以生成句子的层次结构。',
  b: '[[乔姆斯基]]1957 年提出，是[[转换生成语法]]的基础部分。[[递归性]]使这套规则能生成无限句子。\n\n[[系统功能语法]]批判它把语言描写成规则而非选择，因而提出[[系统]]网络。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-transformation', '转换', {
  a: ['transformation'],
  y: 1957, p: '1957—',
  s: '把一种句法结构映射为另一种句法结构的规则操作。',
  b: '[[乔姆斯基]]1957 年提出，[[哈里斯]]的转换分析是其直接来源。早期转换把[[深层结构]]变为[[表层结构]]，后来被[[移位]]与[[合并]]取代。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-recursion', '递归性', {
  a: ['recursion'],
  y: 1957, p: '1957—',
  s: '规则可以反复应用于自身，从而用有限规则生成无限结构。',
  b: '语言[[能产性]]的形式基础。[[短语结构规则]]与[[合并]]都以递归为核心机制；也是[[计算语言学]]中上下文无关文法处理自然语言的关键。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-movement', '移位', {
  a: ['movement'],
  y: 1957, p: '1957—',
  s: '句法成分从原位置移到另一位置，原处留下[[语迹]]。',
  b: '[[转换生成语法]]的核心操作。[[管辖与约束理论]]用移位解释疑问句、被动句与关系从句，[[最简方案]]则把它压缩为"合并 + 复制"。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-trace', '语迹', {
  a: ['trace'],
  y: 1973, p: '1970s—',
  s: '成分移位后在原位置留下的无声占位成分。',
  b: '[[管辖与约束理论]]的关键设定。语迹与[[约束]]原则配合，解释为什么某些位置不能有先行词。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-government', '管辖', {
  a: ['government'],
  y: 1981, p: '1981—',
  s: '中心语对其补足语在结构上的支配关系。',
  b: '[[管辖与约束理论]]的两大支柱之一。管辖关系决定[[题元角色]]的指派与[[约束]]的范围。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-binding', '约束', {
  a: ['binding'],
  y: 1981, p: '1981—',
  s: '代词与其先行词之间的照应关系，由约束三原则刻画。',
  b: '[[管辖与约束理论]]的两大支柱之一。原则 A、B、C 分别约束反身代词、代词与指称表达。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-parameter', '参数', {
  a: ['parameter'],
  y: 1981, p: '1981—',
  s: '普遍语法中可被经验设定的有限选项，决定具体语言的语法形态。',
  b: '[[管辖与约束理论]]的原则与参数框架。参数设定是[[第一语言习得]]解释的核心机制：儿童只需设定少量参数即可习得母语。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-acquisition',
});
C('cp-merge', '合并', {
  a: ['Merge'],
  y: 1993, p: '1993—',
  s: '把两个句法对象组合成一个新对象的操作。',
  b: '[[最简方案]]的基本操作，与移位一起构成全部句法运算。它体现了[[递归性]]的最简形式。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-phase', '语段', {
  a: ['phase'],
  y: 2001, p: '2000s—',
  s: '句法推导中相对独立的局部单位，推导按语段分步完成。',
  b: '[[最简方案]]后期的核心概念。语段是句法与语音、语义界面的接口单位，也降低了[[计算语言学]]句法分析的复杂度。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure',
});
C('cp-theta-role', '题元角色', {
  a: ['theta role', '语义角色', 'thematic role'],
  y: 1967, p: '1960s—',
  s: '谓词与其论元之间的语义关系：施事、受事、处所、工具等。',
  b: '[[格语法]]与生成语义学的核心概念，[[管辖与约束理论]]的[[题元准则]]把它形式化。\n\n在[[系统功能语法]]中对应[[及物性]]系统中的参与者角色。',
  br: 'br-syntax', dm: 'dm-meaning',
});
C('cp-valence', '配价', {
  a: ['valency', '价'],
  y: 1959, p: '1959—',
  s: '一个动词能带多少论元、以什么方式带。',
  b: '[[特斯尼耶]]1959 年提出，与[[依存语法]]同时诞生。配价是动词的词汇属性，直接决定句法框架，是[[构式语法]]讨论的起点。',
  br: 'br-syntax', by: 'sc-tesniere', dm: 'dm-structure',
});
C('cp-dependency', '依存关系', {
  a: ['dependency'],
  y: 1959, p: '1959—',
  s: '词与词之间的支配—依存关系，不经过短语节点。',
  b: '[[依存语法]]的基本关系。依存结构比[[短语结构规则]]的树更扁平，在[[计算语言学]]的[[句法分析]]中被广泛采用。',
  br: 'br-syntax', by: 'sc-tesniere', dm: 'dm-structure',
});
C('cp-construction', '构式', {
  a: ['construction'],
  y: 1995, p: '1995—',
  s: '形式与意义配对的规约化单位，可以是词、习语或句式。',
  b: '[[构式语法]]的核心单位。构式意义不能完全由组成部分推出，这正是[[习语]]与[[词汇化]]存在的理由。',
  br: 'br-syntax', by: 'sc-goldberg', sc: 'sm-cognitive', dm: 'dm-structure',
});
C('cp-topic-comment', '话题与述题', {
  a: ['topic and comment'],
  y: 1981, p: '1981—',
  s: '句子中先行的已知部分（话题）与对其陈述的部分（述题）。',
  b: '与[[主位与述位]]相近但不等同：主位是语篇功能概念，话题是信息结构概念。[[信息结构]]研究的核心对象。',
  br: 'br-syntax', dm: 'dm-structure',
});
C('cp-grammatical-metaphor', '语法隐喻', {
  a: ['grammatical metaphor'],
  y: 1985, p: '1985—',
  s: '把一种语法结构改写为另一种语法结构以实现意义重组，如用名词化表达过程。',
  b: '[[韩礼德]]提出。语法隐喻是书面语与学术语篇的典型特征，也是[[系统功能语法]]解释语言演变的工具。',
  br: 'br-syntax', by: 'sc-halliday', sc: 'sm-functionalism', dm: 'dm-function',
});

// ───────── 理论 ─────────
T('th-xbar', 'X-bar 理论', {
  a: ['X-bar theory', 'X 杠理论'],
  y: 1970, p: '1970—',
  s: '所有短语都由中心语、指示语、补足语与附加语按统一模板构成。',
  b: '[[乔姆斯基]]1970 年提出，[[杰肯道夫]]1977 年扩展。它把[[短语结构规则]]从具体规则改写为跨范畴的统一结构，是[[管辖与约束理论]]的骨架。',
  br: 'br-syntax', by: ['sc-chomsky', 'sc-jackendoff'], sc: 'sm-formalism', dm: 'dm-structure',
  cn: 'cp-phrase-structure',
});
T('th-gb', '管辖与约束理论', {
  a: ['Government and Binding', 'GB 理论'],
  y: 1981, p: '1981—',
  s: '用原则与参数框架解释句法结构与移位。',
  b: '[[乔姆斯基]]1981 年《管辖与约束理论讲座》确立。核心模块：[[题元角色]]理论、[[管辖]]、[[约束]]、移位与[[语迹]]、[[参数]]。\n\n它是[[转换生成语法]]最成熟的阶段，后被[[最简方案]]压缩。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure', up: 'th-tg',
  cn: ['cp-government', 'cp-binding', 'cp-parameter', 'cp-trace', 'cp-movement'], wk: 'wk-gb',
});
T('th-mp', '最简方案', {
  a: ['Minimalist Program', 'MP'],
  y: 1993, p: '1993—',
  s: '把语法运算压缩到合并与移位，用经济性与界面条件约束推导。',
  b: '[[乔姆斯基]]1993 年提出、1995 年成书。它放弃[[深层结构]]与[[表层结构]]的层级，只保留[[合并]]、移位、[[语段]]等少量操作。\n\n它把[[转换生成语法]]推向"语言是完美设计的系统"这一强假设，也引发"是否还属于经验科学"的争议。',
  br: 'br-syntax', by: 'sc-chomsky', sc: 'sm-formalism', dm: 'dm-structure', up: 'th-gb',
  cn: ['cp-merge', 'cp-phase'], wk: 'wk-mp',
});
T('th-lfg', '词汇功能语法', {
  a: ['Lexical-Functional Grammar', 'LFG'],
  y: 1982, p: '1982—',
  s: '句法由成分结构与功能结构两层平行表征，词汇信息承担大量解释工作。',
  b: '[[卡普兰]]与[[布雷斯南]]1982 年提出。它与[[转换生成语法]]同属形式主义，但反对[[移位]]，主张[[词库]]信息与[[题元角色]]直接决定句法结构。\n\n它在[[计算语言学]]的[[句法分析]]中有广泛应用。',
  br: 'br-syntax', by: ['sc-kaplan', 'sc-bresnan'], sc: 'sm-formalism', dm: 'dm-structure',
});
T('th-hpsg', '中心词驱动短语结构语法', {
  a: ['Head-Driven Phrase Structure Grammar', 'HPSG'],
  y: 1994, p: '1994—',
  s: '以词汇与短语结构合一的特征结构为基础的约束语法。',
  b: '[[波拉德]]与[[萨格]]1994 年提出。它把[[短语结构规则]]改写为以中心语为主导的约束体系，采用特征结构与合一运算。\n\n与[[词汇功能语法]]同属基于约束的形式语法。',
  br: 'br-syntax', by: ['sc-pollard', 'sc-sag'], sc: 'sm-formalism', dm: 'dm-structure',
});
T('th-dependency-grammar', '依存语法', {
  a: ['Dependency Grammar'],
  y: 1959, p: '1959—',
  s: '句法结构由词与词之间的[[依存关系]]直接刻画，不设短语节点。',
  b: '[[特斯尼耶]]1959 年《结构句法基础》提出。它源于[[配价]]研究，强调动词的中心地位。\n\n当代[[计算语言学]]的依存句法树库（如 Universal Dependencies）直接沿用这一框架。',
  br: 'br-syntax', by: 'sc-tesniere', dm: 'dm-structure', cn: ['cp-dependency', 'cp-valence'],
});
T('th-categorial-grammar', '范畴语法', {
  a: ['Categorial Grammar', 'CG'],
  y: 1935, p: '1930s—',
  s: '把每个词项指派为一个或多个范畴，通过范畴运算完成组合。',
  b: '[[阿依杜凯维支]]1935 年提出，[[巴尔—希勒尔]]1950 年代发展。它是[[短语结构规则]]的词汇化替代方案，直接启发了[[蒙塔古]]语法与当代类型逻辑语法。',
  br: 'br-syntax', by: 'sc-ajdukiewicz', sc: 'sm-formalism', dm: 'dm-structure',
});
T('th-case-grammar', '格语法', {
  a: ['Case Grammar'],
  y: 1968, p: '1968—',
  s: '句法结构由动词的格框架决定，格是语义角色而非形态格。',
  b: '[[菲尔莫尔]]1968 年提出。它把[[题元角色]]放到句法分析的中心，直接影响[[生成语义学]]与[[框架语义学]]。',
  br: 'br-syntax', by: 'sc-fillmore', sc: 'sm-formalism', dm: 'dm-meaning', cn: 'cp-theta-role',
});
T('th-generative-semantics', '生成语义学', {
  a: ['Generative Semantics'],
  y: 1967, p: '1960s—1970s',
  s: '语义是句法的基础，句法结构由语义结构派生而来。',
  b: '[[莱考夫]]、[[麦考利]]、[[罗斯]]等提出。它反对[[深层结构]]与语义分离，主张语义表达式直接进入句法推导。\n\n[[乔姆斯基]]与[[卡茨]]的[[解释语义学]]与之对立；[[莱考夫]]后来转向[[认知语言学]]，把这一立场发展为[[认知语义学]]。',
  br: 'br-syntax', by: ['sc-lakoff', 'sc-mccawley'], sc: 'sm-formalism', dm: 'dm-meaning',
  cr: 'th-tg',
});
T('th-cognitive-grammar', '认知语法', {
  a: ['Cognitive Grammar', 'CG'],
  y: 1987, p: '1987—',
  s: '语法就是意义的组织方式，句法结构本质上是意象与识解的结果。',
  b: '[[兰盖克]]1987–1991 年提出。它反对[[转换生成语法]]的句法自治，主张[[词类]]、[[语法范畴]]乃至[[移位]]都可以用[[识解]]与[[意象图式]]解释。\n\n它是[[认知语言学]]的理论核心之一，与[[构式语法]]互补。',
  br: 'br-syntax', by: 'sc-langacker', sc: 'sm-cognitive', dm: 'dm-structure', dm2: 'dm-nature',
  cr: 'th-tg', cn: ['cp-construction'],
});
T('th-construction-grammar', '构式语法', {
  a: ['Construction Grammar', 'CxG'],
  y: 1995, p: '1995—',
  s: '语言是构式的集合，构式是形式—意义配对的规约化单位。',
  b: '[[戈德堡]]1995 年提出，与[[认知语法]]同源。它主张构式意义不能完全由词汇意义与一般规则推出，因而与[[转换生成语法]]的[[短语结构规则]]路线对立。\n\n与[[词汇功能语法]]、[[中心词驱动短语结构语法]]在形式化程度上形成光谱。',
  br: 'br-syntax', by: 'sc-goldberg', sc: 'sm-cognitive', dm: 'dm-structure', dm2: 'dm-meaning',
  cn: 'cp-construction', rv: 'th-tg',
});
T('th-radical-cg', '激进构式语法', {
  a: ['Radical Construction Grammar', 'RCG'],
  y: 2001, p: '2001—',
  s: '构式是语言的基本单位，范畴由构式定义而非预先给定。',
  b: '[[克罗夫特]]2001 年提出。它把[[构式语法]]推向类型学：跨语言比较的单位是构式，不是[[词类]]或[[语法范畴]]。',
  br: 'br-syntax', by: 'sc-croft', sc: 'sm-cognitive', dm: 'dm-universals', up: 'th-construction-grammar',
});
T('th-appraisal', '评价系统', {
  a: ['Appraisal System'],
  y: 2000, p: '2000—',
  s: '语篇中表达态度、介入与分级意义的语言资源系统。',
  b: '[[马丁]]2000 年提出，[[系统功能语法]]后期的重要发展。它把[[元功能]]中的人际功能细化为人际评价资源，直接用于[[批评话语分析]]与[[文体学]]。',
  br: 'br-syntax', by: 'sc-martin', sc: 'sm-functionalism', dm: 'dm-function', up: 'th-sfg',
});

// ───────── 学者 ─────────
S('sc-jackendoff', '杰肯道夫', {
  a: ['Ray Jackendoff', 'Jackendoff'],
  y: 1945, p: '1945-',
  s: 'X-bar 理论扩展者，认知语义学的代表。',
  b: '美国语言学家。1977 年扩展[[X-bar 理论]]，1983 年后转向[[认知语义学]]与[[概念语义学]]，主张意义具有独立的认知结构。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-meaning',
});
S('sc-bresnan', '布雷斯南', {
  a: ['Joan Bresnan', 'Bresnan'],
  y: 1944, p: '1944-',
  s: '词汇功能语法的共同创立者。',
  b: '美国语言学家。与[[卡普兰]]1982 年提出[[词汇功能语法]]，后转向[[构式语法]]与类型学，主张以[[构式]]为跨语言比较单位。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-kaplan', '卡普兰', {
  a: ['Ronald Kaplan', 'Kaplan'],
  y: 1947, p: '1947-',
  s: '词汇功能语法的共同创立者。',
  b: '美国语言学家。与[[布雷斯南]]共同提出[[词汇功能语法]]，长期推动其在[[计算语言学]]中的应用。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-pollard', '波拉德', {
  a: ['Carl Pollard', 'Pollard'],
  y: 1948, p: '1948-',
  s: '中心词驱动短语结构语法的共同创立者。',
  b: '美国语言学家。与[[萨格]]1994 年提出[[中心词驱动短语结构语法]]，把[[短语结构规则]]改造为以中心语为主导的约束体系。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-sag', '萨格', {
  a: ['Ivan Sag', 'Sag'],
  y: 1949, p: '1949-2013',
  s: '中心词驱动短语结构语法的共同创立者。',
  b: '美国语言学家。与[[波拉德]]共同提出[[中心词驱动短语结构语法]]，后期推动基于约束的语法与[[构式语法]]的对话。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-tesniere', '特斯尼耶', {
  a: ['Lucien Tesnière', 'Tesnière'],
  y: 1893, p: '1893-1954',
  s: '依存语法与配价理论的提出者。',
  b: '法国语言学家。1959 年《结构句法基础》提出[[依存语法]]与[[配价]]，强调动词在句法结构中的中心地位。',
  br: 'br-syntax', dm: 'dm-structure',
});
S('sc-ajdukiewicz', '阿依杜凯维支', {
  a: ['Kazimierz Ajdukiewicz', 'Ajdukiewicz'],
  y: 1890, p: '1890-1963',
  s: '范畴语法的提出者。',
  b: '波兰逻辑学家。1935 年提出[[范畴语法]]，用范畴指派与运算取代[[短语结构规则]]。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-structure',
});
S('sc-fillmore', '菲尔莫尔', {
  a: ['Charles Fillmore', 'Fillmore'],
  y: 1929, p: '1929-2014',
  s: '格语法与框架语义学的提出者。',
  b: '美国语言学家。1968 年提出[[格语法]]，1982 年提出[[框架语义学]]，并参与[[构式语法]]的早期工作。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-meaning',
});
S('sc-lakoff', '莱考夫', {
  a: ['George Lakoff', 'Lakoff'],
  y: 1941, p: '1941-',
  s: '生成语义学转向认知语言学的代表人物。',
  b: '美国语言学家。早期是[[生成语义学]]的领军者，1980 年与[[约翰逊]]合著《我们赖以生存的隐喻》，1987 年《女人、火与危险事物》奠定[[认知语言学]]。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-meaning',
});
S('sc-mccawley', '麦考利', {
  a: ['James McCawley', 'McCawley'],
  y: 1938, p: '1938-1999',
  s: '生成语义学的代表人物。',
  b: '美国语言学家。[[生成语义学]]的核心成员，主张语义结构直接参与句法推导，并与[[乔姆斯基]]展开长期论战。',
  br: 'br-syntax', sc: 'sm-formalism', dm: 'dm-meaning',
});
S('sc-langacker', '兰盖克', {
  a: ['Ronald Langacker', 'Langacker'],
  y: 1942, p: '1942-',
  s: '认知语法的创立者。',
  b: '美国语言学家。1987–1991 年《认知语法基础》提出[[认知语法]]，主张语法即意义的组织方式，提出[[识解]]、射体—界标等概念。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-meaning', dm2: 'dm-structure',
});
S('sc-goldberg', '戈德堡', {
  a: ['Adele Goldberg', 'Goldberg'],
  y: 1963, p: '1963-',
  s: '构式语法的创立者。',
  b: '美国语言学家。1995 年《构式》提出[[构式语法]]，主张[[构式]]是语言的基本单位，构式意义不能由词汇意义完全推出。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-structure',
});
S('sc-croft', '克罗夫特', {
  a: ['William Croft', 'Croft'],
  y: 1956, p: '1956-',
  s: '激进构式语法与类型学的代表。',
  b: '美国语言学家。1990 年《类型学与语言共性》推动[[语言类型学]]，2001 年提出[[激进构式语法]]，主张跨语言比较的基本单位是构式。',
  br: 'br-cognitive', sc: 'sm-cognitive', dm: 'dm-universals',
});
S('sc-martin', '马丁', {
  a: ['J. R. Martin', 'Martin'],
  y: 1950, p: '1950-',
  s: '评价系统与系统功能语言学的重要发展者。',
  b: '澳大利亚语言学家。2000 年提出[[评价系统]]，并与[[戴维·罗斯]]发展[[语域理论]]与[[批评话语分析]]，是[[系统功能语法]]在当代的主要推动者。',
  br: 'br-syntax', sc: 'sm-functionalism', dm: 'dm-function',
});
S('sc-hasan', '哈桑', {
  a: ['Ruqaiya Hasan', 'Hasan'],
  y: 1934, p: '1934-',
  s: '衔接理论的提出者之一。',
  b: '英国语言学家，[[韩礼德]]的长期合作者。1976 年与韩礼德合著《英语的衔接》，提出[[衔接]]与[[连贯]]的分析框架。',
  br: 'br-textling', sc: 'sm-functionalism', dm: 'dm-structure',
});
