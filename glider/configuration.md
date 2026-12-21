---
title: Configuration
description: "How settings reach GLIDER from GLIDER Cloud, and what you set on GLIDER-M today: reports, time zone, APN, power mode, inputs and thermometers."
title_meta: "Configuration (GLIDER)"
---

# Configuration

You configure GLIDER in GLIDER Cloud. This page describes the settings GLIDER-M uses today.

## How settings reach the device

- Changes you make in the settings panel are collected as pending. **Update settings** sends them to the device.
- The device downloads the changed sections itself: at once in **Low latency**, at its next wake-up in **Low power**.
- Each section shows whether it arrived: **Confirmed**, **Waiting for the device** or **Refused** with the reason the device gave.
- When settings change often, the device limits how often it writes to its flash memory. GLIDER Cloud then sends the section again later.

## Device settings

| Setting | Default | Notes |
|---|---|---|
| **Status Reports Interval (s)** | 300 | How often the device sends a report. |
| **Time Zone** | UTC | Can change at most once an hour. The device receives the zone as an offset from UTC. When daylight saving time begins or ends, the new offset is not sent on its own. |
| **Network APN** | empty | Empty means automatic. If the device does not reach GLIDER Cloud with a new APN within 10 min, it returns to the previous one and raises an alarm. |
| **Power mode** | Automatic | See [Power mode](#power-mode). |
| **Heartbeat interval (s)** | 120 | 30–120. Used in **Low latency**. |
| **Wake interval (s)** | 3600 | 900–10800. Used in **Low power**. |

The device cannot enter a SIM PIN, so the SIM must not require one.

## Power mode

**Power mode** has three choices:

- **Automatic:** on GLIDER-M this means **Low latency**.
- **Low latency:** the connection stays open. When nothing else is sent for one **Heartbeat interval (s)**, the device sends a heartbeat. Commands and settings apply at once.
- **Low power:** the device wakes up every **Wake interval (s)**. It sends at most 6 reports per wake interval, and a command can wait a whole wake interval.

## Digital inputs

Inputs **in1** and **in2** are the two digital inputs of GLIDER-M. For each of them you can set:

- **Activation delay (s)** and **Deactivation delay (s)**: how long a change must last before it counts.
- **Counter**: counts pulses, for example from a water or energy meter. It is available when **Input mode** is Digital. **Counter debounce (ms)** filters contact bounce, 1–1000 ms, default 20 ms.
- **Activation report** and **Deactivation report**: whether a change of the input creates a notification.

The unit of a counter and the number of units per pulse are set on the dashboard. They stay in GLIDER Cloud and never reach the device.

## Thermometers and alarms

GLIDER Cloud adds a DS18B20 thermometer after the device has reported the same set of thermometers twice in a row. For each thermometer you can set a low and a high alarm:

| Setting | Default |
|---|---|
| **Alarm low threshold (°C)** | 20 |
| **Alarm high threshold (°C)** | 30 |
| **Alarm low hysteresis (°C)** and **Alarm high hysteresis (°C)** | 0.5 |

The device checks the thermometers every 5 s. How the alarms start and end is described on [Alarms](alarms.md).

## Outputs, automations and calendar

Outputs, automations and the calendar need the GLIDER-A module.

## What a restart keeps

- **Kept:** all settings and up to 4 alarms that wait to be sent.
- **Counters:** the device saves the totals before a planned restart and otherwise about every 15 min. After a power cut it can lose the pulses counted since the last save.
- **Lost:** the queue of up to 14 messages that wait in RAM.
