---
slug: previous-generation
title: Previous generation of TOWER
sidebar_label: Previous generation
description: "A handbook for TOWER with the C SDK and HARDWARIO Playground: downloads, all the old firmware, a server, MQTT topics, LoRa, your own firmware, and faults."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Previous generation of TOWER

TOWER has new firmware and a new app, [**TOWER Playground**](tower-playground/index.md). The modules are the same. This page is for everybody who still runs what came before: firmware in the C language (the `twr-sdk`) and the app HARDWARIO Playground.

The previous generation is closed. Nothing new is added to it, and its many repositories are now one, [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy). Everything you need to keep it running, repair it or change it is there and on this page. If you start with TOWER now, go to the [**quick start**](tower-playground/quick-start.md) instead.

| I want to… | Go to |
|---|---|
| find out what I have | [Which generation do I have?](#which-generation-do-i-have) |
| know what no longer works | [What still works](#what-still-works) |
| move to the new firmware | [Moving to the present generation](#moving-to-the-present-generation) |
| find a firmware and install it | [All the old firmware](#all-firmware), [Installing firmware](#installing-firmware) |
| add, rename or move nodes | [Pairing a node](#pairing-a-node), [Another computer, another Radio Dongle](#another-computer) |
| run the network without the app | [A server without the app](#on-a-server) |
| connect Home Assistant or a database | [Home Assistant](#home-assistant), [Charts and history](#history) |
| look up a topic | [MQTT topics](#mqtt-topics) |
| configure a LoRa node | [LoRa nodes](#lora) |
| change my own firmware, or build it again | [Building the firmware](#building-the-firmware) |
| repair something | [When something does not work](#troubleshooting) |

## Which generation do I have?

| | Previous | Present |
|---|---|---|
| App | HARDWARIO Playground | TOWER Playground |
| Firmware | Names such as `twr-radio-push-button`, older ones `bcf-radio-push-button` | Names such as **Push button** |
| MQTT topics | `node/push-button:0/…` | `tower/nodes/0x0000ab12/…` |
| Command line | `bcf`, `bcg`, `bch` | `tower` |
| Own firmware | C, `twr-sdk` | Rust, [`hardwario/tower`](https://github.com/hardwario/tower) |

The old app has a red title bar with its name and a gray menu on the left:

<img className="app-screenshot" src="/img/previous-generation/devices-dongle-connected.webp" alt="HARDWARIO Playground 1.6.0, tab Devices: a connected Radio Dongle and one paired node, 1wire-thermometer:0" width="978" height="304" loading="lazy" />

The older names of the same things, from the time of BigClown, are `bc-` and `bcf-` in place of `twr-`, and `bc_` in place of `twr_` in source code. All of it is this generation.

The two generations do not understand each other over the radio. All boards of a network have to be of one generation.

## What still works {#what-still-works}

A network that works keeps working. The nodes, the Radio Dongle, the app and your flows need nothing from the internet. The old app and `bcf` still offer the list of firmware and install from it. Only what downloaded the SDK from our former repositories has ended:

| | Today | What to do |
|---|---|---|
| Nodes, Radio Dongle, flows, dashboard | Work | |
| HARDWARIO Playground 1.6.0 | Works | |
| `bcf`, `bcg`, `bch` from PyPI | Work | |
| Own project with the SDK as a Git submodule | A new clone cannot download the SDK | [Repair the link to the SDK](#sdk-link) |
| Extension HARDWARIO TOWER for VS Code | Builds, installs and shows the log of a project you have; no new projects, no update of the SDK | [Start from a copy of `twr-skeleton`](#building-the-firmware) |
| HARDWARIO Code, HARDWARIO Raspbian | No longer offered | VS Code with the extension; [a server without the app](#on-a-server) |
| HARDWARIO Forum | [Online](https://forum.hardwario.com) | |

## Moving to the present generation

The guide [**Moving from HARDWARIO Playground**](tower-playground/migration.md) leads you through it: which new firmware replaces which old one, how to pair the nodes, and what changes in your flows.

**Move** if your network is made of buttons, climate, CO₂ or motion sensors, relays, LED strips or a thermostat. You get encrypted radio messages, charts and a history in the app, and firmware that is developed further.

**Stay for now** if you need something that has no new firmware yet, such as the [**LoRa Module**](hardware-modules/about-lora-module.md), the [**GPS Module**](hardware-modules/about-gps-module.md) or the [**Encoder Module**](hardware-modules/about-encoder-module.md), or if you depend on firmware of your own in C. The table of [all the old firmware](#all-firmware) shows what has a replacement.

**Do both** if you have two Radio Dongles: one network of each generation can run in the same house. On one computer, run only one of the apps at a time, because both use the MQTT port 1883.

**The way back** is open. Install the old firmware with an erased memory, on the Radio Dongle and on every node, and pair the nodes again:

```bash
bcf flash --device /dev/ttyUSB0 --erase-eeprom firmware.bin
```

For a Core Module R1.x, write `--dfu` in place of `--device /dev/ttyUSB0`.

## Downloads

You can read everything online at [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy):

- [`applications`](https://github.com/hardwario/tower-legacy/tree/main/applications): the source code of the applications
- [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries): the released firmware, ready to install, all versions
- [`sdk`](https://github.com/hardwario/tower-legacy/tree/main/sdk) and [`tools`](https://github.com/hardwario/tower-legacy/tree/main/tools): the SDK, HARDWARIO Playground and the command-line tools
- [`hardware`](https://github.com/hardwario/tower-legacy/tree/main/hardware): schematics of the modules and enclosures for a 3D printer
- [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation): the former documentation, with the SDK guide and all how-to pages

The [**release**](https://github.com/hardwario/tower-legacy/releases/latest) has the files to download:

| File | What is in it |
|---|---|
| `tower-legacy.zip` (350 MB) | All of the above in one file, each former repository with its whole history. |
| `hio-playground-v1.6.0-…` | HARDWARIO Playground 1.6.0 for Windows, macOS and Linux. |

If your project depends on the previous generation, keep a copy of the ZIP file next to it. It needs no internet to build any of the applications.

:::caution

Use HARDWARIO Playground **1.6.0**. Versions 1.7.0 and 2.0.0 have a critical security vulnerability: while the app is running, anyone on your network can read and change the files of your computer. Read the [**security notice**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## All the old firmware {#all-firmware}

The name leads to the source code, the number under it to the files of the last version.

**Which firmware has my node?** Its alias tells you: it is the name of the firmware without `twr-radio-`, and a number, so `push-button:0` runs `twr-radio-push-button`. Where the alias is different, the table says so.

**868 or 915 MHz:** a file with `us915` in its name is for America (915 MHz), one without it for Europe (868 MHz). Ready 915 MHz files exist for the gateway, the push button, the climate monitor, the motion detector and the power controller. [Build the others yourself](#release-build).

### Gateway and ready-made kits {#firmware-kits}

<div className="firmware-table">

| Firmware | What it does | New firmware |
|---|---|---|
| [twr-gateway-radio-dongle](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle)<br/>[1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0) | Gateway in the Radio Dongle | **Gateway** |
| [twr-radio-push-button](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-push-button)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-push-button/v1.6.0) | Button, orientation and temperature | **Push button** |
| [twr-radio-climate-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-climate-monitor)<br/>[1.8.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-climate-monitor/v1.8.0) | Temperature, humidity, illuminance and air pressure from the Climate Module or tags | **Climate monitor** |
| [twr-radio-co2-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-co2-monitor)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-co2-monitor/v1.6.0) | CO₂ Module with tags | **Climate monitor** |
| [twr-radio-air-quality-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-air-quality-monitor)<br/>[1.4.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-air-quality-monitor/v1.4.0) | VOC, temperature, humidity and air pressure on the LCD Module | **Climate monitor** |
| [twr-radio-motion-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-motion-detector)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-motion-detector/v1.7.0) | PIR Module | **Motion and vibration detector** |
| [twr-radio-flood-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-flood-detector)<br/>[1.5.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-flood-detector/v1.5.0) | Up to three LD-81 probes on the Sensor Module | **Meter and soil sensor** |
| [twr-radio-power-controller](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-power-controller)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-power-controller/v1.7.0) | Relay and LED strip on the Power Module; choose the file by your strip, such as `rgbw144` for RGBW with 144 LEDs | **Relay and light control** |
| [twr-radio-lcd-thermostat](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-lcd-thermostat)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-lcd-thermostat/v1.7.0) | Thermostat on the LCD Module | **Thermostat** |
| [twr-generic-node](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-generic-node)<br/>[1.11.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-generic-node/v1.11.0) | One firmware for many modules; the file `battery` for battery nodes, `power-module-…` for the Power Module | By the modules you use |

</div>

### Everything else {#firmware-others}

<details className="plain-details">
<summary>Other sensors and controllers over the radio</summary>

<div className="firmware-table">

| Firmware | What it does | New firmware |
|---|---|---|
| [twr-radio-soil-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-soil-sensor)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-soil-sensor/v1.6.0) | Soil moisture and temperature | **Meter and soil sensor** |
| [twr-radio-pulse-counter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pulse-counter)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pulse-counter/v1.1.0) | Pulses of a water, gas or electricity meter; alias `radio-pulse-counter` | **Meter and soil sensor** |
| [twr-radio-door-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-door-sensor)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-door-sensor/v1.0.0) | Two door or window contacts | **Meter and soil sensor** |
| [twr-radio-1wire-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-1wire-thermometer)<br/>[1.2.1](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-1wire-thermometer/v1.2.1) | DS18B20 thermometers | **Meter and soil sensor** |
| [twr-radio-1wire-thermometer-ice](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-1wire-thermometer-ice)<br/>[1.0.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-1wire-thermometer-ice/v1.0.2) | DS18B20 thermometers for low temperatures |  |
| [twr-radio-ds18b20-with-lcd](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-ds18b20-with-lcd)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-ds18b20-with-lcd/v1.2.0) | DS18B20 thermometers with the LCD Module; alias `printer-temperature-monitor` |  |
| [twr-radio-pt1000-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pt1000-thermometer)<br/>[1.3.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pt1000-thermometer/v1.3.2) | PT1000 thermometer |  |
| [twr-radio-pool-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pool-sensor)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pool-sensor/v1.2.0) | Water temperature in a pool, air and light; alias `radio-pool-sensor` |  |
| [twr-radio-shock-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-shock-sensor)<br/>[1.1.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-shock-sensor/v1.1.2) | Shocks of a door, a table or a machine | **Motion and vibration detector** |
| [twr-radio-move-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-move-detector)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-move-detector/v1.1.0) | Movement along one axis, one file for each; alias `x-axis-detector` | **Motion and vibration detector** |
| [twr-radio-wind-and-rain-station](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-wind-and-rain-station)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-wind-and-rain-station/v1.1.0) | Wind speed and direction, rainfall; alias `wind-station` |  |
| [twr-radio-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-maxbotix-ultrasound-distance)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-maxbotix-ultrasound-distance/v1.0.0) | Distance, MaxBotix ultrasonic sensor; alias `ultrasound-distance` |  |
| [twr-radio-sensor-module-analog-inputs](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-sensor-module-analog-inputs)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-sensor-module-analog-inputs/v1.0.0) | Voltage on the three inputs of the Sensor Module; alias `sensor-module` |  |
| [twr-radio-ir-co2-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-ir-co2-monitor)<br/>[1.0.5](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-ir-co2-monitor/v1.0.5) | Another infrared CO₂ sensor |  |
| [twr-radio-lcd-as504x-absolute-encoder](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-lcd-as504x-absolute-encoder)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-lcd-as504x-absolute-encoder/v1.1.0) | Angle from an AS504x encoder, with the LCD Module; alias `magnetic-encoder` |  |
| [twr-radio-key-code](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-key-code)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-key-code/v1.2.0) | Keypad for a code; alias `code-terminal` |  |
| [twr-radio-modbus-relay](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-modbus-relay)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-modbus-relay/v1.1.0) | Eight relays on RS-485; alias `twr-rs485-relay` |  |
| [twr-radio-window-servo-control](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-window-servo-control)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-window-servo-control/v1.1.0) | Servo that opens a window; alias `window-servo` |  |
| [twr-radio-stem-power-controller](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-stem-power-controller)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-stem-power-controller/v1.0.0) | Classroom power controller |  |
| [twr-radio-presenter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-presenter)<br/>[1.3.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-presenter/v1.3.0) | Button as a remote control for slides; alias `radio-presenter` |  |
| [twr-radio-led-strip-sound-level-meter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-led-strip-sound-level-meter)<br/>source code only | Sound level on an LED strip; alias `noise` |  |

</div>

</details>

<details className="plain-details">
<summary>LoRaWAN</summary>

None of these has new firmware yet. See [LoRa nodes](#lora) for their configuration.

<div className="firmware-table">

| Firmware | What it does |
|---|---|
| [twr-lora-climate-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-climate-monitor)<br/>[1.5.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-climate-monitor/v1.5.0) | Temperature, humidity, illuminance and air pressure |
| [twr-lora-push-button](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-push-button)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-push-button/v1.2.0) | Button |
| [twr-lora-1wire-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-1wire-thermometer)<br/>[1.3.1](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-1wire-thermometer/v1.3.1) | DS18B20 thermometers |
| [twr-lora-ds18b20-with-lcd](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-ds18b20-with-lcd)<br/>source code only | DS18B20 thermometers with the LCD Module |
| [twr-lora-soil-moisture-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-soil-moisture-sensor)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-soil-moisture-sensor/v1.1.0) | Soil moisture |
| [twr-lora-pulse-counter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-pulse-counter)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-pulse-counter/v1.2.0) | Pulses of a meter |
| [twr-lora-air-quality-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-air-quality-monitor)<br/>source code only | Air quality |
| [twr-lora-iaq-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-iaq-monitor)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-iaq-monitor/v1.1.0) | Indoor air quality |
| [twr-lora-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-maxbotix-ultrasound-distance)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-maxbotix-ultrasound-distance/v1.1.0) | Distance, MaxBotix ultrasonic sensor |
| [twr-lora-class-c-relay](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-class-c-relay)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-class-c-relay/v1.2.0) | Relay that listens all the time (class C) |
| [twr-lora-tester](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-tester)<br/>[1.13.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-tester/v1.13.0) | Tester of the LoRaWAN coverage |
| [twr-lora-tester-lcd-gps-ttnmapper](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-tester-lcd-gps-ttnmapper)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-tester-lcd-gps-ttnmapper/v1.1.0) | Tester with the LCD Module and GPS for TTN Mapper |

