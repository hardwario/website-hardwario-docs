---
slug: sticker-clime
title: STICKER Clime
description: "STICKER Clime, a LoRaWAN sensor on two AA batteries for temperature, humidity, pressure and illuminance: use cases, example JSON, status LED and changelog."
---
import Image from '@theme/IdealImage';

# STICKER Clime

**STICKER Clime** is a compact, wireless LoRaWAN sensor designed for accurate temperature and humidity monitoring. Powered by two AA batteries, it delivers long-term operation and is ideal for applications such as climate control in buildings, storage monitoring, or environmental analysis in industrial and agricultural settings.

<div className="device-photo" style={{"--dp-w": "162px"}}>

![STICKER Clime](images/sticker-clime-top.webp)

</div>

## Quick links

* [**Getting Started Guide**](/sticker/first-steps): Step-by-step setup guide.
* [**Buy STICKER Clime**](https://www.hardwario.store/sticker/clime): Purchase from our store.
* [**Ordering Codes**](/sticker/ordering-codes): List of components and part numbers.
* [**Hardware Description**](/sticker/hardware-description): Technical details and hardware overview.
* [**Official Product Page**](https://www.hardwario.com/products/sticker/): Features and overview.

## Typical use cases

#### Smart monitoring for material quality

- Monitoring temperature and humidity during material storage and usage is crucial in processes like plastic injection molding. Moisture from temperature differences can cause granulate condensation, leading to final product porosity. Long-term monitoring helps uncover these hidden issues.

#### Reliable monitoring for medicine storage

- Storing medicine requires precise environmental control. Any significant change in temperature or humidity must be reported immediately. Large storage areas often demand multiple sensors to ensure complete and reliable coverage.

#### Protecting patients with smart sensing

- With rising global temperatures and more climate extremes, maintaining stable conditions in hospital rooms is critical. A failing air conditioner, or even an open window, can put patients at risk. Temperature and humidity sensors in each room enable early warnings and better care.

## Example JSON message

A periodic report as decoded by the v2.1.0 `decoder.js` decoder (fPort 2). Temperature is in °C, humidity in %, pressure in hPa, altitude in m and illuminance in lx. An enabled sensor without a valid reading decodes to `null`; a key that is missing means that sensor is switched off.

<details>
<summary><b>Show JSON Example</b></summary>

```json
{
  "voltage": 3.01,
  "boot": false,
  "alarm_status": 0,
  "alarm_status_flags": [],
  "temperature": 23.65,
  "humidity": 54,
  "pressure": 1013.5,
  "altitude": 321,
  "illuminance": 500
}
```

</details>

## Status LED

STICKER Clime uses the standard status LED patterns described in [**LED Indication**](/sticker/hardware-description#led-indication). The boot carousel, the status heartbeat every 3 seconds, and the NFC and alarm patterns are identical across all STICKER applications.

Clime measures environmental values rather than discrete inputs, so it normally has no Hall sensors or external inputs configured. In practice this means you will only see the **heartbeat**, the **NFC** patterns and the **red alarm flash** when an alarm rule on one of the measured values is triggered. The green/orange input activation sequences do not appear on a standard Clime unit.

## Changelog

### 2026-10-19 – v2.0.0

- `cap-sht` switches the onboard temperature/humidity sensor off like every other sensor
- The barometer's own temperature is a new channel (`temperature-baro`)
- Temperature, humidity, pressure, illuminance and the barometer temperature can all be used in alarm rules and recorded in the history (`history-channels`)
- On threshold rules, `dwell` is now a hysteresis band in the channel's units, not seconds

### 2025-11-23 – v1.0.0

- Initial release: temperature, humidity, illuminance, and pressure monitoring via LoRaWAN

:::info

For a complete overview of all platform changes, see the [**STICKER Changelog**](/sticker/changelog).

:::
