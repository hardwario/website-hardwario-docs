---
slug: install-advanced
title: Advanced installation
description: "Set up FIBER without the desktop app: fiber-setup-cli in a terminal, an image file for your own tools, or the FIBER platform on a Raspberry Pi OS of your own."
title_meta: "Advanced installation (FIBER)"
---

# Advanced installation

The usual way is the desktop app, see [Installation](/fiber/installation/). This page is for the other
ways: the same from a terminal, an image file for your own tools, and the FIBER platform on a Raspberry
Pi OS you wrote yourself.

## FIBER Setup on the command line

`fiber-setup-cli` does what the app does, from a terminal, one FIBER at a time. Each
[release of FIBER Setup](https://github.com/hardwario/fiber-setup/releases/latest) has it beside the
app: `fiber-setup-cli-<version>-windows-x64.zip`, `fiber-setup-cli-<version>-macos-universal.zip` and
`fiber-setup-cli-<version>-linux-x86_64.tar.gz`. Unpack it anywhere, and keep the `usbboot` folder
beside the program: a FIBER is started over USB with the files in it.

```sh
fiber-setup-cli devices             # FIBERs on USB and the disks on this computer
fiber-setup-cli image               # download, check and unpack the image
fiber-setup-cli access --install    # Linux: allow USB access; Windows: install the USB driver
fiber-setup-cli boot                # start a FIBER over USB; nothing is written
fiber-setup-cli components          # the FIBER platform's release and its components
```

Put the FIBER into boot mode and connect it as for the app (jumper on `BOOT`, USB-B cable, power,
`RESET`), then write it:

```sh
FIBER_SETUP_PASSWORD=... FIBER_SETUP_WIFI_PASSWORD=... \
  fiber-setup-cli flash --hostname fiber --wifi-ssid MyWifi --country CZ \
    --ssh-key ~/.ssh/id_ed25519.pub --components agent,node-red,chirpstack --mqtt-lan
```

- **`--mqtt-lan`** opens MQTT for the network on port 1884, **`--mqtt-tls`** over TLS on port 8883
  ([MQTT over TLS](/fiber/mqtt-tls/)); both with the login.
- **The passwords** come from the environment, so they do not end up in the shell's history.
- **`--components none`** writes the system with nothing turned on.
- **`fiber-setup-cli find fiber`** looks for `fiber.local` on your network, and says how far its first
  start is.
- `fiber-setup-cli <command> --help` lists every option.

## An image file for your own tools

`--to-file` writes the same image, with your settings, into a file instead of a FIBER. No FIBER is
needed:

```sh
FIBER_SETUP_PASSWORD=... fiber-setup-cli flash --components agent,node-red --to-file fiber.img
fiber-setup-cli inspect fiber.img   # the first-start files on an image or a FIBER's memory
```

Write it with any tool that writes a Compute Module 4's eMMC, for example Raspberry Pi's
[rpiboot](https://github.com/raspberrypi/usbboot) and Raspberry Pi Imager. Every FIBER written from one
file gets the same settings, its device name (`--hostname`) included.

## The FIBER platform on your own Raspberry Pi OS

The FIBER platform also installs on a **Raspberry Pi OS Lite (64-bit, trixie)** written another way.
Unlike the ready-made image, this downloads every component from its own package source, so the FIBER
needs the internet.

1. Put the FIBER into boot mode (jumper on `BOOT`, USB-B cable, power, `RESET`) and start
   [`rpiboot`](https://github.com/raspberrypi/usbboot) on your computer: the FIBER's memory shows up as
   a USB disk.
2. Write Raspberry Pi OS Lite (64-bit) with [Raspberry Pi Imager](https://www.raspberrypi.com/software/)
   (the device is *Raspberry Pi 4*, which includes the Compute Module 4), with a user, SSH and your
   network.
3. Start the FIBER (jumper off `BOOT`, `RESET`), log in, and write the components and the login for the
   services into `/boot/firmware/fiber-seed.yaml`:

   ```yaml
   schema: 1
   components: {base: true, mosquitto: true, agent: true, node-red: true}
   settings: {mqtt: {lan: false}}
   login: {user: fiber, password: "a password of at least 8 characters"}
   ```

4. Run the installer of the newest release:

   ```sh
   curl -fsSL https://github.com/hardwario/fiber-platform/releases/latest/download/install.sh | sudo bash
   ```

   It installs the release under `/opt/fiber`, takes the seed and deletes it, brings the components up,
   and restarts the FIBER when its boot configuration changed. Run again, it changes nothing.

The installer carries the checksum of the release it installs. To check the installer itself, take it
from the [release page](https://github.com/hardwario/fiber-platform/releases/latest) with its
`SHA256SUMS`, or verify its attestation:
`gh attestation verify install.sh --repo hardwario/fiber-platform`.

:::warning

Do not add lines to `/boot/firmware/config.txt` that turn on the standard SPI bus (`dtparam=spi=on`)
or the GPIO 1-Wire driver (`dtoverlay=w1-gpio`): on the FIBER they take pins the board uses for its
microcontrollers and its own 1-Wire master. The platform writes the lines the board needs, between
`# BEGIN FIBER PLATFORM` and `# END FIBER PLATFORM`, and `fiber doctor` names any line that breaks the
board.

:::