</div>

</details>

<details className="plain-details">
<summary>Without a radio, demos and examples</summary>

<div className="firmware-table">

| Firmware | What it does |
|---|---|
| [twr-skeleton](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-skeleton)<br/>source code only | Empty project to start your own firmware from |
| [twr-lcd-clock-with-stopwatch](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lcd-clock-with-stopwatch)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lcd-clock-with-stopwatch/v1.1.0) | Clock and stopwatch on the LCD Module |
| [twr-lcd-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lcd-maxbotix-ultrasound-distance)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lcd-maxbotix-ultrasound-distance/v1.1.0) | Distance on the LCD Module |
| [twr-infra-grid-lcd-mirror](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-infra-grid-lcd-mirror)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-infra-grid-lcd-mirror/v1.2.0) | Thermal picture of the Infra Grid Module on the LCD Module |
| [twr-game-snake](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-game-snake)<br/>[1.3.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-game-snake/v1.3.0) | Snake on the LCD Module |
| [twr-ping-pong-table](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-ping-pong-table)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-ping-pong-table/v1.1.0) | Score of a ping-pong table on an LED strip |
| [twr-gps-demo](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gps-demo)<br/>source code only | GPS Module |
| [twr-usb-rs485-module](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-usb-rs485-module)<br/>source code only | USB to RS-485 |
| [twr-usb-hc-sr04-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-usb-hc-sr04-ultrasound-distance)<br/>source code only | Distance, HC-SR04 sensor, over USB |
| [twr-at-universal-tester](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-at-universal-tester)<br/>source code only | Tester from our production |
| [twr-tester-chester-x0](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-tester-chester-x0)<br/>source code only | Tester from our production |

