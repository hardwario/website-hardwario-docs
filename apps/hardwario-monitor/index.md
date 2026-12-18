---
slug: /hardwario-monitor
title: HARDWARIO Monitor
description: "HARDWARIO Monitor is the desktop app and hwio command line for CHESTER: console and log, firmware flashing over J-Link, and the shell over Bluetooth."
---

# HARDWARIO Monitor

**HARDWARIO Monitor** is the console, log and flashing tool for **CHESTER** on your computer. It runs on **Windows,
macOS and Linux** as a desktop app and as the command-line tool `hwio`. It reaches the device over a **SEGGER J-Link**
probe or over **Bluetooth LE**.

The app is in **English, Czech, German, Polish and Slovak**.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-console-jlink.webp" alt="HARDWARIO Monitor connected to a CHESTER over a J-Link: the device bar with Share with support, Reset and Reconnect, the shell on the left and the device log on the right" width="800" height="500" loading="lazy" />

:::info Release candidate

These pages describe **HARDWARIO Monitor 2.0**, which is in testing as a release candidate (2.0.0-rc.7 of December 17,
2026). Report problems in the [issue tracker](https://github.com/hardwario/monitor/issues) and attach a diagnostic
report ([Troubleshooting](./troubleshooting.md#diagnostic-report)). HARDWARIO Monitor 1.2.6 is still available on its
[release page](https://github.com/hardwario/hio-monitor/releases/tag/v1.2.6) and can be installed side by side until
version 2 replaces it.

:::

---

## What you can do

| Connection | What HARDWARIO Monitor can do |
|---|---|
| **J-Link** | Read the shell and the log of the application MCU side by side, with search, filters, command history and batch files; flash application firmware from a `.hex` file or the firmware catalog; update the LTE firmware and the LoRaWAN module with a guide; reset, erase and recover the MCUs; share the console with HARDWARIO Support |
| **Bluetooth LE** | Open the shell of the device without a probe or cable, with the same console, history and batch files; share it with HARDWARIO Support |
| **Command line** | Everything above from a terminal or a script with `hwio`, with output in JSON, and an MCP server for AI assistants |

HARDWARIO Monitor keeps the **Product Information Block** of the device intact: flashing never changes the serial
number, the claim token or the BLE passkey.

For setup in the field from a phone, use [HARDWARIO Manager](../hardwario-manager/index.md) instead.

---

## Getting around

Every device opens in its own **tab**, up to eight at a time. The **device bar** at the top of the tab shows the
probe or the Bluetooth device, the connection state and the device actions: **Share with support…**, **Reset** and
**Reconnect**.

The **rail** on the left switches the pages of the tab: **Console** (<kbd>Ctrl</kbd>+<kbd>1</kbd>) and **Flash**
(<kbd>Ctrl</kbd>+<kbd>2</kbd>). **Settings** (<kbd>Ctrl</kbd>+<kbd>,</kbd>) opens as a tab of its own. **Help** at the
bottom of the rail holds the guides, the [keyboard shortcuts](./keyboard-shortcuts.md) (<kbd>F1</kbd>), the diagnostic report and the
documentation.

When something fails, the app says what happened, the probable cause (**Probably:**) and what to do (**What to
do:**). **Help me fix this** opens a guide for the problem.

---

## Where to start

1. [**Install the app**](./install.md): the package for your system, SEGGER J-Link Software, and nRF Util for the
   LTE modem.
2. [**Connect over J-Link**](./connect.md): the probe, the cable, the targets and the mode of the app.
3. [**Console**](./console.md): the shell and the log, commands, search, batch files and console files.
4. [**Bluetooth**](./bluetooth.md): the shell without a probe, and pairing.
5. [**Flashing**](./flashing.md): application firmware, the LTE firmware, the LoRaWAN module and maintenance.
6. [**Remote support**](./remote-support.md): share the console with HARDWARIO Support.
7. [**Command line**](./command-line.md): `hwio` in a terminal, in scripts and for AI assistants.
8. [**Keyboard shortcuts**](./keyboard-shortcuts.md): every shortcut of the app.
9. [**Troubleshooting**](./troubleshooting.md): `hwio doctor`, common problems and the diagnostic report.

The complete reference, with every `hwio` command and every error code, is in the
[HARDWARIO Monitor documentation](https://github.com/hardwario/monitor/blob/main/docs/en/index.md) on GitHub.
