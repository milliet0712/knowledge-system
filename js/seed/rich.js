// 结构化正文补充数据。
// 原始条目只有一句话定义 + 一两段说明；这里按条目 id 追加结构化小节，
// 由 applyRich() 拼成「【定义】…【例】…【意义】…【局限】…」的正文。
//
// 字段（按类型不同，标签见 LABELS）：
//   o 出处/提出   d 定义   c 核心主张/内容   q 核心问题   p 代表人物
//   b 生平        w 代表作  m 主要方法        e 例         s 意义/贡献   l 局限
export const RICH = {};

const LABELS = {
  理论: { o: '提出', d: '定义', c: '核心主张', e: '例', s: '意义', l: '局限' },
  概念: { d: '定义', o: '出处', e: '例', s: '意义', l: '易混与局限' },
  学者: { b: '生平', c: '主要贡献', w: '代表作', s: '影响' },
  著作: { o: '作者与出版', c: '核心内容', s: '贡献', l: '局限' },
  方法: { d: '做法', e: '例', s: '优点', l: '局限' },
  学科分支: { d: '研究对象', q: '核心问题', c: '代表理论与学者', m: '主要方法' },
  问题域: { q: '核心问题', c: '主要理论', s: '意义' },
  流派: { c: '核心主张', p: '代表人物', s: '贡献', l: '局限' },
};
const ORDER = ['o', 'd', 'c', 'q', 'p', 'b', 'w', 'm', 'e', 's', 'l'];

// 把 RICH 里的结构化小节写回条目正文；原有正文保留为【延伸】。
export function applyRich(entries) {
  let n = 0;
  for (const e of entries) {
    const r = RICH[e.id];
    if (!r) continue;
    const L = LABELS[e.type] || LABELS['概念'];
    const lines = [];
    for (const k of ORDER) {
      const v = r[k];
      if (!v) continue;
      lines.push(`【${L[k] || k}】${v}`);
    }
    if (e.body) lines.push('【延伸】' + e.body.replace(/\n{2,}/g, '\n'));
    e.body = lines.join('\n');
    n++;
  }
  return n;
}
