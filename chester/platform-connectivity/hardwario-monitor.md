---
slug: hardwario-monitor
title: HARDWARIO Monitor
description: "Work with CHESTER from a computer in HARDWARIO Monitor: the console over J-Link or Bluetooth, firmware flashing, and links to every part of the app."
title_meta: "HARDWARIO Monitor (CHESTER)"
---

# HARDWARIO Monitor

CHESTER is managed from a computer with **HARDWARIO Monitor**, the desktop app and `hwio` command line for Windows,
macOS and Linux. Over a **SEGGER J-Link** it shows the shell and the log of the device and flashes its firmware; over
**Bluetooth LE** it opens the shell without a probe.

The app is documented in full under **APPS**:

- [**HARDWARIO Monitor**](/apps/hardwario-monitor): what the app does, and the release-candidate status of version 2.0
- [**Install the app**](/apps/hardwario-monitor/install): packages, SEGGER J-Link Software, nRF Util and `hwio doctor`
- [**Connect over J-Link**](/apps/hardwario-monitor/connect): the probe, the MCUs and their connectors, tabs and the modes
- [**Console**](/apps/hardwario-monitor/console): shell and log, history, search, batch files and console files
- [**Bluetooth**](/apps/hardwario-monitor/bluetooth): the shell without a probe, and pairing with the passkey
- [**Flashing**](/apps/hardwario-monitor/flashing): application firmware, the guided LTE update, the LoRaWAN module and the PIB
- [**Remote support**](/apps/hardwario-monitor/remote-support): share the console with HARDWARIO Support
- [**Command line**](/apps/hardwario-monitor/command-line): `hwio` in a terminal, in scripts and for AI assistants
- [**Keyboard shortcuts**](/apps/hardwario-monitor/keyboard-shortcuts): every shortcut of the app
- [**Troubleshooting**](/apps/hardwario-monitor/troubleshooting): common problems and the diagnostic report

For setup from a phone in the field, use [**HARDWARIO Manager**](./hardwario-manager.md) instead.

## Firmware

HARDWARIO Monitor flashes firmware over the J-Link from a `.hex` file or by a catalog **firmware ID**. You can find
[**pre-built binaries**](../catalog-applications/index.md#application-firmware) for catalog applications. See
[**Flashing**](/apps/hardwario-monitor/flashing) for the procedure.
