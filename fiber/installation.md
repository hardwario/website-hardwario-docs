---
slug: installation
title: Installation
description: "Set up FIBER with FIBER Setup: Raspberry Pi OS with the FIBER platform and your settings, written over USB, up to eight FIBERs at once."
title_meta: "Installation (FIBER)"
---

# Installation

**FIBER Setup** sets up a FIBER from your computer with nothing but a USB cable. It writes Raspberry
Pi OS with the **FIBER platform** already in it to the FIBER's built-in memory (eMMC), with your
settings, and the FIBER turns on the components you tick by itself on its first start. It takes
about 15 minutes: about 5 to write, and about 4 for the first start with every component ticked.

:::warning

Everything on the FIBER's built-in memory is replaced.

:::

## What you need

- A FIBER and its power supply: a PoE injector (IEEE 802.3af).
- A USB cable with a USB-B plug for the FIBER: a data cable, not a charging-only one.
- A small screwdriver to open the cover.
- Your Wi-Fi name and password, or an Ethernet cable to your network.
- The internet on your computer, for the download (once). The FIBER needs none for its first start.

## Get FIBER Setup

Download the newest release from
[**github.com/hardwario/fiber-setup/releases**](https://github.com/hardwario/fiber-setup/releases/latest):

| Your computer | The file |
|---|---|
| Windows 10 or 11 (x64) | `fiber-setup-<version>-windows-x64-setup.exe` (installer), or `fiber-setup-<version>-windows-x64-portable.zip` |
| macOS 11 or newer (Apple silicon and Intel) | `fiber-setup-<version>-macos-universal.dmg` |
| Linux (x86_64) | `fiber-setup-<version>-linux-x86_64.AppImage`, or `fiber-setup-<version>-linux-x86_64.deb` |

Each file has its checksum next to it (`shasum -a 256 -c <file>.sha256`).

- **Windows:** run the installer. It installs the app, Microsoft's WebView2 where it is missing, and
  the USB driver for a FIBER in boot mode; Windows asks once whether to trust software from
  HARDWARIO a.s. The app asks for administrator rights when it starts, as writing a disk needs them.
  With the portable zip, the *Connect the FIBER* step offers *Install the USB driver*.
- **macOS:** drag *FIBER Setup* to *Applications*. It is signed and notarized. When the write starts,
  macOS asks for an administrator's password or Touch ID: the right to open the FIBER's memory, and
  no other disk.
- **Linux:** make the AppImage executable and start it, or install the deb
  (`sudo apt install ./fiber-setup-*-linux-x86_64.deb`). The first time, the *Connect the FIBER*
  step asks to allow USB access: it installs two udev rules. The app itself runs as your user.

## The steps

The app walks you through nine steps in three parts. The step list on the left shows where you are,
and *Back* is always there.

### Prepare

1. **Before you start:** what you need, as above.
2. **Get the software:** Raspberry Pi OS Lite (64-bit) with the FIBER platform in it is downloaded,
   checked against its published checksum and unpacked. This happens once: it is kept for the next
   FIBER.
3. **Enter the settings:** the time zone, the user name and password, your SSH key, the components,
   and the Wi-Fi. See [The settings](#the-settings) below.

   ![FIBER Setup, step 3: the device name, time zone, user name, password and SSH key](./images/fiber-setup-settings.webp)

### Write

4. **Activate boot mode:** remove the four screws under the rubber feet, lift the cover and move the
   jumper to `BOOT`.

   ![FIBER Setup, step 4: a drawing of the open FIBER with the jumper's pins circled](./images/fiber-setup-boot-mode.webp)

5. **Connect the FIBER:** the USB-B cable to your computer, the PoE injector, then press `RESET`. The
   app finds the FIBER by itself and reads its serial number.

   ![FIBER Setup, step 5: the FIBER found on USB, with a drawing of the USB-B cable and the RESET button](./images/fiber-setup-connect.webp)

6. **Write the software:** the system with your settings is written and then read back, in about 5
   minutes.

   ![FIBER Setup, step 6: what goes onto the FIBER, and the image being written](./images/fiber-setup-write.webp)

### Start

7. **Start the FIBER:** the jumper off `BOOT`, press `RESET`, the cover back on.
8. **Follow the first start:** the FIBER joins your network and turns on the components you ticked,
   in about 4 minutes with every component ticked. The app follows it on the network, step by step,
   and the FIBER's display shows the same.
9. **Log in to the system:** the app shows the `ssh` command for your FIBER, by name and by address,
   the user name, and a link to each service on your network with the user name it asks for.

   ![FIBER Setup, step 9: the ssh command by name and by address, and Node-RED and its dashboard](./images/fiber-setup-done.webp)

## The settings

- **The login:** the user name (`fiber` unless you change it) and a password of at least 8
  characters, pre-filled with `hardwario`. **Choose your own** for a FIBER that others can reach: the
  same login opens SSH, `sudo`, and every component reachable from the network (Node-RED, MQTT on
  port 1884 or 8883 when you open it, and ChirpStack, whose user name is `admin`).
- **The SSH key:** with the tick, your computer's public key from `~/.ssh` lets you log in without the
  password.
- **The time zone:** for the display's clock and the system's logs.
- **The components:** what the FIBER turns on at its first start. What a component needs is ticked
  with it. Every component is on the FIBER already, so the first start needs no internet; with
  nothing ticked, none is turned on and all stay there, off, for later.
  [Components](/fiber/components/) says what each one is.

  ![FIBER Setup, step 3: the components of the FIBER platform, each with a tick, and the card in the mini-PCIe slot](./images/fiber-setup-components.webp)

- **MQTT from the network:** off unless you tick it. *Also from the network* opens port 1884, with
  the login; *Also from the network over TLS* opens port 8883, encrypted, with the same login (see
  [MQTT over TLS](/fiber/mqtt-tls/)).
- **The card in the mini-PCIe slot:** none, an LTE modem, or a RAK5146 LoRaWAN concentrator.
- **Wi-Fi:** *Wi-Fi now* with your network's name, password and country; *Wi-Fi later from my phone*,
  in the HARDWARIO Manager app over Bluetooth (the FIBER's first start then needs an Ethernet cable,
  so that the app can follow it); or *No Wi-Fi*. An Ethernet cable always works: the FIBER gets its
  address by DHCP.

Your settings go onto the FIBER and nowhere else. The passwords travel once, in a file on the boot
partition that the FIBER deletes after reading it, and the app forgets them when it is closed.

## Several FIBERs at once

Up to eight FIBERs can be set up in one go, with the same settings. Connect each the same way
(jumper on `BOOT`, USB-B cable, power, `RESET`): the *Connect the FIBER* step lists every one it
finds, each with a tick that can be taken off.

![FIBER Setup, step 5 with four FIBERs found on USB, each with a tick](./images/fiber-setup-several-connect.webp)

The *Write the software* step then offers two ways:

- **All at once:** fastest when each FIBER is on its own USB port of the computer.
- **One after another:** for FIBERs behind one USB hub, which share its speed anyway.

![FIBER Setup, step 6 with four FIBERs, each with its own progress](./images/fiber-setup-several-write.webp)

A FIBER that fails does not stop the others: it can be written again from the same step, and so can
one connected later. Each FIBER is named after its serial number, and the last steps follow every
one of them.

## After the first start

- **Its name** is `fiber-` and the last 8 characters of its serial number, on your network
  `fiber-a1b2c3d4.local`. The display's first page shows the name and the address.
- **Log in** with `ssh fiber@fiber-a1b2c3d4.local`, with your user name.
- **Look around:** `fiber status` shows the board, `fiber platform status` the components, and
  `fiber doctor` checks the hardware. See [The `fiber` command](/fiber/fiber-command/).
- **Node-RED** is at `http://fiber-a1b2c3d4.local:1880`, with your login; its starter flow shows the
  thermometers. See [Thermometers](/fiber/thermometers/).
- **Change your choice later** with `fiber platform enable` and `apply`. See
  [Components](/fiber/components/).

## If something goes wrong

- **The FIBER is not found on USB:** check that the jumper is on `BOOT`, that the cable carries data,
  and press `RESET` again. The app goes on by itself once the FIBER answers.
- **The first start fails** (no network, say): the FIBER tries again by itself, 30 s later and at
  every start, and the app says what failed. An Ethernet cable plugged in later is enough. The log is
  in `/var/log/fiber-setup.log` on the FIBER, with a copy as `fiber-setup.log` on its boot partition.
- **The app does not find the FIBER on the network:** look at the display's first page for its
  address, and log in by address.

## Updates of FIBER Setup

When it starts, and once a day while it stays open, the app asks GitHub for the newest release. When
a newer one is out, the first page says so, with a *Download* button. The app does not update
itself: install the new version in place of the old one. Each FIBER Setup writes the release of the
FIBER platform it was tested with; a FIBER already set up updates its platform with
`sudo fiber platform update`.

For the command line, an image file for your own tools, or the FIBER platform on a Raspberry Pi OS
written another way, see [Advanced installation](/fiber/install-advanced/).
