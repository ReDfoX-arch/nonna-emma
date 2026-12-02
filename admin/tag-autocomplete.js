"use strict";

const normalizzaEtichetta = (valore) => {
    if (typeof valore !== "string") return "";
    const testo = valore.trim().replace(/\s+/g, " ");
    return testo
        ? testo.charAt(0).toLocaleUpperCase("it") + testo.slice(1).toLocaleLowerCase("it")
        : "";
};

const inizializzaSuggerimentiTag = async () => {
    try {
        const risposta = await fetch("../content/catalogo.json", { cache: "no-cache" });
        if (risposta.ok) {
            const catalogo = await risposta.json();
            const tag = new Set(
                (Array.isArray(catalogo.suggerimenti_tag) ? catalogo.suggerimenti_tag : [])
                    .map(normalizzaEtichetta)
                    .filter(Boolean)
            );

            let elenco = document.getElementById("suggerimenti-tag-catalogo");
            if (!elenco) {
                elenco = document.createElement("datalist");
                elenco.id = "suggerimenti-tag-catalogo";
                document.body.append(elenco);
            }
            elenco.innerHTML = "";
            tag.forEach((voce) => {
                const opzione = document.createElement("option");
                opzione.value = voce;
                elenco.append(opzione);
            });

            const collegaSuggerimenti = () => {
                document.querySelectorAll("label").forEach((etichetta) => {
                    const testoEtichetta = etichetta.textContent
                        .trim()
                        .replace(/\s+/g, " ")
                        .replace(/\s*\*$/, "");
                    if (
                        testoEtichetta !== "Parola chiave" &&
                        testoEtichetta !== "Tag generale" &&
                        testoEtichetta !== "Tag foto"
                    ) {
                        return;
                    }

                    const input = etichetta.control || etichetta.parentElement.querySelector('input[type="text"]');
                    if (!input || input.dataset.tagAutocomplete === "true") return;
                    input.dataset.tagAutocomplete = "true";
                    input.placeholder = "Es. Baby, Ricamo...";
                    input.setAttribute("list", elenco.id);
                    input.setAttribute("autocomplete", "off");
                    input.addEventListener("input", () => {
                        const testo = normalizzaEtichetta(input.value);
                        if (testo && !tag.has(testo)) {
                            tag.add(testo);
                            const opzione = document.createElement("option");
                            opzione.value = testo;
                            elenco.append(opzione);
                        }
                    });
                });
            };

            new MutationObserver(collegaSuggerimenti).observe(document.body, {
                childList: true,
                subtree: true,
            });
            collegaSuggerimenti();
        }
    } catch (e) {
        console.warn("Impossibile caricare suggerimenti tag:", e);
    }
};

/* Click su qualsiasi punto della TopBar per aprire/chiudere la tendina */
const attivaClickSuBarra = () => {
    document.addEventListener("click", (evento) => {
        // Se il click è su un input, textarea, select o un bottone specifico (es. delete o drag), non interferire
        const target = evento.target;
        if (!target) return;

        // Se clicca direttamente su un pulsante di cancellazione (X rossa) o su un campo input, lascia gestire normalmente
        if (
            target.closest('input, textarea, select, a') ||
            target.closest('button[class*="TopBarButton"]:last-child')
        ) {
            return;
        }

        // Se ha cliccato sulla TopBar o sull'etichetta del riassunto (NestedObjectLabel)
        const topBar = target.closest('[class*="TopBar"], [class*="StyledListItemTopBar"]');
        if (topBar) {
            const toggleButton = topBar.querySelector('button[class*="TopBarButton"]:first-child');
            if (toggleButton && !toggleButton.contains(target)) {
                toggleButton.click();
            }
            return;
        }

        const nestedLabel = target.closest('[class*="NestedObjectLabel"]');
        if (nestedLabel) {
            const listItem = nestedLabel.closest('[class*="ListItem"], [class*="StyledListItem"]');
            const toggleButton = listItem && listItem.querySelector(':scope > [class*="TopBar"] button[class*="TopBarButton"]:first-child, :scope > [class*="StyledListItemTopBar"] button[class*="TopBarButton"]:first-child');
            if (toggleButton) {
                toggleButton.click();
            }
        }
    });
};

inizializzaSuggerimentiTag();
attivaClickSuBarra();

