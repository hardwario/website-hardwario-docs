---
slug: installation
title: Installation
title_meta: "Installation (TOWER Playground)"
description: Download TOWER Playground for Windows, macOS or Linux, set up access to the boards on USB and keep the app up to date.
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installation

This page shows where to download TOWER Playground, how to install it on each system and what the computer needs to reach the boards on USB.

## Download

:::info

The first release of TOWER Playground is being prepared. Until it is out, the page with releases has only the command line program `tower`.

:::

All files are on the [**latest release**](https://github.com/hardwario/tower/releases/latest) page on GitHub. In the file names, `<version>` stands for the version number.

| System | File | Notes |
|---|---|---|
| Windows 10 and 11 (x64) | `tower-gui-v<version>-windows-x64-setup.exe` | The installer. |
| Windows 10 and 11 (x64) | `tower-gui-v<version>-windows-x64-portable.zip` | A folder that runs without installation, for example from a USB stick. |
| macOS 11 or newer | `tower-gui-v<version>-macos-universal.dmg` | For Apple silicon and Intel. Flows (Node-RED) need macOS 13.5 or newer. |
| Linux (x86_64) | `tower-gui-v<version>-linux-amd64.deb` | For Debian, Ubuntu and systems based on them. |
| Linux (x86_64) | `tower-gui-v<version>-linux-x86_64.AppImage` | A single file for other distributions. Needs glibc 2.35 or newer. |

The firmware for the boards and Node-RED are inside the app, so nothing else is downloaded later.

## Install and start

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows">

Run the installer. It installs the app for your user and needs no administrator rights. For the portable version, extract the `.zip` file and run **TOWER Playground.exe** in it. If you create a folder named `data` next to it, the app keeps its settings and history there, so you can carry everything on a USB stick.

- **SmartScreen:** while a new release is still unknown to SmartScreen, Windows may show a warning. Choose **More info → Run anyway**.
- **USB driver:** the boards use an FTDI chip. Windows Update usually installs its driver by itself. If a board does not appear, install the VCP driver from the [**FTDI website**](https://ftdichip.com/drivers/vcp-drivers/).
- **Core Module r1**, the first version with two buttons, needs the WinUSB driver for its bootloader. The program [**Zadig**](https://zadig.akeo.ie) installs it.

</TabItem>
<TabItem value="linux" label="Linux">

On Debian and Ubuntu, install the package:

```sh
sudo apt install ./tower-gui-v*-linux-amd64.deb
```

On other distributions, make the AppImage executable and run it:

```sh
chmod +x tower-gui-v*-linux-x86_64.AppImage
./tower-gui-v*-linux-x86_64.AppImage
```

The boards are serial ports, which belong to the group `dialout` (`uucp` on Arch Linux). Add your user to it once, then log out and in again:

```sh
sudo usermod -aG dialout $USER
```

**Core Module r1**, the first version with two buttons, also needs a udev rule (a permission rule for USB devices) for its bootloader:

```sh
echo 'SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/70-tower-core-module-r1.rules
sudo udevadm control --reload && sudo udevadm trigger
```

Then unplug the board and plug it in again.

</TabItem>
<TabItem value="macOS" label="macOS">

Open the `.dmg` file and drag **TOWER Playground** to **Applications**. The boards need no driver.

</TabItem>
</Tabs>

Keep the app running. The gateway, the rules, the flows and the history work while it is open, whichever page you are on. **Open at login** in **Settings** starts it together with the computer.

## Where the app keeps its data

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\com.hardwario.tower` (the portable version: `data` next to the program, if the folder exists) |
| macOS | `~/Library/Application Support/com.hardwario.tower` |
| Linux | `~/.local/share/com.hardwario.tower` |

The folder holds the settings, the history, the rules and the flows. **Settings → The app's folder** opens it. The pairing of the nodes is stored in the Radio Dongle, not on the computer: plug the dongle into another computer with TOWER Playground and the nodes are there.

:::caution

The settings and the file `flows/flows_cred.json` contain passwords in plain text. Do not share them.

:::

## Updates

Once a day the app asks GitHub for the newest release. When there is one, the menu shows its number and a link. Nothing is installed by itself, and the check can be switched off in **Settings**.

To update, install the new version over the old one. Then open **Devices**: if the boards there have older firmware, **Update** installs the one that belongs to the new app. Nodes keep their pairing and their settings.
