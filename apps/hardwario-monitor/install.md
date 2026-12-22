---
slug: install
title: Install the app
title_meta: "Install the app (HARDWARIO Monitor)"
description: "Install HARDWARIO Monitor on Windows, macOS or Linux, add SEGGER J-Link Software and nRF Util, and check the setup with hwio doctor."
---

# Install HARDWARIO Monitor

HARDWARIO Monitor is one package per system. Every package holds the desktop app (`hwio-monitor`) and the command-line
tool (`hwio`).

---

## What you need

| Item | Why |
|---|---|
| **A computer** with Windows 10 22H2 or newer, macOS 13.3 or newer, or 64-bit Linux | Runs the app |
| **A SEGGER J-Link probe** and **J-Link Software and Documentation Pack 8.00 or newer** | The console over a cable, and all flashing. See [SEGGER J-Link](/chester/developer-tools/segger-j-link) |
| **Nordic nRF Util** | Only for the modem firmware of the LTE MCU |
| **Bluetooth LE** in the computer | Only for the console over Bluetooth |
| **CHESTER with its own power** | Batteries or the USB-C power input; the J-Link does not power the device |

J-Link Software and nRF Util are not part of the packages. HARDWARIO Monitor uses your own installation.

---

## Download

Get the latest release from the [releases page](https://github.com/hardwario/monitor/releases).

| System | File |
|---|---|
| Windows 10 22H2 or newer, 64-bit | `hwio-monitor-<version>-windows-x64.msi` |
| Windows, without installing | `hwio-monitor-<version>-windows-x64-portable.zip` |
| macOS 13.3 or newer, Apple silicon and Intel | `hwio-monitor-<version>-macos-universal.dmg` |
| Ubuntu 24.04 or newer, Debian 13 or newer | `hardwario-monitor_<version>_amd64.deb` |
| Ubuntu 22.04 or newer and other x86-64 Linux with glibc 2.35 or newer | `hwio-monitor-<version>-x86_64.AppImage` |

Every release also has a `SHA256SUMS` file. To check a download:

```sh
sha256sum -c SHA256SUMS --ignore-missing
```

---

## Windows

1. Run the MSI. It installs for all users into `C:\Program Files\HARDWARIO\Monitor` and asks for administrator rights.
2. Keep **Add hwio to PATH** on, so that `hwio` works in new terminals.
3. Start **HARDWARIO Monitor** from the Start menu.

The installer is signed by HARDWARIO a.s. While a new release is still unknown to Microsoft SmartScreen, Windows may
warn before it runs: choose **More info → Run anyway**. A newer version installs over the older one and keeps the
settings.

**Without installing:** extract the portable ZIP and start `hwio-monitor.exe` in the extracted folder. J-Link Software
still has to be installed once, with administrator rights. The portable copy shares its settings and console files
with an installed one.

---

## macOS

1. Open the DMG and drag **HARDWARIO Monitor** to **Applications**.
2. Start it from Applications. The app is signed and notarized, so it opens without a warning.

`hwio` is inside the app bundle and is not on the `PATH`. **Settings → About → Command line** shows its path and the
command that links it:

```sh
sudo ln -s '/Applications/HARDWARIO Monitor.app/Contents/MacOS/hwio' /usr/local/bin/hwio
```

The first time you open the Bluetooth view, macOS asks for Bluetooth access. If you declined, allow it in **System
Settings → Privacy & Security → Bluetooth**.

---

## Linux

**.deb package** (Ubuntu 24.04 or newer, Debian 13 or newer):

```sh
sudo apt install ./hardwario-monitor_<version>_amd64.deb
```

The package puts `hwio-monitor` and `hwio` into `/usr/bin`, adds the app to the desktop menu and installs the udev
rule that gives you access to the J-Link.

**AppImage** (other distributions):

```sh
chmod +x hwio-monitor-<version>-x86_64.AppImage
./hwio-monitor-<version>-x86_64.AppImage
```

The AppImage starts `hwio` when `hwio` is the first argument (`./hwio-monitor-<version>-x86_64.AppImage hwio jlink
list`). It does not install the udev rule, so install it once yourself, then unplug the J-Link and plug it in again:

```sh
echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="1366", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/60-hardwario-jlink.rules
sudo udevadm control --reload-rules && sudo udevadm trigger
```

Bluetooth needs BlueZ running (`sudo systemctl start bluetooth`).

---

## SEGGER J-Link Software

Install the **J-Link Software and Documentation Pack 8.00 or newer** from the SEGGER website. HARDWARIO Monitor finds
it in the default install folder of each system and uses the newest version when there are several. To use another
copy, choose **Custom path** in **Settings → J-Link → Library**.

---

## Nordic nRF Util

nRF Util updates the modem firmware of the LTE MCU. Nothing else needs it. In the app, **Download nRF Util ↗** opens
the download for your computer. After downloading, run once in the download folder:

```sh
./nrfutil install device
```

On Windows, run `.\nrfutil.exe install device` in PowerShell, or install it with
`winget install --id NordicSemiconductor.nrfutil` and then run `nrfutil install device`. The first run needs the
internet. Then click **Check again** in **Settings → nRF Util**.

---

## Check the installation

```sh
hwio doctor
```

`hwio doctor` checks J-Link Software, nRF Util, USB access to the J-Link (Linux), other programs that hold a probe,
the connected probes and their firmware, and Bluetooth. Every problem comes with what to do. On the first start, the
app runs the same checks in its setup wizard (**Help → Setup wizard…** opens it again).

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-setup-jlink-software.webp" alt="The setup wizard at its J-Link step, with J-Link Software 9.82 found in /opt/SEGGER/JLink" width="800" height="260" loading="lazy" />

Next: [Connect over J-Link](./connect.md).
