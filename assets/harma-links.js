// The game replaces the pause dialog on language and scene changes.
(() => {
  const links = document.getElementById('harma-links');
  if (!links) return;
  let ui;
  const panelObserver = new MutationObserver(refresh);
  const tabObserver = new MutationObserver(sync);
  let card;
  function sync() {
    if (!card) return;
    links.hidden = !card.querySelector('.copy');
    const selected = card.querySelector('[data-act="lang"][aria-pressed="true"]');
    const lang = selected?.dataset.lang || (card.querySelector('h2')?.textContent === 'PAUSE' ? 'en' : 'ru');
    if (links.lang === lang) return;
    links.lang = lang;
    links.setAttribute('aria-label',lang === 'ru' ? 'Игры и автор' : 'Games and creator');
    for (const a of links.querySelectorAll('[data-page]'))
      a.href = '/' + lang + '/' + a.dataset.page + '/';
  }
  function refresh() {
    const next = ui.querySelector('.panel[data-kind="pause"] > .card');
    if (next === card) return;
    tabObserver.disconnect();
    card = next;
    if (!card) return;
    card.querySelector('h2').after(links);
    sync();
    tabObserver.observe(card,{subtree:true,childList:true});
  }
  // The dialog resumes play on mousedown. Keep links usable with mouse and touch.
  for (const type of ['mousedown','pointerdown','touchstart','click','keydown','keyup'])
    links.addEventListener(type, e => e.stopPropagation());
  function mount() {
    const next = document.getElementById('ui');
    if (ui === next) return;
    panelObserver.disconnect();
    ui = next;
    if (!ui) return;
    panelObserver.observe(ui,{childList:true});
    refresh();
  }
  new MutationObserver(mount).observe(document.body,{childList:true});
  mount();
})();
