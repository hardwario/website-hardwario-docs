---
slug: flashing
title: Nahrání firmwaru
description: "Nahrání firmwaru do zařízení CHESTER aplikací HARDWARIO Monitor: aplikační firmware ze souboru či katalogu, aktualizace LTE, modul LoRaWAN, PIB a obnovení."
---

# Nahrání firmwaru {#flashing}

Stránka **Nahrát FW** (<kbd>Ctrl</kbd>+<kbd>2</kbd>) zapisuje firmware do zařízení CHESTER přes J-Link a maže,
obnovuje a resetuje jeho MCU. Má tři kroky, potom nahrávání spustí **Nahrát** (<kbd>Ctrl</kbd>+<kbd>Enter</kbd>).
Když je tlačítko vypnuté, text vedle něj napíše proč.

Během nahrávání je konzole karty pozastavená a potom se sama obnoví. **Provést mě** na stránce nebo **Nápověda → Nahrát
firmware (s průvodcem)…** vás nahráním aplikačního firmwaru provede: programátor, kontrola kabelu, soubor a potvrzení.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-flash-application-firmware.webp" alt="Stránka Nahrát FW se zvoleným Aplikační firmware, firmwarem v zařízení, plochou pro soubor .hex, polem pro ID z katalogu a krokem Možnosti" width="800" height="500" loading="lazy" />

---

## 1. Co chcete nahrát? {#1-what-do-you-want-to-flash}

| Volba | MCU | Firmware |
|---|---|---|
| **Aplikační firmware** | aplikační MCU | soubor `.hex` nebo ID firmwaru z katalogu |
| **LTE firmware** | LTE MCU a jeho modem | **HARDWARIO LTE firmware 1.7.0 (doporučeno)**, nebo vlastní `.hex` či `.zip` |
| **Modul LoRaWAN** | modul Murata Type ABZ (CHESTER s LoRaWAN) | **lora-modem for CHESTER 1.4.1 (doporučeno)**, nebo vlastní `.hex` či `.bin` |

Každá volba si pamatuje svůj firmware, dokud je karta otevřená.

---

## 2. Firmware {#2-firmware}

**Aplikační firmware:**

