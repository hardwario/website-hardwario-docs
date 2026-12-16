---
slug: payload
title: Payload and decoder
description: What each STICKER uplink carries, where to get the decoder and what the decoded data looks like.
---

import StickerTelemetryExample from '@site/src/components/StickerTelemetryExample';

# Payload and decoder

STICKER sends its data as short binary uplinks (messages from the device), and a decoder on the network server turns them into JSON. This page shows what each uplink carries, where to get the decoder and what the decoded data looks like.

## What each uplink carries

The fPort, a number in every LoRaWAN message, tells what an uplink carries.

| fPort | Content |
|---|---|
| 2 | **Telemetry:** the regular measurements, plus extra reports after an alarm or a command |
| 3 | **Alarm report:** alarm events with their time and value |
| 4 | **Event log** (v2.1.0+, LoRaWAN only, off by default): every alarm start and end with a sequence number, see [**Event log**](event-log.md) |
| 11 | **Compact telemetry** (v2.1.0+): the telemetry when only 11 B fit into an uplink, see below |
| 85 | **Info uplink** (device information), **settings uplink** (key settings), answers to commands and history replays. Commands to the device use this port too. |
| 10 | Calibration mode only, a factory test |

- **Telemetry** starts with the battery voltage, the `boot` flag (`true` in the first report after a start) and the alarm state. The values of every sensor that is on follow.
- **Units:** the decoder returns normal units, such as °C, %, hPa, lx and V.
- **Parts:** how many bytes fit into one uplink depends on the data rate, and a device far from the gateway uses a low one. A report that does not fit is split into parts sent about 3 s apart. The decoder labels each part, for example `"pages": "1/2"`.
- **Compact telemetry (fPort 11):** at the lowest data rates of US915 (DR0) and of AU915 / AS923 (DR2, with the 400 ms dwell limit) an uplink carries only 11 B. From firmware v2.1.0 the device then sends its report as several small bit-packed frames on fPort 11: a base frame (battery, temperature, humidity, pressure, illuminance, orientation, event counts) and one frame each for the counters, analog inputs, 1-Wire probes and MACHINE PROBE. The decoder returns the same keys as on fPort 2. Alarm reports, the event log and the `get_config`, `get_settings` and `get_info` answers are not sent at this data rate (the answer is `BUDGET_TOO_SMALL`). Over LoRa P2P the device always uses fPort 2.
- **Record number:** from firmware v2.1.0 the telemetry also carries `record_seq`, the number of the history record written for this report, so your backend can ask for missing records by number, see [**History and counters**](history-and-counters.md).
- **LoRa P2P:** the ProXimos Hub decodes the same uplinks with the same decoder, see [**LoRa P2P**](../connectivity/lora-p2p.md).

## Missing values

A key with the value `null` means that the sensor is on but has no valid reading, for example because a probe is disconnected. A missing key means that the sensor is turned off in the settings.

## The decoder

