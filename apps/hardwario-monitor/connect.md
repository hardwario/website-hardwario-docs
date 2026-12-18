---
slug: connect
title: Connect over J-Link
description: "Connect HARDWARIO Monitor to CHESTER over a SEGGER J-Link: choose the probe and the target, set connection options, and pick the app mode."
---

# Connect over J-Link

The J-Link gives HARDWARIO Monitor the console and the log of CHESTER and lets it flash firmware. For the shell
without a probe, see [Bluetooth](./bluetooth.md).

---

## MCUs and connectors

A device tab always works with the **application MCU** over the
[APP connector](/chester/developer-tools/segger-j-link#segger-j-link-to-app-port-connection). The LTE MCU and the
LoRaWAN module have their own connectors; the guides on the [Flash](./flashing.md) page tell you when to move the cable.

| MCU | Connector | What HARDWARIO Monitor does |
|---|---|---|
| Application MCU (nRF52840) | **APP** | console and log, flash, erase, reset, recover |
| LTE MCU (nRF9160 or nRF9151) | **LTE** | update the LTE firmware and the modem firmware with a guide; maintenance in the **Expert** mode; no console |
| LoRaWAN module (Murata Type ABZ) | **LRW** | flash the module firmware with a guide |

Plug the ribbon cable of the J-Link onto the header so that its red wire is on pin 1; the board marks pin 1 with a
small dot next to the header. The pictures show each connector with the cable plugged in.

**APP**, on the left edge of the board, for the console and the application firmware:

<img src="/img/hw-monitor/chester-m-app-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the APP header on the left edge of the board, outlined in blue, and a zoomed view of the plug with the red wire at the bottom" width="800" height="449" loading="lazy" />

**LTE**, the upper of the two headers on the right edge, for the LTE firmware:

<img src="/img/hw-monitor/chester-m-lte-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the LTE header, the upper of the two headers on the right edge, outlined in blue, and a zoomed view of the plug with the red wire at the top" width="800" height="439" loading="lazy" />

**LRW**, the lower of the two headers on the right edge, for the LoRaWAN module:

<img src="/img/hw-monitor/chester-m-lrw-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the LRW header, the lower of the two headers on the right edge, outlined in blue, and a zoomed view of the plug with the red wire at the top" width="800" height="439" loading="lazy" />

---

## Connect

1. Connect the J-Link to the computer over USB and to the [APP connector](#mcus-and-connectors) of CHESTER. Power CHESTER from batteries or
   through its USB-C power input.
2. Start **HARDWARIO Monitor**. The first tab, **New device**, shows **Choose a device to connect** with the J-Link
   probes connected to the computer. The list refreshes every two seconds.
3. Choose the probe. A probe open in another tab shows **In use (tab N)**; choosing it switches to that tab.
4. Under **Device**, keep **CHESTER**.
5. Click **Connect**.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-device-choice-jlink.webp" alt="The New device tab with J-Link selected under Connect via, one J-Link EDU Mini probe in the list, CHESTER under Device and the Connect button" width="800" height="500" loading="lazy" />

The device bar at the top of the tab shows the state: **Connecting…**, **Connected · 3.30 V** (with the voltage of the
device), **Reconnecting…** or **Disconnected** with the reason. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd>
disconnects and <kbd>F4</kbd> connects again.

**Not sure how to connect? Guide me** under the probe list opens the Connect wizard. It helps you choose the probe,
connect the cable and the power, checks the connection and then connects the tab.

If no probe is found, the page says **No J-Link probe found** and whether J-Link Software was found. See
[Troubleshooting](./troubleshooting.md#no-j-link-found).

---

## Connection options

**⋯** (**Advanced**) in the device bar holds the options of the probe. HARDWARIO Monitor remembers them per probe and
uses them on the next connect.

| Option | Default | Meaning |
|---|---|---|
| **Automatic speed** | on | The J-Link picks the speed. Off: **J-Link speed (kHz)**, 5 to 50,000 |
| **Auto-reconnect** | on | Connect again by itself after the link drops |
| **Reset on connect** | off | Reset the device when connecting |
| **Save console to log file** | on | Write a [console file](./console.md#console-files) |

Probes without their own options use the defaults in **Settings → J-Link**.

---

## Tabs

Each device is a tab; up to eight can be open. <kbd>Ctrl</kbd>+<kbd>T</kbd> or **+** opens a new tab and
<kbd>Ctrl</kbd>+<kbd>W</kbd> closes it. If an operation runs in the tab, closing it asks first. The app always starts
with one **New device** tab.

---

## Modes

The **Mode** decides how much Settings and the **Flash** page show. The setup wizard asks for it on the first start;
change it in **Settings → General → Mode**.

| Mode | What it shows |
|---|---|
| **Basic** | General settings, the console settings and console files, the essential steps of the Flash page |
| **Advanced** (preselected) | Also command suggestions and history settings, the J-Link library, speed and auto-reconnect, nRF Util, AI assistants, **Halt the CPU after flashing**, the application backups and the **Maintenance** section of the Flash page |
| **Expert** | Also **Erase everything…**, **Recover…** and the maintenance of the LTE MCU, RTT latency, reset on connect and the support server |

A mode only hides settings: a hidden setting keeps its value and is still used.

Next: [Console](./console.md).
