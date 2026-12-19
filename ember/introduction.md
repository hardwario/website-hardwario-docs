---
slug: /
title: EMBER
sidebar_label: Introduction
description: "EMBER is an industrial LoRaWAN platform that transmits and processes measured sensor values and controls actuators across industrial sites."
---
import Image from '@theme/IdealImage';
import ProductSpin from '@site/src/components/ProductSpin';

# EMBER

**EMBER** is an industrial LoRaWAN platform that transmits and processes measured sensor values and controls actuators across industrial sites. Each site combines an outdoor **EMBER Hotspot** gateway with LoRaWAN devices such as **CHESTER**, **LTE** backhaul via **Onomondo**, and a **LoRaWAN Network Server** (**ChirpStack** or **The Things Stack** self-hosted by the customer, or **The Things Stack** operated by **HARDWARIO** as a managed service) with **Node-RED** for low-code REST integrations, so data can be visualized and processed either in the cloud or on-premise.

:::tip
### To get your EMBER running, read the [**First steps**](getting-started.md)
:::

<ProductSpin width={291} product="ember" variants={[{id: "basic", label: "EMBER"}]} ratio={906 / 960} caption="Shown: EMBER, connectors facing down as mounted" />

## Quick links

* [**First Steps**](getting-started.md): Power up, log in and connect your EMBER.
* [**Hotspot Configuration**](hotspot-configuration.md): System concept, RouterOS configuration, IP addresses, and VPN tunnels.
* [**Managed Network Server**](cloud-service.md): The Things Stack and Node-RED operated by HARDWARIO as a managed service.
* [**Hardware Description**](hardware-description.md): Main parts and parameters of the EMBER Hotspot.
* [**Ordering Codes**](ordering-codes.md): Complete reference of product ordering codes.
* [**Changelog**](changelog): Latest firmware and platform changes.
* [**Video Tutorials**](category/video-tutorials): Short videos on ChirpStack and MikroTik setup.

## Typical use cases

- Industrial IoT deployments across factories and campuses
- Commercial environments needing reliable LoRaWAN coverage
- Home automation systems
- Reliable LoRaWAN infrastructure management at scale

## Key features

| Feature | Description |
|---|---|
| **Industrial LoRaWAN hotspot** | Waterproof outdoor gateway built on the MikroTik RBM33G platform. |
| **LTE Backhaul** | Integrated cellular connectivity via Onomondo. |
| **LoRaWAN network server** | ChirpStack or The Things Stack self-hosted, or The Things Stack operated by HARDWARIO as a managed service, with Node-RED, remote configuration, and monitoring. |
| **Optional HARDWARIO services** | SIM card with connectivity for the LTE backhaul, managed network server, and secure remote access via OpenVPN. |
| **Redundant deployments** | Site configurations for high-availability coverage. |
| **Secure VPN tunnels** | Independent tunnels for LoRaWAN data and remote management. |
