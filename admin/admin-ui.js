"use strict";
/* ============================================================
   NONNA EMMA — Admin UI Engine v4
   REGOLA FONDAMENTALE: non rimpiazzare mai elementi React.
   Solo: aggiungi data-attribute, inietta CSS, ascolta click.
   ============================================================ */
(function NE_UI() {

  /* ----------------------------------------------------------
     PALETTE
  ---------------------------------------------------------- */
  const CAT = [
    { bg:'#FFF8F5', bd:'#D4895E', bar:'#F5E6DC', tx:'#7C3A1E' },
    { bg:'#F5FBF5', bd:'#72A873', bar:'#DDEEDD', tx:'#2B5A2D' },
    { bg:'#F4F7FD', bd:'#6B92CB', bar:'#D8E5F5', tx:'#1E3F7A' },
    { bg:'#FAF5FF', bd:'#9B7CC8', bar:'#EAD9F7', tx:'#4A2378' },
    { bg:'#FDFBF0', bd:'#C2A43A', bar:'#F3EABD', tx:'#6B5000' },
    { bg:'#FFF5F7', bd:'#D47B9A', bar:'#F5D8E2', tx:'#7A1C3A' },
  ];
  const PROJ = [
    { bg:'#F4FFF4', bd:'#7BC97B', bar:'rgba(123,201,123,.18)', tx:'#1E5A1E' },
    { bg:'#F4F8FF', bd:'#7A9FCC', bar:'rgba(122,159,204,.18)', tx:'#163575' },
    { bg:'#FFFCF0', bd:'#C8AA3A', bar:'rgba(200,170,58,.18)',  tx:'#5A4A00' },
    { bg:'#FFF5FA', bd:'#C8809A', bar:'rgba(200,128,154,.18)', tx:'#6A1540' },
  ];

  /* ----------------------------------------------------------
     CSS DINAMICO (iniettato DOPO styled-components → vince)
  ---------------------------------------------------------- */
  function buildCSS() {
    let rules = '';

    /* Categorie colorate */
    CAT.forEach((c, i) => { rules += `
      #nc-root [data-we-cat="${i}"] {
        background:${c.bg}!important; border:2px solid ${c.bd}!important;
      }
      #nc-root [data-we-cat="${i}"] > [class*="TopBar"],
      #nc-root [data-we-cat="${i}"] > [class*="StyledListItemTopBar"] {
        background:${c.bar}!important;
        border-bottom:2px solid ${c.bd}!important;
        color:${c.tx}!important;
      }
      #nc-root [data-we-cat="${i}"] [class*="NestedObjectLabel"] {
        display:none!important;
      }
      #we-qnav [data-nv="${i}"] {
        background:${c.bar}; color:${c.tx}; border:1.5px solid ${c.bd};
      }
      #we-qnav [data-nv="${i}"]:hover {
        background:${c.bd}; color:#fff;
      }
    `; });

    /* Progetti colorati */
    PROJ.forEach((c, i) => { rules += `
      #nc-root [data-we-proj="${i}"] {
        background:${c.bg}!important; border:1.5px solid ${c.bd}!important;
      }
      #nc-root [data-we-proj="${i}"] > [class*="TopBar"],
      #nc-root [data-we-proj="${i}"] > [class*="StyledListItemTopBar"] {
        background:${c.bar}!important;
        border-bottom:1.5px solid ${c.bd}!important;
        color:${c.tx}!important;
      }
      #nc-root [data-we-proj="${i}"] [class*="NestedObjectLabel"] {
        display:none!important;
      }
    `; });

    return rules + `
      /* ===== STRUTTURA CATEGORIE ===== */
      #nc-root [data-we-cat] {
        border-radius:14px!important;
        margin-bottom:20px!important;
        overflow:hidden!important;
        box-shadow:0 4px 20px rgba(0,0,0,.09)!important;
        transition:box-shadow 200ms!important;
      }
      #nc-root [data-we-cat]:hover { box-shadow:0 7px 28px rgba(0,0,0,.13)!important; }

      /* ===== STRUTTURA PROGETTI ===== */
      #nc-root [data-we-proj] {
        border-radius:10px!important;
        margin:8px 0!important;
        overflow:hidden!important;
        box-shadow:0 1px 6px rgba(0,0,0,.06)!important;
      }

      /* ===== FOTO ===== */
      #nc-root [data-we-photo] {
        background:#fff!important;
        border:1px solid #E5E7EB!important;
        border-radius:8px!important;
        margin:5px 0!important;
        overflow:hidden!important;
      }
      #nc-root [data-we-photo] > [class*="TopBar"],
      #nc-root [data-we-photo] > [class*="StyledListItemTopBar"] {
        min-height:32px!important;
        padding:3px 8px!important;
        background:#F7F5F2!important;
        border-bottom:1px solid #E5E7EB!important;
        font-size:.75rem!important; color:#7A6560!important; font-weight:600!important;
      }

      /* ===== TOPBAR GENERALE ===== */
      #nc-root [class*="TopBar"],
      #nc-root [class*="StyledListItemTopBar"] {
        display:flex!important; align-items:center!important;
        gap:8px!important; padding:6px 14px!important;
        min-height:44px!important; cursor:pointer!important;
      }
      /* Pulsante espandi */
      #nc-root [class*="TopBarButton"]:first-child {
        min-width:28px!important; width:28px!important; height:28px!important;
        border-radius:7px!important; border:1.5px solid rgba(0,0,0,.14)!important;
        background:rgba(255,255,255,.85)!important;
        display:inline-flex!important; align-items:center!important; justify-content:center!important;
        cursor:pointer!important; flex-shrink:0!important; transition:all 130ms!important;
      }
      #nc-root [class*="TopBarButton"]:first-child:hover {
        background:#fff!important; box-shadow:0 1px 4px rgba(0,0,0,.12)!important;
      }
      /* Pulsante elimina */
      #nc-root [class*="TopBarButton"]:last-child:not(:first-child) {
        min-width:28px!important; width:28px!important; height:28px!important;
        border-radius:7px!important; border:1.5px solid #F5B7B1!important;
        background:#FDEDEC!important; color:#C0392B!important;
        display:inline-flex!important; align-items:center!important; justify-content:center!important;
        cursor:pointer!important; flex-shrink:0!important; transition:all 130ms!important;
      }
      #nc-root [class*="TopBarButton"]:last-child:not(:first-child):hover {
        background:#C0392B!important; color:#fff!important; border-color:#C0392B!important;
      }
      #nc-root [class*="TopBarButton"] svg {
        width:14px!important; height:14px!important; fill:currentColor!important;
      }
      /* Drag icon — nascosta */
      #nc-root [class*="DragIconContainer"],
      #nc-root [class*="TopBarButtonSpan"] { display:none!important; }

      /* ===== TAG — PILLOLE ===== */

      /* Container dei tag → flex wrap orizzontale */
      [data-we-tagbox] {
        display:flex!important; flex-wrap:wrap!important;
        gap:5px!important; align-items:center!important; padding:5px 0!important;
      }

      /* Ogni tag item → pill */
      #nc-root [data-we-tag] {
        display:inline-flex!important; align-items:center!important;
        background:#EFF6FF!important; border:1.5px solid #BFDBFE!important;
        border-radius:20px!important; padding:2px 4px 2px 10px!important;
        margin:0!important; gap:3px!important;
        max-width:200px!important; min-width:60px!important;
        flex-shrink:0!important; box-shadow:none!important; overflow:visible!important;
      }

      /* TopBar del tag nascosta (manteniamo il bottone × gestito da React) */
      #nc-root [data-we-tag] > [class*="TopBar"],
      #nc-root [data-we-tag] > [class*="StyledListItemTopBar"] {
        display:none!important;
      }

      /* Contenuto del tag: sempre visibile, layout inline */
      #nc-root [data-we-tag] > div:not([class*="TopBar"]):not([class*="StyledListItemTopBar"]),
      #nc-root [data-we-tag-body] {
        display:flex!important; align-items:center!important;
        padding:0!important; margin:0!important;
        height:auto!important; max-height:none!important;
        overflow:visible!important; visibility:visible!important;
        opacity:1!important;
      }
      /* Tutti i wrapper interni */
      #nc-root [data-we-tag] [class*="ObjectControl"],
      #nc-root [data-we-tag] [class*="FieldWrapper"],
      #nc-root [data-we-tag] [class*="ControlContainer"] {
        padding:0!important; margin:0!important;
        display:flex!important; align-items:center!important;
      }

      /* Label nascosta dentro i tag */
      #nc-root [data-we-tag] label,
      #nc-root [data-we-tag] [class*="FieldLabel"],
      #nc-root [data-we-tag] [class*="FieldHint"] { display:none!important; }

      /* Input del tag — inline compatto */
      #nc-root [data-we-tag] input[type="text"],
      #nc-root [data-we-tag] input:not([type]):not([type="file"]):not([type="checkbox"]):not([type="radio"]) {
        border:none!important; background:transparent!important;
        padding:2px 2px!important; font-size:.8rem!important; font-weight:600!important;
        color:#1E40AF!important; min-width:50px!important; max-width:115px!important;
        width:auto!important; box-shadow:none!important; outline:none!important; height:auto!important;
      }
      #nc-root [data-we-tag] input:focus {
        box-shadow:none!important; border-bottom:1.5px solid #3B82F6!important;
      }

      /* Pulsante × custom per tag */
      .we-tx {
        display:inline-flex!important; width:17px!important; height:17px!important; min-width:17px!important;
        border-radius:50%!important; background:#FEE2E2!important; border:1px solid #FCA5A5!important;
        color:#DC2626!important; align-items:center!important; justify-content:center!important;
        font-size:9px!important; cursor:pointer!important; padding:0!important;
        flex-shrink:0!important; line-height:1!important; transition:all 120ms!important;
        font-family:inherit!important;
      }
      .we-tx:hover { background:#DC2626!important; color:#fff!important; }

      /* Bottone "Aggiungi tag" nel container pillole */
      [data-we-tagbox] > [class*="AddButton"],
      [data-we-tagbox] > button:not(.we-tx) {
        padding:3px 10px!important; font-size:.74rem!important;
        border-radius:20px!important; border:1.5px solid #A34E36!important;
        background:#FBF0EB!important; color:#A34E36!important;
        font-weight:700!important; font-family:inherit!important; cursor:pointer!important;
        display:inline-flex!important; align-items:center!important; gap:3px!important;
        margin:0!important; white-space:nowrap!important; transition:all 140ms!important;
      }
      [data-we-tagbox] > [class*="AddButton"]:hover,
      [data-we-tagbox] > button:not(.we-tx):hover {
        background:#A34E36!important; color:#fff!important;
      }

      /* ===== BOTTONI AGGIUNGI GENERALI ===== */
      [class*="AddButton"],
      [class*="ListControl"] > div > button,
      [class*="ListControl"] > button {
        display:inline-flex!important; align-items:center!important; gap:5px!important;
        border:1.5px solid #A34E36!important; background:#FBF0EB!important; color:#A34E36!important;
        border-radius:20px!important; padding:5px 14px!important;
        font-size:.82rem!important; font-weight:700!important; font-family:inherit!important;
        cursor:pointer!important; margin:8px 0 4px!important;
        transition:all 140ms!important; white-space:nowrap!important;
      }
      [class*="AddButton"]:hover,
      [class*="ListControl"] > div > button:hover,
      [class*="ListControl"] > button:hover {
        background:#A34E36!important; color:#fff!important;
      }

      /* ===== IMMAGINI ===== */
      #nc-root [class*="ImageControl"] img,
      #nc-root img[src^="blob:"],
      #nc-root img[src^="data:image/"],
      #nc-root img[src*="images/uploads/"] {
        max-width:110px!important; max-height:88px!important;
        width:auto!important; height:auto!important;
        border-radius:6px!important; border:1px solid #E5E7EB!important;
        object-fit:cover!important; display:block!important;
      }

      /* ===== NAV PANNELLO SINISTRO (fisso) ===== */
      #we-qnav {
        position: fixed;
        z-index: 999;
        background: #FDFAF6;
        border: 1px solid #DDD4CC;
        border-radius: 10px;
        padding: 10px 8px 14px;
        box-shadow: 0 4px 18px rgba(0,0,0,.13);
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 148px;
        max-width: 175px;
        max-height: calc(100vh - 90px);
        overflow-y: auto;
      }
      #we-qnav-title {
        font-size:.66rem; font-weight:700; letter-spacing:.08em;
        text-transform:uppercase; color:#7A6560;
        padding:0 4px 7px; border-bottom:1px solid #DDD4CC; margin-bottom:3px;
        display:flex; align-items:center; gap:5px;
      }
      #we-qnav button {
        display:block; width:100%; text-align:left;
        padding:5px 10px; border-radius:7px;
        font-size:.77rem; font-weight:600; font-family:inherit;
        cursor:pointer; transition:all 140ms;
        border:1.5px solid transparent; line-height:1.4;
      }
      #we-qnav button:hover { filter:brightness(.93); }

      /* Scrollbar nav */
      #we-qnav::-webkit-scrollbar { width:4px; }
      #we-qnav::-webkit-scrollbar-thumb { background:#DDD4CC; border-radius:99px; }
    `;
  }

  /* ----------------------------------------------------------
     INJECT CSS — sempre alla fine di <head> per vincere la cascata
  ---------------------------------------------------------- */
  function injectCSS() {
    let s = document.getElementById('we-dyn-css');
    if (!s) {
      s = document.createElement('style');
      s.id = 'we-dyn-css';
    }
    s.textContent = buildCSS();
    document.head.appendChild(s); // .appendChild su nodo già in DOM lo SPOSTA alla fine
  }

  /* Mantieni il nostro <style> sempre ultimo (batte styled-components) */
  new MutationObserver(() => {
    const s = document.getElementById('we-dyn-css');
    if (s && s !== document.head.lastElementChild) document.head.appendChild(s);
  }).observe(document.head, { childList: true });

  /* ----------------------------------------------------------
     UTILITÀ DOM
  ---------------------------------------------------------- */
  function hasC(el, ...parts) {
    return !!(el && el.className && typeof el.className === 'string' &&
              parts.some(p => el.className.includes(p)));
  }
  function isLI(el) { return hasC(el, 'ListItem', 'StyledListItem'); }

  function getTopBar(el) {
    return [...el.children].find(c => hasC(c, 'TopBar', 'StyledListItemTopBar'));
  }
  function getBody(el) {
    const bar = getTopBar(el);
    return [...el.children].find(c => c !== bar);
  }

  function countAncestors(el) {
    let n = 0, cur = el.parentElement;
    while (cur && cur !== document.body) { if (isLI(cur)) n++; cur = cur.parentElement; }
    return n;
  }
  function sibPos(el) {
    let n = 0, s = el.previousElementSibling;
    while (s) { if (isLI(s)) n++; s = s.previousElementSibling; }
    return n;
  }

  function classify(el) {
    const d = countAncestors(el);
    const hasImg = !!el.querySelector(
      '[class*="ImageControl"],[class*="FileControl"],[class*="ImagePreview"]'
    );
    const hasSub = !!el.querySelector('[class*="ListControl"]');
    if (d === 0) return 'cat';
    if (hasImg) return 'photo';
    if (d === 1 && hasSub) return 'proj';
    return 'tag';
  }

  /* ----------------------------------------------------------
     CLASSIFICAZIONE E MARCATURA
  ---------------------------------------------------------- */
  function markAll() {
    document.querySelectorAll(
      '[class*="ListItem"]:not([data-we-ok]),[class*="StyledListItem"]:not([data-we-ok])'
    ).forEach(el => {
      el.dataset.weOk = '1';
      const type = classify(el);
      const pos  = sibPos(el);

      if (type === 'cat') {
        el.dataset.weCat = String(pos % CAT.length);

      } else if (type === 'proj') {
        el.dataset.weProj = String(pos % PROJ.length);

      } else if (type === 'photo') {
        el.dataset.wePhoto = '1';

      } else if (type === 'tag') {
        el.dataset.weTag = '1';

        /* Aggiungi pulsante × custom (elemento NON React, sicuro) */
        if (!el.querySelector('.we-tx')) {
          const bar = getTopBar(el);
          const origDel = bar
            ? (bar.querySelector('button:last-child,[class*="TopBarButton"]:last-child'))
            : null;
          const btn = document.createElement('button');
          btn.className = 'we-tx';
          btn.type = 'button';
          btn.textContent = '✕';
          btn.title = 'Rimuovi';
          if (origDel) {
            btn.addEventListener('click', e => { e.stopPropagation(); origDel.click(); });
          }
          el.appendChild(btn);
        }

        /* Marca il corpo del tag (per forzare visibilità) */
        const body = getBody(el);
        if (body) body.dataset.weTagBody = '1';

        /* Marca il container padre (per flex-wrap) */
        const parent = el.parentElement;
        if (parent && !parent.dataset.weTagbox) parent.dataset.weTagbox = '1';
      }
    });
  }

  /* ----------------------------------------------------------
     TOPBAR — click sull'intera barra apre/chiude
  ---------------------------------------------------------- */
  function setupBars() {
    document.querySelectorAll(
      '[class*="TopBar"]:not([data-we-cb]),[class*="StyledListItemTopBar"]:not([data-we-cb])'
    ).forEach(bar => {
      bar.dataset.weCb = '1';
      bar.addEventListener('click', e => {
        if (e.target.closest('button, a, input, select, textarea, [role="button"]')) return;
        const btn = bar.querySelector(
          'button:first-child,[class*="TopBarButton"]:first-child'
        );
        if (btn) btn.click();
      });
    });
  }

  /* ----------------------------------------------------------
     TAG — mantieni contenuto visibile (combatte collapse di React)
  ---------------------------------------------------------- */
  function ensureTagsVisible() {
    document.querySelectorAll('[data-we-tag-body],[data-we-tag] > div').forEach(el => {
      if (el.style && el.style.display === 'none') {
        el.style.display = 'flex';
      }
    });
  }

  /* ----------------------------------------------------------
     PANNELLO NAV SINISTRO
  ---------------------------------------------------------- */
  function getItemName(el) {
    /* Legge il nome di una categoria/progetto in qualsiasi stato */
    // 1. Span di testo diretto nella TopBar (il summary di Decap)
    const bar = getTopBar(el);
    if (bar) {
      const spans = [...bar.children].filter(c =>
        c.tagName !== 'BUTTON' && !hasC(c, 'TopBarButton', 'DragIcon')
      );
      const txt = spans.map(s => s.textContent.trim()).join('').trim();
      if (txt) return txt;
    }
    // 2. NestedObjectLabel (nascosta via CSS ma leggibile da JS)
    const lbl = el.querySelector('[class*="NestedObjectLabel"]');
    if (lbl && lbl.textContent.trim()) return lbl.textContent.trim();
    // 3. Campo "nome" (secondo input di testo, che è il nome)
    const inputs = [...el.querySelectorAll('input[type="text"],input:not([type])')];
    if (inputs.length >= 2 && inputs[1].value) return inputs[1].value;
    if (inputs.length >= 1 && inputs[0].value) return inputs[0].value;
    return '';
  }

  function buildNav() {
    const cats = [...document.querySelectorAll('[data-we-cat]')];
    if (!cats.length) return;

    let nav = document.getElementById('we-qnav');
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'we-qnav';

      const title = document.createElement('div');
      title.id = 'we-qnav-title';
      title.innerHTML = '🧶 Categorie';
      nav.appendChild(title);

      document.body.appendChild(nav);
    }

    /* Aggiorna/crea i bottoni */
    cats.forEach((cat, idx) => {
      const ci = Number(cat.dataset.weCat || 0);
      const c  = CAT[ci] || CAT[0];
      const name = getItemName(cat) || `Categoria ${idx + 1}`;

      let btn = nav.querySelector(`[data-nv="${idx}"]`);
      if (!btn) {
        btn = document.createElement('button');
        btn.setAttribute('data-nv', String(idx));
        btn.addEventListener('click', () => {
          cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        nav.appendChild(btn);
      }
      btn.textContent = name;
      btn.style.cssText = `background:${c.bar}; color:${c.tx}; border-color:${c.bd};`;
    });

    /* Rimuovi bottoni di categorie cancellate */
    nav.querySelectorAll('button[data-nv]').forEach(btn => {
      const idx = Number(btn.getAttribute('data-nv'));
      if (idx >= cats.length) btn.remove();
    });

    positionNav();
  }

  function positionNav() {
    const nav = document.getElementById('we-qnav');
    if (!nav) return;

    const header  = document.querySelector('[class*="AppHeader"]');
    const headerH = header ? header.getBoundingClientRect().bottom : 54;

    const sidebar  = document.querySelector('[class*="Sidebar"]');
    const sidebarR = sidebar ? sidebar.getBoundingClientRect().right : 0;

    /* Posizionamento: dopo la sidebar di Decap, sotto l'header */
    nav.style.top  = (headerH + 10) + 'px';
    nav.style.left = (sidebarR > 0 ? sidebarR + 10 : 220) + 'px';
  }

  /* ----------------------------------------------------------
     LOOP PRINCIPALE
  ---------------------------------------------------------- */
  let busy = false;
  function runAll() {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => {
      busy = false;
      injectCSS();
      markAll();
      setupBars();
      ensureTagsVisible();
      buildNav();
    });
  }

  /* Osserva mutazioni del DOM (Decap aggiunge elementi dinamicamente) */
  new MutationObserver(runAll).observe(document.body, { childList: true, subtree: true });

  /* Run multipli per catturare il render progressivo */
  [0, 350, 800, 1500, 3000].forEach(ms => setTimeout(runAll, ms));

  window.addEventListener('resize', positionNav);

})();
