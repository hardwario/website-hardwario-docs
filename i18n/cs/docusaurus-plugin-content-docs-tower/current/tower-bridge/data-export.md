---
slug: data-export
title: Data a export
title_meta: "Data a export (TOWER Bridge)"
description: Aplikace TOWER Bridge ukládá každou naměřenou hodnotu, ukazuje historii v tabulce a libovolné období exportuje do CSV nebo XLSX.
---

# Data a export {#data-and-export}

Aplikace TOWER Bridge ukládá každou naměřenou hodnotu do počítače. Stránka **Data** ukazuje historii jako tabulku a exportuje ji do souboru.

<img className="app-screenshot" src="/img/tower-bridge/cs/data.webp" alt="Stránka Data s tlačítky časového období, tlačítky Exportovat CSV a Exportovat XLSX a tabulkou teploty, vlhkosti, osvětlení a tlaku" width="1200" height="780" />

## Stránka Data {#the-data-page}

Časové období vyberte nahoře: stejná období jako na nástěnce, od 1 hodiny do 365 dní, nebo **Vlastní** s vlastním začátkem a koncem.

Tabulka uvádí hodnoty od nejnovější. Kliknutím na záhlaví sloupce podle něj tabulku seřadíte, dalším kliknutím obrátíte pořadí. Každý řádek je průměr za úsek, který roste s délkou období. Jak je úsek dlouhý, říká řádek pod tabulkou.

Hodnoty modulu, který jste odpojili, tu zůstávají. Grafy jsou na [**nástěnce**](dashboard.md).

## Export do CSV nebo XLSX {#export-to-csv-or-xlsx}

**Exportovat CSV** a **Exportovat XLSX** uloží každou jednotlivou hodnotu zvoleného období, ne průměry z tabulky. Po exportu aplikace ukáže cestu k souboru a **Zobrazit** otevře jeho složku.

- **CSV** je prostý text pro skripty a jiné programy. Sloupec `timestamp` nese čas s posunem od UTC, `unix_ms` stejný čas v milisekundách.
- **XLSX** se otevře v Excelu nebo LibreOffice. Používá formát data a času z **Nastavení → Obecné**. Uvádí každý čas dvakrát, místní a ve sloupci **Čas (UTC)**, aby šla rozlišit hodina, která se na konci letního času opakuje.

Každý soubor má jeden řádek pro každé měření a kanál I²C, s jedním sloupcem pro každou veličinu. Vlastní řádky dostane i další senzor stejné veličiny na tomtéž kanálu, například Humidity Tag vedle modulu Climate Module; jmenuje ho poslední sloupec.

## Jak dlouho se historie uchovává {#how-long-the-history-is-kept}

**Nastavení → Data** určuje dvě věci:

- **Uchovávat historii**: 7 dní až 5 let. Starší hodnoty se mažou.
- **Složka s daty**: kde se ukládají hodnoty, nastavení a logy. V přenosném režimu na Windows je to složka `data` vedle souboru `.exe` (viz [**Instalace**](installation.md)).

Tabulka, grafy i oba exporty pocházejí z jiného počítače, když aplikace sleduje bridge na něm (viz [**Raspberry Pi**](raspberry-pi.md)).
