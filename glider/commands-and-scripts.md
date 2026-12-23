---
slug: commands-and-scripts
title: Commands and scripts
description: Which commands GLIDER Cloud can send to GLIDER, how a command is delivered and which settings the device applies.
---

# Commands and scripts

This page explains which commands GLIDER Cloud can send to the device, how a command is delivered and which settings the device applies.

## Commands

You can send commands from the GLIDER Cloud web application, through the REST API or with glider-cli, the command-line tool for GLIDER Cloud. Only an Admin or a Manager may send them, and a token used through the REST API needs the `control` access.

| Command | What it does |
|---|---|
| `set_counter` | Sets the pulse counter of an input to a value |
| `script_message` | Passes a message to the script running on the device, see [**Scripts**](#scripts) |
| `set_output` | Switches an output. Needs the GLIDER-A module |

A command cannot restart the device or start a firmware update.

## How a command is delivered

GLIDER Cloud keeps each command in a queue for the device. In **Low latency** the device receives it at once; in **Low power** it waits for the next wake-up, at most one **Wake interval (s)**. The command passes through these states:

| State | Meaning |
|---|---|
| `pending` | Waits in the queue |
| `sent` | Sent to the device |
| `acked` | The device carried it out |
| `failed` | The device refused it |
| `expired` | Its lifetime ran out before the device confirmed it |
| `superseded` | A newer command of the same kind replaced it before it was sent |
| `cancelled` | You took it back while it was still waiting |

Each command has a lifetime (TTL). By default it is 24 h for `set_counter`. For `script_message` it is twice the **Heartbeat interval (s)** or **Wake interval (s)** the device last reported, and at least 60 s. A command past its lifetime is never sent.

## Settings

When you save settings in GLIDER Cloud, the cloud tells the device, and the device downloads the changed section and applies it. In **Low power** this also waits for the next wake-up. GLIDER-M uses these settings:

| Section | Settings |
|---|---|
| **Inputs** | **Enabled**, **Input mode** (only Digital works on GLIDER-M), **Activation delay (s)**, **Deactivation delay (s)**, **Sampling interval (s)**, **Counter**, **Counter debounce (ms)**, **Activation report** and **Deactivation report** |
| **Thermometers** | **Enabled**, **Device address**, **Alarm high threshold (°C)**, **Alarm low threshold (°C)**, **Alarm high hysteresis (°C)**, **Alarm low hysteresis (°C)** and **Alarm notification** |
| **Device settings** | **Device name**, **Time Zone**, **Status Reports Interval (s)**, **Power mode**, **Heartbeat interval (s)**, **Wake interval (s)**, **Network APN**, **APN user** and **APN password** |

**Activation report**, **Deactivation report** and **Alarm notification** stay in GLIDER Cloud, where they decide which alarms create a notification, see [**Alarms**](alarms.md#delivery). The power and network settings are explained on [**Power**](power.md) and [**Connectivity**](connectivity.md).

## Scripts

GLIDER can run your own script in Lua, uploaded from GLIDER Cloud. Only an Admin or a Manager may upload a script. The script interface is still changing, so this documentation does not describe it yet.