The decoder is the file `decoder.js` from the STICKER firmware repository, see [**decoder.js on GitHub**](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js). Up to firmware v2.0.0 it was called `ttn.js`; the v2.1.0 decoder also decodes v2.0.0 uplinks. From v2.1.0 the [GitHub release](https://github.com/hardwario/sticker-firmware/releases) also carries `decoder.tts.js`, a minified build for The Things Stack, whose formatter accepts only about 40 kB.

- **Install:** set the file as the uplink and downlink payload formatter of your network server, see [**The Things Stack**](../connectivity/lorawan-tts.md) and [**ChirpStack v4**](../connectivity/lorawan-chirpstack.md).
- **Commands:** as the downlink formatter it lets you queue commands as JSON, see [**Downlink commands**](../connectivity/downlink-commands.md). ChirpStack v3 can use the file only to decode uplinks, so send commands there as hex.
- **No merging:** the decoder decodes every uplink on its own and never merges parts. Your application merges the parts of an answer by DevEUI, fPort and sequence number.

## Examples {#examples}

Click a message to jump to its example. Each example shows the raw payload (hex) and the JSON the v2.1.0 decoder returns.

| Message | fPort | Sent |
|---|---|---|
| [**Telemetry**](#example-telemetry) | 2 | every `interval-report`, after an alarm or a command |
| [**Compact telemetry (v2.1.0+)**](#example-compact) | 11 | instead of telemetry when only 11 B fit (US915 DR0, AU915 / AS923 DR2) |
| [**Alarm report**](#example-alarm) | 3 | when an alarm starts or ends |
| [**Event log (v2.1.0+)**](#example-event-log) | 4 | in batches, or as the answer to `req_events` |
| [**Info**](#example-info) | 85 | after every boot and join, every `interval-announce` hours, on `get_info` |
| [**Settings**](#example-settings) | 85 | after the Info, every `interval-announce` hours, on `get_settings` |
| [**History replay**](#example-history) | 85 | as the answer to `req_history` |

### Telemetry {#example-telemetry}

Pick the sensors to see which fields the decoded telemetry contains:

<StickerTelemetryExample />

<details open>
<summary><b>Telemetry example</b></summary>

A report from a device with the accelerometer and both Hall sensors on (fPort 2). The battery has 3.36 V, the temperature is 23.65 °C and the humidity 54 %. The Hall values are sent although both counts are 0, because the sensors are on.

```text
0108a801100018fa24206c4002900100980104a00100a80104
```

```json
{
  "voltage": 3.36,
  "boot": false,
  "alarm_status": 0,
  "alarm_status_flags": [],
  "temperature": 23.65,
  "humidity": 54,
  "orientation": 2,
  "hall_left_count": 0,
  "hall_left_is_active": true,
  "hall_right_count": 0,
  "hall_right_is_active": true
}
```

</details>

### Compact telemetry (v2.1.0+) {#example-compact}

<details open>
<summary><b>Compact telemetry example</b></summary>

The base frame of a compact report (fPort 11): battery 3.0 V, 23.5 °C, 50 %, 1013.2 hPa and 294 lx. The counters, inputs and 1-Wire probes follow in their own frames, each with its `compact` type.

```text
00bc133132ee2d77000000
```

```json
{
  "boot": false,
  "compact": "base",
  "voltage": 3,
  "temperature": 23.5,
  "humidity": 50,
  "pressure": 1013.2,
  "illuminance": 294
}
```

</details>

### Alarm report {#example-alarm}

<details open>
<summary><b>Alarm report example</b></summary>

Two alarm changes in one uplink (fPort 3): rule 7 (onboard temperature above its threshold, 26.6 °C) and rule 0 (left Hall sensor triggered). `rule` is `null` for a built-in alarm such as low battery or missing data.

```text
010880cae2d00610021a09200a28c829380748021a08200f280248035005
```

```json
{
  "base_time": 1780000000,
  "total": 2,
  "time_synced": true,
  "alarms": [
    {
      "slot": "mb",
      "channel": "temperature",
      "rule": 7,
      "event": "activate",
      "type": "high",
      "value": 26.6,
      "time": 1780000010
    },
    {
      "slot": "mb",
      "channel": "hall-left-state",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000015
    }
  ],
  "truncated": false
}
```

</details>

### Event log (v2.1.0+) {#example-event-log}

<details open>
<summary><b>Event log example</b></summary>

Three events of the event log (fPort 4), sent again as the answer to `req_events` (`replay: true`). Every event has its number `seq`; `oldest_seq` is the oldest event the device still stores. A regular upload looks the same without `replay` and `oldest_seq`.

```text
010880cae2d00610031a062802480350111a0a100120052800480350111a0a2009280248035011604d384640014803
```

```json
{
  "base_time": 1780000000,
  "total": 3,
  "time_synced": true,
  "first_seq": 70,
  "replay": true,
  "oldest_seq": 3,
  "events": [
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000000,
      "seq": 70
    },
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "deactivate",
      "type": "trigger",
      "value": 0,
      "time": 1780000005,
      "seq": 71
    },
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000009,
      "seq": 77
    }
  ]
}
```

</details>

### Info {#example-info}

<details open>
<summary><b>Info example</b></summary>

The main fields of a decoded Info uplink (fPort 85): a release build, uptime 42 s, battery 3062 mV and no active alarms.

```text
011a13080228d285d8cc04302a50f617580570808004
```

```json
{
  "info": {
    "fw_version": "2.0.0",
    "build_type_name": "main",
    "debug": false,
    "serial_number": 1234567890,
    "uptime_s": 42,
    "battery": 3062,
    "active_alarms": []
  }
}
```

</details>

### Settings {#example-settings}

<details open>
<summary><b>Settings example</b></summary>

The settings uplink (fPort 85) of a device with only the onboard temperature and humidity sensor on: report every 300 s, sampling right before each report, no history, all four 1-Wire slots empty. A device with more settings splits the uplink into pages.

```text
0122292207100018ac0220002a18080010002800300040004800b00101d80100e00100e801003a0400000000
```

```json
{
  "config_dump": {
    "application": {
      "interval_sample": 0,
      "interval_report": 300,
      "history_enable": 0
    },
    "sensors": {
      "cap_hall_left": 0,
      "cap_hall_right": 0,
      "cap_light_sensor": 0,
      "cap_barometer": 0,
      "cap_w1_sensors": 0,
      "cap_accelerometer": 0,
      "cap_sht": 1,
      "cap_gpio_mode": "none",
      "cap_gpio_input_a": "none",
      "cap_gpio_input_b": "none"
    },
    "w1_slot_type": [
      "empty",
      "empty",
      "empty",
      "empty"
    ]
  }
}
```

</details>

### History replay {#example-history}

<details open>
<summary><b>History replay example</b></summary>

One frame of a history replay (fPort 85), the answer to `req_history` with `seq` 7: two records 60 s apart with six channels. `null` marks a value the device did not have at that time.

```text
0108072a3610011880cae2d006221866085af3fd01d204000085ffff7fffff7f00ffffffffff7f283f303c380152060001200f06155a0402000000
```

```json
{
  "seq": 7,
  "history_frame": {
    "records": [
      {
        "time": 1780000000,
        "temperature": 21.5,
        "humidity": 45,
        "s1_temperature": -5.25,
        "pir_motion": 1,
        "hall_left_count": 1234,
        "altitude": -123
      },
      {
        "time": 1780000060,
        "temperature": null,
        "humidity": null,
        "s1_temperature": null,
        "pir_motion": 0,
        "hall_left_count": null,
        "altitude": null
      }
    ],
    "frame_count": 1,
    "frame_index": 0,
    "t0_unix": 1780000000,
    "present": 63,
    "interval_s": 60,
    "time_synced": true,
    "channels": [
      "temperature",
      "humidity",
      "s1_temperature",
      "pir_motion",
      "hall_left_count",
      "altitude"
    ],
    "w1_types": [
      2,
      0,
      0,
      0
    ]
  }
}
```

</details>
