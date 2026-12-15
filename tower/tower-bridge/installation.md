---
slug: installation
title: Installation
title_meta: "Installation (TOWER Bridge)"
description: Download TOWER Bridge for Windows, macOS or Linux, start it for the first time, connect the Bridge Module and keep the app up to date.
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installation

This page shows where to download TOWER Bridge, how to start it on each system and how to connect the Bridge Module.

## Download

All files are on the [**latest release**](https://github.com/hardwario/tower-bridge/releases/latest) page on GitHub. In the file names, `<version>` stands for the version number.

| System | File | Notes |
|---|---|---|
| Windows 10 and 11 (x64) | `tower-bridge-<version>-windows-x64-portable.exe` | A single file with no installer. The window needs the Microsoft Edge WebView2 Runtime, which ships with Windows 11 and current Windows 10. |
| macOS 11 or newer (Apple silicon and Intel) | `tower-bridge-<version>-macos-universal.dmg` | The window is drawn by the system WebKit, so it needs Safari 16.2 or newer. |
| Linux (x86_64) | `tower-bridge-<version>-linux-x86_64.AppImage` | Needs glibc 2.35 or newer and FUSE 2. |
| Linux | `70-hardwario-tower-bridge.rules` | The udev rule (a permission rule for USB devices) that lets your user open the Bridge Module. |
| Command line, every system | `tower-bridge-cli-<version>-<target>.tar.gz` (`.zip` on Windows) | `tower-bridge-cli` for Linux on x86_64, 64-bit ARM and 32-bit ARM (for 32-bit Raspberry Pi OS), macOS and Windows. |
| Raspberry Pi OS | `tower-bridge-cli_<version>-1_arm64.deb` (`_armhf.deb` for 32-bit) | Installs `tower-bridge-cli` as a service. |

Every file except the udev rule has a `.sha256` file with its checksum next to it.

## Install and start

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows">

Run the `.exe` file. There is nothing to install.

- **SmartScreen:** the file is signed by HARDWARIO a.s. While a new release is still unknown to SmartScreen, Windows may show a warning. Choose **More info → Run anyway**.
- **Tray icon:** the app runs in the system tray. Windows 11 may hide a new icon in the overflow area. Drag the icon to the taskbar to keep it visible.
- **Portable mode:** create a folder named `data` next to the `.exe` file. The app then keeps its settings, history and logs there instead of `%LOCALAPPDATA%`, so it can run from a USB stick.

</TabItem>
<TabItem value="linux" label="Linux">

Make the AppImage executable and run it:

```sh
chmod +x tower-bridge-*-linux-x86_64.AppImage
./tower-bridge-*-linux-x86_64.AppImage
```

FUSE 2 is the package `libfuse2` on Ubuntu 22.04 and `libfuse2t64` on Ubuntu 24.04.

Install the udev rule so that your user can open the Bridge Module without administrator rights:

```sh
sudo cp 70-hardwario-tower-bridge.rules /etc/udev/rules.d/
sudo udevadm control --reload && sudo udevadm trigger
```

Then unplug the Bridge Module and plug it in again.

The rule gives access to the user logged in at the computer. A service or an SSH session has no such login. For those, add the user to the `plugdev` group and log in again:

```sh
sudo usermod -aG plugdev $USER
```

Kernels 5.13 and newer contain the `hid-ft260` driver. When the driver takes over the Bridge Module and leaves no direct USB access to it, the app talks to the Bridge Module through the driver and needs the `i2c-dev` module:

```sh
sudo modprobe i2c-dev
echo i2c-dev | sudo tee /etc/modules-load.d/i2c-dev.conf
```

</TabItem>
<TabItem value="macOS" label="macOS">

Open the `.dmg` file and drag **TOWER Bridge** to **Applications**. **Open at login** works only when the app is in Applications.

- The app is signed by HARDWARIO and notarized by Apple, so it opens without a warning.
- At its first start the app asks for permission to send notifications. Allow it, because alerts arrive as notifications.

</TabItem>
</Tabs>

The app runs in the menu bar (macOS) or in the system tray (Windows, Linux). Closing the window keeps it running and measuring. To quit it, use the menu of its icon.

## Connect the Bridge Module

Put the modules and tags on the Bridge Module and connect it to the computer with the USB cable. The app finds the Bridge Module (USB ID `0403:6030`) and its modules by itself within a few seconds. It looks again every minute, so a tag that you plug in later shows up on its own.

Windows and macOS need no driver. Linux needs the udev rule from the Linux tab above.

Only one program can use the Bridge Module at a time. Close other programs that open it, for example enmon or HARDWARIO Playground, and TOWER Bridge connects automatically.

## Updates

Once a day the app asks GitHub for the newest release and sends nothing else. When a newer version is out, the menu of the icon starts with **Update Available**, the dashboard shows a banner and one notification arrives.

The app does not update itself. To update:

1. Download the new version from the [**latest release**](https://github.com/hardwario/tower-bridge/releases/latest) page.
2. Quit TOWER Bridge from the menu of its icon.
3. Put the new file in place of the old one. On Windows and Linux, delete the old `.exe` or AppImage before you start the new one. In portable mode, keep the new `.exe` next to the `data` folder.

Settings and history are kept. **Open at login** belongs to the file that switched it on, so deleting the old file first lets the option move over to the new one. On Linux it stores the path of the AppImage: switch the option on again after you move the file.

**Settings → About** shows the time of the last check and switches the daily check off.