</div>

</details>

## Keeping an existing network running

Every node sends its messages by radio to the Radio Dongle. The app, or the service `bcg` on a server, turns them into MQTT messages, and everything else works with those.

```mermaid
flowchart LR
  N([Core Module]) <-->|868 / 915 MHz| D[Radio Dongle]
  D <-->|USB| P["HARDWARIO Playground<br/>/ bcg"]
  P <-->|MQTT| B[MQTT broker]
  B <--> R[Node-RED]
  B <--> H[Home Assistant]
  classDef hero stroke-width:1.5px;
  classDef ext stroke-dasharray:4 3;
  class P hero;
  class H ext;
```

### HARDWARIO Playground {#playground}

| Tab | What it is for |
|---|---|
| **Devices** | Connects the Radio Dongle; pairs, renames and removes nodes. |
| **Bridge** | Connects the [Bridge Module](hardware-modules/about-bridge-module.md). |
| **Messages** | Shows the MQTT messages and sends one. |
| **Functions** | Node-RED 3.0, where you connect messages with actions. |
| **Dashboard** | Shows the page you made from the `dashboard` blocks. |
| **Firmware** | Installs firmware on a board. |

The app runs its own MQTT broker on port **1883** and Node-RED on port **1880**. Both are open only to programs on the same computer, with no password. In a web browser on that computer, the editor is at `http://127.0.0.1:1880` and the dashboard at `http://127.0.0.1:1880/ui`. If another broker runs on port 1883 already, the app uses that one.

