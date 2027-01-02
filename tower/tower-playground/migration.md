---
slug: migration
title: Moving from HARDWARIO Playground
title_meta: "Moving from HARDWARIO Playground (TOWER)"
description: How to move a TOWER kit from HARDWARIO Playground to TOWER Playground, with new firmware for the boards and changes in your Node-RED flows.
---

# Moving from HARDWARIO Playground

TOWER Playground replaces HARDWARIO Playground. Your modules stay the same, but the boards need new firmware: the new app and the firmware of the earlier generation do not understand each other.

:::caution

HARDWARIO Playground 1.7.0 and 2.0.0 have a critical security vulnerability. If you use one of them, read the [**security notice**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## Before you start

Check that there is new firmware for what your nodes do:

| Earlier firmware | New firmware |
|---|---|
| `twr-gateway-radio-dongle` | **Gateway** |
| `twr-radio-push-button` | **Push button** |
| `twr-radio-climate-monitor` | **Climate monitor** |
| `twr-radio-co2-monitor` | **Climate monitor** |
| `twr-radio-air-quality-monitor` | **Climate monitor** |
| `twr-radio-motion-detector`, `twr-radio-move-detector`, `twr-radio-shock-sensor` | **Motion and vibration detector** |
| `twr-radio-soil-sensor`, `twr-radio-pulse-counter`, `twr-radio-flood-detector`, `twr-radio-door-sensor`, `twr-radio-1wire-thermometer` | **Meter and soil sensor** |
| `twr-radio-power-controller` | **Relay and light control** |
| `twr-radio-lcd-thermostat` | **Thermostat** |
| `twr-lora-…` and others | Not available yet |

A network has one gateway, and it speaks to one generation only. If you need a node that has no new firmware yet, leave the whole network as it is, or use a second Radio Dongle for the new one. What the earlier network needs is on the page [**Previous generation of TOWER**](../previous-generation.md).

## 1. Install the new app

:::info

The first release of TOWER Playground is being prepared. Until it is out, the page with releases has only the command line program `tower`.

:::

1. In HARDWARIO Playground, export your flows: in **Functions**, open the menu of the editor and choose **Export**.
2. Close HARDWARIO Playground. Both apps use the same Radio Dongle and the same MQTT port.
3. [**Install TOWER Playground**](installation.md) and start it.

## 2. Install the new firmware

1. Connect the Radio Dongle, open **Devices** and click **Install the gateway**.
2. Connect the Core Modules one after another, choose the firmware of each, and pair it. See [**Devices and firmware**](devices.md).

Pair every node again. The pairing of the earlier generation does not carry over.

## 3. Move your flows

Turn on [**Flows**](flows.md), import the exported flows, and change three things.

**The server.** In every **mqtt** block, choose the server **TOWER Playground**.

**The topics.** They began with `node/` and the name of the node, such as `node/push-button:0/`. Now they begin with `tower/nodes/` and its address, such as `tower/nodes/0x0000ab12/`. What follows has changed too:

| | Earlier | Now |
|---|---|---|
| Button | `push-button/-/event-count` | `event/button` |
| Temperature, Core Module | `thermometer/0:1/temperature` | `state/temperature/system` |
| Temperature, Climate Module | `thermometer/0:0/temperature` | `state/temperature/climate` |
| Humidity | `hygrometer/0:4/relative-humidity` | `state/humidity` |
| Illuminance | `lux-meter/0:0/illuminance` | `state/illuminance` |
| Air pressure | `barometer/0:0/pressure` in Pa | `state/pressure` in hPa |
| CO₂ | `co2-meter/-/concentration` | `state/co2` |
| Motion | `pir/-/event-count` | `event/motion` |
| Relay of the Power Module | `relay/-/state/set` | `set/power-relay` |
| Relay Module | `relay/0:0/state/set` | `set/signal-relay` |
| LED strip | `led-strip/-/effect/set`, `color/set`, `brightness/set` | `set/strip-effect`, `strip-color`, `strip-brightness` |

**The message.** It was a bare number, such as `24.69`. Now it is an object with the value and its time. Put a **change** block behind the **mqtt in** block and let it set `msg.payload` to `msg.payload.value`. An event says what happened, for example `"click"`, in place of a count.

The dashboard blocks of the earlier app (`node-red-dashboard`) are replaced by **Dashboard 2.0**. It has similar blocks, but you have to place them again. The example *Temperature chart* is a good start.
