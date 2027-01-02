---
slug: /
title: GAUGER
sidebar_label: Introduction
description: "GAUGER is a configurable Wi-Fi/Ethernet device used for counting pulses on up to four galvanically separated digital inputs."
---

# GAUGER

**GAUGER** is a configurable Wi-Fi/Ethernet device used for counting pulses on up to four galvanically separated digital inputs.

The device hosts a web-based user interface used for its configuration. It can also be controlled through an HTTP API. The counter values can be read via Modbus TCP.

:::tip
To get your GAUGER running, read the [**Initial Configuration**](operation-instructions/initial-configuration.md) guide.
:::

<div className="device-photo" style={{"--dp-w": "300px"}}>

<img src="/img/gauger-intro.webp" data-zoom-src="/img/gauger-intro.webp" alt="GAUGER" width="750" height="750" />

</div>

## Quick links

* [**Initial Configuration**](operation-instructions/initial-configuration.md): Connect to and set up your GAUGER for the first time.
* [**Hardware Description**](hardware-description.md): Electrical, physical, and input specifications.
* [**Detailed Description**](category/detailed-description): Connectors, device states, DHCP behavior, HTTP API, Modbus registers, power supply.
* [**Operation Instructions**](category/operation-instructions): Configuration reset, device discovery, firmware management.
* [**Changelog**](changelog): Latest firmware and platform changes.

## Typical use cases

- Water flow and gas consumption metering in hard-to-reach places
- People counting via infrared gates at transition or transport stations
- Device RPM and production line yield tracking
- Industrial IoT sensing in buildings and urban areas

## Key features

| Feature | Description |
|---|---|
| **Galvanically separated inputs** | Up to four isolated digital pulse-counting inputs. |
| **Ethernet connectivity** | 10/100 Base-T wired networking. |
| **Wi-Fi Connectivity** | 2.4 GHz Wi-Fi (802.11 b/g/n). |
| **DIN rail mount** | Industrial DIN rail enclosure. |
| **Modbus TCP server** | Read counter values over Modbus TCP. |
| **Web configuration** | Built-in configuration web site. |
| **HTTP API** | HTTP-based configuration API. |
| **OTA Updates** | Over-the-air firmware update functionality. |
