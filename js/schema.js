// 学科配置：实体类型 + 受控关系词表。
// 换学科 = 换这一份配置（以及 seed 数据），代码不动。
// edge 的 kind 分三类：
//   relation   —— 受控关系词表（学术上的"为什么相关"，有方向和语义）
//   hierarchy  —— 层级归属（挂在哪个分支 / 流派 / 问题域下）
//   association—— 辅助关联（用什么方法、读哪本书）

export const DEFAULT_SCHEMA = {
  id: 'linguistics',
  name: '语言学',
  entityTypes: [
    {
      id: '理论', label: '理论', color: '#3B7DF6', icon: '◆',
      desc: '有核心命题、能被引用和批评的学说',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '学科分支', label: '学科分支', color: '#0F766E', icon: '❖',
      desc: '语言学的研究领域划分（语音学、句法学、神经语言学…），用来导航整张学科地图',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '学者', label: '学者', color: '#E8833A', icon: '●',
      desc: '具体的人',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '概念', label: '概念', color: '#2FA36B', icon: '▲',
      desc: '理论内部的分析单位或术语（没有命题）',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '流派', label: '流派', color: '#8B5CF6', icon: '■',
      desc: '共享前提与方法的学者群体 / 传统（结构主义、布拉格学派…）',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '问题域', label: '问题域', color: '#E04F5F', icon: '✦',
      desc: '学科要回答的问题，不是答案',
      fields: ['year', 'period', 'question', 'summary'],
    },
    {
      id: '著作', label: '著作', color: '#0EA5C6', icon: '▮',
      desc: '具体的书、论文、教材、文献',
      fields: ['year', 'period', 'summary'],
    },
    {
      id: '方法', label: '方法', color: '#D9A521', icon: '⚙',
      desc: '获得证据的手段',
      fields: ['year', 'period', 'summary'],
    },
  ],

  // from / to 是允许的端点类型，编辑器据此过滤，从根上防止"概念批判著作"这类胡连。
  edgeTypes: [
    {
      id: 'inherit', kind: 'relation', label: '继承/发展',
      forward: '继承自', inverse: '被继承', symmetric: false, color: '#2563EB',
      from: ['理论', '概念', '流派', '方法'], to: ['理论', '概念', '流派', '学者', '方法'],
      desc: '后者在前者基础上改造、推进',
      example: '语域理论 继承自 语境理论',
    },
    {
      id: 'critique', kind: 'relation', label: '批判/修正',
      forward: '批判', inverse: '被批判', symmetric: false, color: '#DC2626',
      from: ['理论', '流派', '学者', '方法', '学科分支'], to: ['理论', '流派', '学者', '概念', '方法', '学科分支'],
      desc: '明确反对或修正其前提',
      example: '系统功能语法 批判 转换生成语法',
    },
    {
      id: 'rival', kind: 'relation', label: '对立/竞争',
      forward: '对立于', inverse: '对立于', symmetric: true, color: '#EA580C',
      from: ['理论', '流派', '学者', '方法', '学科分支'], to: ['理论', '流派', '学者', '方法', '学科分支'],
      desc: '同一问题上的不同路径',
      example: '系统功能语法 对立于 转换生成语法',
    },
    {
      id: 'complement', kind: 'relation', label: '互补/融合',
      forward: '互补于', inverse: '互补于', symmetric: true, color: '#0D9488',
      from: ['理论', '流派', '方法', '学科分支'], to: ['理论', '流派', '方法', '学科分支'],
      desc: '不同路径可以结合',
      example: '语音学 互补于 音系学',
    },
    {
      id: 'contain', kind: 'relation', label: '包含/组成',
      forward: '包含', inverse: '属于', symmetric: false, color: '#7C3AED',
      from: ['理论', '流派', '概念'], to: ['理论', '概念'],
      desc: '内部结构：整体 → 部分',
      example: '语域理论 包含 语场、语旨、语式',
    },
    {
      id: 'propose', kind: 'relation', label: '提出/代表',
      forward: '提出者', inverse: '提出', symmetric: false, color: '#B45309',
      from: ['理论', '概念', '著作', '方法'], to: ['学者'],
      desc: '学者与理论 / 概念 / 著作的关系',
      example: '系统功能语法 提出者 韩礼德',
      // 个别类型换个好读的叫法
      forwardByType: { 著作: '作者' },
      inverseByType: { 学者: '著有 / 提出' },
    },
    {
      id: 'influence', kind: 'relation', label: '影响',
      forward: '影响', inverse: '受影响于', symmetric: false, color: '#0284C7',
      from: ['理论', '学者', '流派', '概念', '著作', '方法', '学科分支'],
      to: ['理论', '学者', '流派', '概念', '方法', '学科分支'],
      desc: '跨领域、跨流派的单向作用，不构成直接继承',
      example: '语境理论 影响 语用学',
    },
    {
      id: 'cognate', kind: 'relation', label: '同源/跨学科',
      forward: '同源于', inverse: '同源于', symmetric: true, color: '#9333EA',
      from: ['理论', '学者', '流派', '方法', '学科分支'], to: ['理论', '学者', '流派', '方法', '学科分支'],
      desc: '共享思想来源，但路径不同',
      example: '弗思 同源于 马林诺夫斯基',
    },
    {
      id: 'apply', kind: 'relation', label: '应用',
      forward: '应用于', inverse: '被应用于', symmetric: false, color: '#16A34A',
      from: ['理论', '方法'], to: ['理论', '流派', '问题域', '方法', '学科分支'],
      desc: '理论被拿去做事的领域或下游理论',
      example: '系统功能语法 应用于 批评话语分析',
    },
    {
      id: 'concept', kind: 'relation', label: '核心概念',
      forward: '核心概念', inverse: '是…的核心概念', symmetric: false, color: '#059669',
      from: ['理论', '流派', '方法', '概念'], to: ['概念'],
      desc: '理论自己的分析单位；概念之间用它标注直接相关的上位/下位概念',
      example: '系统功能语法 核心概念 元功能',
      forwardByType: { 概念: '相关概念' },
    },

    {
      id: 'branch', kind: 'hierarchy', label: '分支归属',
      forward: '所属分支', inverse: '下辖条目', symmetric: false, color: '#14B8A6',
      from: ['理论', '学者', '概念', '流派', '著作', '方法', '问题域'], to: ['学科分支'],
      desc: '条目属于哪个学科分支',
    },
    {
      id: 'branchof', kind: 'hierarchy', label: '分支层级',
      forward: '下辖分支', inverse: '属于分支', symmetric: false, color: '#0F766E',
      from: ['学科分支'], to: ['学科分支'],
      desc: '分支之间的上下级关系（语言学 → 理论语言学 → 语音学）',
    },
    {
      id: 'school', kind: 'hierarchy', label: '流派归属',
      forward: '所属流派', inverse: '下辖', symmetric: false, color: '#A78BFA',
      from: ['理论', '学者', '概念', '著作', '方法', '流派', '学科分支'], to: ['流派'],
      desc: '挂在哪个传统 / 阵营下',
    },
    {
      id: 'domain', kind: 'hierarchy', label: '问题域归属',
      forward: '回答问题域', inverse: '相关条目', symmetric: false, color: '#F87171',
      from: ['理论', '学者', '概念', '流派', '著作', '方法', '学科分支'], to: ['问题域'],
      desc: '参与回答哪个学科问题',
    },
    {
      id: 'method', kind: 'association', label: '相关方法',
      forward: '使用方法', inverse: '被使用', symmetric: false, color: '#EAB308',
      from: ['理论', '流派', '概念', '学科分支'], to: ['方法'],
      desc: '常用的证据手段',
    },
    {
      id: 'work', kind: 'association', label: '相关著作',
      forward: '相关著作', inverse: '被引用', symmetric: false, color: '#38BDF8',
      from: ['理论', '概念', '方法', '学科分支'], to: ['著作'],
      desc: '原典、教材与关键文献',
    },
  ],

  // 正文里可用的自由字段（除通用字段外）
  commonFields: [
    { id: 'year', label: '年份（排序用）', type: 'number', hint: '四位数字，谱系时间线靠它排序' },
    { id: 'period', label: '时期', type: 'text', hint: '如 1957 / 1925-2018 / 1960s-' },
    { id: 'summary', label: '一句话定义', type: 'text', hint: '详情页顶部显示' },
    { id: 'question', label: '核心问题', type: 'text', hint: '问题域专用，必须是一句问句' },
  ],

  bodyLabel: '正文',
};

// —— 查表工具 ——
export function entityType(schema, id) {
  return schema.entityTypes.find((t) => t.id === id) || null;
}
export function edgeType(schema, id) {
  return schema.edgeTypes.find((t) => t.id === id) || null;
}
// 关系在某一侧、某一实体类型下显示的叫法
export function edgeLabel(et, side, entityTypeId) {
  if (!et) return '';
  if (side === 'from') return (et.forwardByType && et.forwardByType[entityTypeId]) || et.forward;
  return (et.inverseByType && et.inverseByType[entityTypeId]) || et.inverse;
}
// 该实体类型能否作为这一侧的端点
export function canBeSide(et, side, entityTypeId) {
  const list = side === 'from' ? et.from : et.to;
  return list.includes(entityTypeId);
}
