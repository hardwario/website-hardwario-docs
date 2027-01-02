---
slug: build-and-deploy
title: Sestavení a nasazení
description: "Sestavení firmwaru zařízení CHESTER příkazem west build, nastavení názvu a verze a nahrání do HARDWARIO Cloud nástrojem HARDWARIO CLI."
---
import Image from '@theme/IdealImage';

# Sestavení a nasazení {#build-and-deploy}

Tento článek vysvětluje, jak sestavit, nasadit a nahrát firmware aplikace do **HARDWARIO Cloud**.

## Sestavení {#build}

1. Přejděte do složky aplikace. Může to být:
    - Složka `application/` ve vašem projektu.
    - Katalogová aplikace ze složky `chester/applications/`.
    - Ukázky kódu ve složce `chester/samples/`.

2. Sestavte aplikaci příkazem `west build`.

   :::tip

   Ověřte, že je `build.board` nastavený příkazem `west config build.board chester` (viz předchozí kapitola **Instalace**).

   :::

## Nasazení {#deploy}

Ve finálním sestavení by firmware měl obsahovat svůj název a verzi. Obojí pak uvidíte v aplikaci **HARDWARIO Manager** i v shellu zařízení po zadání příkazu `info show`. Zařízení je posílá také do **HARDWARIO Cloud**.

1. Smažte předchozí sestavení příkazem `rm -rf build/`.

2. Nastavte název a verzi. Postup závisí na tom, odkud aplikace pochází, viz další dvě části.

3. Sestavte aplikaci příkazem `west build`.

:::tip

HARDWARIO používá [sémantické verzování](https://semver.org/). Verze firmwaru musí obsahovat i písmeno **v**, například `v1.2.0`.

:::

Binární soubor nebo soubor ZIP teď můžete distribuovat pro **aktualizaci DFU**, nebo ho nahrát do **HARDWARIO Cloud**, viz [**Nahrání firmwaru**](#firmware-upload).

### Vlastní projekt {#name-and-version-own-project}

Přidejte do příkazu pro sestavení proměnné prostředí `FW_NAME` a `FW_VERSION`:

- Linux a macOS: `FW_NAME="CHESTER Input Z" FW_VERSION="v1.5.0" west build`.
- Windows: `cmd /C "set FW_NAME=CHESTER Input Z && set FW_VERSION=v1.5.0 && west build"`.

Název a verzi firmwaru můžete zapsat i napevno do projektu. Do souboru `CMakeLists.txt` aplikace přidejte před příkaz `find_package` dva řádky `set`:

```
set(ENV{FW_NAME} "CHESTER Input Z")
set(ENV{FW_VERSION} "v1.5.0")

find_package(Zephyr REQUIRED HINTS $ENV{ZEPHYR_BASE})
project(input)
```

:::note

Sestavení vypíše varování `Deprecated FW_VERSION is used`. Verze se i tak nastaví správně. Novější způsob je převzít verzi z tagu v Gitu, jak to dělají katalogové aplikace: před příkazem `find_package` vkládají soubor `scripts/version.cmake` z SDK.

:::

### Katalogová aplikace {#name-and-version-catalog-application}

Katalogové aplikace ve složce `chester/applications/` si název a verzi nastavují samy, proměnná `FW_NAME` na příkazové řádce u nich proto nic nezmění.

- **Název:** je to `name` varianty v souboru `project.yaml`. Změňte ho tam a spusťte `west chester-update` s novým názvem, například `west chester-update --variant "CHESTER Input Z"`. Příkaz ho zapíše do `CMakeLists.txt`.
- **Verze:** bere se z posledního anotovaného tagu v Gitu. Před sestavením uložte změny do commitu a vytvořte tag, například `git tag -a v1.5.0 -m "v1.5.0"`. Pokud za tagem následují další commity, verze obsahuje i jejich počet a hash commitu.

## Nahrání firmwaru {#firmware-upload}

Funkcí upload v **HARDWARIO CLI** můžete firmware nahrát do svého účtu v **HARDWARIO Cloud** a sdílet ho se zákazníky přes **QR kód**, **URL** nebo **e-mailem**.

:::tip

Tajný token pro **HARDWARIO Cloud** musí být v proměnné prostředí `HARDWARIO_CLOUD_TOKEN`, nebo ho předejte v parametru `--token`. Ten musí stát přesně mezi parametry `fw` a `upload`.

Potřebný token najdete v [HARDWARIO Cloud Legacy ve svém profilu](https://legacy.hardwario.cloud/#/profile) jako `API token`.

:::

Po sestavení firmwaru spusťte ve stejné složce projektu:

`hardwario chester app fw upload --name="hio-chester-input-z" --version="v1.5.0"`

Pak vám přijde e-mail s **odkazy na firmware** a **QR kódem**, který naskenujete v mobilní aplikaci **HARDWARIO Manager** a firmware aktualizujete.
