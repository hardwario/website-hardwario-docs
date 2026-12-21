---
title: Nahrání firmwaru
description: "Jak si zařízení GLIDER aktualizuje firmware bezdrátově přes nRF Cloud powered by Memfault a jak nahrát soubor HEX od HARDWARIO přes J-Link."
title_meta: "Nahrání firmwaru (GLIDER)"
---

# Nahrání firmwaru {#firmware-flashing}

Zařízení GLIDER si firmware běžně aktualizuje bezdrátově. Nahrání přes J-Link je určené pro vývoj a servis.

## Bezdrátově (FOTA) {#over-the-air-fota}

Bezdrátová aktualizace firmwaru (FOTA) probíhá přes službu **nRF Cloud powered by Memfault**, ne přes spojení s GLIDER Cloud. Nové verze firmwaru nasazuje HARDWARIO; vy nemusíte dělat nic.

1. Zhruba každých 60 min se zařízení zeptá služby nRF Cloud powered by Memfault, zda je k dispozici nová verze. V režimu `low_power` se ptá jednou denně, po probuzení.
2. Když je nová verze k dispozici, zařízení stáhne obraz přes HTTPS do volného slotu ve své paměti flash.
3. Zařízení se restartuje a zavaděč MCUboot přepne na nový obraz.
4. Nový firmware se sám potvrdí, jakmile běží 10 min a je připojený ke GLIDER Cloud. Pokud předtím spadne nebo se restartuje, MCUboot se vrátí k předchozí verzi.
5. Nová verze se objeví ve stavu zařízení. V GLIDER Cloud ji najdete na stránce **Nastavení**, v záložce **Informace**, jako **Verze firmwaru**.

## Přes J-Link {#over-j-link}

Budete potřebovat:

- Programátor **SEGGER J-Link**
- [**J-Link Software**](https://www.segger.com/downloads/jlink/) od firmy SEGGER
- [**nRF Command Line Tools**](https://www.nordicsemi.com/Products/Development-tools/nrf-command-line-tools/download) od firmy Nordic Semiconductor, jejichž součástí je `nrfjprog`. Nordic tento balík archivoval a nahradil nástrojem nRF Util, ke stažení je ale stále.
- Firmware jako soubor HEX od HARDWARIO

Připojte J-Link k zařízení GLIDER a nahrajte soubor HEX:

```bash
nrfjprog -f NRF91 --program <file>.hex --sectorerase --verify --reset
```

:::caution
Nikdy nemažte celý čip (chip erase). Smazalo by se uložené nastavení včetně adresy serveru (`server_host`) a zařízení by zůstalo offline, dokud by neprošlo novým zprovozněním. Klíč zařízení v modemu zůstane.
:::
