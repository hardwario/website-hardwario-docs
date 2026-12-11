---
slug: quick-start
title: Quick start
title_meta: "Quick start (TOWER Bridge)"
description: The shortest way from a Bridge Module in the box to the first values on the TOWER Bridge dashboard on Windows, macOS or Linux.
---

# Quick start

This page takes you from a Bridge Module and a module or tag to the first values on the dashboard. Each step links to the page with the details.

## 1. Check what you need

You need a Bridge Module, a module or tag that TOWER Bridge supports, a micro-USB cable and a computer with Windows, macOS or Linux. The [**Supported modules and tags**](supported-modules.md) page shows whether your module or tag works through the Bridge Module.

More: [**What you need**](index.md#what-you-need).

## 2. Put the modules and tags on the Bridge Module

Put the Climate Module or another module in the stack on the Bridge Module; it is on channel 0. Put the tags on a Tag Module in positions 1L to 3L, which are on channel 1. Two chips with the same address must not share a channel.

More: [**Wiring and I²C channels**](wiring.md).

## 3. Download and start the app

Download the file for your system from the [**latest release**](https://github.com/hardwario/tower-bridge/releases/latest). On Windows, run the `.exe` file. On macOS, drag the app to Applications. On Linux, make the AppImage executable and install the udev rule.

More: [**Installation**](installation.md#install-and-start).

## 4. Connect the Bridge Module

Connect the Bridge Module to the computer with the USB cable. The app finds it and its modules within a few seconds. If another program, such as HARDWARIO Playground, has the Bridge Module open, close it.

More: [**Connect the Bridge Module**](installation.md#connect-the-bridge-module).

## 5. Read the values on the dashboard

The dashboard shows a panel with the latest value and a chart for each measured quantity. The **TOWER Bridge Module** card at the bottom lists the modules found on each channel. By default the app measures every 20 s.

More: [**Dashboard**](dashboard.md).

If no values appear, see [**Troubleshooting**](troubleshooting.md). Alerts, export, MQTT and the other features are listed under [**Where to start**](index.md#where-to-start).
