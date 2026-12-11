---
slug: settings
title: Nastavení
title_meta: "Nastavení (TOWER Bridge)"
description: Co mění jednotlivé části nastavení aplikace TOWER Bridge, od jazyka a jednotek po kanály I²C, historii a kontrolu aktualizací.
---

# Nastavení {#settings}

Stránka **Nastavení** v postranním panelu obsahuje vše, co se nastavuje jednou. Změny platí hned; žádné tlačítko pro uložení není.

## Části nastavení {#sections}

| Část | Co nastavuje |
|---|---|
| **Obecné** | **Vzhled** (podle systému, světlý nebo tmavý), **Jazyk**, **Formát data**, **Formát času**, **Desetinný oddělovač**, **Jednotka teploty** (°C nebo °F), hodnotu vedle ikony v řádku nabídek nebo v oznamovací oblasti a **Spouštět po přihlášení**. |
| **Bridge** | Moduly Bridge Module na jiných počítačích, například na Raspberry Pi, které může aplikace sledovat. Viz [**Raspberry Pi**](raspberry-pi.md). |
| **Měření** | **Tlak u hladiny moře** pro odhad nadmořské výšky a **Kanály I²C**, na kterých se hledají senzory. |
| **MQTT** | Publikování hodnot do brokeru MQTT. Viz [**MQTT**](mqtt.md). |
| **API a MCP** | Místní server s REST API, metrikami pro Prometheus a MCP. Viz [**API a MCP**](api.md). |
| **LCD Module** | **Signalizovat alerty LED** a akce tlačítek. Viz [**Ovládání modulů**](module-controls.md). |
| **Data** | **Uchovávat historii** a **Složka s daty**. Viz [**Data a export**](data-export.md). |
| **O aplikaci** | Verze a kontrola aktualizací. |

## Obecné {#general}

**Formát data**, **Formát času** a **Desetinný oddělovač** nabízejí volbu **Automaticky**, která se řídí jazykem. Formát data a času platí i pro export XLSX. Desetinný oddělovač mění čísla v aplikaci, vedle ikony a v oznámeních, ale ne v exportovaných souborech.

**Hodnota v řádku nabídek** (macOS) nebo **Hodnota v oznamovací oblasti** (Windows, Linux) vybírá veličinu, která se zobrazuje vedle ikony, abyste ji viděli na první pohled. **Jen ikona** žádnou hodnotu nezobrazuje.

**Spouštět po přihlášení** spustí TOWER Bridge po přihlášení. Na macOS funguje, jen když je aplikace ve složce Aplikace.

## Měření {#measurement}

**Tlak u hladiny moře** je referenční tlak pro nadmořskou výšku, kterou aplikace počítá z tlaku vzduchu. Výchozí je standardních 1013,25 hPa.

**Kanály I²C** určuje, kde hledat Climate Module a senzorové tagy. **Automaticky** používá oba kanály. **Kanál 0** nebo **Kanál 1** zvolte, jen když má aplikace druhý kanál vynechat. Samotné kanály vysvětluje stránka [**Zapojení a kanály I²C**](wiring.md).

## Aktualizace {#updates}

Jednou denně se TOWER Bridge zeptá GitHubu na nejnovější verzi a nic dalšího neodesílá. **O aplikaci** ukazuje verzi, čas poslední kontroly a tlačítko **Zkontrolovat nyní**. Denní kontrolu zastavíte vypnutím **Kontrolovat aktualizace**; **Zkontrolovat nyní** funguje i potom.

Když vyjde novější verze, nabídka ikony začíná položkou **Dostupná aktualizace** a nástěnka ukáže pruh s oznámením. Aplikace se sama neaktualizuje. Jak starou verzi nahradit, popisuje stránka [**Instalace**](installation.md#updates).
