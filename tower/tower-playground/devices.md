---
slug: devices
title: Devices and firmware
title_meta: "Devices and firmware (TOWER Playground)"
description: How to install and update the firmware of a Radio Dongle and a Core Module in TOWER Playground, and which firmware needs which modules.
---

# Devices and firmware

The page **Devices** lists the TOWER boards connected to the computer by USB. Each card says what the board is and what it needs next: firmware, an update or a gateway to pair with. The large button is the next step. The other actions are in the menu with the dots.

<img className="app-screenshot" src="/img/tower-playground/devices.webp" alt="The page Devices with two Radio Dongles and two Core Modules, each with its next step" width="1200" height="1043" />

## Choose the firmware

Firmware decides what a board is. The app contains one for the gateway and six for the nodes:

| Firmware | Board | Modules it uses | What it does |
|---|---|---|---|
| **Gateway** | Radio Dongle | none | Connects the nodes to the computer. |
| **Push button** | Core Module | none | Sends clicks and holds of the button. |
| **Climate monitor** | Core Module | [Climate Module](../hardware-modules/about-climate-module.md), [CO2 Module](../hardware-modules/about-co2-module.md) or sensor tags, [LCD Module](../hardware-modules/about-lcd-module.md) if you want to see the values | Measures temperature, humidity, illuminance, air pressure, CO₂ and volatile compounds. |
| **Motion and vibration detector** | Core Module | [PIR Module](../hardware-modules/about-pir-module.md), or none | Reports that somebody moved. Without the PIR Module, it tells how strongly a machine or a door shakes. |
| **Meter and soil sensor** | Core Module | [Sensor Module](../hardware-modules/about-sensor-module.md) | Counts the pulses of a meter and reads a door contact, a flood detector, a [Soil Sensor](../hardware-modules/about-soil-sensor.md) and DS18B20 thermometers. |
| **Relay and light control** | Core Module | [Power Module](../hardware-modules/about-power-module.md) with or without an LED strip, [Relay Module](../hardware-modules/about-relay-module.md) | Switches relays and drives an LED strip. |
| **Thermostat** | Core Module | [LCD Module](../hardware-modules/about-lcd-module.md) | Keeps a temperature by a weekly program. |

Every node also measures the temperature of its Core Module and reports when somebody moves or turns it.

## Install or change the firmware

1. Connect the board with a USB cable.
2. Click **Choose firmware**, or **Install the gateway** on a Radio Dongle. A board that has TOWER firmware already has **Change the firmware** in its menu.
3. Choose the firmware and click **Install**. Keep the board connected until it is done, which takes up to a minute.
4. On a Core Module, click **Pair** to add it to your network. See [**Nodes and pairing**](nodes.md).

A node keeps its pairing and its settings when you change its firmware. When you update the gateway, it pauses for that moment and its nodes stay paired.

## Update the firmware

The app, the gateway and the nodes speak the same version of the radio and cable protocol. That is why the firmware comes with the app. After you update the app, **Devices** shows **Update** on each connected board with older firmware.

A board that says its firmware is from another version cannot be read until you install the firmware that belongs to this app.

:::note

Firmware is installed over the USB cable only. Nodes are not updated over the radio.

:::

## Your own firmware

**A file of your own**, below the list of firmware, installs a `.bin` file that you built yourself. The firmware is written in Rust with the [**TOWER SDK**](https://github.com/hardwario/tower/blob/main/docs/firmware/sdk.md).

## Core Module r1

The first version of the Core Module has two buttons, **BOOT** and **RESET**, and its USB connector leads straight into the processor. The app recognizes it and shows only the firmware that fits it:

- **Relay and light control** is not available for it.
- **Thermostat** works without the LCD Module.
- Wherever this documentation says to press the button, use **BOOT**.

The app prepares the board for new firmware by itself. Only when something else than TOWER firmware runs on it, do it by hand: hold **BOOT**, press and release **RESET**, then release **BOOT**. Windows and Linux also need the [**driver or rule from the installation**](installation.md#install-and-start).

## When a board is not listed

- Try another USB cable. Many cables only charge.
- On Linux, your user has to be in the group `dialout`. See [**Installation**](installation.md#install-and-start).
- On Windows, install the FTDI driver if Windows did not do it by itself.
- Close programs that may hold the board, such as HARDWARIO Playground or a serial terminal.
