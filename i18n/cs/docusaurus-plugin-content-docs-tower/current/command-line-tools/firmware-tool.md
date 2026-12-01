---
slug: firmware-tool
title: Nástroj pro nahrávání firmwaru
description: "Instalace nástroje bcf přes pip, vyhledání firmwaru TOWER a jeho nahrání z GitHubu nebo lokálního souboru do modulu Core Module či zařízení Radio Dongle."
---
import Image from '@theme/IdealImage';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Tento **multiplatformní** nástroj v Pythonu nahraje do zařízení [**Radio Dongle**](../hardware-modules/about-radio-dongle.md) a [**Core Module**](../hardware-modules/about-core-module.md) firmware z lokálního binárního souboru, nebo nejnovější vydaný firmware z [**našeho GitHubu**](https://github.com/orgs/hardwario/repositories?q=twr-&type=all&language=&sort=).

## Instalace {#installation}

### Přes uv (doporučeno) {#with-uv-recommended}

[**uv**](https://docs.astral.sh/uv/) nainstaluje nástroj do vlastního prostředí i s Pythonem, který potřebuje, takže nemusíte řešit verze Pythonu ani virtuální prostředí.

Nejdřív nainstalujte uv:

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
</Tabs>

Potom nainstalujte nástroj:

```bash
uv tool install bcf
```

Na nejnovější verzi ho aktualizujete příkazem `uv tool upgrade bcf`. Pokud terminál po instalaci příkaz `bcf` nenajde, spusťte `uv tool update-shell` a otevřete nový terminál.

### Přes pip {#with-pip}

:::caution

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

Abyste mohli **nástroj pro nahrávání firmwaru** nainstalovat, musíte mít v počítači [**nainstalovaný Python a pip, oba v systémové proměnné PATH**](https://www.tutorialspoint.com/how-to-install-python-in-windows).

</TabItem>
<TabItem value="linux" label="Linux">

Abyste mohli **nástroj pro nahrávání firmwaru** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-linux/), oba v systémové proměnné **PATH**.

</TabItem>
<TabItem value="macOS" label="macOS">

Abyste mohli **nástroj pro nahrávání firmwaru** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-macos/), oba v systémové proměnné **PATH**.

</TabItem>
</Tabs>

:::

**Nástroj pro nahrávání firmwaru** nainstalujete tak, že otevřete příkazovou řádku (**CLI**) a spustíte tento příkaz:

:::tip

Stejným příkazem **nástroj pro nahrávání firmwaru** také aktualizujete na nejnovější verzi.

:::

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```bash
pip install --upgrade --no-cache-dir bcf
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
sudo pip install --upgrade --no-cache-dir bcf
```

Automatické doplňování zapnete přidáním tohoto řádku do souboru **`~/.bashrc`**:

```bash
eval "$(_BCF_COMPLETE=source bcf)"
```

Pak soubor **`~/.bashrc`** znovu načtěte:

```bash
source ~/.bashrc
```

Potom můžete příkazy **nástroje pro nahrávání firmwaru** doplňovat klávesou **TAB**.

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
pip install --upgrade --no-cache-dir bcf
```

</TabItem>
</Tabs>

:::tip

Všechny dostupné příkazy zobrazíte zadáním **`bcf --help`** do příkazové řádky (**CLI**).

<details>
<summary>
<b>
Výstup bcf --help
</b>
</summary>

  ``` showLineNumbers
  Usage: bcf [OPTIONS] COMMAND [ARGS]...

  HARDWARIO Firmware Tool.

  Options:
  -d, --device TEXT  Device path.
  --version          Show the version and exit.
  --help             Show this message and exit.

  Commands:
  clean    Clean cache.
  create   Create new firmware.
  devices  Print available devices.
  eeprom   Work with EEPROM.
  flash    Flash firmware.
  help     Show help.
  list     List firmware.
  log      Show log.
  pull     Pull firmware to cache.
  read     Download firmware to file.
  reset    Reset core module.
  search   Search in firmware names and descriptions.
  source   Firmware source.
  test     Test firmware source.
  update   Update list of available firmware.
  ```

</details>

:::

## Ukázka pracovního postupu {#workflow-example}

#### Aktualizace seznamu firmwaru z [našeho GitHubu](https://github.com/orgs/hardwario/repositories?q=twr-&type=all&language=&sort=) {#update-the-list-of-firmware-from-our-github}

```bash
bcf update
```

#### Výpis všech firmwarů {#list-all-firmware}

```bash
bcf list
```

#### Vyhledání konkrétního firmwaru {#search-for-specific-firmware}

:::info

Vypíšou se všechny firmwary, které hledaný výraz obsahují.

:::

```bash
bcf search button
```

#### Nahrání firmwaru do zařízení {#flash-firmware-to-the-device}

:::info

Nástroj se zeptá, do kterého zařízení má firmware nahrát.

:::

```bash
bcf flash hardwario/twr-radio-push-button:latest
```

:::tip

Pokud nahráváte firmware několikrát za sebou, použijte přepínač **`--device`**, abyste nemuseli pokaždé vybírat zařízení.

```bash
bcf flash --device /dev/ttyUSB0 hardwario/twr-radio-push-button:latest
```

:::

## Více o nástroji pro nahrávání firmwaru {#more-about-firmware-flashing-tool}

**Nástroj pro nahrávání firmwaru** můžete použít i k výpisu logovacích zpráv ze zařízení. Více informací najdete v kapitole [**Vývoj pomocí nástrojů příkazové řádky**](../firmware-development/development-with-cli-tools.md).
