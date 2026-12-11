---
slug: troubleshooting
title: Troubleshooting
title_meta: "Troubleshooting (TOWER Bridge)"
description: Common problems with TOWER Bridge and the Bridge Module, what usually causes them and what to do.
---

# Troubleshooting

Start from what you see. Each answer names the usual cause and what to do, and links to the page with more detail.

## Connection

### The app asks you to connect the Bridge Module

The app does not see the Bridge Module. Check the USB cable and plug the Bridge Module in again. The app finds it by itself within a few seconds. On Linux, also check that the udev rule is installed.

More: [**Connect the Bridge Module**](installation.md#connect-the-bridge-module).

### The Bridge Module is in use

Another program, for example enmon or HARDWARIO Playground, has the Bridge Module open. Only one program can use it at a time. Close the other program and TOWER Bridge connects automatically.

More: [**Connect the Bridge Module**](installation.md#connect-the-bridge-module).

### Another TOWER Bridge is already running

`tower-bridge-cli run` or the dashboard of `tower-bridge-cli` holds the Bridge Module and the data folder of the app. Stop it, then start the app again.

More: [**Command line**](command-line.md#the-app-and-the-command-line-together).

### No permission to open the Bridge Module (Linux)

Your user may not open the Bridge Module. Install the udev rule from the release, then unplug the Bridge Module and plug it in again. For a service or an SSH session, also add the user to the `plugdev` group.

The banner in the app offers a command that writes the rule for the user logged in at the computer only. The rule file from the release also covers the `plugdev` group.

More: [**Installation**](installation.md#install-and-start), Linux tab.

### Kernel module i2c-dev is not loaded (Linux)

The kernel driver `hid-ft260` has taken over the Bridge Module, and the app reaches it only through the `i2c-dev` module. Load the module and keep it loaded after a restart:

```sh
sudo modprobe i2c-dev
echo i2c-dev | sudo tee /etc/modules-load.d/i2c-dev.conf
```

More: [**Installation**](installation.md#install-and-start), Linux tab.

## Sensors and values

### No sensors found

The Bridge Module is connected, but neither a Climate Module nor a tag answers. Check that the modules and tags are firmly plugged in and press **Rescan** on the **TOWER Bridge Module** card. Leave **Settings → Measurement → I²C channels** on **Automatic**, or choose the channel they are on. A module that the [**Supported modules and tags**](supported-modules.md) page lists as not working never shows up.

More: [**Wiring and I²C channels**](wiring.md#check-where-the-app-found-them).

### The values are wrong

Two chips with the same address on one channel answer at once, for example a Lux Meter Tag next to a Climate Module. Move one of them to the other channel. When more than one Bridge Module is plugged in, unplug the others, because readings from different setups can end up mixed.

More: [**Two chips at one address**](wiring.md#two-chips-at-one-address), [**Bridge Module card**](dashboard.md#bridge-module-card).

### The relay state is Unknown

The relay keeps its position without power, and the app cannot read it back. After a power cut the state is unknown until you switch the relay once with **Activate TRUE** or **Activate FALSE**.

More: [**Relay Module**](module-controls.md#relay-module).

## Notifications

### Notifications do not arrive

Allow notifications for TOWER Bridge in the settings of the system, then press **Send test** under **Test notification** on the **Alerts** page. On macOS, **Open settings** opens the right place when notifications are off. Alerts work only while the app runs, so do not quit it from the menu of its icon.

More: [**Check that notifications arrive**](alerts.md#check-that-notifications-arrive).

## Linux desktop

### The window stays blank

On some Wayland setups with NVIDIA graphics, the dashboard window stays blank. Start the app with this variable:

```sh
WEBKIT_DISABLE_DMABUF_RENDERER=1 ./tower-bridge-*-linux-x86_64.AppImage
```

## Command line

### A command stops with exit code 3

Another program holds the Bridge Module, or `config set` was run while the app or the service runs.

- When the desktop app holds the Bridge Module, turn on **Enable API server** in **Settings → API & MCP**. The commands then go through the API.
- Before `config set`, stop the app or the service.

More: [**The app and the command line together**](command-line.md#the-app-and-the-command-line-together), [**Exit codes**](command-line.md#exit-codes).
