---
slug: troubleshooting
title: Troubleshooting
title_meta: "Troubleshooting (HARDWARIO Monitor)"
description: "Fix common HARDWARIO Monitor problems: J-Link not found, no console, failed flash, LTE connector, Bluetooth pairing, and the diagnostic report."
---

# Troubleshooting

Every error in HARDWARIO Monitor comes with what happened, the probable cause (**Probably:**) and what to do (**What
to do:**). **Help me fix this** in the error panel opens a guide for the problem, and **Help → Troubleshoot
connection…** lists the common problems. **Details** shows the error code; every code is explained in the
[full troubleshooting reference](https://github.com/hardwario/monitor/blob/main/docs/en/troubleshooting.md).

**Before you ask for help**, run `hwio doctor` and create a [diagnostic report](#diagnostic-report).

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-troubleshooting-topics.webp" alt="The troubleshooting guide asking What is the problem, with nine topics from No J-Link found to Bluetooth" width="800" height="500" loading="lazy" />

---

## No J-Link found {#no-j-link-found}

- Check the USB cable between the J-Link and the computer. Use a cable that carries data and plug the J-Link directly
  into the computer, not through a hub.
- Run `hwio jlink list` to see the probes.
- On Linux, check the udev rule ([Install the app](./install.md#linux)).
- On Windows, if `hwio doctor` shows **Driver missing**, run the J-Link Software installer again with **Install USB
  Driver for J-Link** ticked.
- Close other programs that use the J-Link: only one program can use it at a time. The probe list marks such a probe
  **In use by another program**.

## J-Link Software not found or too old

HARDWARIO Monitor needs SEGGER J-Link Software 8.00 or newer. If it is installed in an unusual place, set it in
**Settings → J-Link → Library**, or with `--jlink-library PATH` for `hwio`.

## The device does not respond

- CHESTER needs its own power: batteries or the USB-C power input.
- Check the flat cable and that it is in the connector of the MCU you want (**APP** or **LTE**).

## No console

The console needs firmware with an RTT console. Reset the device, or flash such firmware. A very low J-Link speed can
also cause it: use **Automatic speed**. The LTE MCU has no console.

If the app says that the device still has the RTT data of the previous firmware in its memory, switch the device off
and on (disconnect the battery or the power supply), then connect again.

## Flashing fails or the MCU is protected

- Check the cables and the power, then flash again.
- If verification fails again and again, set a lower J-Link speed.
- If the MCU is read-back protected, recover it (**Expert** mode). Recover erases the whole MCU, including the Product
  Information Block. See [Flashing](./flashing.md#maintenance).

## The J-Link is on the LTE connector

A tab works with the application MCU. When the J-Link answers from the LTE MCU, the tab says **The J-Link is connected
to the LTE MCU.** Move the cable to the **APP** connector and click **Retry**, or click **Update LTE firmware…** to run
the [LTE firmware update](./flashing.md#lte-firmware-update).

## Bluetooth device not found or pairing fails

- Turn Bluetooth on, bring the device closer and disconnect it from phones and other computers.
- Only devices whose name contains `CHESTER` are listed; **Show all devices** shows the rest.
- Check the passkey and pair again. If the computer was paired with the device before, remove it in the Bluetooth
  settings of the system and connect again. See [Bluetooth](./bluetooth.md#when-pairing-fails).

## Remote support does not connect

HARDWARIO Monitor reaches `terminal.hardwario.com` over HTTPS (port 443). A firewall or proxy that blocks WebSockets
prevents sharing. See [Remote support](./remote-support.md).

---

## Diagnostic report {#diagnostic-report}

**Help → Create diagnostic report…** in the app, or `hwio diag report`, creates a zip file for HARDWARIO Support with:

- a summary: the app version, the operating system, J-Link Software and nRF Util, the connected probes, the open tabs
  and the results of `hwio doctor`;
- the recent application logs;
- the settings file and the latest crash reports, if any.

Your user name, home folder and computer name are replaced, and values that look like passwords, tokens or keys are
written as `<redacted>`. The logs may contain output of your device, so look through the report before you send it.
The report is saved on your computer and never uploaded: attach it to your support request or to an
[issue](https://github.com/hardwario/monitor/issues) yourself.
