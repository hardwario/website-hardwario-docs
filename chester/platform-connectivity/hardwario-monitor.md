---
slug: hardwario-monitor
title: HARDWARIO Monitor
description: "HARDWARIO Monitor 2 for CHESTER: the console over J-Link or Bluetooth, flashing of application, LTE and LoRaWAN firmware, and the hwio command line."
---

# HARDWARIO Monitor

**HARDWARIO Monitor** is the console, log and flashing tool for CHESTER. It runs on Windows, macOS and Linux as a
desktop app and as the command-line tool `hwio`, and it reaches the device over a SEGGER J-Link probe or over
Bluetooth LE.

With HARDWARIO Monitor you can:

- read the shell and the log of the device side by side, with search, filters, command history and batch files;
- flash application firmware from a `.hex` file or from the firmware catalog, and update the LTE firmware and the
  LoRaWAN module;
- reset, erase and recover the MCUs while the Product Information Block stays intact;
- share the console with HARDWARIO Support;
- do all of it from scripts with `hwio`, which also runs an MCP server for AI assistants.

:::info Release candidate

This page describes **HARDWARIO Monitor 2.0**, which is in testing as a release candidate (2.0.0-rc.7 of December 17,
2026). Report problems in the [issue tracker](https://github.com/hardwario/monitor/issues) and attach a diagnostic
report (**Help → Create diagnostic report…**). HARDWARIO Monitor 1.2.6 is still available on its
[release page](https://github.com/hardwario/hio-monitor/releases/tag/v1.2.6) and can be installed side by side until
version 2 replaces it.

:::

## What you need

- A CHESTER powered by batteries or through its USB-C power input.
- For the console over a cable and for flashing: a [SEGGER J-Link](../developer-tools/segger-j-link.md) probe and
  **SEGGER J-Link Software and Documentation Pack 8.00 or newer**.
- For the LTE modem firmware only: **Nordic nRF Util**.
- For the console over Bluetooth: a computer with Bluetooth LE. No probe or cable is needed.

J-Link Software and nRF Util are not part of the packages. HARDWARIO Monitor uses your own installation and, in the
app, links to the right download.

## Install

Download the package for your system from the [releases page](https://github.com/hardwario/monitor/releases). Every
package holds both the app and `hwio`.

| System | File |
|---|---|
| Windows 10 22H2 or newer, 64-bit | `hwio-monitor-<version>-windows-x64.msi`, or `hwio-monitor-<version>-windows-x64-portable.zip` to run it without installing |
| macOS 13.3 or newer, Apple silicon and Intel | `hwio-monitor-<version>-macos-universal.dmg` |
| Ubuntu 24.04 or newer, Debian 13 or newer | `hardwario-monitor_<version>_amd64.deb` |
| Ubuntu 22.04 or newer and other x86-64 Linux with glibc 2.35 or newer | `hwio-monitor-<version>-x86_64.AppImage` |

- **Windows:** run the MSI. It installs for all users and puts `hwio` on the `PATH`. While a new release is still
  unknown to SmartScreen, Windows may warn first: choose **More info → Run anyway**.
- **macOS:** drag **HARDWARIO Monitor** to **Applications**. `hwio` is inside the app bundle; **Settings → About →
  Command line** shows the command that links it to `/usr/local/bin`.
- **Linux .deb:** `sudo apt install ./hardwario-monitor_<version>_amd64.deb`. The package also installs the udev
  rule that gives you access to the J-Link.
- **Linux AppImage:** make the file executable and start it. Install the udev rule for the J-Link once yourself,
  then unplug the J-Link and plug it in again:

  ```sh
  echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="1366", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/60-hardwario-jlink.rules
  sudo udevadm control --reload-rules && sudo udevadm trigger
  ```

Then check the installation:

```sh
hwio doctor
```

`hwio doctor` checks J-Link Software, nRF Util, USB access to the probe, the connected probes and Bluetooth, and says
what to do about each problem it finds. The app runs the same checks in its setup wizard on the first start.

## Connect over J-Link

1. Connect the J-Link to the computer over USB and to the
   [APP connector](../developer-tools/segger-j-link.md#segger-j-link-to-app-port-connection) of CHESTER.
2. Start **HARDWARIO Monitor**. The **New device** tab lists the J-Link probes connected to the computer.
3. Choose the probe, keep **CHESTER** as the device and choose the target: **app** or **lte**.
4. Click **Connect**.

The device bar at the top of the tab shows the state, for example **Connected · 3.30 V**. If you are not sure about
the wiring, **Guide me** opens a wizard that checks the probe, the cable and the power, and then connects.

CHESTER has two MCUs, which HARDWARIO Monitor calls targets:

| Target | MCU | What you can do |
|---|---|---|
| `app` | application MCU (nRF52840) | console and log, flash, erase, reset, recover |
| `lte` | LTE MCU (nRF9160 or nRF9151) | flash the LTE and modem firmware, erase, reset, recover; it has no console |

Every device opens in its own tab, up to eight at a time (<kbd>Ctrl</kbd>+<kbd>T</kbd> opens a new one).

## Console

The **Console** page (<kbd>Ctrl</kbd>+<kbd>1</kbd>) shows the shell of the device next to its log. The log has a
level column: **D** debug, **I** info, **W** warning, **E** error and **H** hexdump.

- Click the input under the shell (<kbd>Ctrl</kbd>+<kbd>E</kbd>), type a command and press <kbd>Enter</kbd>. While
  you type, the app suggests the commands of the device and entries from your history.
- <kbd>↑</kbd> and <kbd>↓</kbd> walk through the command history, <kbd>Ctrl</kbd>+<kbd>R</kbd> searches it.
- <kbd>Ctrl</kbd>+<kbd>F</kbd> searches the log and <kbd>Ctrl</kbd>+<kbd>L</kbd> filters it. **Aa** matches case,
  **.\*** reads the text as a regular expression, and the level buttons show or hide each level.
- **Batch…** (<kbd>Ctrl</kbd>+<kbd>B</kbd>) sends a text file to the shell, one line every 200 ms. Empty lines and
  lines starting with `#` are skipped. This is how you apply the same configuration to many devices.
- **More → Save device information…** writes the answers to `info show` and `config show` into one text file named
  after the serial number. Secrets are written as `<redacted>` unless you choose to include them.
- **Reset**, **Reconnect** (<kbd>F4</kbd>) and **Share with support…** are in the device bar at the top of the tab.

When the link drops, for example after a reset or a power cut, the console connects again by itself.

## Bluetooth

The console also works over Bluetooth LE, without a J-Link:

1. Open a new tab and switch **Connect via** to **Bluetooth**.
2. Choose your CHESTER in the list of nearby devices and click **Connect**.
3. On the first connect, the computer pairs with the device. The passkey is `123456` unless it was changed when the
   device was configured.

| System | Who asks for the passkey |
|---|---|
| Linux | HARDWARIO Monitor, in its **Bluetooth pairing** window (filled in with `123456`) |
| Windows | Windows |
| macOS | macOS |

A Bluetooth tab has the same console as a J-Link tab, but it cannot flash. If a device no longer accepts the pairing,
for example after a firmware update, remove it in the Bluetooth settings of the system and connect again.

## Flash

The **Flash** page (<kbd>Ctrl</kbd>+<kbd>2</kbd>) works in three steps: choose what to flash, choose the firmware, set
the options. Then click **Flash**. **Guide me** walks you through a flash of application firmware.

| What to flash | Firmware |
|---|---|
| **Application firmware** | a `.hex` file, or a firmware ID from the [catalog](../catalog-applications/index.md#application-firmware) |
| **LTE firmware** | HARDWARIO LTE firmware 1.7.0 (recommended), or your own `.hex` or `.zip` |
| **LoRaWAN module** | lora-modem for CHESTER 1.4.1 (recommended), or your own `.hex` or `.bin` |

**Application firmware.** Drop a `.hex` file onto the page or click **Browse…**. For catalog firmware, paste its
32-character firmware ID and click **Download**: the page shows the name and version of the firmware and keeps the
download in a cache.

**LTE firmware and LoRaWAN module.** The LTE MCU and the LoRaWAN module have their own programming connectors, so
**Flash** opens a guide that tells you when to move the J-Link cable between the **APP**, **LTE** and **LRW**
connectors. Before an LTE update the guide saves a copy of the application and erases it, because the running
application could reset the LTE MCU during the update; at the end it writes the copy back. The modem firmware needs
nRF Util, and its update takes 1–3 minutes.

**Product Information Block.** The PIB holds the serial number, the hardware variant and revision, the claim token and
the BLE passkey. Flashing never changes it, and **Erase application** keeps it. Only **Erase everything** and
**Recover** erase it; both ask first and appear only in the **Expert** mode (**Settings → General → Mode**).

## Remote support

**Share with support…** in the device bar shares the console with HARDWARIO Support through the
[HARDWARIO Terminal](https://terminal.hardwario.com/) server. You read a 6-digit code to support over the phone.
Support can send commands only after you click **Allow**, and every flash, erase, recover or reset needs your consent
again. Firmware comes only from the HARDWARIO catalog.

## Command line

Everything the app does with a J-Link is also a `hwio` command:

```sh
hwio jlink list                          # connected J-Link probes
hwio chester app console                 # console of the application MCU
hwio chester app command "info show"     # one shell command, print the answer
hwio chester app flash firmware.hex      # flash a HEX file or a catalog firmware ID
hwio chester lte flash --guided          # guided LTE firmware update
hwio ble scan                            # CHESTER devices nearby
hwio ble console -a F1:22:33:44:55:66    # console over Bluetooth
```

Add `--json` for output that scripts can read, and `--help` after any command for its options. `hwio` keeps the
commands of the older [`hardwario` Python tool](../developer-tools/command-line-tools.md): replace `hardwario` with
`hwio` and most scripts keep working. `hwio mcp` runs an MCP server, so an AI assistant can read the console and, if
you allow it, send commands and flash firmware.

## Console files and logs

Every connection is written to a console file: the shell, the log, the commands you sent and the connection events,
with timestamps. Secrets are written as `<redacted>`.

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\HARDWARIO\Monitor\console` |
| macOS | `~/Library/Application Support/HARDWARIO/Monitor/console` |
| Linux | `~/.local/share/HARDWARIO/Monitor/console` |

**More → Open log folder** on the **Console** page opens it. The folder keeps the newest 50 files, up to 200 MB in
total. When you need help, **Help → Create diagnostic report…** (or `hwio diag report`) creates a zip file to send to
HARDWARIO Support.

## Full documentation

The complete user guide, every `hwio` command, the MCP server and every error code are in the
[HARDWARIO Monitor documentation](https://github.com/hardwario/monitor/blob/main/docs/en/index.md) on GitHub, also
in Czech, German, Polish and Slovak. In the app, **Help → Documentation** opens it for the installed version.
