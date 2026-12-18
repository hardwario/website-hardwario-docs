---
slug: /tower-bridge
title: TOWER Bridge
description: TOWER Bridge is a desktop app that reads HARDWARIO TOWER modules and tags through the Bridge Module over USB, with no firmware to write.
---

# TOWER Bridge

TOWER Bridge is a desktop app that reads TOWER modules and tags through the [**Bridge Module**](../hardware-modules/about-bridge-module.md) over USB. You do not program a Core Module: put the modules on the Bridge Module, plug it into the computer and the values appear.

The app runs on Windows, macOS and Linux, in English, Czech, Slovak, German and Polish. It suits anyone who wants to see and record measurements from TOWER modules on a computer, for example with a kit built around the Bridge Module.

<img className="app-screenshot" src="/img/tower-bridge/dashboard.webp" alt="The TOWER Bridge dashboard with the relay control and temperature and humidity charts from a Climate Module and a Humidity Tag" width="1200" height="780" />

## What you need

| Item | Why |
|---|---|
| [**Bridge Module**](../hardware-modules/about-bridge-module.md) | Connects the modules and tags to the computer over USB. |
| [**A supported module or tag**](supported-modules.md) | Something to measure with, for example a Climate Module or a Humidity Tag. |
| A micro-USB cable | Powers the Bridge Module and carries the data. |
| A computer | Windows 10 or 11, macOS 11 or newer, or Linux. |

## What it does

- shows the current values on a dashboard and draws charts of their history;
- stores every reading and exports the history as CSV or XLSX;
- notifies you when a value leaves its range;
- switches a Relay Module, shows the position from a GPS Module on a map and writes a URL to an NFC Tag;
- shares the readings over MQTT, a REST API, Prometheus metrics and MCP (a protocol that lets AI assistants read the sensors);
- runs without a window as `tower-bridge-cli`, in a terminal or as a service on a Raspberry Pi.

MQTT, the REST API, Prometheus metrics and MCP are off until you switch them on.

## Where to start

| Situation | Page |
|---|---|
| You want to see the first values as quickly as possible | [**Quick start**](quick-start.md) |
| You want to download the app and start it for the first time | [**Installation**](installation.md) |
| You want to know whether the app works with your module or tag | [**Supported modules and tags**](supported-modules.md) |
| You want to know where to plug the modules and tags in and which channel they are on | [**Wiring and I²C channels**](wiring.md) |
| You want to read the values and charts on the dashboard | [**Dashboard**](dashboard.md) |
| You want to switch the relay, follow the GPS position or write the NFC Tag | [**Module controls**](module-controls.md) |
| You want to look back at the history or export it to CSV or XLSX | [**Data and export**](data-export.md) |
| You want a notification when a value leaves its range | [**Alerts**](alerts.md) |
| You want to change the language, units, I²C channels or the check for updates | [**Settings**](settings.md) |
| You want to send the readings to Home Assistant, Node-RED or another MQTT client | [**MQTT**](mqtt.md) |
| You want to read the values from a script, Prometheus, an AI assistant or a phone | [**API and MCP**](api.md) |
| You want to use TOWER Bridge in a terminal or from scripts | [**Command line**](command-line.md) |
| You want to run `tower-bridge-cli` as a service on a Raspberry Pi and follow it from another computer | [**Raspberry Pi**](raspberry-pi.md) |
| The app does not find the Bridge Module, the sensors or the values look wrong | [**Troubleshooting**](troubleshooting.md) |

## Source code and releases

TOWER Bridge is open source under the MIT license.

- [**Releases**](https://github.com/hardwario/tower-bridge/releases/latest): the files to download and the list of changes.
- [**Repository**](https://github.com/hardwario/tower-bridge): the source code and the reference for the command line, MQTT and the API.
