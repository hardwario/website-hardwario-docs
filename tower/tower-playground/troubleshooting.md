---
slug: troubleshooting
title: Troubleshooting
title_meta: "Troubleshooting (TOWER Playground)"
description: What to do when the gateway is not online, a TOWER node does not pair or stays silent, or a board is missing in TOWER Playground.
---

# Troubleshooting

## The gateway

| What you see | What to do |
|---|---|
| **Gateway online** is not in the menu | Check that the Radio Dongle is plugged in. A message at the top of the page says what it needs. |
| Another program holds the Radio Dongle | Close HARDWARIO Playground, `tower gateway`, `tower console` or a serial terminal. The app tries again by itself. |
| The MQTT broker could not start | Another program uses its port, often Mosquitto. Close it, or change **Port** in **Settings**, under **More**. |
| The Radio Dongle has firmware from another version | Install the gateway again on [**Devices**](devices.md). The nodes stay paired. |

## Pairing

| What you see | What to do |
|---|---|
| The LED does not blink fast after 5 seconds | A new board has no firmware yet: install it on [**Devices**](devices.md). If the node is already paired and its gateway answers, remove it there first, then hold the button again. |
| The LED blinks fast, then stops, and nothing is paired | The time is over, the gateway is too far away, or the two boards use different radio bands. Try again closer to the gateway, or pair over the cable. |
| The node asks to join, but is in the list already | Remove it from the list and hold its button again. |
| The node belongs to a gateway you no longer have | Restart the node. Within 3 seconds of the short flash of its LED, press the button, and let go when the LED blinks. Or pair it over the cable. |

## Nodes

| What you see | What to do |
|---|---|
| A node is silent | Press its button: a node that works reports at once. If it does not, replace the batteries or bring it closer. The tab **About** on its page shows how its signal developed. |
| A value does not change at once | The node sleeps until its next report. Press its button. See [**Why a change takes a while**](nodes.md#why-a-change-takes-a-while). |
| The temperature is a little too high | The thermometer of the Core Module is warmed by the board, above all on a cable. Use the one of the Climate Module for the temperature of a room. |
| The signal is weak | Move the Radio Dongle higher and away from metal and other electronics, for example on a USB extension cable. |

## Boards on USB

| What you see | What to do |
|---|---|
| A board is not on the page **Devices** | Try another cable, many only charge. On Linux, check the group `dialout`. On Windows, check the FTDI driver. See [**Installation**](installation.md#install-and-start). |
| The bootloader of a Core Module r1 cannot be reached | Windows needs the WinUSB driver and Linux a udev rule. See [**Installation**](installation.md#install-and-start). |
| The installation of firmware fails | Unplug the board, plug it in again and click **Try again**. |

## Ask for help

If nothing here helps, describe the problem in an [**issue on GitHub**](https://github.com/hardwario/tower/issues). Add the version of the app from **Settings**, your system and, for a board on USB, its log from the [**Console**](messages-console.md#console).
