---
slug: installation
title: Instalace
title_meta: "Instalace (TOWER Playground)"
description: Kde stáhnout TOWER Playground pro Windows, macOS nebo Linux, jak nastavit přístup k deskám na USB a jak aplikaci udržovat aktuální.
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Instalace {#installation}

Tato stránka ukazuje, kde aplikaci TOWER Playground stáhnout, jak ji na jednotlivých systémech nainstalovat a co počítač potřebuje, aby se dostal k deskám na USB.

## Stažení {#download}

:::info

První vydání aplikace TOWER Playground připravujeme. Dokud nevyjde, je na stránce s vydáními jen program `tower` pro příkazovou řádku.

:::

Všechny soubory jsou na stránce [**nejnovějšího vydání**](https://github.com/hardwario/tower/releases/latest) na GitHubu. V názvech souborů zastupuje `<version>` číslo verze.

| Systém | Soubor | Poznámky |
|---|---|---|
| Windows 10 a 11 (x64) | `tower-gui-v<version>-windows-x64-setup.exe` | Instalátor. |
| Windows 10 a 11 (x64) | `tower-gui-v<version>-windows-x64-portable.zip` | Složka, která běží bez instalace, například z USB disku. |
| macOS 11 nebo novější | `tower-gui-v<version>-macos-universal.dmg` | Pro Apple silicon i Intel. Flows (Node-RED) potřebují macOS 13.5 nebo novější. |
| Linux (x86_64) | `tower-gui-v<version>-linux-amd64.deb` | Pro Debian, Ubuntu a systémy z nich odvozené. |
| Linux (x86_64) | `tower-gui-v<version>-linux-x86_64.AppImage` | Jediný soubor pro ostatní distribuce. Potřebuje glibc 2.35 nebo novější. |

Firmware pro desky i Node-RED jsou součástí aplikace, takže se později nic dalšího nestahuje.

## Instalace a spuštění {#install-and-start}

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows">

Spusťte instalátor. Nainstaluje aplikaci pro vašeho uživatele a nepotřebuje práva správce. Přenosnou verzi rozbalte ze souboru `.zip` a spusťte v ní **TOWER Playground.exe**. Když vedle něj vytvoříte složku `data`, aplikace do ní ukládá nastavení i historii, takže všechno unesete na USB disku.

- **SmartScreen:** dokud SmartScreen nové vydání nezná, může Windows zobrazit varování. Zvolte **Další informace → Přesto spustit**.
- **Ovladač USB:** desky používají čip FTDI. Jeho ovladač obvykle nainstaluje Windows Update sám. Pokud se deska neobjeví, nainstalujte ovladač VCP z [**webu FTDI**](https://ftdichip.com/drivers/vcp-drivers/).
- **Core Module r1**, první verze se dvěma tlačítky, potřebuje pro svůj zavaděč ovladač WinUSB. Nainstaluje ho program [**Zadig**](https://zadig.akeo.ie).

</TabItem>
<TabItem value="linux" label="Linux">

Na systémech Debian a Ubuntu nainstalujte balíček:

```sh
sudo apt install ./tower-gui-v*-linux-amd64.deb
```

Na ostatních distribucích nastavte souboru AppImage právo ke spuštění a spusťte ho:

```sh
chmod +x tower-gui-v*-linux-x86_64.AppImage
./tower-gui-v*-linux-x86_64.AppImage
```

Desky jsou sériové porty, které patří skupině `dialout` (na Arch Linuxu `uucp`). Jednou do ní přidejte svého uživatele, pak se odhlaste a znovu přihlaste:

```sh
sudo usermod -aG dialout $USER
```

**Core Module r1**, první verze se dvěma tlačítky, potřebuje pro svůj zavaděč ještě pravidlo udev (pravidlo oprávnění pro zařízení USB):

```sh
echo 'SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/70-tower-core-module-r1.rules
sudo udevadm control --reload && sudo udevadm trigger
```

Potom desku odpojte a znovu připojte.

</TabItem>
<TabItem value="macOS" label="macOS">

Otevřete soubor `.dmg` a přetáhněte **TOWER Playground** do složky **Aplikace**. Desky nepotřebují žádný ovladač.

</TabItem>
</Tabs>

Nechte aplikaci spuštěnou. Brána, pravidla, flow i historie pracují, dokud je otevřená, ať jste na kterékoli stránce. **Otevřít po přihlášení** v části **Nastavení** ji spustí spolu s počítačem.

## Kde má aplikace svá data {#where-the-app-keeps-its-data}

| Systém | Složka |
|---|---|
| Windows | `%LOCALAPPDATA%\com.hardwario.tower` (přenosná verze: `data` vedle programu, pokud složka existuje) |
| macOS | `~/Library/Application Support/com.hardwario.tower` |
| Linux | `~/.local/share/com.hardwario.tower` |

Ve složce je nastavení, historie, pravidla a flow. Otevře ji **Nastavení → Složka aplikace**. Spárování uzlů si pamatuje Radio Dongle, ne počítač: zapojte ho do jiného počítače s aplikací TOWER Playground a uzly jsou tam.

:::caution

Nastavení a soubor `flows/flows_cred.json` obsahují hesla v čitelné podobě. Nikomu je nedávejte.

:::

## Aktualizace {#updates}

Jednou denně se aplikace zeptá GitHubu na nejnovější vydání. Když nějaké je, nabídka ukáže jeho číslo a odkaz. Nic se neinstaluje samo a kontrolu lze v části **Nastavení** vypnout.

Novou verzi nainstalujte přes starou. Pak otevřete **Zařízení**: pokud mají desky starší firmware, tlačítko **Aktualizovat** nahraje ten, který patří k nové aplikaci. Uzly si nechají spárování i nastavení.
