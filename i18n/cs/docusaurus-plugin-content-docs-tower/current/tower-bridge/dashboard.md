---
slug: dashboard
title: Nástěnka
title_meta: "Nástěnka (TOWER Bridge)"
description: Co ukazuje nástěnka aplikace TOWER Bridge, jak číst a přibližovat její grafy a co říká karta modulu Bridge Module.
---

# Nástěnka {#dashboard}

Nástěnka je první stránka aplikace TOWER Bridge. Ukazuje poslední hodnotu každé veličiny s grafem a kartu pro každý modul, který lze ovládat.

<img className="app-screenshot" src="/img/tower-bridge/cs/dashboard.webp" alt="Nástěnka aplikace TOWER Bridge s ovládáním relé a grafy teploty a vlhkosti z modulu Climate Module a tagu Humidity Tag" width="1200" height="780" />

## Co nástěnka ukazuje {#what-the-dashboard-shows}

- panel pro každou měřenou veličinu, například teplotu, vlhkost nebo osvětlení, s poslední hodnotou a grafem;
- kartu pro každý připojený modul, který lze ovládat: Relay Module, GPS Module, NFC Tag, LCD Module a Sensor Module (viz [**Ovládání modulů**](module-controls.md));
- kartu **TOWER Bridge Module**, vždy jako poslední.

Panel nebo kartu má jen to, co je právě připojené. Hodnoty modulu, který jste odpojili, zůstávají na stránce [**Data**](data-export.md).

**Poslední aktualizace** nahoře říká, kdy proběhlo poslední měření. Vedle ní **Interval** určuje, jak často se senzory měří: 5 s, 10 s, 20 s, 1 min nebo 3 min. Výchozí hodnota je 20 s.

**Sbalit** dole v postranním panelu sbalí panel na ikony. Šipka na stejném místě ho zase rozbalí.

## Grafy {#charts}

Časové období vyberte nad grafy, od 1 hodiny do 365 dní. Všechny grafy na stránce se posouvají společně.

Každý panel má tyto ovládací prvky:

| Prvek | Co dělá |
|---|---|
| Barevná tečka | Vybírá barvu čáry (**Barva čáry**). |
| Ikona ⓘ | Ukazuje **Zdroj dat**: modul, kanál I²C, adresu a senzor, ze kterého hodnoty pocházejí. |
| **Obnovit zobrazení** | Vrátí zvolené časové období. |
| **Maximalizovat** | Zvětší graf. Dalším stisknutím nebo klávesou <kbd>Esc</kbd> ho vrátíte. |
| Tečkovaný úchyt | Přetáhne panel na nové místo. Pořadí se zapamatuje. |
| Min, průměr, max | Nejnižší, průměrná a nejvyšší hodnota zobrazeného úseku. Kliknutím zobrazíte nebo skryjete jejich čáru v grafu. |

Když na graf najedete, uvidíte přesnou hodnotu a čas. Pohyb v grafu:

| Akce | Jak na to |
|---|---|
| Posun | Táhněte graf doleva nebo doprava. |
| Přiblížení | <kbd>Ctrl</kbd> + kolečko (na macOS <kbd>⌘</kbd> + kolečko), nebo gesto na touchpadu. |
| Přiblížení úseku | <kbd>Shift</kbd> + tažení. |
| Návrat na časové období | **Obnovit zobrazení**. |

Červený okraj nahoře na panelu znamená, že hodnota je mimo limity [**upozornění**](alerts.md). V grafu je oblast za limitem podbarvená světle červeně.

## Dva zdroje v jednom panelu {#two-sources-in-one-panel}

Když se stejná veličina měří na obou kanálech I²C, například teplotu měří Climate Module na kanálu 0 a Humidity Tag na kanálu 1, ukazuje jeden panel obě hodnoty. Každý kanál má vlastní čáru a pod grafem vlastní řádek s min, průměrem a max.

<img className="app-screenshot" src="/img/tower-bridge/cs/chart.webp" alt="Panel teploty se dvěma čarami, jednou z modulu Climate Module a jednou z tagu Humidity Tag, a s řádkem minima, průměru a maxima pro každou" width="463" height="329" loading="lazy" />

- Barevná tečka na začátku řádku vybírá barvu jeho čáry.
- Záhlaví sloupců zapínají a vypínají čáry min, průměru a max.
- Kliknutím na název řádku, například *Humidity Tag*, jeho čáru skryjete. Řádek zešedne a další kliknutí čáru vrátí. Jedna čára zůstává vždy.

Vlastní čáru má také každý z více senzorů jedné veličiny na stejném kanálu, například Humidity Tag vedle modulu Climate Module. Taková čára má barvu, kterou nepoužívá žádný kanál. Skrytá čára takového senzoru se vrátí po zavření okna.

Tlačítko modulu LCD Module může přidat do grafů značku: tenkou svislou čáru v okamžiku stisku, ve všech grafech nástěnky (viz [**Ovládání modulů**](module-controls.md)).

## Karta Bridge Module {#bridge-module-card}

Karta **TOWER Bridge Module** vypisuje moduly nalezené na jednotlivých kanálech I²C, včetně modulu Relay Module. Které moduly patří na který kanál, vysvětluje stránka [**Zapojení a kanály I²C**](wiring.md).

- **Identifikovat** rozbliká LED na modulu Bridge Module.
- **Hledat znovu** znovu vyhledá moduly. Aplikace je hledá i sama, každou minutu.

Když je připojeno víc modulů Bridge Module, karta na to upozorní. Aplikace čte jen jeden z nich, ten, jehož LED blikne po **Identifikovat**. Ostatní odpojte, jinak se mohou smíchat hodnoty z různých sestav.
