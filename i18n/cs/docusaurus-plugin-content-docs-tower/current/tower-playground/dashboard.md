---
slug: dashboard
title: Přehled a historie
title_meta: "Přehled a historie (TOWER Playground)"
description: Jak číst karty a grafy aplikace TOWER Playground, pohybovat se v historii a přibližovat ji, porovnat uzly a exportovat hodnoty do CSV.
---

# Přehled a historie {#dashboard-and-history}

**Přehled** ukazuje, co který uzel měří právě teď. **Historie** ukazuje, jak se hodnoty vyvíjely, a porovnává uzly.

## Přehled {#dashboard}

Každý spárovaný uzel má kartu s aktuálními hodnotami, malým grafem a ovládáním, které nabízí, například se spínačem relé. Karta se objeví sama, nic se nenastavuje. Pod kartami je, co se stalo naposledy: stisknutá tlačítka, pohyb, deska, kterou někdo otočil.

<img className="app-screenshot" src="/img/tower-playground/cs/dashboard.webp" alt="Přehled s kartami pěti uzlů" width="1200" height="908" />

- Nahoře vyberte časové období grafů, od 1 hodiny.
- Kliknutím na hodnotu na kartě zobrazíte její graf.
- Kliknutím na jméno otevřete [**stránku uzlu**](nodes.md#the-page-of-a-node).
- **Uspořádat** změní pořadí karet a schová ty, které nepotřebujete.

## Historie {#history}

Aplikace ukládá každou hodnotu a událost, kterou uzly ohlásí. Nahoře vyberte čas a uzly; každá veličina má jeden graf s čárou pro každý uzel.

<img className="app-screenshot" src="/img/tower-playground/cs/history.webp" alt="Stránka Historie s teplotami pěti uzlů v jednom grafu" width="1200" height="918" loading="lazy" />

- **Signál**, poslední graf, ukazuje, jak silně brána každý uzel slyšela. Podívejte se na něj, když má čára mezery.
- Záložka **Události** vypisuje, co se stalo, den po dni.
- **Export** uloží to, co je vidět, nebo všechno, jako soubor CSV pro tabulkový procesor.

Historie zůstává ve vašem počítači. **Nastavení → Uchovávat historii** určuje, jak dlouho, a **Smazat historii** ji smaže.

## Práce s grafem {#work-with-a-chart}

Všechny grafy na stránce ukazují stejný čas a posouvají se společně. Když na graf najedete, přečtete si přesné hodnoty v daném okamžiku.

| Akce | Myš nebo touchpad | Klávesnice |
|---|---|---|
| Posun v čase | Táhněte graf | <kbd>Shift</kbd> + šipka |
| Přiblížení | <kbd>Ctrl</kbd> + kolečko (na macOS <kbd>⌘</kbd> + kolečko), nebo gesto dvou prstů | <kbd>+</kbd> a <kbd>-</kbd> |
| Výběr části | <kbd>Shift</kbd> + tažení | |
| Čtení hodnot | Najeďte na graf | Šipky |
| Návrat na současnost | **Teď** | <kbd>0</kbd> |
| Zvětšení grafu | Šipky u grafu; <kbd>Esc</kbd> ho zavře | |

Kliknutím na **min**, **průměr** nebo **max** se hodnota nakreslí v grafu jako čára.
