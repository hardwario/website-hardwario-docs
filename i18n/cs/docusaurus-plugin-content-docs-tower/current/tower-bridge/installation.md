---
slug: installation
title: Instalace
title_meta: "Instalace (TOWER Bridge)"
description: Kde stáhnout aplikaci TOWER Bridge pro Windows, macOS nebo Linux, jak ji poprvé spustit, připojit Bridge Module a udržovat ji aktuální.
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Instalace {#installation}

Tato stránka ukazuje, kde aplikaci TOWER Bridge stáhnout, jak ji na jednotlivých systémech spustit a jak připojit Bridge Module.

## Stažení {#download}

Všechny soubory jsou na stránce [**nejnovějšího vydání**](https://github.com/hardwario/tower-bridge/releases/latest) na GitHubu. V názvech souborů zastupuje `<version>` číslo verze.

| Systém | Soubor | Poznámky |
|---|---|---|
| Windows 10 a 11 (x64) | `tower-bridge-<version>-windows-x64-portable.exe` | Jediný soubor bez instalátoru. Okno potřebuje Microsoft Edge WebView2 Runtime, který je součástí Windows 11 a aktuálních Windows 10. |
| macOS 11 nebo novější (Apple silicon i Intel) | `tower-bridge-<version>-macos-universal.dmg` | Okno vykresluje systémový WebKit, proto potřebuje Safari 16.2 nebo novější. |
| Linux (x86_64) | `tower-bridge-<version>-linux-x86_64.AppImage` | Potřebuje glibc 2.35 nebo novější a FUSE 2. |
| Linux | `70-hardwario-tower-bridge.rules` | Pravidlo udev (pravidlo oprávnění pro zařízení USB), díky kterému může váš uživatel Bridge Module otevřít. |
| Příkazová řádka, všechny systémy | `tower-bridge-cli-<version>-<target>.tar.gz` (na Windows `.zip`) | `tower-bridge-cli` pro Linux na x86_64, 64bitovém ARM a 32bitovém ARM (pro 32bitový Raspberry Pi OS), macOS a Windows. |
| Raspberry Pi OS | `tower-bridge-cli_<version>-1_arm64.deb` (pro 32bitový systém `_armhf.deb`) | Nainstaluje `tower-bridge-cli` jako službu. |

Každý soubor kromě pravidla udev má vedle sebe soubor `.sha256` s kontrolním součtem.

## Instalace a spuštění {#install-and-start}

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows">

Spusťte soubor `.exe`. Nic se neinstaluje.

- **SmartScreen:** soubor je podepsaný společností HARDWARIO a.s. Dokud SmartScreen nové vydání nezná, může Windows zobrazit varování. Zvolte **Další informace → Přesto spustit**.
- **Ikona v oznamovací oblasti:** aplikace běží v oznamovací oblasti. Windows 11 může novou ikonu skrýt mezi skryté ikony. Přetáhněte ji na hlavní panel, aby zůstala vidět.
- **Přenosný režim:** vytvořte vedle souboru `.exe` složku `data`. Aplikace pak ukládá nastavení, historii a logy do ní místo do `%LOCALAPPDATA%`, takže ji lze spouštět z USB disku.

</TabItem>
<TabItem value="linux" label="Linux">

Nastavte souboru AppImage právo ke spuštění a spusťte ho:

```sh
chmod +x tower-bridge-*-linux-x86_64.AppImage
./tower-bridge-*-linux-x86_64.AppImage
```

FUSE 2 je na Ubuntu 22.04 balíček `libfuse2` a na Ubuntu 24.04 balíček `libfuse2t64`.

Nainstalujte pravidlo udev, aby váš uživatel mohl Bridge Module otevřít bez práv správce:

```sh
sudo cp 70-hardwario-tower-bridge.rules /etc/udev/rules.d/
sudo udevadm control --reload && sudo udevadm trigger
```

Potom Bridge Module odpojte a znovu připojte.

Pravidlo dává přístup uživateli přihlášenému přímo u počítače. Služba nebo relace SSH takové přihlášení nemá. Pro ně přidejte uživatele do skupiny `plugdev` a přihlaste se znovu:

```sh
sudo usermod -aG plugdev $USER
```

Jádra 5.13 a novější obsahují ovladač `hid-ft260`. Když ovladač Bridge Module převezme a nenechá k němu přímý přístup přes USB, komunikuje aplikace s modulem Bridge Module přes ovladač a potřebuje modul `i2c-dev`:

```sh
sudo modprobe i2c-dev
echo i2c-dev | sudo tee /etc/modules-load.d/i2c-dev.conf
```

</TabItem>
<TabItem value="macOS" label="macOS">

Otevřete soubor `.dmg` a přetáhněte **TOWER Bridge** do složky **Aplikace**. **Spouštět po přihlášení** funguje jen tehdy, když je aplikace ve složce Aplikace.

- Aplikace je podepsaná společností HARDWARIO a notarizovaná společností Apple, takže se otevře bez varování.
- Při prvním spuštění aplikace požádá o povolení posílat oznámení. Povolte je, protože upozornění chodí jako oznámení.

</TabItem>
</Tabs>

Aplikace běží v řádku nabídek (macOS) nebo v oznamovací oblasti (Windows, Linux). Po zavření okna běží a měří dál. Ukončíte ji z nabídky její ikony.

## Připojení modulu Bridge Module {#connect-the-bridge-module}

Osaďte moduly a tagy na Bridge Module a připojte ho k počítači kabelem USB. Aplikace najde Bridge Module (USB ID `0403:6030`) i jeho moduly sama během několika sekund. Každou minutu hledá znovu, takže tag připojený později se objeví sám.

Windows a macOS nepotřebují žádný ovladač. Linux potřebuje pravidlo udev ze záložky Linux výše.

Bridge Module může v jednu chvíli používat jen jeden program. Zavřete ostatní programy, které ho otevírají, například enmon nebo HARDWARIO Playground, a TOWER Bridge se připojí automaticky.

## Aktualizace {#updates}

Jednou denně se aplikace zeptá GitHubu na nejnovější vydání a nic dalšího neodesílá. Když vyjde novější verze, nabídka ikony začíná položkou **Dostupná aktualizace**, nástěnka ukáže pruh s oznámením a přijde jedno oznámení.

Aplikace se sama neaktualizuje. Postup aktualizace:

1. Stáhněte novou verzi ze stránky [**nejnovějšího vydání**](https://github.com/hardwario/tower-bridge/releases/latest).
2. Ukončete TOWER Bridge z nabídky jeho ikony.
3. Nahraďte starý soubor novým. Na Windows a Linuxu smažte starý soubor `.exe` nebo AppImage dřív, než nový spustíte. V přenosném režimu nechte nový soubor `.exe` vedle složky `data`.

Nastavení a historie zůstanou zachované. **Spouštět po přihlášení** patří souboru, který volbu zapnul, proto po smazání starého souboru přejde na nový. Na Linuxu si volba pamatuje cestu k souboru AppImage: po jeho přesunutí ji zapněte znovu.

**Nastavení → O aplikaci** ukazuje čas poslední kontroly a umožňuje denní kontrolu vypnout.