- Přetáhněte soubor `.hex` kamkoli na stránku, nebo klikněte na **Procházet…** (<kbd>Ctrl</kbd>+<kbd>O</kbd>).
- Nebo napište 32znakové **ID firmwaru** z katalogu a klikněte na **Stáhnout**. Stránka ukáže název, verzi a datum
  nahrání firmwaru. ID firmwarů z katalogu najdete v části
  [Katalogové aplikace](/chester/catalog-applications/catalog-applications#application-firmware).

Stažený firmware se uchovává v mezipaměti; **Nedávné** ukazuje posledních 10 souborů a ID. Zvolený firmware se zobrazí
na jedné kartě, po dokončeném stažení s označením **Staženo a ověřeno**.

**LTE firmware:** doporučený HARDWARIO LTE firmware se stahuje z docs.hardwario.com a jeho kontrolní součet se ověří.
Vlastním souborem může být aplikační `.hex`, balíček CHESTER LTE `.zip` (firmware modemu a aplikace LTE) nebo `.zip`
s firmwarem modemu od Nordicu. Firmware modemu potřebuje [nRF Util](./install.md#nordic-nrf-util).

---

## 3. Možnosti {#3-options}

- **Po nahrání zastavit procesor**: nový firmware se nespustí, dokud zařízení neresetujete (režim **Pokročilý**
  a **Expertní**).
- **Povolit zápis UICR**: zobrazí se jen tehdy, když obraz obsahuje záznamy UICR. Viz
  [Blok informací o produktu](#product-information-block).

Krok se zobrazí jen tehdy, když má co nabídnout.

Na konci stránka napíše například **Firmware nahrán a ověřen za 12 s.** s tlačítky **Otevřít konzoli** a **Nahrát
znovu**. Zrušené nebo přerušené nahrávání nechá zařízení bez funkčního firmwaru, dokud ho znovu nenahrajete.

---

## Aktualizace firmwaru LTE {#lte-firmware-update}

Aplikační firmware resetuje LTE MCU, když modem neodpovídá, a tím by nahrávání do LTE MCU přerušil. **Nahrát**
s volbou **LTE firmware** proto otevře průvodce celým postupem:

1. Připojte J-Link ke konektoru **APP**. Průvodce pokračuje, jakmile aplikační MCU odpoví, a pak popíše, co se stane.
   **Pokračovat** postup spustí.

   <img src="/img/hw-monitor/chester-m-app-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru APP na levém okraji desky, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem dole" width="800" height="449" loading="lazy" />

2. Průvodce uloží kopii aplikačního firmwaru a aplikaci smaže (UICR a PIB zůstanou).
3. Přepojte J-Link na konektor **LTE**.
4. Aktualizuje se LTE MCU a jeho modem. Modem trvá 1–3 minuty.
5. Přepojte J-Link zpět na konektor **APP**.
6. Kopie aplikace se zapíše zpět, nebo zvolíte jiný firmware.
7. Aplikace znovu běží a konzole se připojí.

Obrázky kroků s kabelem označují konektory **APP**, **LTE** a **LRW** a **pin 1**, kam patří červený vodič plochého
kabelu. Uložené kopie se zobrazují jako zálohy pojmenované podle sériového čísla a data.

Konektor LTE, horní ze dvou konektorů na pravém okraji desky:

<img src="/img/hw-monitor/chester-m-lte-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru LTE, horního ze dvou konektorů na pravém okraji, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem nahoře" width="800" height="439" loading="lazy" />

---

## Modul LoRaWAN {#lorawan-module}

CHESTER s LoRaWAN má modul Murata Type ABZ s vlastním programovacím konektorem **LRW**. Aplikační MCU řídí napájení
a reset modulu, proto **Nahrát** otevře průvodce podobně jako u aktualizace LTE: J-Link na **APP**, aplikační MCU se
zastaví, J-Link na **LRW**, modul se zapíše a ověří, J-Link zpět na **APP**.

<img src="/img/hw-monitor/chester-m-lrw-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru LRW, dolního ze dvou konektorů na pravém okraji, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem nahoře" width="800" height="439" loading="lazy" />

Doporučený firmware je [lora-modem for CHESTER](https://github.com/hardwario/lora-modem); při prvním použití se stáhne
z GitHubu a ověří. Modul z výroby má původní firmware od Murata a ochranu proti čtení; průvodce se pak nejdřív zeptá
**Odemknout modul LoRaWAN?**. Odemčení modul celý smaže a původní firmware už nejde zapsat zpět.

Samotné nastavení LoRaWAN (klíče, region) se provádí příkazy `lrw config` v [konzoli](./console.md).

---

## Blok informací o produktu {#product-information-block}

UICR je malá oblast flash s konfigurací zařízení. U zařízení CHESTER obsahuje **blok informací o produktu** (PIB):
sériové číslo, variantu a revizi hardwaru, claim token a přístupový klíč BLE.

- Nahrání firmwaru nikdy nezapíše UICR, pokud to nepovolíte (**Povolit zápis UICR**, nebo `--allow-uicr` u `hwio`),
  a nikdy nezmění PIB.
- **Smazat aplikaci** UICR i PIB zachová.
- **Smazat vše** a **Obnovit** smažou i PIB. HARDWARIO Monitor ho neumí zapsat zpět, proto se nejdřív zeptají.

---

## Údržba {#maintenance}

**Údržba** dole na stránce (režim **Pokročilý** a **Expertní**) obsahuje:

| Akce | Funkce | Ptá se předem |
|---|---|---|
| **Reset** | Resetuje MCU | ne |
| **Reset a zastavit** | Resetuje MCU a ponechá procesor zastavený | ne |
| **Smazat aplikaci** | Smaže firmware; UICR a PIB zachová | ne |
| **Smazat vše…** | Smaže flash, UICR i PIB (režim **Expertní**) | ano |
| **Obnovit (recover)…** | Odstraní ochranu proti čtení smazáním celého MCU včetně PIB (režim **Expertní**) | ano |

V režimu **Expertní** nabízí volba nad tlačítky i LTE MCU a u zařízení CHESTER s LoRaWAN i modul LoRaWAN. Po obnovení
firmware znovu nahrajte.

HARDWARIO Monitor přes J-Link nahrává i do čipů STM32L0, například do modulu CHESTER-Z: na kartě **Nové zařízení**
zvolte v části **Zařízení** položku **Čip STM32**. Viz
[kompletní dokumentace](https://github.com/hardwario/monitor/blob/main/docs/en/flashing.md#stm32-chips).

Dále: [Vzdálená podpora](./remote-support.md).
