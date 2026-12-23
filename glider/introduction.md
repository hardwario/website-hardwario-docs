---
slug: /
title: GLIDER
sidebar_label: Introduction
description: "HARDWARIO GLIDER is an industrial IoT controller with isolated inputs, RS-485 and 1-Wire that reports over LTE-M to GLIDER Cloud."
---
import ProductSpin from '@site/src/components/ProductSpin';

# GLIDER

**HARDWARIO GLIDER** is an industrial IoT controller for monitoring and control, built on the Nordic **nRF9151**. It reads sensors, inputs and meters, switches outputs with the GLIDER-A module and reports over **LTE-M** to **GLIDER Cloud**. It mounts on a DIN rail or in an IP67 enclosure.

:::tip
### To get your GLIDER running, read the [**Quick Start Guide**](first-steps.md)
:::

<ProductSpin product="glider" variants={[{id: "din", label: "GLIDER-M"}]} width={446} ratio={1199 / 720} caption="Shown: GLIDER-M mainboard in the DIN rail holder" />

## Mainboard and add-on modules

GLIDER-M is the mainboard and works on its own. Add-on modules plug into its extension connector and add outputs, battery power or an interface to another HARDWARIO platform.

| Part | What it adds |
|---|---|
| **GLIDER-M** | Mainboard: 2 isolated digital inputs, isolated RS-485 bus, 1-Wire for thermometers, isolated USB-C port, 9–36 V DC power, connector for add-on modules |
| **GLIDER-A** | 2 relays with manual control, isolated 0–10 V input, isolated 4–20 mA input, supercapacitor backup that lets the device send a last message when power fails |
| **GLIDER-B** | Primary lithium cell of size C or D, battery state measurement |
| **GLIDER-Z** | Li-ion 18650 backup cell with charger and state measurement, optionally 8 isolated inputs |
| **GLIDER-T** | Interface to HARDWARIO TOWER |
| **GLIDER-X** | Interface to HARDWARIO CHESTER, accepts CHESTER-X modules |

## Connectivity

GLIDER talks directly to GLIDER Cloud over LTE-M, with no gateway in between. Messages use CoAP secured with DTLS. Each device has its own key, and its identity is its IMEI.

The device runs in one of two power modes:

- **Low latency:** the connection stays open and commands from the cloud apply at once.
- **Low power:** the device sleeps and wakes up at a set interval, which suits battery operation.

The device updates its firmware over the air.

## Applications

- **GLIDER Cloud:** web application (PWA) for the device overview, settings, output control, alarms and users. It offers a REST API and webhooks, and sends notifications in the app, by Web Push and by email.
- **glider-cli:** command line and MCP server over the GLIDER Cloud API.

## Typical use cases

- Boiler rooms, heat exchanger stations and pumping stations
- Cold rooms and warehouses
- Electrical cabinets
- Meter readings through pulse inputs
- Fault contact monitoring
- Temperature monitoring

GLIDER is meant for integrators and facility managers at sites where a PLC would be too much for the job and there is no local network.

## Key features

| Feature | Description |
|---|---|
| **Cellular connectivity** | LTE-M on the Nordic nRF9151, straight to GLIDER Cloud without a gateway. |
| **Isolated interfaces** | The digital inputs, the RS-485 bus and the USB-C service port are galvanically isolated. |
| **Add-on modules** | Relays, analog inputs, battery power and interfaces to TOWER and CHESTER. |
| **Logic on the device** | Thresholds with hysteresis and alarms run on the device itself. With the GLIDER-A module, rules (event → output) and a calendar switch its outputs. |
| **Message queue** | Messages wait in a queue while the connection is down. |
| **Remote management** | Settings from GLIDER Cloud and firmware updates over the air. |
