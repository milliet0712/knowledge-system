// 语言学初始数据（按分支拆成多个模块，seed.js 汇总）。
// 字段含义见 schema.js 与 seed/kit.js。
import './seed/01-branches.js';
import './seed/02-domains-schools.js';
import './seed/03-core.js';
import './seed/04-phonetics-phonology.js';
import './seed/05-morphology-lexicon.js';
import './seed/06-syntax.js';
import './seed/07-semantics.js';
import './seed/08-pragmatics-text.js';
import './seed/09-society.js';
import './seed/10-mind.js';
import './seed/11-applied.js';
import './seed/12-history-typology.js';
import './seed/13-works-methods.js';
import './seed/14-supplements.js';
import './seed/15-fill-gaps.js';
import './seed/16-shenme-phonology-morphology.js';
import './seed/17-shenme-semantics-pragmatics.js';
import './seed/18-shenme-syntax-text-style-contrastive.js';
import './seed/19-shenme-phonetics-society-cognitive-neuro.js';
import './seed/20-shenme-applied-corpus-typology-discourse.js';
import './seed/21-shenme-psycholinguistics.js';
import { entries, edges } from './seed/kit.js';
import { applyRich } from './seed/rich.js';
import './seed/rich/04-phonetics-phonology.js';
import './seed/rich/03-core.js';
import './seed/rich/05-morphology-lexicon.js';
import './seed/rich/06-syntax.js';
import './seed/rich/07-semantics.js';
import './seed/rich/08-pragmatics-text.js';
import './seed/rich/09-society.js';
import './seed/rich/10-mind.js';
import './seed/rich/11-applied.js';
import './seed/rich/12-history-typology.js';
import './seed/rich/13-works-methods.js';
import './seed/rich/14-supplements.js';
import './seed/rich/15-fill-gaps.js';
import './seed/rich/01-branches.js';
import './seed/rich/02-domains-schools.js';
import './seed/rich/16-shenme-phonology-morphology.js';
import './seed/rich/17-shenme-semantics-pragmatics.js';
import './seed/rich/18-shenme-syntax-text-style-contrastive.js';
import './seed/rich/19-shenme-phonetics-society-cognitive-neuro.js';
import './seed/rich/20-shenme-applied-corpus-typology-discourse.js';
import './seed/rich/21-shenme-psycholinguistics.js';

applyRich(entries);
import { applyWorkIndex } from './seed/22-shenme-index.js';
applyWorkIndex();

import { C } from './seed/kit.js'
C('cp-wtc','二语交际意愿',{
 a:['交际意愿','WTC','Willingness to Communicate','L2 WTC'],
 br:'br-sla',dm:'dm-sla',y:1998,p:'1998 年情境模型',
 s:'学习者在特定时刻，愿意使用第二语言与特定对象展开交流的程度。',
 b:'【例】同一个学生愿意和同桌用英语讨论电影，却不愿在全班面前发言。\n【辨析】交际意愿与实际开口次数、语言水平需要分别测量。观察到沉默时，还需考虑是否有发言机会。\n【延伸】研究[[第二语言习得]]时，可以结合[[问卷调查]]和[[访谈法]]，比较学习者面对不同交流对象时的感受。\n【参考文献】MacIntyre, Clément, Dörnyei & Noels (1998). Conceptualizing Willingness to Communicate in a L2. The Modern Language Journal. https://www.jstor.org/stable/330224'
})
export const SEED = {
  schemaId: 'linguistics',
  // 数据版本：改了内置数据就加一，App 会据此把内置内容刷新成新版（用户自建条目保留）。
  version: 4,
  // 旧版里这些 id 被错当成"流派"，新版改成了学科分支，刷新时一并清掉。
  dropped: ['sm-pragmatics', 'sm-socioling', 'sm-anthro'],
  entries,
  edges: edges.map(([type, from, to], i) => ({ id: 'e' + (i + 1), type, from, to })),
};
