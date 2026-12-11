---
slug: settings
title: Settings
title_meta: "Settings (TOWER Bridge)"
description: What each section of the TOWER Bridge settings changes, from language and units to I²C channels, history and the check for updates.
---

# Settings

The **Settings** page in the sidebar holds everything you set once. Changes apply at once; there is no button to save them.

## Sections

| Section | What it sets |
|---|---|
| **General** | **Appearance** (system, light or dark), **Language**, **Date format**, **Time format**, **Decimal separator**, **Temperature unit** (°C or °F), the value next to the menu bar or tray icon and **Open at login**. |
| **Bridge** | Bridge Modules on other computers, such as a Raspberry Pi, that the app can follow. See [**Raspberry Pi**](raspberry-pi.md). |
| **Measurement** | **Sea-level pressure** for the altitude estimate and the **I²C channels** to look for sensors on. |
| **MQTT** | Publishing the readings to an MQTT broker. See [**MQTT**](mqtt.md). |
| **API & MCP** | The local server with the REST API, Prometheus metrics and MCP. See [**API and MCP**](api.md). |
| **LCD Module** | **Signal alerts with the LED** and the actions of the buttons. See [**Module controls**](module-controls.md). |
| **Data** | **Keep history for** and the **Data folder**. See [**Data and export**](data-export.md). |
| **About** | The version and the check for updates. |

## General

**Date format**, **Time format** and **Decimal separator** offer **Automatic**, which follows the language. The date and time format also apply to the XLSX export. The decimal separator changes the numbers in the app, next to the icon and in notifications, but not in exported files.

**Value in menu bar** (macOS) or **Value in tray** (Windows, Linux) chooses the measurement shown next to the icon, so you can see it at a glance. **Icon only** shows no value.

**Open at login** starts TOWER Bridge when you log in. On macOS it works only when the app is in Applications.

## Measurement

**Sea-level pressure** is the reference for the altitude that the app works out from the air pressure. The default is the standard 1013.25 hPa.

**I²C channels** says where to look for the Climate Module and the sensor tags. **Automatic** uses both channels. Choose **Channel 0** or **Channel 1** only when you want the app to ignore the other one. The channels themselves are explained in [**Wiring and I²C channels**](wiring.md).

## Updates

Once a day TOWER Bridge asks GitHub for the newest version and sends nothing else. **About** shows the version, the time of the last check and **Check now**. Switch off **Check for updates** to stop the daily check; **Check now** still works.

When a newer version is out, the menu of the icon starts with **Update Available** and the dashboard shows a banner. The app does not update itself. How to replace the old version is in [**Installation**](installation.md#updates).
