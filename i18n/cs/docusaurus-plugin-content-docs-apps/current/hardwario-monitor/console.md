---
slug: console
title: Konzole
description: "Konzole aplikace HARDWARIO Monitor: shell a log zařízení CHESTER vedle sebe, historie příkazů, hledání a filtr, dávkové soubory a soubory konzole."
---

# Konzole {#console}

Stránka **Konzole** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) ukazuje, co aplikační MCU zařízení CHESTER posílá přes J-Link
(SEGGER RTT), ve dvou panelech:

- **Shell**: příkazový shell zařízení. Odeslané příkazy se zobrazí jako `> command` a za nimi odpověď.
- **Log**: zprávy logu zařízení se sloupcem úrovně: **D** ladění (debug), **I** informace, **W** varování, **E** chyba
  a **H** hexdump.

Značkovací řádky mezi řádky zařízení, například **připojeno** a **odpojeno**, ukazují, co se stalo se spojením. LTE
MCU konzoli nemá.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-console-jlink.webp" alt="Stránka Konzole se dvěma příkazy shellu a jejich odpověďmi vlevo a běžícím logem zařízení vpravo" width="800" height="500" loading="lazy" />

---

## Odesílání příkazů {#send-commands}

Klikněte do pole pod shellem (<kbd>Ctrl</kbd>+<kbd>E</kbd>), napište příkaz a stiskněte <kbd>Enter</kbd>.

- Během psaní nabízí seznam příkazy zařízení (načtené při připojení příkazem `help`, s nápovědou) a položky z vaší
  historie. <kbd>Tab</kbd> nebo <kbd>→</kbd> návrh přijme.
- <kbd>↑</kbd> a <kbd>↓</kbd> procházejí historii příkazů; <kbd>Ctrl</kbd>+<kbd>R</kbd> v ní hledá.
- Historie uchovává posledních 1 000 příkazů pro každý typ zařízení a cíl a sdílí ji všechny karty i `hwio`. Příkazy
  s tajnými údaji (například `lte config password` nebo `lrw config appkey`) se nikdy neukládají, stejně jako příkaz,
  který začíná mezerou.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-console-suggestions.webp" alt="Vstupní pole s napsaným app co, doplněním na app config a návrhem config s nápovědou nad polem" width="800" height="500" loading="lazy" />

---

## Hledání a filtr {#search-and-filter}

Lišta pod logem má dva režimy:

- **Hledat** (<kbd>Ctrl</kbd>+<kbd>F</kbd>) zvýrazní shody. <kbd>Enter</kbd> nebo <kbd>F3</kbd> přejde na další,
  <kbd>Shift</kbd>+<kbd>Enter</kbd> na předchozí.
- **Filtr** (<kbd>Ctrl</kbd>+<kbd>L</kbd>) zobrazí jen odpovídající řádky.

**Aa** rozlišuje velikost písmen a **.\*** chápe text jako regulární výraz. Tlačítka úrovní **D**, **I**, **W**, **E**
a **H** jednotlivé úrovně zobrazí nebo skryjí; řádky hexdump jsou skryté, dokud je nezapnete.

**Pozastavit** (<kbd>Ctrl</kbd>+<kbd>P</kbd>) zastaví zobrazení, zatímco řádky dál přicházejí. Každý panel uchovává
posledních 100 000 řádků.

---

## Panel nástrojů {#toolbar}

| Tlačítko | Funkce |
|---|---|
| **Dávka…** | Spustí [dávkový soubor](#batch-files) (<kbd>Ctrl</kbd>+<kbd>B</kbd>) |
| **Vymazat** | Vymaže shell, log nebo obojí (<kbd>Ctrl</kbd>+<kbd>K</kbd> vymaže panel s fokusem) |
| **Uložit výpis…** | Uloží panel s fokusem do textového souboru (<kbd>Ctrl</kbd>+<kbd>S</kbd>), tajné údaje jako `<redacted>` |
| **Sledovat**, **Pozastavit** | Sledovat nové řádky, nebo zobrazení zastavit |
| **Další** | **Uložit informace o zařízení…**, **Otevřít soubor s logem**, **Otevřít složku s logy** a volby rozložení |

**Reset**, **Znovu připojit** (<kbd>F4</kbd>) a **Sdílet s podporou…** jsou v liště zařízení nahoře na kartě.

---

## Dávkové soubory {#batch-files}

Dávkový soubor je textový soubor v UTF-8 s jedním příkazem shellu na řádek. **Dávka…** posílá řádky jeden po druhém,
jeden každých 200 ms. Prázdné řádky a řádky začínající `#` se přeskočí. Tak nastavíte stejnou konfiguraci na mnoha
zařízeních.

```text
# what the device is and how it is configured
info show
app config show
```

Celý soubor se zkontroluje před odesláním prvního řádku (nejvýš 10 000 příkazů). Dávka se zastaví, když se zařízení
odpojí nebo začne jiná operace, například nahrávání firmwaru.

---

## Uložení informací o zařízení {#save-device-information}

**Další → Uložit informace o zařízení…** se zeptá zařízení na `info show` a `config show` a obě odpovědi zapíše do
jednoho textového souboru pojmenovaného podle sériového čísla, například `2159018267_2026-11-25_141502.txt`. Výstup
`config show` zůstává seznamem příkazů, takže z něj můžete řádky kopírovat do dávkového souboru.

Tajné údaje (claim token, přístupový klíč BLE, klíče LoRaWAN, hesla LTE) se zapíšou jako `<redacted>`, pokud
nezaškrtnete **Včetně tajných údajů**. Takový soubor je stejně citlivý jako klíče zařízení.

---

## Soubory konzole {#console-files}

Každé připojení se zapisuje do souboru konzole: shell, log, odeslané příkazy a události spojení, s časovými značkami.
Tajné údaje se zapíšou jako `<redacted>`.

| Systém | Složka |
|---|---|
| Windows | `%LOCALAPPDATA%\HARDWARIO\Monitor\console` |
| macOS | `~/Library/Application Support/HARDWARIO/Monitor/console` |
| Linux | `~/.local/share/HARDWARIO/Monitor/console` |

Soubor se jmenuje podle zařízení, firmwaru, času a programátoru, například
`chester-app-clime-v3.2.0-20261103-101500-<serial>.log`. Složka uchovává nejnovějších 50 souborů, celkem nejvýš
200 MB. **Další → Otevřít složku s logy** ji otevře. Soubory konzole vypnete v **Nastavení → Konzole**, nebo pro
jednotlivý programátor v **⋯**.

---

## Opětovné připojení {#reconnecting}

Když se spojení přeruší (zařízení se resetovalo, ztratilo napájení nebo se vytáhl kabel), konzole se sama připojí znovu
a lišta zařízení ukáže **Opětovné připojování…** s důvodem. Po resetu nebo nahrání firmwaru hlásí konzole **Připojeno**
až po nastartování firmwaru; příkaz napsaný mezitím se odešle potom.

Dále: [Bluetooth](./bluetooth.md).
