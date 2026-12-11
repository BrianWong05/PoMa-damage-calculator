'use strict';

window.PairPicker = (() => {
  // Base-rarity portraits from https://pomasters.github.io/SyncPairsTracker/icons/
  const pairIcons = {
    10250800000: 'Bea_0068_5',
    10012900000: 'Korrina_0448_2_5',
    10242410001: 'Victor_0892_2_5',
    10290000000: 'Rei_0724_5',
    10243410000: 'Gloria_0815_2_5',
    10346000000: 'Dendra_0308_5',
  };
  const pairIcon = (h, pair) => pairIcons[pair?.id]
    ? h('img', { src: `data/pokemon/${pairIcons[pair.id]}.png`, alt: '' })
    : null;

  function pairPicker(h, { fk, position, team, slot, pairs, types, roles, onSelect }) {
    const selected = pairs[team[slot]?.pairId];
    const titleId = `pair-title-${slot}`;
    const dialog = h('dialog', { class: 'pair-dialog', 'aria-labelledby': titleId });
    const trigger = h('button', {
      type: 'button', class: 'inp pair-trigger', 'data-fk': fk, 'aria-haspopup': 'dialog',
      'aria-label': `${position}的拍組：${selected?.name || '空位'}`,
      onclick: open,
    }, pairIcon(h, selected), h('span', null, selected?.name || '選擇拍組'));
    return h('div', { class: 'sel' }, trigger, dialog);

    function open() {
      const taken = new Set(team.flatMap((member, i) => member && i !== slot ? [String(member.pairId)] : []));
      const choose = id => {
        dialog.close();
        if (String(selected?.id ?? '') === String(id)) return;
        onSelect(String(id));
      };
      const cards = Object.values(pairs).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant')).map(pair => {
        const [trainer, pokemon = pair.mon] = pair.name.split('＆');
        const used = taken.has(String(pair.id));
        const active = pair.id === selected?.id;
        const type = types[pair.type];
        const role = roles[pair.role];
        const info = [type, role, used ? '已在隊伍中' : active ? '已選擇' : null].filter(Boolean).join('・');
        const button = h('button', { type: 'button', class: 'pair-option', disabled: used, 'aria-pressed': String(active),
          onclick: () => choose(pair.id) }, pairIcon(h, pair), h('strong', null, trainer), h('small', null, pokemon), h('small', null, info));
        return { button, terms: [trainer, pokemon, type, role].join(' ').normalize('NFKC').toLowerCase() };
      });
      const status = h('p', { role: 'status' });
      const search = h('input', { type: 'search', class: 'pair-search', autofocus: true,
        placeholder: '搜尋訓練家、寶可夢、屬性或體系', 'aria-label': '搜尋拍組', oninput: filter });
      dialog.replaceChildren(
        h('header', { class: 'pair-head' }, h('h2', { id: titleId }, `選擇拍組（${position}）`),
          h('button', { type: 'button', class: 'btn', onclick: () => dialog.close() }, '關閉')),
        h('div', { class: 'pair-body' }, search,
          h('div', { class: 'pair-grid' }, cards.map(card => card.button)),
          h('div', { class: 'pair-foot' }, status, h('button', { type: 'button', class: 'btn',
            'aria-pressed': String(!selected), onclick: () => choose('') }, '設為空位'))));
      filter();
      dialog.showModal();

      function filter() {
        const query = search.value.trim().normalize('NFKC').toLowerCase();
        let matches = 0;
        for (const { button, terms } of cards) {
          button.hidden = !terms.includes(query);
          if (!button.hidden) matches++;
        }
        status.textContent = matches ? `${matches} 個拍組` : '找不到符合的拍組';
      }
    }
  }

  return { create: pairPicker, icon: pairIcon };
})();
