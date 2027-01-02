---
slug: chester-push
title: CHESTER Push
description: "CHESTER Push catalog application: push buttons with LED and buzzer feedback, short and long presses, CHESTER-Z1-F with Li-Ion battery, and LED settings."
---
import Image from '@theme/IdealImage';

# CHESTER Push

This article describes the core functionality, hardware description, and example **JSON** message of the catalog application **CHESTER Push**.

:::caution

Some of the basics are not provided, as they are common for all CHESTER catalog applications. Please see:

- [**Getting started**](/chester/first-steps) on how to connect device to Cloud.
- [**Common functionality**](common-functionality.md) to know how LED, button and network configuration works.
- [**Platform Connectivity**](/chester/category/platform-connectivity/) on how to work with the interactive console.

:::


## Application overview

**CHESTER Push** has push buttons on the enclosure. The application immediately sends data when any of the push buttons are pressed. For bulk orders, the number of buttons can be configured. An off-the-shelf configuration provides four push buttons on the left side. Alternatively, we can deliver a single push-button version (in the enclosure center). Also, upon a customer's request, we can customize the enclosure printing, and provide various text labels (or symbols) next to each of the push buttons.

The application can differentiate between a short press and a long press. In each message, there is an event distinguishing which of the push buttons triggered the sending. Every message also contains counters of each push button for short and long presses.

Each button is also equipped with an **LED indicator** so the operator can see that the press was recognized. Also, the **beep sound** is played from the integrated acoustic buzzer for audible confirmation of the push button press.

The **CHESTER Push** application integrates a **CHESTER-Z1-F** extension module with a rechargeable **Li-Ion** battery and DC/DC power supply (input voltage range of 6 VDC to 26 VDC) that can charge the battery and provide a steady power supply for the application. The reported message also provides information about the external power presence, external DC line voltage, and battery voltage. With that extra information, **CHESTER Push** could also be used to monitor power outages.

**CHESTER Push** also reports temperature and device orientation (using the built-in accelerometer). All these values are provided in every message sent from the device.

### LED behaviour

Every press lights the LED of the pressed push button, green for a short press and red for a long press. The LED goes off after 5 seconds (parameter `led-timeout`). The parameter `led-mode` decides what happens when several push buttons are pressed one after another:

- `multiple` (default): each push button keeps its own LED, independently of the others.
- `single`: only the LED of the last pressed push button is lit, the LED of the previous one goes off.

Use these commands to set the mode and the time in seconds (`0` keeps the LED lit until a downlink message turns it off):

```
app config led-mode <multiple/single>
app config led-timeout <0-86400>
```

Use this command to set the colors for a short and a long press of one push button (`x` or `1` to `4`), each as a 24-bit RGB number, for example `00FF00,FF0000`:

```
app config button-<n> <click_color>,<hold_color>
```

:::caution

An LED that is lit all the time quickly discharges the battery. With `led-timeout` set to `0`, the device is not suitable for low-power operation.

:::

Before firmware v4.1.0, the LED was lit for 2 seconds, and the behavior of the `single` mode was a separate firmware called **CHESTER Push FM** (Flip Mode).

## Hardware description {#chester-push}

The catalog application **CHESTER Push** hardware consists of the following ordering codes:

