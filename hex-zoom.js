/* 石盤盤面的縮放：index.html 和 teams.html 共用。
 * 盤面外框是 .hexwrap，data-hex 是那一面盤的代號；倍率寫在外框的 --hex-z 上，格子和字的大小由各頁的樣式照這個值算。
 * 縮放的按鈕是 .hexzoom（同一個 data-hex）：裡面兩顆按鈕（data-dir="-1"／"1"）和一個 output。
 * 也可以在盤面上用兩指開合，或按住 Ctrl／⌘ 滾滾輪（觸控板的開合手勢也是這個）。
 * 倍率只記在這一次開啟的頁面裡，不存檔。 */
(function (root) {
  const STEPS = [0.3, 0.4, 0.5, 0.65, 0.8, 1, 1.25, 1.6];   // 按鈕一次跳一格
  const MIN = STEPS[0], MAX = STEPS[STEPS.length - 1];
  const levels = {};                                         // 盤面代號 → 倍率
  const get = key => levels[key] || 1;
  const wrapOf = key => document.querySelector(`.hexwrap[data-hex="${CSS.escape(key)}"]`);

  // 按鈕上的百分比和能不能再按
  function sync(key) {
    const ui = document.querySelector(`.hexzoom[data-hex="${CSS.escape(key)}"]`), z = get(key);
    if (!ui) return;
    ui.querySelector('output').textContent = Math.round(z * 100) + '%';
    for (const b of ui.querySelectorAll('button')) b.disabled = b.dataset.dir === '1' ? z >= MAX : z <= MIN;
  }

  // 換倍率。x、y 是畫面上要留在原位的那一點（沒給就是盤面視窗的正中間）
  function set(wrap, z, x, y) {
    const key = wrap.dataset.hex, old = get(key), board = wrap.firstElementChild;
    z = Math.min(MAX, Math.max(MIN, z));
    if (z === old) return;
    if (x == null) { const r = wrap.getBoundingClientRect(); x = r.left + wrap.clientWidth / 2; y = r.top + wrap.clientHeight / 2; }
    const before = board.getBoundingClientRect();
    levels[key] = z;
    wrap.style.setProperty('--hex-z', z);
    const after = board.getBoundingClientRect(), k = z / old;
    wrap.scrollLeft += after.left + (x - before.left) * k - x;
    wrap.scrollTop += after.top + (y - before.top) * k - y;
    sync(key);
  }

  // 按鈕：往上或往下跳到最近的一格
  function step(key, dir) {
    const wrap = wrapOf(key), z = get(key);
    const next = dir > 0 ? STEPS.find(s => s > z + 1e-6) : STEPS.slice().reverse().find(s => s < z - 1e-6);
    if (wrap && next) set(wrap, next);
  }

  // 每次重畫之後對新的 .hexwrap 叫一次：套上記住的倍率，接上手勢
  function bind(wrap) {
    const key = wrap.dataset.hex;
    wrap.style.setProperty('--hex-z', get(key));
    sync(key);
    let d0 = 0, z0 = 1;   // 兩指剛碰到時的距離和倍率
    const gap = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    wrap.addEventListener('touchstart', e => { d0 = e.touches.length === 2 ? gap(e.touches) : 0; z0 = get(key); }, { passive: true });
    wrap.addEventListener('touchmove', e => {
      if (e.touches.length !== 2 || !d0) return;
      e.preventDefault();
      set(wrap, z0 * gap(e.touches) / d0, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
    }, { passive: false });
    wrap.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      set(wrap, get(key) * Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) / 100), e.clientX, e.clientY);
    }, { passive: false });
  }

  root.HexZoom = { STEPS, get, set, step, bind };
})(typeof self !== 'undefined' ? self : this);
