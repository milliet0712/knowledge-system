// 条目编辑 + 关系录入
import { h, toast, openSheet, confirmDialog, typeChip, edgeChip } from './ui.js';
import { CONFIG } from './config.js';
import {
  store,
  getEntry,
  saveEntry,
  removeEntry,
  saveEdge,
  removeEdge,
  relationsOf,
  validateEdge,
} from './store.js';
import { edgeType, edgeLabel, canBeSide } from './schema.js';
import { entryChip, href } from './common.js';

function field(label, input, hint) {
  return h('label', { class: 'field' }, h('span', { class: 'field-label' }, label), input, hint ? h('span', { class: 'field-hint' }, hint) : null);
}

// 只读模式下，编辑入口一律不打开（界面已隐藏，这里是第二道闸）
function readonlyGuard() {
  if (CONFIG.allowEdit) return false;
  toast('当前为只读模式，无法修改知识库', 'err');
  return true;
}

export function openEntryEditor(entry, { onSaved, onDeleted } = {}) {
  if (readonlyGuard()) return null;
  const isNew = !entry;
  const draft = {
    id: entry ? entry.id : null,
    type: entry ? entry.type : store.schema.entityTypes[0].id,
    name: entry ? entry.name : '',
    aliases: entry ? (entry.aliases || []).join('，') : '',
    year: entry && entry.year ? String(entry.year) : '',
    period: entry ? entry.period || '' : '',
    summary: entry ? entry.summary || '' : '',
    question: entry ? entry.question || '' : '',
    body: entry ? entry.body || '' : '',
  };

  const body = h('div', { class: 'form' });
  const sheet = openSheet(isNew ? '新建条目' : '编辑条目', body);

  function render() {
    body.innerHTML = '';
    const typeSelect = h(
      'select',
      {
        class: 'input',
        disabled: !isNew,
        onchange: (ev) => {
          draft.type = ev.target.value;
          render();
        },
      },
      store.schema.entityTypes.map((t) => h('option', { value: t.id, selected: t.id === draft.type }, `${t.icon} ${t.label}`))
    );
    const t = store.schema.entityTypes.find((x) => x.id === draft.type);

    body.appendChild(field('类型', typeSelect, isNew ? t.desc : '类型建好后不改动，关系端点规则依赖它'));
    body.appendChild(
      field('名称', h('input', { class: 'input', value: draft.name, placeholder: '如：语域理论', oninput: (e) => (draft.name = e.target.value) }))
    );
    body.appendChild(
      field('别名', h('input', { class: 'input', value: draft.aliases, placeholder: '英文名、简称，用逗号分隔', oninput: (e) => (draft.aliases = e.target.value) }), '搜索时会匹配')
    );
    const row = h(
      'div',
      { class: 'grid-2' },
      field('年份', h('input', { class: 'input', type: 'number', value: draft.year, placeholder: '1957', oninput: (e) => (draft.year = e.target.value) }), '排序用'),
      field('时期', h('input', { class: 'input', value: draft.period, placeholder: '1957 / 1925-2018 / 1960s-', oninput: (e) => (draft.period = e.target.value) }))
    );
    body.appendChild(row);
    body.appendChild(
      field('一句话定义', h('input', { class: 'input', value: draft.summary, oninput: (e) => (draft.summary = e.target.value) }), '详情页顶部显示')
    );
    if (draft.type === '问题域') {
      body.appendChild(
        field('核心问题', h('input', { class: 'input', value: draft.question, placeholder: '必须是一句问句', oninput: (e) => (draft.question = e.target.value) }))
      );
    }
    body.appendChild(
      field(
        '正文',
        h('textarea', { class: 'input', rows: 7, value: draft.body, placeholder: '支持 [[条目名]] 内部链接与 **加粗**，空行分段', oninput: (e) => (draft.body = e.target.value) })
      )
    );

    const actions = h(
      'div',
      { class: 'row end gap' },
      !isNew
        ? h(
            'button',
            {
              class: 'danger ghost',
              onclick: async () => {
                const ok = await confirmDialog('删除条目', `确定删除「${draft.name}」？与它相连的 ${relationsOf(draft.id).reduce((n, g) => n + g.items.length, 0)} 条关系会一并删除，不可撤销。`);
                if (!ok) return;
                await removeEntry(draft.id);
                sheet.close();
                toast('已删除', 'ok');
                if (onDeleted) onDeleted();
              },
            },
            '删除'
          )
        : null,
      h('button', { class: 'ghost', onclick: sheet.close }, '取消'),
      h(
        'button',
        {
          class: 'primary',
          onclick: async () => {
            try {
              const saved = await saveEntry({
                ...draft,
                aliases: draft.aliases
                  .split(/[,，、;；]/)
                  .map((s) => s.trim())
                  .filter(Boolean),
              });
              sheet.close();
              toast(isNew ? '已创建' : '已保存', 'ok');
              if (onSaved) onSaved(saved);
            } catch (err) {
              toast(err.message || '保存失败', 'err');
            }
          },
        },
        isNew ? '创建' : '保存'
      )
    );
    body.appendChild(actions);
  }
  render();
  return sheet;
}

