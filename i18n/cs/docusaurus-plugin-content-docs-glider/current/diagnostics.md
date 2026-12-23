---
title: Vývojářský režim a diagnostika
description: "Jak číst log zařízení GLIDER přes servisní port USB-C, co o zařízení ukazuje GLIDER Cloud a jaké příkazy shellu nabízí vývojový obraz."
title_meta: "Vývojářský režim a diagnostika (GLIDER)"
---

# Vývojářský režim a diagnostika {#developer-mode-and-diagnostics}

Co na zařízení GLIDER uvidíte, závisí na obrazu firmwaru. Produkční zařízení posílá přes servisní port jen log a jeho stav sledujete v **GLIDER Cloud**. Vývojový obraz má navíc interaktivní shell.

## Servisní port {#service-port}

Servisní port USB-C je galvanicky oddělený (izolátor ISO6721 a převodník USB na sériovou linku FT231X). Připojte ho k počítači kabelem USB-C a otevřete sériový port v terminálu s tímto nastavením: **115200 Bd, 8 datových bitů, bez parity, 1 stop bit (8N1)**.

- **Linux:** `picocom -b 115200 /dev/ttyUSB0`
- **macOS:** `screen /dev/cu.usbserial-<id> 115200`
- **Windows:** PuTTY, typ spojení **Serial**, port COM ze Správce zařízení a rychlost 115200

## Produkční zařízení {#production-units}

Produkční obraz nemá shell. Servisní port posílá jen zprávy logu úrovně varování a chyb.

GLIDER Cloud ukazuje:

- **Stav:** každé zařízení na stránce **Zařízení** má stav **Online**, **Spí**, **Offline** nebo **Zatím nepřipojeno**.
- **Protokoly:** stránka **Protokoly** vypisuje zprávy ze zařízení a umí je filtrovat podle typu, například **Stav**, **Hlášení**, **Výstraha** a **Výsledek příkazu**.

## Vývojové obrazy {#development-images}

Vývojový obraz má na servisním portu shell. Všechny příkazy začínají slovem `glider`. Seznam příkazů vypíšete samotným `glider` nebo skupinou, například `glider modem`; klávesa Tab je doplňuje.

:::warning
Shell nevyžaduje žádné přihlášení. Kdokoli s přístupem k servisnímu portu může změnit server, klíč zařízení i nastavení a spínat výstupy. Proto ho produkční obrazy neobsahují.
:::

Většina příkazů níže stav zařízení jen čte. Výjimkou jsou `glider temp scan`, `glider fota check` a `glider reboot`.

| Příkaz | Co ukazuje |
|---|---|
| `glider version` | Verze firmwaru |
| `glider hw` | Hardware: počet vstupů, výstupů a teploměrů, limity a nalezené teploměry 1-Wire |
| `glider uptime` | Doba od startu v sekundách |
| `glider time` | Aktuální čas v UTC a v místním čase |
| `glider modem info` | IMEI, IMSI, ICCID, firmware modemu, adresa IP, pásmo a RSRP |
| `glider modem status` | Zda je zařízení připojené k síti LTE |
| `glider link status` | Spojení s GLIDER Cloud: stav, počet handshaků, režim napájení a čekající zprávy |
| `glider queue status` | Stav spojení a počet zpráv a alarmů, které čekají na odeslání |
| `glider settings get` | Hlavní nastavení, například `server_host`, `device_id`, `power_mode` a `report_interval` |
| `glider input status` | Poslední stav každého vstupu |
| `glider counter status` | Stav a celkový počet impulzů každého čítače |
| `glider temp scan` | Znovu prohledá sběrnici 1-Wire a vypíše nalezené teploměry. Když se jejich sada změnila, zařízení to nahlásí do GLIDER Cloud |
| `glider temp read` | Teplota každého teploměru s platným čtením, ve °C |
| `glider power status` | Síťové napájení, baterie a práh vybité baterie |
| `glider fota status` | Zda právě běží kontrola nebo stahování aktualizace firmwaru |
| `glider fota check` | Hned se zeptá na novou verzi firmwaru (viz [Nahrání firmwaru](firmware-flashing.md)) |
| `glider reboot` | Uloží čítače a čekající alarmy, oznámí restart do GLIDER Cloud (je-li zařízení připojené) a zařízení restartuje |
