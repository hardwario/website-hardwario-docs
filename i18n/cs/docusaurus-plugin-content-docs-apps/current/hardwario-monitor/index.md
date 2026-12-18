---
slug: /hardwario-monitor
title: HARDWARIO Monitor
description: "HARDWARIO Monitor je desktopová aplikace a příkazový řádek hwio pro CHESTER: konzole a log, nahrávání firmwaru přes J-Link a shell přes Bluetooth."
---

# HARDWARIO Monitor {#hardwario-monitor}

**HARDWARIO Monitor** je nástroj pro konzoli, logy a nahrávání firmwaru do zařízení **CHESTER** z počítače. Běží ve
**Windows, macOS a Linuxu** jako desktopová aplikace i jako nástroj příkazového řádku `hwio`. Se zařízením komunikuje
přes programátor **SEGGER J-Link** nebo přes **Bluetooth LE**.

Aplikace je v **angličtině, češtině, němčině, polštině a slovenštině**.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-console-jlink.webp" alt="HARDWARIO Monitor připojený k zařízení CHESTER přes J-Link: lišta zařízení se Sdílet s podporou, Reset a Znovu připojit, shell vlevo a log zařízení vpravo" width="800" height="500" loading="lazy" />

:::info Kandidát na vydání

Tyto stránky popisují **HARDWARIO Monitor 2.0**, který se testuje jako kandidát na vydání (2.0.0-rc.7 ze 17. prosince
2026). Problémy hlaste v [seznamu issues](https://github.com/hardwario/monitor/issues) a přiložte diagnostickou zprávu
([Řešení problémů](./troubleshooting.md#diagnostic-report)). HARDWARIO Monitor 1.2.6 je dál k dispozici na
[stránce vydání](https://github.com/hardwario/hio-monitor/releases/tag/v1.2.6) a lze ho nainstalovat vedle verze 2,
dokud ji verze 2 nenahradí.

:::

---

## Co aplikace umí {#what-you-can-do}

| Připojení | Co HARDWARIO Monitor umí |
|---|---|
| **J-Link** | Zobrazit shell a log aplikačního MCU vedle sebe, s vyhledáváním, filtry, historií příkazů a dávkovými soubory; nahrát aplikační firmware ze souboru `.hex` nebo z katalogu firmwaru; s průvodcem aktualizovat firmware LTE a modulu LoRaWAN; resetovat, mazat a obnovovat MCU; sdílet konzoli s podporou HARDWARIO |
| **Bluetooth LE** | Otevřít shell zařízení bez programátoru a kabelu, se stejnou konzolí, historií a dávkovými soubory; sdílet ho s podporou HARDWARIO |
| **Příkazový řádek** | Všechno výše z terminálu nebo skriptu pomocí `hwio`, s výstupem v JSON, a server MCP pro AI asistenty |

HARDWARIO Monitor nemění **blok informací o produktu** (PIB) zařízení: nahrání firmwaru nikdy nezmění sériové číslo,
claim token ani přístupový klíč BLE.

Pro nastavení v terénu z telefonu použijte aplikaci [HARDWARIO Manager](../hardwario-manager/index.md).

---

## Orientace v aplikaci {#getting-around}

Každé zařízení se otevře na vlastní **kartě**, nejvýš osm najednou. **Lišta zařízení** nahoře na kartě ukazuje
programátor nebo zařízení Bluetooth, stav připojení a akce zařízení: **Sdílet s podporou…**, **Reset** a **Znovu
připojit**.

**Panel** vlevo přepíná stránky karty: **Konzole** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) a **Nahrát FW**
(<kbd>Ctrl</kbd>+<kbd>2</kbd>). **Nastavení** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) se otevře na vlastní kartě. **Nápověda**
dole na panelu obsahuje průvodce, [klávesové zkratky](./keyboard-shortcuts.md) (<kbd>F1</kbd>), diagnostickou zprávu a dokumentaci.

Když něco selže, aplikace napíše, co se stalo, pravděpodobnou příčinu (**Pravděpodobně:**) a co dělat (**Co
dělat:**). **Pomozte mi to vyřešit** otevře k problému průvodce.

---

## Kde začít {#where-to-start}

1. [**Instalace aplikace**](./install.md): balíček pro váš systém, SEGGER J-Link Software a nRF Util pro modem LTE.
2. [**Připojení přes J-Link**](./connect.md): programátor, kabel, cíle a režim aplikace.
3. [**Konzole**](./console.md): shell a log, příkazy, vyhledávání, dávkové soubory a soubory konzole.
4. [**Bluetooth**](./bluetooth.md): shell bez programátoru a párování.
5. [**Nahrání firmwaru**](./flashing.md): aplikační firmware, firmware LTE, modul LoRaWAN a údržba.
6. [**Vzdálená podpora**](./remote-support.md): sdílení konzole s podporou HARDWARIO.
7. [**Příkazový řádek**](./command-line.md): `hwio` v terminálu, ve skriptech a pro AI asistenty.
8. [**Klávesové zkratky**](./keyboard-shortcuts.md): všechny zkratky aplikace.
9. [**Řešení problémů**](./troubleshooting.md): `hwio doctor`, časté problémy a diagnostická zpráva.

Kompletní reference se všemi příkazy `hwio` a všemi chybovými kódy je v
[dokumentaci aplikace HARDWARIO Monitor](https://github.com/hardwario/monitor/blob/main/docs/en/index.md) na GitHubu.