* `CHESTER-M-CGLS`: CHESTER mainboard
* `CHESTER-Z1-F`: Four push buttons (see [**Ordering Codes**](../ordering-codes.md#chester-z) for more variants)
* `CHESTER-E2-LP`: Enclosure with light pipe and SMA antenna pigtail

## Enclosure template

You can use a [**front cover template**](pathname:///download/hio-enclosure-4push-130x175-cmyk.pdf) for your custom enclosure design.

## Default configuration

This is the default configuration (printed using the `app config show` command):

```
app config interval-report 1800
app config event-report-delay 1
app config event-report-rate 30
```

## Specific commands

:::info

You can easily explore the whole command tree structure. Start with the `help` command.

:::

Use this command to set **report interval** (in seconds):

```
app config interval-report <value>
```

Use this command to configure a short delay (in seconds) between the **button** or **backup** event and its reporting:

```
app config event-report-delay <value>
```

Use this command to limit the number of asynchronous **button** or **backup** event reports in a one-hour window:

```
app config event-report-rate <value>
```

:::tip

This feature helps to conserve power in the battery-operated device and optimizes the amount of transferred data. The regular (periodic) reports set by the parameter `interval-report` are not counted to this limit.

:::

Use these commands to enable/disable reporting of the backup module power input connect/disconnect events:

```
power config report-connected <true/false>
power config report-disconnected <true/false>
```

In firmware older than v4.1.0, these two commands are `app config backup-report-connected` and `app config backup-report-disconnected`.

## Firmware

The latest firmware is available in Catalog Applications [Firmware chapter](index.md#application-firmware).

## Example JSON message

:::info Firmware v4.1.0 and newer

The example below comes from older firmware. Since **v4.1.0**, `voltage_rest`, `voltage_load` and `current_load` are in `power.system` instead of `system`, and the external power source is in `power.external`, which replaces `backup`. See the [**compatibility notes**](/chester/sdk-v4-1-compatibility-notes#ctr_power).

:::

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="lte" label="LTE">

<details>
<summary><b>Show JSON Example</b></summary>

```json
{
  "message": {
    "version": 1,
    "sequence": 1,
    "timestamp": 1672910024
  },
  "attribute": {
    "vendor_name": "HARDWARIO",
    "product_name": "CHESTER-M",
    "hw_variant": "CDGLS",
    "hw_revision": "R3.2",
    "fw_name": "CHESTER Push",
    "fw_version": "v1.4.0",
    "serial_number": "2159018247"
  },
  "system": {
    "uptime": 173,
    "voltage_rest": 3.96,
    "voltage_load": 3.86,
    "current_load": 38
  },
  "backup": {
    "line_voltage": 0.01,
    "batt_voltage": 3.43,
    "state": "disconnected",
    "events": [
      {
        "timestamp": 1672910010,
        "type": "disconnected"
      }
    ]
  },
  "network": {
    "imei": 351358815178303,
    "imsi": 901288003957939,
    "parameter": {
      "eest": 7,
      "ecl": 0,
      "rsrp": -87,
      "rsrq": -6,
      "snr": 13,
      "plmn": 23003,
      "cid": 939040,
      "band": 20,
      "earfcn": 6447
    }
  },
  "thermometer": {
    "temperature": 21.56
  },
  "accelerometer": {
    "acceleration_x": -0.31,
    "acceleration_y": 0.15,
    "acceleration_z": 9.88,
    "orientation": 2
  },
  "button_x": {
    "count_click": 0,
    "count_hold": 0,
    "events": []
  },
  "button_1": {
    "count_click": 3,
    "count_hold": 1,
    "events": [
      {
        "timestamp": 1672910020,
        "type": "held"
      }
    ]
  },
  "button_2": {
    "count_click": 12,
    "count_hold": 0,
    "events": [
      {
        "timestamp": 1672910023,
        "type": "clicked"
      }
    ]
  },
  "button_3": {
    "count_click": 0,
    "count_hold": 0,
    "events": []
  },
  "button_4": {
    "count_click": 0,
    "count_hold": 0,
    "events": []
  }
}
```

</details>

  </TabItem>
  <TabItem value="lora" label="LoRaWAN">

<details>
<summary><b>Show JSON Example</b></summary>

```json
{
  "voltage_rest": 3.8,
  "voltage_load": 3.75,
  "current_load": 15,
  "orientation": 1,
  "therm_temperature": 22.5,
  "backup": {
    "line_voltage": 24.0,
    "battery_voltage": 4.1,
    "backup_state": true
  },
  "button_x": {
    "press_count": 42,
    "hold_count": 3,
    "press_event": true,
    "hold_event": false
  },
  "button_1": {
    "press_count": 10,
    "hold_count": 1,
    "press_event": false,
    "hold_event": false
  }
}
```

</details>

  </TabItem>
</Tabs>

---

## Changelog

### v3.5.0 – 2025-12-03

- **Added**: LoRaWAN support: single firmware binary for both LTE and LoRaWAN; mode selectable via `app config mode lte` / `app config mode lrw`
- **Changed**: Refactored to new `app_lrw` LoRaWAN framework with unit test coverage
- **Changed**: HARDWARIO Cloud protocol adopted (CBOR encoding, new API endpoints); previous Cloud Legacy firmware remains separately available

:::info

For a complete overview of all platform changes, see the [**CHESTER Changelog**](/chester/changelog).

:::
