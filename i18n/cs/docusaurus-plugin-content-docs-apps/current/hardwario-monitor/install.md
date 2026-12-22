---
slug: install
title: Instalace aplikace
title_meta: "Instalace aplikace (HARDWARIO Monitor)"
description: "Instalace aplikace HARDWARIO Monitor ve Windows, macOS nebo Linuxu, doplnění SEGGER J-Link Software a nRF Util a kontrola pomocí hwio doctor."
---

# Instalace aplikace HARDWARIO Monitor {#install-hardwario-monitor}

HARDWARIO Monitor je jeden balíček pro každý systém. Každý balíček obsahuje desktopovou aplikaci (`hwio-monitor`)
i nástroj příkazového řádku (`hwio`).

---

## Co potřebujete {#what-you-need}

| Položka | K čemu |
|---|---|
| **Počítač** s Windows 10 22H2 nebo novějšími, macOS 13.3 nebo novějším, nebo 64bitovým Linuxem | Běží na něm aplikace |
| **Programátor SEGGER J-Link** a **J-Link Software and Documentation Pack 8.00 nebo novější** | Konzole přes kabel a veškeré nahrávání firmwaru. Viz [SEGGER J-Link](/chester/developer-tools/segger-j-link) |
| **Nordic nRF Util** | Jen pro firmware modemu v LTE MCU |
| **Bluetooth LE** v počítači | Jen pro konzoli přes Bluetooth |
| **CHESTER s vlastním napájením** | Baterie nebo napájecí vstup USB-C; J-Link zařízení nenapájí |

J-Link Software a nRF Util nejsou součástí balíčků. HARDWARIO Monitor používá vaši vlastní instalaci.

---

## Stažení {#download}

Nejnovější vydání stáhněte ze [stránky vydání](https://github.com/hardwario/monitor/releases).

| Systém | Soubor |
|---|---|
| Windows 10 22H2 nebo novější, 64bitové | `hwio-monitor-<version>-windows-x64.msi` |
| Windows bez instalace | `hwio-monitor-<version>-windows-x64-portable.zip` |
| macOS 13.3 nebo novější, Apple silicon i Intel | `hwio-monitor-<version>-macos-universal.dmg` |
| Ubuntu 24.04 nebo novější, Debian 13 nebo novější | `hardwario-monitor_<version>_amd64.deb` |
| Ubuntu 22.04 nebo novější a další Linux x86-64 s glibc 2.35 nebo novější | `hwio-monitor-<version>-x86_64.AppImage` |

Každé vydání má i soubor `SHA256SUMS`. Kontrola stažených souborů:

```sh
sha256sum -c SHA256SUMS --ignore-missing
```

---

## Windows {#windows}

1. Spusťte MSI. Nainstaluje se pro všechny uživatele do `C:\Program Files\HARDWARIO\Monitor` a požádá o práva
   správce.
2. Nechte zapnuté **Add hwio to PATH**, aby příkaz `hwio` fungoval v nových terminálech.
3. Spusťte **HARDWARIO Monitor** z nabídky Start.

Instalátor je podepsaný společností HARDWARIO a.s. Dokud nové vydání Microsoft SmartScreen nezná, může Windows před
spuštěním varovat: zvolte **Další informace → Přesto spustit**. Novější verze se nainstaluje přes starší a nastavení
zůstane zachované.

**Bez instalace:** rozbalte přenosný ZIP a spusťte `hwio-monitor.exe` v rozbalené složce. J-Link Software je i tak
potřeba jednou nainstalovat s právy správce. Přenosná kopie sdílí nastavení a soubory konzole s nainstalovanou verzí.

---

## macOS {#macos}

1. Otevřete DMG a přetáhněte **HARDWARIO Monitor** do složky **Aplikace**.
2. Spusťte ho ze složky Aplikace. Aplikace je podepsaná a notarizovaná, takže se otevře bez varování.

`hwio` je uvnitř balíčku aplikace a není v `PATH`. **Nastavení → O aplikaci → Příkazový řádek** ukáže jeho cestu
a příkaz, který na něj vytvoří odkaz:

```sh
sudo ln -s '/Applications/HARDWARIO Monitor.app/Contents/MacOS/hwio' /usr/local/bin/hwio
```

Při prvním otevření zobrazení Bluetooth se macOS zeptá na přístup k Bluetooth. Pokud jste ho odmítli, povolte ho
v **Nastavení systému → Soukromí a zabezpečení → Bluetooth**.

---

## Linux {#linux}

**Balíček .deb** (Ubuntu 24.04 nebo novější, Debian 13 nebo novější):

```sh
sudo apt install ./hardwario-monitor_<version>_amd64.deb
```

Balíček umístí `hwio-monitor` a `hwio` do `/usr/bin`, přidá aplikaci do nabídky prostředí a nainstaluje pravidlo udev,
které vám zpřístupní J-Link.

**AppImage** (ostatní distribuce):

```sh
chmod +x hwio-monitor-<version>-x86_64.AppImage
./hwio-monitor-<version>-x86_64.AppImage
```

AppImage spustí `hwio`, když je `hwio` prvním argumentem (`./hwio-monitor-<version>-x86_64.AppImage hwio jlink
list`). Pravidlo udev neinstaluje, proto ho jednou nainstalujte sami a pak J-Link odpojte a znovu připojte:

```sh
echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="1366", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/60-hardwario-jlink.rules
sudo udevadm control --reload-rules && sudo udevadm trigger
```

Bluetooth potřebuje spuštěný BlueZ (`sudo systemctl start bluetooth`).

---

## SEGGER J-Link Software {#segger-j-link-software}

Nainstalujte **J-Link Software and Documentation Pack 8.00 nebo novější** z webu společnosti SEGGER. HARDWARIO Monitor
ho najde ve výchozí instalační složce každého systému, a když je verzí víc, použije nejnovější. Jinou kopii nastavíte
volbou **Vlastní cesta** v **Nastavení → J-Link → Knihovna**.

---

## Nordic nRF Util {#nordic-nrf-util}

nRF Util aktualizuje firmware modemu v LTE MCU. Nic jiného ho nepotřebuje. V aplikaci otevře **Stáhnout nRF Util ↗**
stažení pro váš počítač. Po stažení jednou spusťte ve složce se staženým souborem:

```sh
./nrfutil install device
```

Ve Windows spusťte v PowerShellu `.\nrfutil.exe install device`, nebo ho nainstalujte příkazem
`winget install --id NordicSemiconductor.nrfutil` a pak spusťte `nrfutil install device`. První spuštění potřebuje
internet. Potom klikněte na **Zkontrolovat znovu** v **Nastavení → nRF Util**.

---

## Kontrola instalace {#check-the-installation}

```sh
hwio doctor
```

`hwio doctor` zkontroluje J-Link Software, nRF Util, přístup k J-Linku přes USB (Linux), jiné programy, které drží
programátor, připojené programátory a jejich firmware a Bluetooth. Ke každému problému napíše, co dělat. Při prvním
spuštění provede aplikace stejné kontroly v průvodci nastavením (znovu ho otevře **Nápověda → Průvodce nastavením…**).

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-setup-jlink-software.webp" alt="Průvodce nastavením v kroku J-Link s nalezeným J-Link Software 9.82 v /opt/SEGGER/JLink" width="800" height="260" loading="lazy" />

Dále: [Připojení přes J-Link](./connect.md).