// ── 关系录入 ──
export function openRelationSheet(entryId, { onDone } = {}) {
  if (readonlyGuard()) return null;
  const self = getEntry(entryId);
  if (!self) return null;
  const usable = store.schema.edgeTypes.filter(
    (et) => canBeSide(et, 'from', self.type) || canBeSide(et, 'to', self.type)
  );
  if (!usable.length) {
    toast('这个类型没有可用的关系', 'err');
    return null;
  }

  const state = { etId: usable[0].id, side: null, targetId: null, q: '' };
  const body = h('div', { class: 'form' });
  const sheet = openSheet(`给「${self.name}」加关系`, body);

  function sideOptions(et) {
    const opts = [];
    if (canBeSide(et, 'from', self.type)) {
      opts.push({ side: 'from', text: `本条目 → 目标　（显示为「${edgeLabel(et, 'from', self.type)}」）` });
    }
    if (!et.symmetric && canBeSide(et, 'to', self.type)) {
      opts.push({ side: 'to', text: `目标 → 本条目　（显示为「${edgeLabel(et, 'to', self.type)}」）` });
    }
    return opts;
  }

  function render() {
    body.innerHTML = '';
    const et = edgeType(store.schema, state.etId);
    const opts = sideOptions(et);
    if (!opts.some((o) => o.side === state.side)) state.side = opts[0].side;

    body.appendChild(
      field(
        '关系类型',
        h(
          'select',
          {
            class: 'input',
            onchange: (ev) => {
              state.etId = ev.target.value;
              state.targetId = null;
              render();
            },
          },
          usable.map((t) => h('option', { value: t.id, selected: t.id === state.etId }, `${t.label}　·　${t.desc}`))
        )
      )
    );

    if (opts.length > 1) {
      body.appendChild(
        field(
          '方向',
          h(
            'select',
            { class: 'input', onchange: (ev) => ((state.side = ev.target.value), (state.targetId = null), render()) },
            opts.map((o) => h('option', { value: o.side, selected: o.side === state.side }, o.text))
          ),
          '一条关系只存一次，两个方向都会自动显示'
        )
      );
    } else {
      body.appendChild(h('p', { class: 'muted note' }, `方向：${opts[0].text}`));
    }

    const targetTypes = state.side === 'from' ? et.to : et.from;
    const candidates = store.entries
      .filter((e) => e.id !== self.id && targetTypes.includes(e.type))
      .filter((e) => !state.q || e.name.toLowerCase().includes(state.q.toLowerCase()) || (e.aliases || []).some((a) => a.toLowerCase().includes(state.q.toLowerCase())))
      .sort((a, b) => (a.year || 9999) - (b.year || 9999));

    body.appendChild(
      field('目标', h('input', { class: 'input', type: 'search', placeholder: '搜索名称或别名…', value: state.q, oninput: (ev) => ((state.q = ev.target.value), renderList()) }))
    );
    const errBox = h('p', { class: 'error', style: 'display:none' });
    const submit = h(
      'button',
      {
        class: 'primary',
        onclick: async () => {
          try {
            await saveEdge({
              type: state.etId,
              from: state.side === 'from' ? self.id : state.targetId,
              to: state.side === 'from' ? state.targetId : self.id,
            });
            sheet.close();
            toast('关系已添加', 'ok');
            if (onDone) onDone();
          } catch (e) {
            toast(e.message || '添加失败', 'err');
          }
        },
      },
      '添加'
    );
    function refresh() {
      const err = state.targetId
        ? validateEdge({
            type: state.etId,
            from: state.side === 'from' ? self.id : state.targetId,
            to: state.side === 'from' ? state.targetId : self.id,
          })
        : null;
      errBox.textContent = err || '';
      errBox.style.display = err ? '' : 'none';
      submit.disabled = !state.targetId || !!err;
    }

    const listBox = h('div', { class: 'pick-list' });
    body.appendChild(listBox);
    function renderList() {
      listBox.innerHTML = '';
      if (!candidates.length) listBox.appendChild(h('div', { class: 'empty' }, '没有可选目标'));
      for (const c of candidates.slice(0, 40)) {
        listBox.appendChild(
          h(
            'button',
            {
              class: 'pick' + (state.targetId === c.id ? ' on' : ''),
              onclick: () => {
                state.targetId = c.id;
                renderList();
                refresh();
              },
            },
            h('span', {}, c.name),
            typeChip(c.type, store.schema, { small: true })
          )
        );
      }
      if (candidates.length > 40) listBox.appendChild(h('div', { class: 'muted note' }, `还有 ${candidates.length - 40} 项，继续输入以缩小范围`));
    }
    renderList();
    refresh();

    body.appendChild(errBox);
    body.appendChild(
      h(
        'div',
        { class: 'row end gap' },
        h('button', { class: 'ghost', onclick: sheet.close }, '取消'),
        submit
      )
    );
  }
  render();
  return sheet;
}

export async function deleteEdgeWithConfirm(edge, label) {
  if (readonlyGuard()) return false;
  const ok = await confirmDialog('删除关系', `确定删除这条关系：${label}？`);
  if (!ok) return false;
  await removeEdge(edge.id);
  toast('关系已删除', 'ok');
  return true;
}

export { entryChip, href, edgeChip };
