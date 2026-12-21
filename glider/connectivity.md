---
slug: connectivity
title: Connectivity
description: How GLIDER connects to GLIDER Cloud over LTE-M, how the power modes use the network and what happens when the connection drops.
---

# Connectivity

This page explains how GLIDER reaches GLIDER Cloud, how the two power modes use the network, what happens to messages while the connection is down and when the cloud shows a device as offline.

## Cellular network

GLIDER connects over **LTE-M**. The modem also supports NB-IoT, but the firmware does not use it.

- **SIM:** fitted at the factory. If you replace it with your own, use a nano-SIM that supports LTE-M and has no PIN.
- **APN:** set it in GLIDER Cloud on the page **Settings**, tab **Settings**, with **Network APN**, **APN user** and **APN password** (at most 63, 31 and 31 characters). Leave all three empty and the modem chooses the APN automatically.
- **Time:** the device takes the time from the cellular network, or from GLIDER Cloud when the network gives none.

### Changing the APN

The device applies a new APN about 5 s after it receives it and reconnects to the network. If it does not reach GLIDER Cloud within 10 min, it returns to the previous APN and raises the alarm **APN settings reverted**. A typo in the APN therefore does not cut the device off for good.

## Connection to GLIDER Cloud

GLIDER talks directly to GLIDER Cloud, with no gateway in between. It uses CoAP over UDP port 5684, secured with DTLS (see [**Security**](security.md)).

## Power modes on the network

The device runs in one of two modes, chosen by the **Power mode** setting, see [**Power**](power.md#power-modes).

| | **Low latency** | **Low power** |
|---|---|---|
| **Connection** | Stays open | The modem sleeps between wake-ups (PSM, the power saving mode of LTE-M) |
| **Commands and settings** | Apply at once | Wait for the next wake-up, at most one **Wake interval (s)** |
| **Interval setting** | **Heartbeat interval (s)**: 30–120 s, default 120 s | **Wake interval (s)**: 900–10800 s, default 3600 s |
| **Alarms** | Sent at once | Wake the device and are sent at once |

The heartbeat is an empty message that keeps the connection alive and tells the cloud that the device is online. The device sends it when it has sent nothing else for one **Heartbeat interval (s)**. In **Low power** it sends one at each wake-up.

## Report interval

The device sends its measurements every **Status Reports Interval (s)**, 300 s by default. The interval can be 5 s to 24 h. In **Low power** the device makes at most 6 reports per wake interval, so they are at least one sixth of the **Wake interval (s)** apart even when the setting is shorter, and it sends them at the next wake-up.

## While the connection is down

- **Messages:** the device keeps up to 14 messages in RAM. When the queue is full, the oldest report is dropped. Messages in RAM are lost on a restart.
- **Alarms:** the device keeps up to 4 alarms that GLIDER Cloud has not confirmed yet. An alarm that cannot be delivered is saved to flash memory, so it survives a restart and arrives when the device reconnects. Repeated changes of one input are merged into the latest one.
- **Reconnecting:** the device tries again after 5 s and doubles the wait up to 5 min. In **Low power** it waits for the next wake-up after 3 failed attempts. After an hour without a connection it restarts the modem.

## When the cloud shows a device as offline

GLIDER Cloud marks a device as offline when nothing arrives for 2.5 times the **Heartbeat interval (s)** in **Low latency**, or for the **Wake interval (s)** plus 10 min in **Low power**. See [**Alarms**](alarms.md#device-offline) for the notification it sends.
