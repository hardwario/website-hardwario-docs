---
slug: hardwario-monitor
title: HARDWARIO Monitor
description: "Práce se zařízením CHESTER z počítače v aplikaci HARDWARIO Monitor: konzole přes J-Link nebo Bluetooth, nahrávání firmwaru a odkazy na všechny části aplikace."
title_meta: "HARDWARIO Monitor (CHESTER)"
---

# HARDWARIO Monitor {#hardwario-monitor}

Zařízení CHESTER se z počítače spravuje aplikací **HARDWARIO Monitor**, desktopovou aplikací a příkazovým řádkem
`hwio` pro Windows, macOS a Linux. Přes **SEGGER J-Link** ukazuje shell a log zařízení a nahrává jeho firmware; přes
**Bluetooth LE** otevře shell bez programátoru.

Úplný popis aplikace najdete v sekci **Aplikace**:

- [**HARDWARIO Monitor**](/apps/hardwario-monitor): co aplikace umí a stav verze 2.0 jako kandidáta na vydání
- [**Instalace aplikace**](/apps/hardwario-monitor/install): balíčky, SEGGER J-Link Software, nRF Util a `hwio doctor`
- [**Připojení přes J-Link**](/apps/hardwario-monitor/connect): programátor, MCU a jejich konektory, karty a režimy
- [**Konzole**](/apps/hardwario-monitor/console): shell a log, historie, hledání, dávkové soubory a soubory konzole
- [**Bluetooth**](/apps/hardwario-monitor/bluetooth): shell bez programátoru a párování s přístupovým klíčem
- [**Nahrání firmwaru**](/apps/hardwario-monitor/flashing): aplikační firmware, aktualizace LTE s průvodcem, modul LoRaWAN a PIB
- [**Vzdálená podpora**](/apps/hardwario-monitor/remote-support): sdílení konzole s podporou HARDWARIO
- [**Příkazový řádek**](/apps/hardwario-monitor/command-line): `hwio` v terminálu, ve skriptech a pro AI asistenty
- [**Klávesové zkratky**](/apps/hardwario-monitor/keyboard-shortcuts): všechny zkratky aplikace
- [**Řešení problémů**](/apps/hardwario-monitor/troubleshooting): časté problémy a diagnostická zpráva

Pro nastavení z telefonu v terénu použijte aplikaci [**HARDWARIO Manager**](./hardwario-manager.md).

## Firmware {#firmware}

HARDWARIO Monitor nahrává firmware přes J-Link ze souboru `.hex` nebo podle **ID firmwaru** z katalogu.
[**Předkompilované binárky**](../catalog-applications/index.md#application-firmware) katalogových aplikací najdete
v katalogu. Postup popisuje stránka [**Nahrání firmwaru**](/apps/hardwario-monitor/flashing).