**Ready-made flows.** In **Functions**, open the menu at the top right, choose **Import**, then **Local**. There are four: CO2 Monitor, Climate Monitor, Motion Detector and Power Controller. Each draws its values on the **Dashboard** tab:

<img className="app-screenshot" src="/img/previous-generation/dashboard-tab.webp" alt="Dashboard of HARDWARIO Playground: gauges with temperature, CO2 and humidity, and a chart of CO2 over a day" width="695" height="648" loading="lazy" />

<details className="plain-details">
<summary>Example: a button switches a relay</summary>

Every click of `push-button:0` switches the relay of `power-controller:0` on or off. Copy the text, and in **Functions** choose **Import** in the menu, paste it, click **Import** and then **Deploy**.

```json
[
  {"id": "b1", "type": "mqtt in", "name": "Button clicked", "topic": "node/push-button:0/push-button/-/event-count", "qos": "1", "broker": "mq", "x": 160, "y": 80, "wires": [["f1"]]},
  {"id": "f1", "type": "function", "name": "Switch over", "func": "const on = !context.get(\"on\");\ncontext.set(\"on\", on);\nmsg.payload = on;\nreturn msg;", "outputs": 1, "x": 360, "y": 80, "wires": [["o1"]]},
  {"id": "o1", "type": "mqtt out", "name": "Relay", "topic": "node/power-controller:0/relay/-/state/set", "qos": "1", "retain": "false", "broker": "mq", "x": 530, "y": 80, "wires": []},
  {"id": "mq", "type": "mqtt-broker", "name": "", "broker": "127.0.0.1", "port": "1883", "keepalive": "60", "cleansession": true}
]
```

</details>

**Backup.** Your flows are in the file `node-red/flows.json`, their passwords in `node-red/flows_cred.json`, and the settings of the app in `settings.json`. Copy the whole folder:

| System | Folder |
|---|---|
| Windows | `%APPDATA%\HARDWARIO Playground` |
| macOS | `~/Library/Application Support/HARDWARIO Playground` |
| Linux | `~/.config/HARDWARIO Playground` |

### Installing firmware {#installing-firmware}