/* Classifica i livelli di Decap CMS senza toccare il DOM React */
const classificaLivelli = () => {
    const items = document.querySelectorAll('#nc-root [class*="ListItem"], #nc-root [class*="StyledListItem"]');
    items.forEach((el) => {
        // Conta quanti antenati ListItem ha
        let depth = 0;
        let cur = el.parentElement;
        while (cur && cur.id !== "nc-root") {
            if (cur.className && typeof cur.className === "string" && (cur.className.includes("ListItem") || cur.className.includes("StyledListItem"))) {
                depth++;
            }
            cur = cur.parentElement;
        }

        // Calcola indice tra fratelli ListItem
        let idx = 0;
        let sib = el.previousElementSibling;
        while (sib) {
            if (sib.className && typeof sib.className === "string" && (sib.className.includes("ListItem") || sib.className.includes("StyledListItem"))) {
                idx++;
            }
            sib = sib.previousElementSibling;
        }

        const hasImg = !!el.querySelector('[class*="ImageControl"], [class*="FileControl"], [class*="ImagePreview"]');
        const hasSubList = !!el.querySelector('[class*="ListControl"]');

        let level = "tag";
        if (depth === 0) level = "cat";
        else if (hasImg) level = "photo";
        else if (depth === 1 && hasSubList) level = "proj";

        el.dataset.weLevel = level;
        el.dataset.weIdx = String(idx % 6);
        el.dataset.weParity = idx % 2 === 0 ? "even" : "odd";
    });
};

/* Menu laterale collassabile per navigare tra le categorie (sparisce fuori dal catalogo) */
const inizializzaMenuCategorie = () => {
    const aggiornaMenu = () => {
        classificaLivelli();
        const categorie = [...document.querySelectorAll('#nc-root [data-we-level="cat"]')];

        let menu = document.getElementById("we-cat-menu");

        // Se non siamo nella pagina del catalogo con categorie, nascondi/rimuovi il menu
        if (!categorie.length) {
            if (menu) menu.style.display = "none";
            return;
        }

        if (!menu) {
            menu = document.createElement("div");
            menu.id = "we-cat-menu";

            const header = document.createElement("div");
            header.id = "we-cat-menu-header";
            header.innerHTML = '<span>☰ Categorie</span><span id="we-cat-menu-arrow">✕</span>';
            header.addEventListener("click", () => {
                menu.classList.toggle("is-collapsed");
                const arrow = document.getElementById("we-cat-menu-arrow");
                if (arrow) arrow.textContent = menu.classList.contains("is-collapsed") ? "☰" : "✕";
                if (menu.classList.contains("is-collapsed")) {
                    header.querySelector("span").textContent = "Categorie";
                } else {
                    header.querySelector("span").textContent = "☰ Categorie";
                }
            });

            const list = document.createElement("div");
            list.id = "we-cat-menu-list";

            menu.append(header, list);
            document.body.append(menu);
        }

        menu.style.display = "block";
        const list = document.getElementById("we-cat-menu-list");
        if (!list) return;

        list.innerHTML = "";
        categorie.forEach((cat, idx) => {
            const labelEl = cat.querySelector('[class*="NestedObjectLabel"]');
            const nomeInput = cat.querySelectorAll('input[type="text"], input:not([type])')[1];
            const nome = (labelEl && labelEl.textContent.trim())
                || (nomeInput && nomeInput.value.trim())
                || `Categoria ${idx + 1}`;

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "we-cat-nav-btn";
            btn.dataset.catIdx = String(idx % 6);
            btn.textContent = nome;
            btn.title = nome;

            btn.addEventListener("click", () => {
                cat.scrollIntoView({ behavior: "smooth", block: "start" });
                // Se la categoria è chiusa (ha NestedObjectLabel), aprila automaticamente
                if (cat.querySelector('[class*="NestedObjectLabel"]')) {
                    const toggleBtn = cat.querySelector(':scope > [class*="TopBar"] button[class*="TopBarButton"]:first-child, :scope > [class*="StyledListItemTopBar"] button[class*="TopBarButton"]:first-child');
                    if (toggleBtn) toggleBtn.click();
                }
            });

            list.append(btn);
        });
    };

    let timer = null;
    const pianifica = () => {
        clearTimeout(timer);
        timer = setTimeout(aggiornaMenu, 200);
    };

    new MutationObserver(pianifica).observe(document.body, {
        childList: true,
        subtree: true,
    });
    setTimeout(aggiornaMenu, 600);
};

inizializzaMenuCategorie();
