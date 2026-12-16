// 数据管理：导入导出、恢复、词表与实体类型查看
import { h, toast, confirmDialog, edgeChip } from '../ui.js';
import { CONFIG } from '../config.js';
import { store, stats, exportAll, importAll, resetSeed } from '../store.js';
import { db } from '../db.js';
import { favCount } from '../fav.js';
import { card, edgeKindLabel, emptyBox } from '../common.js';

export function renderData(root) {
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'list-head' }, h('h1', {}, '数据与词表')));

  const s = stats();
  root.appendChild(
    card(
      '当前数据',
      h(
        'div',
        { class: 'stat-row' },
        h('div', { class: 'stat' }, h('b', {}, s.entries), h('span', {}, '条目')),
        h('div', { class: 'stat' }, h('b', {}, s.edges), h('span', {}, '关系')),
        h('div', { class: 'stat' }, h('b', {}, favCount()), h('span', {}, '我的收藏')),
        h('div', { class: 'stat' }, h('b', {}, db.isMemory() ? '内存' : '本地'), h('span', {}, '存储位置'))
      ),
      h('p', { class: 'card-note' }, CONFIG.allowEdit
        ? '数据存在这台设备的浏览器本地库里，离线可用，不上传服务器。清除浏览器数据会一并清掉，记得定期导出备份。'
        : '本站为只读模式：可以浏览、搜索、看关系图和收藏，但不能新建、编辑或删除条目与关系。收藏记录只存在这台设备上。')
    )
  );

  const fileInput = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
  fileInput.addEventListener('change', async () => {
    const f = fileInput.files[0];
    if (!f) return;
    try {
      const text = await f.text();
      const data = JSON.parse(text);
      const mode = confirm('按「替换」导入会清空现有数据。\n点「取消」则改为「合并」（只补充不存在的条目）。') ? 'replace' : 'merge';
      const r = await importAll(data, { mode });
      toast(`导入完成：${r.entries} 个条目、${r.edges} 条关系`, 'ok');
      renderData(root);
    } catch (e) {
      toast('导入失败：' + (e.message || e), 'err');
    }
    fileInput.value = '';
  });

  root.appendChild(
    card(
      '备份与恢复',
      h(
        'div',
        { class: 'row wrap gap' },
        h(
          'button',
          {
            class: 'primary',
            onclick: () => {
              const data = exportAll();
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `${store.schema.id || 'kb'}-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 1000);
              toast('已导出', 'ok');
            },
          },
          '导出 JSON'
        ),
        CONFIG.allowEdit ? h('button', { class: 'ghost', onclick: () => fileInput.click() }, '导入 JSON') : null,
        CONFIG.allowEdit
          ? h(
              'button',
              {
                class: 'danger ghost',
                onclick: async () => {
                  const ok = await confirmDialog('恢复初始数据', '这会清空你新增和修改过的全部内容，恢复成内置的语言学样例数据。建议先导出备份。', '确认恢复');
                  if (!ok) return;
                  await resetSeed();
                  toast('已恢复初始数据', 'ok');
                  renderData(root);
                },
              },
              '恢复初始数据'
            )
          : null,
        fileInput
      ),
      h('p', { class: 'card-note' }, CONFIG.allowEdit
        ? '导出文件同时包含 schema 和全部条目、关系。换学科时，导入另一份带不同 schema 的 JSON 即可，代码不用改。'
        : '只读模式下只能导出，不能导入或恢复。导出文件同时包含 schema 和全部条目、关系。')
    )
  );

  // 关系词表
  const tbl = h('table', { class: 'matrix wide' });
  tbl.appendChild(
    h('thead', {}, h('tr', {}, h('th', {}, '关系'), h('th', {}, '类别'), h('th', {}, '起点显示'), h('th', {}, '终点显示'), h('th', {}, '对称'), h('th', {}, '起点类型'), h('th', {}, '终点类型'), h('th', {}, '含义')))
  );
  const tb = h('tbody');
  for (const et of store.schema.edgeTypes) {
    tb.appendChild(
      h(
        'tr',
        {},
        h('td', {}, edgeChip(et, et.label)),
        h('td', { class: 'muted' }, edgeKindLabel(et.kind)),
        h('td', {}, et.forward),
        h('td', {}, et.inverse),
        h('td', {}, et.symmetric ? '是' : '—'),
        h('td', { class: 'muted small' }, et.from.join('、')),
        h('td', { class: 'muted small' }, et.to.join('、')),
        h('td', { class: 'muted small' }, et.desc)
      )
    );
  }
  tbl.appendChild(tb);
  root.appendChild(
    card(
      '受控关系词表',
      h('p', { class: 'card-note' }, '关系只能从这张表里取词。录入时 App 会按"起点类型 / 终点类型"过滤目标，所以不会出现"概念批判著作"这类错连。一条关系只存一条边，正反两个方向都从它读出来。'),
      tbl
    )
  );

  // 实体类型
  const t2 = h('table', { class: 'matrix wide' });
  t2.appendChild(h('thead', {}, h('tr', {}, h('th', {}, '类型'), h('th', {}, '条目数'), h('th', {}, '判定标准'))));
  const tb2 = h('tbody');
  for (const t of store.schema.entityTypes) {
    tb2.appendChild(
      h(
        'tr',
        {},
        h('td', {}, h('span', { class: 'chip chip-type', style: `--c:${t.color}` }, `${t.icon} ${t.label}`)),
        h('td', {}, String(s.byType[t.id] || 0)),
        h('td', { class: 'muted small' }, t.desc)
      )
    );
  }
  t2.appendChild(tb2);
  root.appendChild(card('实体类型', t2));
}
