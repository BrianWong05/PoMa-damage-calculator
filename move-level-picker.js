function moveLevelPicker(h, id, value, label, onSelect) {
  const selected = Number(value) || 1;
  return h('div', { class: 'move-level-picker', role: 'group', 'aria-label': label },
    h('span', null, '招式等級'),
    h('div', { class: 'move-level-options' }, [1, 2, 3, 4, 5].map(level => {
      const buttonId = `${id}-${level}`;
      return h('button', {
        id: buttonId,
        type: 'button',
        'aria-label': `招式等級 ${level}`,
        'aria-pressed': String(level === selected),
        onclick: event => {
          if (level === selected) return;
          const hadFocus = document.activeElement === event.currentTarget;
          onSelect(level);
          if (hadFocus) document.getElementById(buttonId)?.focus({ preventScroll: true });
        },
      }, h('img', { src: `data/status/move-level-${level}.png`, alt: String(level), width: 26, height: 26 }));
    })));
}
