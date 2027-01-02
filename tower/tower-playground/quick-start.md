---
slug: quick-start
title: Quick start
title_meta: "Quick start (TOWER Playground)"
description: The shortest way from a Radio Dongle and a Core Module to the first wireless values in TOWER Playground on Windows, macOS or Linux.
---

# Quick start

This page takes you from a Radio Dongle and a Core Module to the first values that arrive by radio. The Dashboard shows the same steps and notices by itself when each of them is done.

## 1. Install the app

:::info

The first release of TOWER Playground is being prepared. Until it is out, the page with releases has only the command line program `tower`.

:::

Download the file for your system from the [**latest release**](https://github.com/hardwario/tower/releases/latest), install it and start it.

More: [**Installation**](installation.md).

## 2. Make the Radio Dongle the gateway

Plug the Radio Dongle into a USB port and open **Devices**. If the board says that it waits for firmware, click **Install the gateway**. It takes up to a minute. Once the gateway runs, the menu on the left says **Gateway online** at the bottom.

:::note

TOWER uses 868 MHz in Europe and 915 MHz in the United States and Canada. The app starts with the European band. For the other one, open **Nodes**, then **Gateway**, and choose **Change the radio band** before you pair the first node.

:::

## 3. Choose what the Core Module should be

Put the modules you want to use on the Core Module, connect it with the USB cable and click **Choose firmware** on its card. Each firmware says which modules it needs. A Core Module alone works as a **Push button**, which also measures temperature.

<img className="app-screenshot" src="/img/tower-playground/firmware.webp" alt="The choice of firmware for a Core Module: climate monitor, push button, motion detector, relay and light control, thermostat" width="960" height="837" loading="lazy" />

More: [**Devices and firmware**](devices.md).

## 4. Pair it

Click **Pair**, give the node a name and confirm. The node gets its encryption key over the cable and joins the network at once.

More: [**Nodes and pairing**](nodes.md).

## 5. Read the values

Open **Dashboard**. The node has a card there with its first values. Unplug it from the cable, give it batteries and put it where it belongs.

A node on batteries sleeps between its reports. It reports when a value changes enough, and every 15 minutes at the latest. Press its button and it reports at once.

Next: [**Rules**](rules.md) let the nodes work together, and [**Connect other programs**](connect.md) brings their values into Home Assistant and other software.
