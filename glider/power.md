---
slug: power
title: Power
description: How GLIDER is powered and how the power mode setting chooses between a permanent connection and a sleeping device.
---

# Power

This page explains how GLIDER is powered and how the **Power mode** setting decides whether the device stays connected or sleeps between wake-ups.

## Power supply

GLIDER-M runs on 9–36 V DC, with protection against transients and reverse polarity. The add-on modules GLIDER-B and GLIDER-Z add battery power or a backup cell, and GLIDER-A adds a supercapacitor backup, see [**Hardware description**](hardware-description.md#add-on-modules).

## Power modes

The **Power mode** setting in GLIDER Cloud (page **Settings**, tab **Settings**) has three values:

| Value | What the device does |
|---|---|
| **Automatic** (default) | Follows the power source. GLIDER-M without a battery module uses **Low latency**. |
| **Low latency** | Keeps the connection open, so commands and settings apply at once. |
| **Low power** | Sleeps and wakes up every **Wake interval (s)**. An alarm wakes it at once. |

A change of the power mode applies as soon as the device receives the settings. How each mode behaves on the network, with its intervals, is on [**Connectivity**](connectivity.md#power-modes-on-the-network).
