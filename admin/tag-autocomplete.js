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
