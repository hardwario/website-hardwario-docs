---
slug: /
title: GLIDER
sidebar_label: Introduction
description: "HARDWARIO GLIDER is a compact LTE-M / NB-IoT IoT device built around the Nordic nRF9151 SoC."
---
import Image from '@theme/IdealImage';

# GLIDER

**HARDWARIO GLIDER** is a compact **LTE-M / NB-IoT** IoT device built around the Nordic **nRF9151** SoC. It is designed for long-term, low-power monitoring of temperature, pulse counters, dry-contact events and **Modbus RTU** devices, and ships preconfigured to talk to **HARDWARIO Cloud**.

:::tip
To get your GLIDER running, read the [**Quick Start Guide**](first-steps).
:::

<div className="device-photo" style={{"--dp-w": "331px"}}>

<img src="/img/glider.webp" data-zoom-src="/img/glider.webp" alt="GLIDER" width="1080" height="888" />

</div>

## Quick links

* [**Quick Start Guide**](first-steps.md): Step-by-step setup guide.
* [**HARDWARIO Cloud Setup**](cloud-setup.md): Pair the device with the platform.
* [**Hardware Description**](hardware-description.md): Main parts and parameters of the GLIDER device.
* [**External Sensors**](external-sensors/index.md): Wire and configure external sensors.
* [**Firmware Flashing**](firmware-flashing/index.md): Options to upload device firmware.
* [**Console Access**](category/console-access): Talk to GLIDER over USB-C or J-Link.
* [**Configuration**](configuration.md): Fine-tune the firmware behavior.
* [**Commands**](category/commands): What commands the device understands.
* [**CBOR Payload**](payload.md): How the device encodes the data it sends to the cloud.

## Typical use cases

- Remote temperature monitoring in cold chains, warehouses, or greenhouses
- Utility metering via pulse counting (water, gas, electricity)
- Door, window, or other dry-contact event logging
- Integrating Modbus RTU industrial sensors into HARDWARIO Cloud

## Key features

| Feature | Description |
|---|---|
| **Cellular connectivity** | Compact LTE-M / NB-IoT built on the Nordic nRF9151. |
| **Long-Term Monitoring** | Low-power tracking of temperature, pulse counters, and dry-contact events. |
| **Modbus RTU support** | Native integration with industrial Modbus RTU sensors. |
| **HARDWARIO Cloud ready** | Ships preconfigured to connect straight to HARDWARIO Cloud. |
| **USB-C / J-Link Consoles** | Configurable and diagnosable over either console. |