HARDWARIO Playground and `bcf` have a list of the old firmware and download what you choose. The files are also in [the table below](#all-firmware).

<Tabs groupId="legacy-flash">
<TabItem value="app" label="HARDWARIO Playground">

1. Connect the board with a USB cable. If it is the Radio Dongle, click **Disconnect** on the **Devices** tab first.
2. Open the **Firmware** tab and choose the firmware and its version. To use a `.bin` file of your own, click the three dots next to **Show all**.
3. Choose the board under **Device** and click **Flash firmware**.

<img className="app-screenshot" src="/img/previous-generation/playground-firmware.webp" alt="Tab Firmware of HARDWARIO Playground: the button with three dots next to Show all opens a file" width="981" height="587" loading="lazy" />

</TabItem>
<TabItem value="bcf" label="Command line">

[`uv`](https://docs.astral.sh/uv/) installs the tool `bcf`. It takes a name from its list, a file or a web address:

```bash
uv tool install bcf
bcf devices
bcf flash --device /dev/ttyUSB0 hardwario/twr-radio-push-button:latest
```

On Windows, the port is for example `COM3`. The very first command ends with `Error load source yml`; run it once more. Other useful commands:

| Command | What it does |
|---|---|
| `bcf search radio` | Lists the firmware with `radio` in its name. |
| `bcf flash --device PORT --log firmware.bin` | Installs the firmware and shows its log. |
| `bcf flash --device PORT --erase-eeprom firmware.bin` | Also erases the memory with the pairing and the settings. |
| `bcf log --device PORT` | Shows the log of a board. |
| `bcf reset --device PORT` | Restarts a board. |
| `bcf eeprom --device PORT --read memory.bin` | Saves the memory with the pairing and the settings to a file. |

</TabItem>
<TabItem value="dfu" label="Core Module R1.x">

The Core Module R1.x has two buttons and its own USB. It needs the program `dfu-util`, the [**DFU mode**](hardware-modules/about-core-module.md#core-module-r1x) and the option `--dfu`:

```bash
bcf flash --dfu firmware.bin
```

</TabItem>
</Tabs>

### Pairing a node {#pairing-a-node}

A node asks to be paired only at its start. That is why you have to disconnect its power first.

1. Disconnect the node from its power: remove the batteries, the USB cable or the power adapter.
2. In HARDWARIO Playground, open the **Devices** tab, connect the Radio Dongle and click **Start pairing**. The button turns red.
3. Connect the power of the node. Its LED lights up for two seconds, the LED of the Radio Dongle for one second, and the node appears in the list.
4. Repeat it with the other nodes, then end the pairing with the same button.

One Radio Dongle holds 31 nodes. If it is full, its LED stays on for five seconds and the node is not added: remove a node you don't use.

**Names.** A node gets its alias from its firmware and a number, such as `push-button:0`. **Rename** gives it another one, for example `kitchen`. The alias is a part of every topic, so change it in your flows too.

### Another computer, another Radio Dongle {#another-computer}

The list of paired nodes and their names is in the memory of the Radio Dongle, not in the computer.

- **Another computer:** move the Radio Dongle, install the app and copy the [folder with your flows](#playground). You don't have to pair anything again.
- **Another Radio Dongle:** install [`twr-gateway-radio-dongle`](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle) [1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0) on it and pair every node again. The numbers start at 0 again: pair the nodes in the same order, or rename them, and your flows need no change.
- **Two Radio Dongles** on one computer: the app works with one. On a server, run one `bcg` for each, with its own `name`.

### A server without the app {#on-a-server}

Three programs do the work of HARDWARIO Playground on a Raspberry Pi or another computer that is always on: the MQTT broker Mosquitto, the gateway service `bcg` and the tool `bch`. The commands are for Debian, Ubuntu and Raspberry Pi OS.

**1. Install the programs.** `bcg` needs Python 3.11 or older; `uv` downloads it by itself.

```bash
sudo apt install mosquitto mosquitto-clients curl
curl -LsSf https://astral.sh/uv/install.sh | sh
source ~/.local/bin/env
uv tool install --python 3.11 bcg
uv tool install bch
uv tool install bcf
sudo usermod -aG dialout $USER
mkdir -p ~/tower
```

Log out and in again, so that the new group takes effect.

**2. Describe the gateway.** Find the Radio Dongle under its permanent name with `ls /dev/serial/by-id/`. Write the file `~/tower/bcg.yaml`, with that name in the first line:

```yaml
device: /dev/serial/by-id/usb-…
name: usb-dongle
mqtt:
  host: 127.0.0.1
  port: 1883
```

**3. Run it as a service,** which starts with the computer and restarts by itself when something fails:

```bash
sudo tee /etc/systemd/system/bcg.service <<U
[Unit]
Description=TOWER gateway service (bcg)
After=network.target mosquitto.service

[Service]
User=$USER
ExecStart=$HOME/.local/bin/bcg -c $HOME/tower/bcg.yaml
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
U
sudo systemctl enable --now bcg
journalctl -u bcg -f
```

**4. Pair the nodes and watch their messages:**

| Command | What it does |
|---|---|
| `bch gw list` | Shows the gateway. |
| `bch pairing --start`, `bch pairing --stop` | Starts and ends the pairing. |
| `bch node list` | Shows the nodes. |
| `bch node rename push-button:0 kitchen` | Gives a node another name. |
| `bch node remove kitchen` | Removes a node. |
| `bch sub` | Shows all messages; `bch sub "node/kitchen/#"` those of one node. |

**5. Open the broker to your network,** if other computers need it. Mosquitto accepts only programs on the same computer until you tell it otherwise. Give it a password at the same time:

```bash
sudo mosquitto_passwd -c /etc/mosquitto/passwd tower
sudo chown mosquitto: /etc/mosquitto/passwd
sudo tee /etc/mosquitto/conf.d/tower.conf <<U
listener 1883
password_file /etc/mosquitto/passwd
U
sudo systemctl restart mosquitto
```

Then add `username: tower` and `password: …` under `mqtt:` in `bcg.yaml`, protect the file with `chmod 600 ~/tower/bcg.yaml`, and restart the service with `sudo systemctl restart bcg`. `bch` takes the options `--mqtt-username` and `--mqtt-password`.

Node-RED for your flows is not a part of this; its [**guide for Raspberry Pi**](https://nodered.org/docs/getting-started/raspberrypi) installs it. Import the `flows.json` from the app there.

### Home Assistant {#home-assistant}

Home Assistant reads the nodes from the broker. It needs the integration **MQTT**, connected to your broker, and a few lines in `configuration.yaml`:

```yaml
mqtt:
  sensor:
    - name: Living room temperature
      unique_id: climate_monitor_0_temperature
      state_topic: node/climate-monitor:0/thermometer/0:0/temperature
      unit_of_measurement: "°C"
      device_class: temperature
  switch:
    - name: Heater
      unique_id: power_controller_0_relay
      state_topic: node/power-controller:0/relay/-/state
      command_topic: node/power-controller:0/relay/-/state/set
      payload_on: "true"
      payload_off: "false"
```

The broker inside HARDWARIO Playground is open only to the same computer. For Home Assistant on another one, use [a server](#on-a-server).

### Charts and history {#history}

The **Dashboard** tab forgets its charts when the app closes. To keep the values, the tool [`mqtt2influxdb`](https://github.com/hardwario/mqtt2influxdb) writes them to the database InfluxDB, and Grafana draws them. Version 2 is for InfluxDB 3, version 1.5.2 for InfluxDB 1.x. The former guides are in the archive: [MQTT storage](https://github.com/hardwario/tower-legacy/tree/main/documentation/command-line-tools/mqtt-to-influx-db.md) and [Grafana](https://github.com/hardwario/tower-legacy/tree/main/documentation/platform-integrations/grafana-visualization.md).

## MQTT topics

- `{id}` is the alias of the node, such as `push-button:0`, or its ID of 12 hexadecimal digits.
- `{name}` is the name of the gateway, `usb-dongle` for the Radio Dongle.
- Every payload is JSON: a text is in quotes (`"#250000"`), an empty payload means `null`.

Try it on the computer with the app. The first command shows everything the nodes say, the second one switches a relay on:

```bash
mosquitto_sub -v -t 'node/#'
mosquitto_pub -t 'node/power-controller:0/relay/-/state/set' -m 'true'
```

### What nodes report {#node-topics}

| Value | Topic |
|---|---|
| Firmware and its version | `node/{id}/info` |
| Battery voltage (V) | `node/{id}/battery/-/voltage` |
| Temperature, Core Module (°C) | `node/{id}/thermometer/0:1/temperature` |
| Temperature, Climate Module or tag (°C) | `node/{id}/thermometer/0:0/temperature` |
| Temperature set on the thermostat (°C) | `node/{id}/thermometer/set-point/temperature` |
| Relative humidity (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Illuminance (lx) | `node/{id}/lux-meter/0:0/illuminance` |
| Air pressure (Pa), altitude (m) | `node/{id}/barometer/0:0/pressure`, `…/altitude` |
| CO₂ (ppm) | `node/{id}/co2-meter/-/concentration` |
| Button: clicks, holds, length of a hold | `node/{id}/push-button/-/event-count`, `…/hold-count`, `…/hold-duration` |
| Buttons of the LCD Module | `node/{id}/push-button/lcd:left/event-count`, `…/lcd:right/event-count` |
| Motion | `node/{id}/pir/-/event-count` |
| Vibration | `node/{id}/accelerometer/-/event-count` |

In `0:4`, the first number is the I²C bus and the second one stands for the revision of the sensor and its address.

**How often?** Most nodes measure every few seconds and report every 15 minutes, or at once when the value changes: the temperature by 0.2 °C, in the motion detector by 1 °C. CO₂ and soil moisture come every 5 minutes, motion at most once a minute, the battery voltage once an hour. After its start, a node reports more often for a while.

### Topics of single applications {#application-topics}

<details className="plain-details">
<summary>Show the topics</summary>

| Alias | Topics after `node/{id}/` |
|---|---|
| `1wire-thermometer` | `thermometer/{sensor}/temperature`, with the address of each DS18B20 |
| `soil-sensor` | `soil-sensor/{sensor}/temperature`, `…/moisture`, `…/raw` |
| `radio-pulse-counter` | `pulse-counter/a/count`, every 5 minutes |
| `flood-detector` | `flood-detector/a/alarm`, `…/b/alarm`, `…/c/alarm`: `true` or `false` |
| `door-sensor` | `door-sensor/a/state`, `…/b/state`: `true` is open |
| `air-quality-monitor` | `voc-lp-sensor/0:0/tvoc` (ppb) |
| `motion-detector` | `presence/-/state`, `presence/-/events`, `orientation` |
| `push-button` | `orientation` |
| `co2-monitor` | `co2-meter/-/calibration`: `"start"`, the remaining steps, `"end"` |
| `wind-station` | `wind/speed/current`, `wind/speed/maximal`, `wind/direction/degrees`, `rainfall/interval/mm`, `rainfall/total/mm`, `battery/standard/voltage` or `battery/mini/voltage` |
| `ultrasound-distance` | `distance/-/centimeters` |
| `pt1000-thermometer` | `temperature`, `battery/warning` |
| `sensor-module` | `sensormodule/a/voltage`, `…/b/voltage`, `…/c/voltage` |
| `ir-co2-monitor` | `concentration`, `concentration/ppm`, `temperature` |
| `magnetic-encoder` | `encoder/-/rotation` |
| `code-terminal` | `code` |
| `window-servo` | `servo/-/opened`, `servo/-/closed`, `servo/-/safety-stop` |
| `twr-rs485-relay` | to set: `rs485-relay/q1/state/set` to `…/q8/state/set` |
| `stem-power-controller` | to set: `led-strip/0/color/set` to `led-strip/10/color/set` |

</details>

### What you can set {#set-topics}

| What | Topic | Example |
|---|---|---|
| Relay, Power Module | `node/{id}/relay/-/state/set`, `…/get` | `true` |
| Relay, Relay Module | `node/{id}/relay/0:0/state/set`, `…/get` | `false` |
| Second Relay Module | `node/{id}/relay/0:1/state/set`, `…/get` | `true` |
| Pulse, Relay Module (ms) | `node/{id}/relay/0:0/pulse/set` | `{"duration": 200, "direction": true}` |
| LED, Core Module | `node/{id}/led/-/state/set`, `…/get` | `true` |
| LED strip: brightness (%) | `node/{id}/led-strip/-/brightness/set` | `50` |
| LED strip: color, with white in brackets | `node/{id}/led-strip/-/color/set` | `"#250000"`, `"#250000(80)"` |
| LED strip: parts | `node/{id}/led-strip/-/compound/set` | `[20, "#ff0000", 20, "#00ff00"]` |
| LED strip: effect | `node/{id}/led-strip/-/effect/set` | `{"type": "rainbow", "wait": 50}` |
| LED strip: thermometer | `node/{id}/led-strip/-/thermometer/set` | `{"temperature": 22.5, "min": -20, "max": 50}` |
| LCD Module: text | `node/{id}/lcd/-/text/set` | `{"x": 5, "y": 10, "text": "HARDWARIO", "font": 15}` |
| LCD Module: clear | `node/{id}/lcd/-/screen/clear` | |

- The effects are `test`, `rainbow`, `rainbow-cycle`, `theater-chase-rainbow`, and with a `color` also `color-wipe`, `theater-chase`, `stroboscope`, `icicle` and `pulse-color`.
- The sizes of the font are 11, 13, 15, 24, 28 and 33.
- A node on batteries sleeps and hears a command only for a moment after its own message. The relay and the LED strip are for nodes with permanent power, which listen all the time.

### The gateway {#gateway-topics}

| What | Topic and payload | Answer |
|---|---|---|
| About the gateway | `gateway/all/info/get` | `gateway/{name}/info` |
| Start pairing | `gateway/{name}/pairing-mode/start` | `gateway/{name}/attach` with the ID of every new node |
| Stop pairing | `gateway/{name}/pairing-mode/stop` | `gateway/{name}/pairing-mode` |
| List of nodes | `gateway/{name}/nodes/get` | `gateway/{name}/nodes` |
| Add a node | `gateway/{name}/nodes/add` `"{id}"` | `gateway/{name}/attach` |
| Remove a node | `gateway/{name}/nodes/remove` `"{id}"` | `gateway/{name}/detach` |
| Remove all nodes | `gateway/{name}/nodes/purge` | `gateway/{name}/nodes` |
| Rename a node | `gateway/{name}/alias/set` `{"id": "{id}", "alias": "kitchen"}` | `gateway/{name}/alias/set/ok` |

## LoRa nodes {#lora}

A node with the [**LoRa Module**](hardware-modules/about-lora-module.md) is configured over USB. Connect its Core Module and open its serial port in a terminal program: 115200 baud, 8N1, every line ended with CR and LF. Then register the node in your LoRaWAN network with the same values.

| Command | What it does |
|---|---|
| `AT$HELP` | Lists the commands of the firmware. |
| `AT$DEVEUI?` | Shows the DevEUI of the node. |
| `AT$APPEUI=…`, `AT$APPKEY=…` | Sets the AppEUI and the AppKey for the OTAA activation. |
| `AT$MODE=1` | OTAA activation; `0` is ABP. |
| `AT$BAND=5` | EU868; `8` is US915. |
| `AT$NWK=1` | Public network, such as The Things Network; `0` is a private one. |
| `AT$JOIN` | Joins the network and answers `$JOIN_OK` or `$JOIN_ERROR`. |

If the node does not join, check `AT$NWK` first: it is the most common cause. `AT$DEBUG=1` shows the communication with the modem, `AT$FRESET` returns the modem to its factory settings.

The payload of each firmware is described in the README in [its folder](https://github.com/hardwario/tower-legacy/tree/main/applications), often with a ready decoder in Python or JavaScript next to it (files such as `decode.py`, `decoder.js` or `ttn.js`).

## Building the firmware

You need Git, CMake, Ninja and the GNU Arm Embedded Toolchain (`arm-none-eabi-gcc`).

```bash
git clone https://github.com/hardwario/tower-legacy.git
cd tower-legacy/applications/twr-radio-push-button
cmake -B obj/debug -G Ninja -DTYPE=debug -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/debug
bcf flash --device /dev/ttyUSB0 --log out/debug/firmware.bin
```

In each application, `sdk` is a link to the folder `sdk/twr-sdk`. On Windows, replace it by a copy of that folder. For firmware of your own, copy the folder `twr-skeleton`; your code goes to `src/application.c`.

**To learn the SDK,** read the [guide](https://github.com/hardwario/tower-legacy/tree/main/documentation/firmware-sdk) and its 29 [how-to pages](https://github.com/hardwario/tower-legacy/tree/main/documentation/firmware-sdk/how-to), from a button to a soil sensor, and try the [examples](https://github.com/hardwario/tower-legacy/tree/main/sdk/twr-sdk/_examples).

**In VS Code,** the extension [**HARDWARIO TOWER**](https://marketplace.visualstudio.com/items?itemName=HARDWARIO.hardwario-tower) has buttons for the same steps: build, install, log and debugging with J-Link.

### Release build and 915 MHz {#release-build}

The debug build shows a log. The release build is smaller, restarts by itself after an error and reports its version:

```bash
FW_VERSION=v1.0.0 cmake -B obj/release -G Ninja -DTYPE=release -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/release
```

The result is `out/release/firmware.bin`. For America, put `BAND=915` in front of the `cmake` command. Every board of the network, the Radio Dongle too, has to have the same band.

### When your project cannot find the SDK {#sdk-link}

Projects of this generation have the SDK as a Git submodule from a repository that is gone. A new clone then ends with an empty folder `sdk`. Replace the link by the files:

```bash
git clone --depth 1 https://github.com/hardwario/tower-legacy.git
cd my-project
git rm --cached sdk
rm -rf sdk .gitmodules
cp -R ../tower-legacy/sdk/twr-sdk sdk
git add -A -f sdk
git commit -am "SDK as plain files"
```

If your project has other submodules too, keep the file `.gitmodules` and delete only the part about `sdk` in it.

This gives you the last SDK, from October 2023. An older project may not build with it, mainly one with a `Makefile`, which the SDK does not have since September 2022. Such a project needs its own version of the SDK. It is in `tower-legacy.zip`, which has the whole history:

```bash
cd my-project
git config submodule.sdk.url "/path/to/tower-legacy/sdk/twr-sdk"
git -c protocol.file.allow=always submodule update --init
```

**Code with the prefix `bc_`** is from before December 2020, when the functions were renamed to `twr_`. You need not rewrite it: include `bcl.h`, which the last SDK still has and which translates the old names.

## When something does not work {#troubleshooting}

| What you see | What to do |
|---|---|
| The Radio Dongle is not in the list | Try another cable and port. On Linux, add your user to the group `dialout`. On Windows, install the [**FTDI driver**](https://ftdichip.com/drivers/vcp-drivers/). |
| **Connect** ends with an error | Another program uses the port: close TOWER Playground, `bcg` or a terminal. If that does not help, install [`twr-gateway-radio-dongle`](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle) [1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0) on the Radio Dongle. |
| A node does not appear when you pair it | Its power has to be off before you start, and the pairing on. Check that the node and the Radio Dongle have firmware of the same generation and the same band. |
| The LED of the Radio Dongle stays on for five seconds | The Radio Dongle is full: it holds 31 nodes. |
| Messages stopped after you renamed a node | The name is a part of the topic. Change it in your flows. |
| A relay does not react | The payload has to be `true` or `false`, not `on` or `1`. The node needs permanent power and firmware that listens, such as `twr-radio-power-controller`. |
| A temperature comes only now and then | It is normal: see [how often nodes report](#node-topics). |
| CO₂ is too high or too low | Calibrate it (firmware `twr-radio-co2-monitor`): take the node outdoors and hold its button. The LED blinks for about 36 minutes; leave the node there until it stops. Another hold ends it early. |
| The list on the **Firmware** tab is empty | The app downloads it at its start. Connect the computer to the internet and start the app again, or [install the firmware from a file](#installing-firmware). |
| A flow does not start, or the app reports the port 1883 | Another broker runs on the computer, TOWER Playground too. Close one of them. |
| The LED of a board repeats short and long flashes as SOS | The firmware stopped on an error. Look at the reason with `bcf log`. |
| `bcg` does not install | It needs Python 3.11 or older: `uv tool install --python 3.11 bcg`. |

Did you not find it here? Look into the [**former documentation**](https://github.com/hardwario/tower-legacy/tree/main/documentation) or ask at the [**HARDWARIO Forum**](https://forum.hardwario.com).
