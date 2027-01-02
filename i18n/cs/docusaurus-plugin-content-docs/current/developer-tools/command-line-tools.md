---
slug: command-line-tools
title: Nástroje pro příkazovou řádku
description: "HARDWARIO CLI pro zařízení CHESTER: instalace přes pip, nahrání firmwaru aplikace a modemu LTE, interaktivní konzole a blok PIB."
title_meta: "Nástroje pro příkazovou řádku (CHESTER)"
---
import Image from '@theme/IdealImage';

# Nástroje HARDWARIO pro příkazovou řádku {#hardwario-command-line-tools}

:::caution

Pokud používáte **Firmware SDK**, není potřeba tento nástroj instalovat zvlášť. Instaluje se automaticky, když postupujete podle článků **[Firmware SDK](/chester/category/firmware-sdk/) > Instalace na ...**.

:::

S nástrojem HARDWARIO pro příkazovou řádku můžete:

- **Nahrát aplikační firmware APP/BLE** (nRF52)
- Zobrazit interaktivní terminál pro **konfiguraci** a **ladění**
- Přistupovat k bloku **Product Information Block** (PIB) v paměti flash UICR, který obsahuje **HARDWARIO Serial Number** (HSN) a další parametry
- Aktualizovat firmware modemu (nRF9160)

## Instalace Pythonu {#install-python}

**HARDWARIO CLI** je nástroj napsaný v **Pythonu** a potřebuje verzi 3.10 nebo novější. Python nainstalujte podle postupu pro svůj operační systém.

- **Ubuntu**: Python 3 už by měl být v systému nainstalovaný (Ubuntu 22.04 nebo novější). Doinstalujte balíček pro virtuální prostředí: `sudo apt install python3-venv`.

- **macOS**: Postupujte podle kapitoly [Instalace správce balíčků](firmware-sdk/../../firmware-sdk/installation-on-macos.md#install-package-manager) a nainstalujte Homebrew. Poté spusťte `brew install python3`.

- **Windows**: Postupujte podle kapitoly [Instalace Pythonu](firmware-sdk/../../firmware-sdk/installation-on-windows.md#install-python).

## Instalace HARDWARIO CLI {#install-hardwario-cli}

:::caution

HARDWARIO CLI instalujte do virtuálního prostředí Pythonu, postup popisuje článek [**SEGGER J-Link**](segger-j-link.md). Předejdete tak konfliktům se závislostmi jiných balíčků.

Ubuntu 24.04 a Homebrew v macOS nedovolí `pip install` mimo virtuální prostředí, příkaz skončí chybou `externally-managed-environment`.

:::

Aktivujte virtuální prostředí a nainstalujte HARDWARIO CLI tímto příkazem v terminálu:

```
pip install hardwario
```

Po instalaci zkuste spustit následující příkaz:

```
hardwario --version
```

Odpověď by měla vypadat podobně:

```
hardwario, version 1.7.2
```

## Aplikační firmware APP/BLE {#appble-application-firmware}

Připojte programátor J-Link k [portu APP SWD](segger-j-link.md#segger-j-link-to-app-port-connection).

V této kapitole používáme příkazy `hardwario chester app`. Když zadáte samotný tento příkaz, nástroj vypíše všechny dostupné příkazy a můžete si projít jejich možnosti.

### Interaktivní konzole {#interactive-console}

Interaktivní terminál otevřete příkazem `hardwario chester app console`.

### Nahrání firmwaru {#image-flashing}

Firmware nahrajete příkazem `hardwario chester app flash <parameter>`.

Parametr `<parameter>` může být:

- Soubor **HEX**.
- Unikátní ID, které jste dostali e-mailem nebo najdete u [firmwaru katalogových aplikací](../catalog-applications/index.md#application-firmware). Má tento formát: `34677881d57f4b0eb85507f176627bee`.

### Reset procesoru {#processor-reset}

Firmware resetujete příkazem `hardwario chester app reset`.

### Product Information Block {#product-information-block}

PIB je samostatný blok paměti flash UICR v čipu nRF52, který obsahuje informace o zařízení zapsané ve výrobě.

Data PIB přečtete příkazem `hardwario chester app pib read`.

```
Vendor name: HARDWARIO
Product name: CHESTER-M
Hardware variant: CDGLS
Hardware revision: R3.2
Serial number: 0000000000
Claim token: 98ae432aa12ea82458ed04b4816bf225
BLE passkey: 275889
```

Pokud PIB omylem smažete, obnovíte ho příkazem `write`. Nástroj se vás postupně zeptá na všechny parametry. Původní hodnoty najdete v poslední zprávě **JSON** v **HARDWARIO Cloud**.

## Firmware modemu LTE {#lte-modem-firmware}

Připojte programátor J-Link k [portu LTE SWD](segger-j-link.md#segger-j-link-to-lte-port-connection).

### Nahrání firmwaru {#image-flashing-1}

Firmware modemu nahrajete příkazem `hardwario chester lte flash firmware.zip`.

### Smazání paměti flash {#flash-erasing}

Firmware modemu smažete příkazem `hardwario chester lte erase`.

### Reset procesoru {#processor-reset-1}

Modem resetujete příkazem `hardwario chester lte reset`.

### Trace modemu {#modem-trace}

Trace modemu zaznamenáte příkazem `hardwario chester lte trace --file trace.bin`, viz [**Diagnostika**](../platform-connectivity/cellular-networks/diagnostics.md#modem-trace).

## Firmware modemu LoRaWAN {#lorawan-modem-firmware}

HARDWARIO CLI nemá pro modem LoRaWAN žádné příkazy. Jeho firmware nahrajete podle návodu [**Modem LoRaWAN přes J-Link**](../firmware-flashing/lorawan-modem-over-j-link.md).

## Aliasy příkazů {#command-aliases}

Pokud často sestavujete a zkoušíte, hodí se vám tyto aliasy příkazů. Přidejte je do inicializačního skriptu svého terminálu.

```
alias wb='west build'
alias wu='west update'
alias wf='west flash'
alias wr='rm -rf build/'
alias wc='hardwario chester app console'
alias wfc='west flash && hardwario chester app console'
```
