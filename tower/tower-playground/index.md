---
slug: /tower-playground
title: TOWER Playground
description: TOWER Playground is a desktop app for a TOWER radio network. It installs firmware, pairs nodes, shows their values and runs rules and Node-RED flows.
---

# TOWER Playground

TOWER Playground is a desktop app for a wireless network of TOWER modules. It puts firmware into your boards, pairs them over the radio, shows and records what they measure, and lets them work together. Everything runs on your computer; you need no account and no cloud.

The app runs on Windows, macOS and Linux, in English, Czech, Slovak, German and Polish. Its manual is built in: press <kbd>F1</kbd> on any page.

<img className="app-screenshot" src="/img/tower-playground/dashboard.webp" alt="The TOWER Playground dashboard with cards of five nodes, their values and small charts" width="1200" height="908" />

## What you need

| Item | Why |
|---|---|
| [**Radio Dongle**](../hardware-modules/about-radio-dongle.md) | The **gateway**. It stays in a USB port of the computer and hears all the nodes. |
| [**Core Module**](../hardware-modules/about-core-module.md) | A **node**: a thermometer, a button, a motion detector or a switch, depending on its firmware and the modules on it. |
| A micro-USB cable | Carries the firmware into the Core Module. The cable must carry data, many only charge. |
| A computer | Windows 10 or 11, macOS 11 or newer, or Linux. |

One gateway serves up to 16 nodes. To look around without any hardware, choose **Try the demo** on the Dashboard: the app then shows a small home of simulated nodes.

## What it does

- installs the firmware of the gateway and of the nodes, which comes with the app;
- pairs nodes over a cable or over the air, each with an encryption key of its own;
- shows the current values and keeps their history on your computer, with charts and export to CSV;
- switches relays, lights an LED strip and sets a thermostat;
- runs rules, for example "turn on the light when somebody moves", without programming;
- contains Node-RED for everything that needs more than a rule;
- passes all values to other programs over MQTT, connects Home Assistant, and lets an AI assistant work with the network if you allow it.

## Where to start

| Situation | Page |
|---|---|
| You want to see the first values as quickly as possible | [**Quick start**](quick-start.md) |
| You want to download and install the app | [**Installation**](installation.md) |
| You want to choose, install or update firmware | [**Devices and firmware**](devices.md) |
| You want to add a node, set it up or remove it | [**Nodes and pairing**](nodes.md) |
| You want to read the values, compare nodes or export data | [**Dashboard and history**](dashboard.md) |
| You want something to happen by itself | [**Rules**](rules.md) |
| You want to build your own logic in Node-RED | [**Flows**](flows.md) |
| You want to connect Home Assistant, a script or an AI assistant | [**Connect other programs**](connect.md) |
| You want to see the MQTT messages or what a board logs | [**Messages and console**](messages-console.md) |
| You want to change the language, the gateway or the broker | [**Settings**](settings.md) |
| You want to know how the radio and your data are protected | [**Security**](security.md) |
| You have a kit that worked with HARDWARIO Playground | [**Moving from HARDWARIO Playground**](migration.md) |
| Something does not work | [**Troubleshooting**](troubleshooting.md) |

## TOWER Playground or TOWER Bridge?

Both apps show values from TOWER modules. They use different hardware:

| | TOWER Playground | TOWER Bridge |
|---|---|---|
| Connected to the computer | Radio Dongle | Bridge Module |
| The modules are | anywhere within radio range, on batteries | on the Bridge Module, on the USB cable |
| Firmware | installed from the app | none |

[**TOWER Bridge**](../tower-bridge/index.md) has its own part of this documentation.

## Source code and releases

TOWER Playground is open source under the MIT license.

- [**Releases**](https://github.com/hardwario/tower/releases/latest): the files to download and the list of changes.
- [**Repository**](https://github.com/hardwario/tower): the source code of the app, the firmware and the `tower` command line program.
