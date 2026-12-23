---
slug: payload
title: Messages and payload
description: Which messages GLIDER sends to GLIDER Cloud, when it sends them and what the values in a report mean.
---

# Messages and payload

This page explains which messages GLIDER sends to GLIDER Cloud, when it sends them and what the values in a report mean. A message is JSON of at most 1000 B; only the heartbeat is empty.

## Messages

| Message | When the device sends it | What it carries |
|---|---|---|
| **Status** (`device_status`) | After a start, after each new connection and when the power mode or its interval changes | Firmware version and the power mode in use. Once per connection also the IMEI, IMSI, ICCID, LTE band and signal strength (RSRP) |
| **Heartbeat** | In **Low latency** when nothing else was sent for one **Heartbeat interval (s)**, in **Low power** at each wake-up | Nothing; it tells the cloud that the device is online |
| **Report** (`device_report`) | Every **Status Reports Interval (s)**; in **Low power** at most 6 times per wake interval | Inputs, counters and thermometers |
| **Alarm** (`device_alert`) | When an alarm starts, and for an input also when it ends | What happened, on which input or thermometer, and the value, see [**Alarms**](alarms.md) |

An alarm carries no text, except one raised by a script. GLIDER Cloud writes the text of each alarm and event in the language of the person reading it.

## Values in a report

| Field | Meaning |
|---|---|
| `timestamp` | Time of the report, in milliseconds since 1 January 1970 (UTC) |
| `inputs` | State of the digital inputs `in1` and `in2`: `true` active, `false` inactive, `null` switched off or no valid reading |
| `counters` | For each input with the counter switched on: `count`, the total number of pulses, and `delta`, the pulses since the previous report |
| `thermometers` | Temperature in °C for each thermometer position `t1` to `t10`; `null` when no thermometer is assigned or it has no valid reading |

A shortened example of the values in a report with both inputs, a counter on input 1 and two thermometers:

```json
{
  "timestamp": 1765966800000,
  "inputs": { "in1": true, "in2": false },
  "counters": { "in1": { "count": 12345, "delta": 7 } },
  "thermometers": { "t1": 22.4375, "t2": 4.5, "t3": null }
}
```

The full report also lists the positions `t4` to `t10` and fields for diagnostics.

## Data in GLIDER Cloud

GLIDER Cloud shows the last values of each device, draws them in charts and exports the readings as CSV. Other systems can receive the messages through webhooks or read them through the REST API, see [**Cloud API**](cloud-api.md).
