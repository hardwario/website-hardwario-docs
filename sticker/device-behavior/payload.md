---
slug: payload
title: Payload and decoder
description: What each STICKER uplink carries, where to get the decoder and what the decoded data looks like.
---

import {PayloadExplorer} from '@site/src/components/StickerPayload';

# Payload and decoder

STICKER sends its data as short binary uplinks (messages from the device), and a decoder on the network server turns them into JSON. This page shows what each uplink carries, where to get the decoder and what the decoded data looks like.

## What each uplink carries

The fPort, a number in every LoRaWAN message, tells what an uplink carries.

| fPort | Content |
|---|---|
| 2 | **Telemetry:** the regular measurements, plus extra reports after an alarm or a command |
| 3 | **Alarm log:** every alarm start and end with its time, value and sequence number, in the `full`, `compact` or `raw` format (`event-format`), see [**Event log**](event-log.md). From v2.1.0 fPort 4 is no longer used. |
| 11 | **Compact telemetry** (v2.1.0+): the telemetry when only 11 B fit into an uplink, see below |
| 85 | **Info uplink** (device information), **settings uplink** (key settings), answers to commands and history replays. Commands to the device use this port too. |
| 10 | Calibration mode only, a factory test |

- **Telemetry** starts with the battery voltage, the `boot` flag (`true` in the first report after a start) and the alarm state. The values of every sensor that is on follow.
- **Units:** the decoder returns normal units, such as °C, %, hPa, lx and V.
- **Parts:** how many bytes fit into one uplink depends on the data rate, and a device far from the gateway uses a low one. A report that does not fit is split into parts sent about 3 s apart. The decoder labels each part with `page_index` and `page_count`.
- **Compact telemetry (fPort 11):** at the lowest data rates of US915 (DR0) and of AU915 / AS923 (DR2, with the 400 ms dwell limit) an uplink carries only 11 B. From firmware v2.1.0 the device then sends its report as several small bit-packed frames on fPort 11: a base frame (battery, temperature, humidity, pressure, illuminance, orientation, event counts) and one frame each for the counters, analog inputs, 1-Wire probes and MACHINE PROBE. The decoder returns the same keys as on fPort 2. The alarm log and the `get_config`, `get_settings` and `get_info` answers are not sent at this data rate (the answer is `BUDGET_TOO_SMALL`). Over LoRa P2P the device always uses fPort 2.
- **Record number:** from firmware v2.1.0 the telemetry also carries `record_seq`, the number of the history record written for this report, so your backend can ask for missing records by number, see [**History and counters**](history-and-counters.md).
- **LoRa P2P:** the ProXimos Hub decodes the same uplinks with the same decoder, see [**LoRa P2P**](../connectivity/lora-p2p.md).

## Missing values

A key with the value `null` means that the sensor is on but has no valid reading, for example because a probe is disconnected. A missing key means that the sensor is turned off in the settings.

## The decoder

The decoder is the file `decoder.js` from the STICKER firmware repository, see [**decoder.js on GitHub**](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js). Up to firmware v2.0.0 it was called `ttn.js`; the v2.1.0 decoder also decodes v2.0.0 uplinks. From v2.1.0 the [GitHub release](https://github.com/hardwario/sticker-firmware/releases) also carries `decoder.tts.js`, a minified build for The Things Stack, whose formatter accepts only about 40 kB.

- **Install:** set the file as the uplink and downlink payload formatter of your network server, see [**The Things Stack**](../connectivity/lorawan-tts.md) and [**ChirpStack v4**](../connectivity/lorawan-chirpstack.md).
- **Commands:** as the downlink formatter it lets you queue commands as JSON, see [**Downlink commands**](../connectivity/downlink-commands.md). ChirpStack v3 can use the file only to decode uplinks, so send commands there as hex.
- **Firmware v1.x:** `decoder.js` decodes firmware v2.0.0 and later only. Devices with firmware v1.x need `decoder-v1.js` (`decoder-v1.tts.js`), so an application with both generations needs one formatter per device group. An unknown fPort (for example fPort 10 calibration) returns the error `unsupported fPort N`.
- **JSON keys in v2.1.0:** every value has one readable form: `alarm_status`, `device_status` and `reset_cause` are lists of names, `w1_sensors[].type` and `build_type` are names, `fw_version` is a string, and each alarm carries its own `time`. The extra keys of v2.0.0 (`*_flags`, `*_name`, `type_name`, `units`, `pages`, `base_time`, `fw_major`, …) are gone.
- **No merging:** the decoder decodes every uplink on its own and never merges parts. Your application merges the parts of an answer by DevEUI, fPort and sequence number.

## Examples {#examples}

Pick a message in the table or in the list in the example. Each example shows the raw payload (hex) and the JSON the v2.1.0 decoder returns.

| Message | fPort | Sent |
|---|---|---|
| [**Telemetry**](#example-telemetry) | 2 | every `interval-report`, after an alarm or a command |
| [**Compact telemetry (v2.1.0+)**](#example-compact) | 11 | instead of telemetry when only 11 B fit (US915 DR0, AU915 / AS923 DR2) |
| [**Alarm log**](#example-alarm) | 3 | when an alarm starts or ends (by `alarm-send-count` / `alarm-send-interval`), or as the answer to `req_events` |
| [**Info**](#example-info) | 85 | after every boot and join, every `interval-announce` hours, on `get_info` |
| [**Settings**](#example-settings) | 85 | after the Info, every `interval-announce` hours, on `get_settings` |
| [**History replay**](#example-history) | 85 | as the answer to `req_history` |


<PayloadExplorer />
