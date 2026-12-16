// 我的收藏：只读这台设备上收藏的条目。
// 收藏数据存在 localStorage，与知识库数据（IndexedDB）分开，互不影响。
import { h, typeChip, toast, confirmDialog } from '../ui.js';
import { store, getEntry } from '../store.js';
import { href } from '../common.js';
import { favIds, favCount, favTime, clearFavs, toggleFav, subscribeFav } from '../fav.js';

export function renderFavorites(root) {
  root.innerHTML = '';

  const head = h(
    'div',
    { class: 'list-head' },
    h('h1', {}, '我的收藏'),
    h('span', { class: 'muted' }, `${favCount()} 条`)
  );
  const box = h('div', { class: 'list' });
  const note = h(
    'p',
    { class: 'card-note' },
    '收藏只存在这台设备的浏览器里，不会上传，也不会同步到别的设备。清除浏览器数据会一并清掉。'
  );

  root.appendChild(head);
  root.appendChild(note);
  root.appendChild(box);

  function draw() {
    box.innerHTML = '';
    const ids = favIds();
    const entries = ids.map(getEntry).filter(Boolean);
    const missing = ids.length - entries.length;

    if (!entries.length) {
      box.appendChild(
        h(
          'div',
          { class: 'empty' },
          '还没有收藏。在条目详情页或列表里点 ☆ 就能收藏，收藏的条目会出现在这里。'
        )
      );
      return;
    }

    box.appendChild(
      h(
        'div',
        { class: 'row end' },
        h(
          'button',
          {
            class: 'ghost',
            onclick: async () => {
              const ok = await confirmDialog('清空收藏', `确定清空全部 ${entries.length} 条收藏？不可恢复。`, '清空');
              if (!ok) return;
              clearFavs();
              toast('已清空收藏', 'ok');
              draw();
            },
          },
          '清空收藏'
        )
      )
    );

    for (const e of entries) {
      const t = new Date(favTime(e.id));
      const when = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')} ${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`;
      const row = h(
        'div',
        { class: 'row-item row-fav' },
        h(
          'a',
          { class: 'row-fav-link', href: href(e.id) },
          h('div', { class: 'row-main' }, h('span', { class: 'row-name' }, e.name), typeChip(e.type, store.schema, { small: true })),
          h(
            'div',
            { class: 'row-sub' },
            h('span', { class: 'muted clamp' }, e.summary || ''),
            h('span', { class: 'muted small' }, `收藏于 ${when}`)
          )
        ),
        h(
          'button',
          {
            class: 'ghost',
            title: '取消收藏',
            onclick: () => toggleFav(e.id),
          },
          '✕'
        )
      );
      box.appendChild(row);
    }

    if (missing) {
      box.appendChild(h('p', { class: 'muted note' }, `有 ${missing} 条收藏的条目已不在库里，已自动忽略。`));
    }
  }

  // 收藏状态在别的视图里被改动时，这里跟着刷新
  const off = subscribeFav(() => {
    if (root.isConnected) draw();
    else off();
  });

  draw();
}
