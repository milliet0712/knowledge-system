import {readingList} from './reading-list.js'
import {sections} from './source-map.js'
// Keep explicit work links distinct from editorial reading suggestions.
import {clean} from './learn-core.js'
const primary=[
 ["维果茨基", "Vygotsky, L. S. (1986). Thought and Language (A. Kozulin, Ed. & Trans.). MIT Press."],
 ["皮亚杰", "Piaget, J. (1923). Le langage et la pensée chez l’enfant. Delachaux et Niestlé."],
 ["言语错误 言语错误的类型", "Fromkin, V. A. (1971). The non-anomalous nature of anomalous utterances. Language, 47(1), 27–52."],
 ["萨丕尔—沃尔夫假说", "Whorf (1956). Language, Thought, and Reality."],
 ["声源—滤波器理论 共振峰", "Fant (1960). Acoustic Theory of Speech Production."],
 ["优选论 普林斯 斯莫伦斯基", "Prince & Smolensky (2004). Optimality Theory: Constraint Interaction in Generative Grammar."],
 ["自主音段音系学 戈德史密斯", "Goldsmith (1976). Autosegmental Phonology."],
 ["词汇音系学 基帕尔斯基", "Kiparsky (1982). Lexical Morphology and Phonology."],
 ["自然音系学 斯坦普", "Stampe (1979). A Dissertation on Natural Phonology."],
 ["韵律分析", "Firth (1948). Sounds and Prosodies."],
 ["分布形态学 哈勒 马兰茨", "Halle & Marantz (1993). Distributed Morphology and the Pieces of Inflection."],
 ["自然形态学 德雷斯勒", "Dressler et al. (1987). Leitmotifs in Natural Morphology."],
 ["X-bar_理论", "Chomsky (1970). Remarks on Nominalization."],
 ["词汇功能语法", "Bresnan (Ed., 1982). The Mental Representation of Grammatical Relations."],
 ["中心词驱动短语结构语法", "Pollard & Sag (1994). Head-Driven Phrase Structure Grammar."],
 ["依存语法", "Tesnière (1959). Éléments de syntaxe structurale."],
 ["格语法", "Fillmore (1968). The Case for Case."],
 ["生成语义学", "Lakoff (1971). On Generative Semantics."],
 ["认知语法 凸显 认知语言学", "Langacker (1987). Foundations of Cognitive Grammar, Vol. 1: Theoretical Prerequisites."],
 ["激进构式语法", "Croft (2001). Radical Construction Grammar."],
 ["评价系统", "Martin & White (2005). The Language of Evaluation: Appraisal in English."],
 ["结构主义语义学", "Lyons (1963). Structural Semantics."],
 ["形式语义学", "Montague (1973). The Proper Treatment of Quantification in Ordinary English."],
 ["真值条件语义学", "Davidson (1967). Truth and Meaning."],
 ["框架语义学 框架", "Fillmore (1982). Frame Semantics."],
 ["认知语义学", "Talmy (2000). Toward a Cognitive Semantics."],
 ["体裁分析 体裁 斯威尔斯 话语共同体", "Swales (1990). Genre Analysis: English in Academic and Research Settings."],
 ["顺应论", "Verschueren (1999). Understanding Pragmatics."],
 ["言语适应理论", "Giles (1973). Accent Mobility: A Model and Some Data."],
 ["语言规划", "Haugen (1959). Planning for a Standard Language in Modern Norway."],
 ["行为主义语言观 斯金纳", "Skinner (1957). Verbal Behavior."],
 ["联结主义 鲁梅尔哈特 麦克莱兰", "Rumelhart, McClelland & the PDP Research Group (1986). Parallel Distributed Processing."],
 ["基于使用的语言观 托马塞洛", "Tomasello (2003). Constructing a Language."],
 ["关键期假说 关键期", "Lenneberg (1967). Biological Foundations of Language."],
 ["体验哲学 具身性", "Lakoff & Johnson (1999). Philosophy in the Flesh."],
 ["对比分析假说 语言迁移 拉多", "Lado (1957). Linguistics Across Cultures."],
 ["交际语言测试 语言测试", "Bachman (1990). Fundamental Considerations in Language Testing."],
 ["目的论", "Vermeer (1989). Skopos and Commission in Translational Action."],
 ["描写翻译学", "Toury (1995). Descriptive Translation Studies and Beyond."],
 ["语料库翻译学", "Baker (1993). Corpus Linguistics and Translation Studies: Implications and Applications."],
 ["多维度分析", "Biber (1988). Variation Across Speech and Writing."],
 ["韵律音系学", "Nespor & Vogel (1986). Prosodic Phonology."],
 ["解释语义学", "Katz & Fodor (1963). The Structure of a Semantic Theory."],
 ["概念语义学 杰肯道夫", "Jackendoff (1983). Semantics and Cognition."],
 ["诗学", "Jakobson (1960). Closing Statement: Linguistics and Poetics."],
 ["语言接触理论 语言接触", "Weinreich (1953). Languages in Contact."],
 ["文字类型与演变理论 文字", "Daniels & Bright (Eds., 1996). The World’s Writing Systems."],
 ["分布式语义", "Harris (1954). Distributional Structure."],
 ["历史比较语言学理论 新语法学派音变理论 比较法", "Campbell (2013). Historical Linguistics: An Introduction (3rd ed.)."],
 ["二重性 离散性 移位性 能产性 文化传递性", "Hockett (1960). The Origin of Speech."],
 ["错误分析 科德", "Corder (1967). The Significance of Learners’ Errors."],

 ['输入假说 可理解性输入 监控模型 克拉申 情感过滤','Krashen, S. D. (1985). The input hypothesis: Issues and implications. Longman.'],
 ['输出假说 斯温','Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. In S. Gass & C. Madden (Eds.), Input in second language acquisition (pp. 235–253). Newbury House.','https://ndlsearch.ndl.go.jp/books/R100000136-I1570572700889033600'],
 ['互动假说 朗','Long, M. H. (1996). The role of the linguistic environment in second language acquisition. In W. C. Ritchie & T. K. Bhatia (Eds.), Handbook of second language acquisition (pp. 413–468). Academic Press.','10.1016/B978-012589042-7/50015-3'],
 ['注意假说 施密特','Schmidt, R. W. (1990). The role of consciousness in second language learning. Applied Linguistics, 11(2), 129–158.','10.1093/applin/11.2.129'],
 ['二语交际意愿','MacIntyre, P. D., Clément, R., Dörnyei, Z., & Noels, K. A. (1998). Conceptualizing willingness to communicate in a L2: A situational model of L2 confidence and affiliation. The Modern Language Journal, 82(4), 545–562.','10.1111/j.1540-4781.1998.tb05543.x'],
 ['合作原则 格赖斯 会话含义','Grice, H. P. (1975). Logic and conversation. In P. Cole & J. L. Morgan (Eds.), Syntax and semantics: Vol. 3. Speech acts (pp. 41–58). Academic Press.','https://terpconnect.umd.edu/~israel/Grice75.pdf'],
 ['原型 原型范畴理论 罗施 范畴化','Rosch, E. (1975). Cognitive representations of semantic categories. Journal of Experimental Psychology: General, 104(3), 192–233.','10.1037/0096-3445.104.3.192'],
 ['构式语法 戈德堡 构式','Goldberg, A. E. (1995). Constructions: A construction grammar approach to argument structure. University of Chicago Press.'],
 ['概念整合理论 福柯涅 透纳','Fauconnier, G., & Turner, M. (1998). Conceptual integration networks. Cognitive Science, 22(2), 133–187.','10.1016/S0364-0213(99)80038-X'],
 ['注意力与预训练语言模型 注意力机制','Vaswani, A., et al. (2017). Attention is all you need. Advances in Neural Information Processing Systems, 30.','https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html']
]
const keyBooks={
 cours:'索绪尔 索绪尔语言学 能指与所指 语言与言语 共时与历时 组合关系与聚合关系 任意性 结构主义',
 aspects:'乔姆斯基 语言能力与语言运用 深层结构 表层结构 转换生成语法',
 syntactic:'乔姆斯基 转换生成语法 短语结构语法',gb:'管辖与约束理论',mp:'最简方案',
 howtodo:'奥斯汀 言语行为理论 言语行为',relevance:'关联理论 斯珀伯 威尔逊',
 metaphors:'概念隐喻理论 概念隐喻 莱考夫 约翰逊',cohesion:'衔接 哈桑',
 ifg:'韩礼德 系统功能语法 元功能 主位与述位',levelt:'语言产出 莱维尔特',
 power:'批评话语分析 费尔克劳',sinclair:'搭配 类联接 辛克莱',labov:'拉波夫 变异社会语言学',
 spe:'生成音系学 音系规则',trubetzkoy:'布拉格学派音位理论',comrie:'语言类型学 语言共性'
}
const branchBooks={
 theoretical:'hu',historical:'ye',writing:'ye',contact:'ye',planning:'shenme-socioling',
 acquisition:'shenme-psycholing',teaching:'shenme-applied',sla:'dai',testing:'shenme-applied',translation:'hu',
 lexicography:'shenme-applied',lexicology:'shenme-lexgrammar',anthro:'shenme-socioling',
 clinical:'shenme-neuro',computational:'hu',philosophy:'shenme-semantics',applied:'shenme-applied'
}
const lookup=q=>'https://search.worldcat.org/search?q='+encodeURIComponent(q)
function bookInfo(book){
 const series=book.id.startsWith('wk-shenme-')
 const label=series?book.summary.split('，').at(-1).replace(/。$/,'')+(book.year?'（'+book.year+'）':'')+'。《'+book.name+'》。上海外语教育出版社。':
 '《'+book.name+'》'+(book.aliases[0]&&!book.aliases[0].includes('《')?' · '+book.aliases[0]:'')+'。'+clean(book.body.split('\n')[0]).replace(/^【.*?】/,'')
 return {text:label,id:book.id,url:lookup(book.aliases[0]||book.name)}
}
function rank(r){
 if(r.kind==='本书书目信息'||r.access==='论文存档')return 0
 if(r.scope?.includes('背景阅读'))return 4
 if(r.location)return 1
 if(r.access||r.url.startsWith('https://doi.org/'))return 2
 return 3
}
export function references(e,db){
 const map=new Map(db.entries.map(x=>[x.id,x]))
 const result=readingList(e.id),seen=new Set()
 function book(id,kind){
  if(!seen.has(id)&&map.get(id)?.type==='著作'){
   seen.add(id);result.push({...bookInfo(map.get(id)),kind})
  }
 }
 if(e.type==='著作')book(e.id,'本书书目信息')
 for(const [names,text,target] of primary)if(names.split(' ').includes(e.name.replaceAll(' ','_'))){
  const url=target?.startsWith('10.')?'https://doi.org/'+target:target
  result.push({kind:'代表性文献',text,url:url||lookup(text)})
 }
 for(const [id,names] of Object.entries(keyBooks))if(names.split(' ').includes(e.name.replaceAll(' ','_')))book('wk-'+id,'代表性著作')
 const out=db.edges.filter(x=>x.from===e.id)
 for(const edge of out.filter(x=>x.type==='work'))book(edge.to,'库内关联著作')
 if(e.type==='学者'){
  for(const item of db.entries){
   if(!item.id.startsWith('wk-shenme-'))continue
   const authors=item.summary.split('，').at(-1).trim().split(/\s/)[0].split('、')
   if(authors.includes(e.name))book(item.id,'库内关联著作')
  }
  for(const edge of db.edges)if(edge.to===e.id&&edge.type==='propose')book(edge.from,'库内关联著作')
 }
 const section=!result.length&&sections.get(e.id)
 if(section&&e.type!=='著作')result.push({kind:'模块参考（非逐句出处）',text:section,url:lookup(section.split('《')[1].split('》')[0])})
 if(!result.length){
  const branches=e.type==='学科分支'?[e.id]:out.filter(x=>x.type==='branch').map(x=>x.to)
  for(const id of branches.slice(0,2)){
   const key=id.slice(3)
   book('wk-'+(branchBooks[key]||'shenme-'+key),'分支延伸阅读')
  }
  if(!result.length)book(e.type==='流派'?'wk-liu':'wk-hu','通识延伸阅读')
 }
 return result.sort((a,b)=>rank(a)-rank(b))
}
export const refNotice=refs=>refs.every(r=>/延伸|模块/.test(r.kind))?'此条目尚未核实直接出处。下列书目供了解背景。':'条目是学习摘要，书目按主题关联。引用前请核对原文、版本及页码。目录和馆藏链接仅供查找。'
export const sourceLabel=r=>r.url.startsWith('https://doi.org/')?'查看 DOI':r.access||(r.url.startsWith('https://search.worldcat.org/')?'检索馆藏':'查看文献')
export const citation=r=>[r.text,r.location,r.url.startsWith('https://search.worldcat.org/')?'':r.url].filter(Boolean).join(' ')
