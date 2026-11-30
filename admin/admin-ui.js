"use strict";
/* ============================================================
   Nonna Emma — Admin UI Engine v1
   Approccio: JS classifica gli elementi → inietta <style> dopo
   il render di Decap CMS → gli stili vincono la cascata.
   ============================================================ */
(function NE_UI() {

  /* ----------------------------------------------------------
     0.  PALETTE
  ---------------------------------------------------------- */
  const CAT_PAL = [
    { bg:"#FFF8F5", bd:"#D4895E", hBg:"#F5E6DC", hTx:"#7C3A1E", navBg:"#F5E6DC", navTx:"#7C3A1E" },
    { bg:"#F5FBF5", bd:"#72A873", hBg:"#DDEEDD", hTx:"#2B5A2D", navBg:"#DDEEDD", navTx:"#2B5A2D" },
    { bg:"#F4F7FD", bd:"#6B92CB", hBg:"#D8E5F5", hTx:"#1E3F7A", navBg:"#D8E5F5", navTx:"#1E3F7A" },
    { bg:"#FAF5FF", bd:"#9B7CC8", hBg:"#EAD9F7", hTx:"#4A2378", navBg:"#EAD9F7", navTx:"#4A2378" },
    { bg:"#FDFBF0", bd:"#C2A43A", hBg:"#F3EABD", hTx:"#6B5000", navBg:"#F3EABD", navTx:"#6B5000" },
    { bg:"#FFF5F7", bd:"#D47B9A", hBg:"#F5D8E2", hTx:"#7A1C3A", navBg:"#F5D8E2", navTx:"#7A1C3A" },
  ];

  const PROJ_PAL = [
    { bg:"#F4FFF4", bd:"#7BC97B", hBg:"rgba(123,201,123,0.18)", hTx:"#1E5A1E" },
    { bg:"#F4F8FF", bd:"#7A9FCC", hBg:"rgba(122,159,204,0.18)", hTx:"#163575" },
    { bg:"#FFFCF0", bd:"#C8AA3A", hBg:"rgba(200,170,58,0.18)",  hTx:"#5A4A00" },
    { bg:"#FFF5FA", bd:"#C8809A", hBg:"rgba(200,128,154,0.18)", hTx:"#6A1540" },
  ];

  /* ----------------------------------------------------------
     1.  STILI INIETTATI (eseguiti dopo Decap → cascata vinta)
  ---------------------------------------------------------- */
  function buildCSS() {
    const c = CAT_PAL;
    const p = PROJ_PAL;

    /* Genera regole per le categorie */
    let catCSS = '';
    for (let i = 0; i < c.length; i++) {
      catCSS += `
        [data-we-cat="${i}"] {
          background:${c[i].bg}!important;
          border:2px solid ${c[i].bd}!important;
        }
        [data-we-cat="${i}"] > .we-topbar {
          background:${c[i].hBg}!important;
          border-bottom:2px solid ${c[i].bd}!important;
          color:${c[i].hTx}!important;
        }
        [data-we-cat="${i}"] [class*="NestedObjectLabel"] {
          color:${c[i].hTx}!important;
          font-weight:700!important;
        }
        #we-qnav [data-nav-cat="${i}"] {
          background:${c[i].navBg};
          color:${c[i].navTx};
          border-color:${c[i].bd};
        }
        #we-qnav [data-nav-cat="${i}"]:hover {
          background:${c[i].bd};
          color:#fff;
        }
      `;
    }

    /* Genera regole per i progetti */
    let projCSS = '';
    for (let i = 0; i < p.length; i++) {
      projCSS += `
        [data-we-proj="${i}"] {
          background:${p[i].bg}!important;
          border:1.5px solid ${p[i].bd}!important;
        }
        [data-we-proj="${i}"] > .we-topbar {
          background:${p[i].hBg}!important;
          border-bottom:1.5px solid ${p[i].bd}!important;
          color:${p[i].hTx}!important;
        }
        [data-we-proj="${i}"] [class*="NestedObjectLabel"] {
          color:${p[i].hTx}!important;
        }
      `;
    }

    return `
      /* ---- QUICK NAV ---- */
      #we-qnav {
        position: sticky;
        top: 0;
        z-index: 999;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
        padding: 10px 14px;
        background: #fff;
        border: 1px solid #DDD4CC;
        border-radius: 10px;
        margin-bottom: 20px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.08);
      }
      #we-qnav::before {
        content: "🧭";
        font-size: 0.85rem;
        margin-right: 2px;
        flex-shrink: 0;
      }
      #we-qnav button {
        padding: 4px 12px;
        border-radius: 20px;
        border: 1.5px solid;
        font-size: 0.78rem;
        font-weight: 700;
        font-family: inherit;
        cursor: pointer;
        transition: all 140ms;
        line-height: 1.4;
      }

      /* ---- CATEGORIA ---- */
      [data-we-cat] {
        border-radius: 14px !important;
        margin-bottom: 18px !important;
        overflow: hidden !important;
        box-shadow: 0 4px 18px rgba(0,0,0,0.09) !important;
        transition: box-shadow 200ms !important;
      }
      [data-we-cat]:hover { box-shadow: 0 6px 24px rgba(0,0,0,0.13) !important; }

      ${catCSS}

      /* ---- PROGETTO ---- */
      [data-we-proj] {
        border-radius: 10px !important;
        margin: 8px 0 !important;
        overflow: hidden !important;
        box-shadow: 0 1px 6px rgba(0,0,0,0.06) !important;
      }

      ${projCSS}

      /* ---- BARRA SUPERIORE (TopBar) ---- */
      .we-topbar {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        padding: 7px 12px !important;
        min-height: 42px !important;
        cursor: pointer !important;
        font-weight: 700 !important;
        font-size: 0.9rem !important;
        user-select: none !important;
      }
      .we-topbar .we-label {
        flex: 1 !important;
        min-width: 0 !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        white-space: nowrap !important;
      }
      .we-topbar .we-toggle {
        width: 26px !important;
        height: 26px !important;
        border-radius: 6px !important;
        border: 1.5px solid rgba(0,0,0,0.15) !important;
        background: rgba(255,255,255,0.75) !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 11px !important;
        cursor: pointer !important;
        flex-shrink: 0 !important;
        transition: all 130ms !important;
        color: inherit !important;
      }
      .we-topbar:hover .we-toggle {
        background: rgba(255,255,255,0.95) !important;
        box-shadow: 0 1px 4px rgba(0,0,0,0.12) !important;
      }
      .we-topbar .we-del {
        width: 26px !important;
        height: 26px !important;
        border-radius: 6px !important;
        border: 1.5px solid #F5B7B1 !important;
        background: #FDEDEC !important;
        color: #C0392B !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 13px !important;
        cursor: pointer !important;
        flex-shrink: 0 !important;
        transition: all 130ms !important;
      }
      .we-topbar .we-del:hover {
        background: #C0392B !important;
        color: #fff !important;
        border-color: #C0392B !important;
      }

      /* ---- FOTO — layout orizzontale ---- */
      [data-we-photo] {
        background: #FFFFFF !important;
        border: 1px solid #E5E7EB !important;
        border-radius: 8px !important;
        margin: 4px 0 !important;
        overflow: hidden !important;
      }
      [data-we-photo] > .we-topbar {
        background: #F7F5F2 !important;
        border-bottom: 1px solid #E5E7EB !important;
        min-height: 32px !important;
        font-size: 0.75rem !important;
        color: #7A6560 !important;
        font-weight: 600 !important;
        padding: 4px 10px !important;
      }
      /* il contenuto foto: flex orizzontale (image | tags) */
      .we-photo-body {
        display: flex !important;
        flex-direction: row !important;
        align-items: flex-start !important;
        gap: 10px !important;
        padding: 8px 10px !important;
        flex-wrap: nowrap !important;
      }
      .we-photo-img {
        flex: 0 0 100px !important;
        max-width: 100px !important;
      }
      .we-photo-img img {
        max-width: 100px !important;
        max-height: 80px !important;
        border-radius: 6px !important;
        border: 1px solid #E5E7EB !important;
        object-fit: cover !important;
        display: block !important;
      }
      .we-photo-tags {
        flex: 1 !important;
        min-width: 0 !important;
      }
      .we-photo-tags-label {
        font-size: 0.72rem !important;
        font-weight: 700 !important;
        letter-spacing: .05em !important;
        text-transform: uppercase !important;
        color: #7A6560 !important;
        margin-bottom: 5px !important;
        display: block !important;
      }
      .we-tags-row {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: wrap !important;
        gap: 5px !important;
        align-items: center !important;
      }

      /* ---- TAG PILLOLA ---- */
      [data-we-tag] {
        display: inline-flex !important;
        align-items: center !important;
        background: #EFF6FF !important;
        border: 1.5px solid #BFDBFE !important;
        border-radius: 20px !important;
        padding: 2px 4px 2px 10px !important;
        gap: 3px !important;
        max-width: 180px !important;
        min-width: 60px !important;
        flex-shrink: 0 !important;
        margin: 0 !important;
        box-shadow: none !important;
        overflow: visible !important;
      }
      [data-we-tag] input {
        border: none !important;
        background: transparent !important;
        padding: 2px 2px !important;
        font-size: 0.8rem !important;
        font-weight: 600 !important;
        color: #1E40AF !important;
        width: auto !important;
        min-width: 50px !important;
        max-width: 110px !important;
        box-shadow: none !important;
        outline: none !important;
      }
      [data-we-tag] label { display: none !important; }
      [data-we-tag] .we-tag-del {
        width: 16px !important;
        height: 16px !important;
        min-width: 16px !important;
        border-radius: 50% !important;
        background: #FEE2E2 !important;
        border: 1px solid #FCA5A5 !important;
        color: #DC2626 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 10px !important;
        cursor: pointer !important;
        padding: 0 !important;
        flex-shrink: 0 !important;
        line-height: 1 !important;
        transition: all 120ms !important;
      }
      [data-we-tag] .we-tag-del:hover {
        background: #DC2626 !important;
        color: #fff !important;
      }

      /* ---- BOTTONE AGGIUNGI TAG (piccolo inline) ---- */
      .we-add-tag-btn {
        display: inline-flex !important;
        align-items: center !important;
        gap: 3px !important;
        padding: 3px 10px !important;
        border-radius: 20px !important;
        border: 1.5px solid #A34E36 !important;
        background: #FBF0EB !important;
        color: #A34E36 !important;
        font-size: 0.75rem !important;
        font-weight: 700 !important;
        font-family: inherit !important;
        cursor: pointer !important;
        transition: all 140ms !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      .we-add-tag-btn:hover {
        background: #A34E36 !important;
        color: #fff !important;
      }

      /* ---- NASCONDI elementi Decap originali nei tag ---- */
      [data-we-tag] > [class*="TopBar"],
      [data-we-tag] > [class*="StyledListItemTopBar"] {
        display: none !important;
      }
      /* Il content div del tag deve rimanere visibile */
      [data-we-tag] > div:not([class*="TopBar"]):not([class*="StyledListItemTopBar"]) {
        display: flex !important;
        align-items: center !important;
        padding: 0 !important;
        gap: 0 !important;
        visibility: visible !important;
        opacity: 1 !important;
        max-height: none !important;
        overflow: visible !important;
      }
      [data-we-tag] [class*="ObjectControl"],
      [data-we-tag] [class*="FieldWrapper"],
      [data-we-tag] [class*="StyledControl"] {
        padding: 0 !important;
        margin: 0 !important;
        display: flex !important;
        align-items: center !important;
      }

      /* ---- DRAG ICON — nascosta ---- */
      [class*="DragIconContainer"],
      [class*="TopBarButtonSpan"] {
        display: none !important;
      }

      /* ---- BOTTONE AGGIUNGI principale ---- */
      [class*="AddButton"],
      [class*="ListControl"] > div > button,
      [class*="ListControl"] > button {
        display: inline-flex !important;
        align-items: center !important;
        gap: 5px !important;
        border: 1.5px solid #A34E36 !important;
        background: #FBF0EB !important;
        color: #A34E36 !important;
        border-radius: 20px !important;
        padding: 5px 14px !important;
        font-size: 0.82rem !important;
        font-weight: 700 !important;
        font-family: inherit !important;
        cursor: pointer !important;
        margin: 8px 0 4px !important;
        transition: all 140ms !important;
        white-space: nowrap !important;
      }
      [class*="AddButton"]:hover,
      [class*="ListControl"] > div > button:hover,
      [class*="ListControl"] > button:hover {
        background: #A34E36 !important;
        color: #fff !important;
      }

      /* ---- INPUT campi normali ---- */
      #nc-root input:not([type="checkbox"]):not([type="radio"]):not([data-we-tag] input),
      #nc-root textarea,
      #nc-root select {
        border: 1.5px solid #DDD4CC !important;
        border-radius: 7px !important;
        padding: 7px 11px !important;
        font-size: 0.88rem !important;
        font-family: inherit !important;
        background: #fff !important;
        color: #1A130F !important;
        transition: border-color 150ms, box-shadow 150ms !important;
        width: 100% !important;
      }
      #nc-root input:focus,
      #nc-root textarea:focus,
      #nc-root select:focus {
        border-color: #A34E36 !important;
        outline: none !important;
        box-shadow: 0 0 0 3px rgba(163,78,54,0.15) !important;
      }

      /* ---- LABEL campi ---- */
      #nc-root label,
      #nc-root [class*="FieldLabel"] {
        font-weight: 700 !important;
        font-size: 0.78rem !important;
        letter-spacing: .06em !important;
        text-transform: uppercase !important;
        color: #1A130F !important;
        margin-bottom: 5px !important;
        display: block !important;
      }

      /* ---- HINT ---- */
      #nc-root [class*="FieldHint"] {
        font-size: 0.72rem !important;
        color: #7A6560 !important;
        margin-top: 3px !important;
        font-weight: 500 !important;
      }

      /* ---- SCROLL BAR sottile ---- */
      #nc-root ::-webkit-scrollbar { width:5px; height:5px; }
      #nc-root ::-webkit-scrollbar-track { background:transparent; }
      #nc-root ::-webkit-scrollbar-thumb { background:#DDD4CC; border-radius:99px; }
    `;
  }

  function injectCSS() {
    const id = 'we-injected-css';
    if (document.getElementById(id)) return;
    const s = document.createElement('style');
    s.id = id;
    s.textContent = buildCSS();
    document.head.appendChild(s);
  }

  /* ----------------------------------------------------------
     2.  UTILITÀ DOM
  ---------------------------------------------------------- */
  function hasClass(el, ...parts) {
    if (!el || !el.className || typeof el.className !== 'string') return false;
    return parts.every(p => el.className.includes(p));
  }

  function matchesListItem(el) {
    return hasClass(el, 'ListItem') || hasClass(el, 'StyledListItem');
  }

  function countListItemAncestors(el) {
    let n = 0, cur = el.parentElement;
    while (cur && cur !== document.body) {
      if (matchesListItem(cur)) n++;
      cur = cur.parentElement;
    }
    return n;
  }

  /* Trova il primo TopBar/StyledListItemTopBar figlio diretto */
  function findTopBar(el) {
    return [...el.children].find(c =>
      hasClass(c, 'TopBar') || hasClass(c, 'StyledListItemTopBar')
    );
  }

  /* Trova l'area contenuto (non TopBar) figlio diretto */
  function findContent(el) {
    return [...el.children].find(c =>
      !hasClass(c, 'TopBar') && !hasClass(c, 'StyledListItemTopBar')
    );
  }

  /* ----------------------------------------------------------
     3.  CLASSIFICAZIONE
  ---------------------------------------------------------- */
  function classifyItem(el) {
    const depth = countListItemAncestors(el);

    // Profondità 0 = categoria
    if (depth === 0) return 'category';

    // Controlla presenza di ImageControl → foto
    if (el.querySelector('[class*="ImageControl"],[class*="FileControl"],[class*="ImagePreview"]')) {
      return 'photo';
    }

    // Controlla se ha sotto-liste (ListControl figlio) → progetto
    const hasSubList = !!el.querySelector('[class*="ListControl"]');

    if (depth === 1) {
      return hasSubList ? 'project' : 'tag';
    }
    if (depth === 2) {
      return hasSubList ? 'photo' : 'tag'; // foto ha sub-lista di tag
    }
    // depth >= 3 → sempre tag
    return 'tag';
  }

  function getSiblingPos(el) {
    let n = 0;
    let s = el.previousElementSibling;
    while (s) { n++; s = s.previousElementSibling; }
    return n;
  }

  /* ----------------------------------------------------------
     4.  BARRA SUPERIORE CUSTOM (sostituisce Decap's TopBar)
  ---------------------------------------------------------- */
  function buildTopBar(item, label, isExpanded, type) {
    // Nasconde la TopBar originale di Decap
    const origBar = findTopBar(item);
    if (origBar) origBar.style.display = 'none';

    // Cerca pulsante delete nell'originale
    let origDeleteBtn = null;
    if (origBar) {
      const btns = origBar.querySelectorAll('button');
      origDeleteBtn = btns.length > 1 ? btns[btns.length - 1] : (btns.length === 1 ? btns[0] : null);
    }

    // Evita duplicati
    if (item.querySelector('.we-topbar')) return;

    const bar = document.createElement('div');
    bar.className = 'we-topbar';

    // Pulsante toggle (▶/▼)
    const toggle = document.createElement('button');
    toggle.className = 'we-toggle';
    toggle.innerHTML = isExpanded ? '▼' : '▶';
    toggle.title = isExpanded ? 'Chiudi' : 'Apri';
    bar.appendChild(toggle);

    // Label
    const lbl = document.createElement('span');
    lbl.className = 'we-label';
    lbl.textContent = label;
    bar.appendChild(lbl);

    // Pulsante delete
    if (origDeleteBtn) {
      const del = document.createElement('button');
      del.className = 'we-del';
      del.innerHTML = '✕';
      del.title = 'Elimina';
      del.addEventListener('click', e => {
        e.stopPropagation();
        origDeleteBtn.click();
      });
      bar.appendChild(del);
    }

    // Click sulla barra → toggle contenuto
    const content = findContent(item);
    bar.addEventListener('click', e => {
      if (e.target === del || e.target.closest('.we-del')) return;
      const open = content && content.style.display !== 'none';
      if (content) {
        content.style.display = open ? 'none' : '';
        toggle.innerHTML = open ? '▶' : '▼';
      }
      // Aggiorna quick nav
      scheduleNav();
    });

    // Insert barra custom come primo figlio
    item.insertBefore(bar, item.firstChild);
  }

  /* ----------------------------------------------------------
     5.  TRASFORMAZIONI
  ---------------------------------------------------------- */

  /* 5a. CATEGORIA */
  function processCategory(el, idx) {
    if (el.dataset.weProcessed) return;
    el.dataset.weProcessed = 'cat';
    el.dataset.weCat = String(idx % CAT_PAL.length);

    // Costruisci la label dal campo nome (o dal NestedObjectLabel)
    function getLabel() {
      const lbl = el.querySelector('[class*="NestedObjectLabel"]');
      if (lbl && lbl.textContent.trim()) return lbl.textContent.trim();
      // Prova dal secondo input (nome categoria)
      const inputs = el.querySelectorAll('input[type="text"],input:not([type])');
      if (inputs.length >= 2) return inputs[1].value || `Categoria ${idx + 1}`;
      if (inputs.length >= 1) return inputs[0].value || `Categoria ${idx + 1}`;
      return `Categoria ${idx + 1}`;
    }

    const isExpanded = !el.querySelector('[class*="NestedObjectLabel"]');
    buildTopBar(el, getLabel(), isExpanded, 'category');
  }

  /* 5b. PROGETTO */
  function processProject(el, idx) {
    if (el.dataset.weProcessed) return;
    el.dataset.weProcessed = 'proj';
    el.dataset.weProj = String(idx % PROJ_PAL.length);

    function getLabel() {
      const lbl = el.querySelector('[class*="NestedObjectLabel"]');
      if (lbl && lbl.textContent.trim()) return lbl.textContent.trim();
      const inputs = el.querySelectorAll('input[type="text"],input:not([type])');
      if (inputs.length >= 2) return inputs[1].value || `Progetto ${idx + 1}`;
      if (inputs.length >= 1) return inputs[0].value || `Progetto ${idx + 1}`;
      return `Progetto ${idx + 1}`;
    }

    const isExpanded = !el.querySelector('[class*="NestedObjectLabel"]');
    buildTopBar(el, getLabel(), isExpanded, 'project');
  }

  /* 5c. FOTO — layout compatto orizzontale */
  function processPhoto(el, idx) {
    if (el.dataset.weProcessed) return;
    el.dataset.weProcessed = 'photo';
    el.dataset.wePhoto = String(idx);

    // Sostituisci TopBar originale con una compatta
    const origBar = findTopBar(el);
    if (origBar) origBar.style.display = 'none';

    if (!el.querySelector('.we-topbar')) {
      const bar = document.createElement('div');
      bar.className = 'we-topbar';

      let origDeleteBtn = null;
      if (origBar) {
        const btns = origBar.querySelectorAll('button');
        origDeleteBtn = btns.length > 1 ? btns[btns.length - 1] : (btns.length === 1 ? btns[0] : null);
      }

      const lbl = document.createElement('span');
      lbl.className = 'we-label';
      lbl.textContent = `📷 Foto ${idx + 1}`;
      bar.appendChild(lbl);

      if (origDeleteBtn) {
        const del = document.createElement('button');
        del.className = 'we-del';
        del.innerHTML = '✕';
        del.title = 'Rimuovi foto';
        del.addEventListener('click', e => { e.stopPropagation(); origDeleteBtn.click(); });
        bar.appendChild(del);
      }

      el.insertBefore(bar, el.firstChild);
    }

    // Costruisci il body compatto (image | tags) se non già fatto
    const content = findContent(el);
    if (!content || content.dataset.wePhotoBody) return;
    content.dataset.wePhotoBody = 'true';

    // Trova i blocchi dentro ObjectControl
    const objCtrl = content.matches('[class*="ObjectControl"]') ? content :
                    content.querySelector('[class*="ObjectControl"]');
    if (!objCtrl) return;

    const imgCtrlWrapper = objCtrl.querySelector('[class*="ImageControl"],[class*="FileControl"]');
    const tagListCtrl = objCtrl.querySelector('[class*="ListControl"]');

    if (!imgCtrlWrapper) return;

    // Crea wrapper orizzontale
    const body = document.createElement('div');
    body.className = 'we-photo-body';

    // Colonna image
    const imgCol = document.createElement('div');
    imgCol.className = 'we-photo-img';
    imgCol.appendChild(imgCtrlWrapper);
    body.appendChild(imgCol);

    // Colonna tags
    const tagCol = document.createElement('div');
    tagCol.className = 'we-photo-tags';

    if (tagListCtrl) {
      const lbl = document.createElement('span');
      lbl.className = 'we-photo-tags-label';
      lbl.textContent = 'Parole chiave';
      tagCol.appendChild(lbl);

      // Wrapper flex per i tag
      const row = document.createElement('div');
      row.className = 'we-tags-row';
      row.dataset.weTagsRow = 'true';

      // Sposta i tag items (ListItem figli) nel row
      const tagItems = tagListCtrl.querySelectorAll(':scope > div > [class*="ListItem"],:scope > div > [class*="StyledListItem"],:scope > [class*="ListItem"],:scope > [class*="StyledListItem"]');
      tagItems.forEach(ti => row.appendChild(ti));

      // Sposta il bottone "Aggiungi" di Decap nel row
      const addBtn = tagListCtrl.querySelector('[class*="AddButton"],button');
      if (addBtn) {
        addBtn.classList.add('we-add-tag-btn');
        row.appendChild(addBtn);
      }

      tagCol.appendChild(row);
      tagCol.appendChild(tagListCtrl); // mantieni il ListControl per React (nascosto)
      tagListCtrl.style.display = 'none'; // nasconde il ListControl originale (tenuto per React)
    }

    body.appendChild(tagCol);

    // Sostituisci il contenuto
    objCtrl.innerHTML = '';
    objCtrl.style.padding = '0';
    objCtrl.appendChild(body);

    // Nascondi elementi vuoti rimasti
    const empties = content.querySelectorAll('[class*="FieldHint"]');
    empties.forEach(e => e.style.display = 'none');
  }

  /* 5d. TAG — trasforma in pill */
  function processTag(el) {
    if (el.dataset.weProcessed) return;
    el.dataset.weProcessed = 'tag';
    el.dataset.weTag = 'true';

    // Trova il pulsante delete nell'originale TopBar
    const origBar = findTopBar(el);
    let origDelBtn = null;
    if (origBar) {
      const btns = origBar.querySelectorAll('button');
      origDelBtn = btns.length > 1 ? btns[btns.length - 1] : (btns.length === 1 ? btns[0] : null);
    }

    // Crea × button custom
    if (!el.querySelector('.we-tag-del')) {
      const delBtn = document.createElement('button');
      delBtn.className = 'we-tag-del';
      delBtn.innerHTML = '✕';
      delBtn.title = 'Rimuovi tag';
      delBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (origDelBtn) origDelBtn.click();
      });
      el.appendChild(delBtn);
    }

    // Assicurati che il parent sia un flex-row
    const parent = el.parentElement;
    if (parent && !parent.dataset.weTagsRow) {
      parent.dataset.weTagsRow = 'true';
      parent.className = (parent.className || '') + ' we-tags-row';
    }
  }

  /* ----------------------------------------------------------
     6.  SCAN COMPLETO
  ---------------------------------------------------------- */
  function scan() {
    // ---- CATEGORIE (depth 0) ----
    document.querySelectorAll('[class*="ListItem"]:not([data-we-processed]),[class*="StyledListItem"]:not([data-we-processed])').forEach(el => {
      const type = classifyItem(el);
      const pos = getSiblingPos(el);

      if (type === 'category') processCategory(el, pos);
      else if (type === 'project') processProject(el, pos);
      else if (type === 'photo') processPhoto(el, pos);
      else if (type === 'tag') processTag(el);
    });

    buildNav();
  }

  /* ----------------------------------------------------------
     7.  QUICK NAV CATEGORIE
  ---------------------------------------------------------- */
  function buildNav() {
    const cats = [...document.querySelectorAll('[data-we-cat]')];
    if (cats.length === 0) return;

    let nav = document.getElementById('we-qnav');
    if (!nav) {
      nav = document.createElement('div');
      nav.id = 'we-qnav';
      const firstCat = cats[0];
      const container = firstCat.parentElement;
      if (container && container.parentElement) {
        container.parentElement.insertBefore(nav, container);
      } else return;
    }

    nav.innerHTML = '';
    cats.forEach(cat => {
      const bar = cat.querySelector('.we-topbar .we-label');
      const name = bar ? bar.textContent.trim() : `Cat. ${Number(cat.dataset.weCat) + 1}`;
      const idx = cat.dataset.weCat;

      const btn = document.createElement('button');
      btn.textContent = name;
      btn.setAttribute('data-nav-cat', idx);
      btn.addEventListener('click', () => {
        cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      nav.appendChild(btn);
    });
  }

  /* ----------------------------------------------------------
     8.  DEBOUNCE + OBSERVER
  ---------------------------------------------------------- */
  let timer = null;
  function scheduleNav() {
    clearTimeout(timer);
    timer = setTimeout(buildNav, 150);
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      scan();
    });
  }

  /* ----------------------------------------------------------
     9.  INIT
  ---------------------------------------------------------- */
  injectCSS();

  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: false,
    characterData: false,
  });

  // Run multipli per catturare il render progressivo di Decap CMS
  [300, 700, 1200, 2000, 3500].forEach(ms => setTimeout(scan, ms));

})();
