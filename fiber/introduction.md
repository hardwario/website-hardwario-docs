---
slug: /
title: FIBER
sidebar_label: Introduction
description: "FIBER is an industrial IoT gateway on a Raspberry Pi Compute Module 4, with eight 1-Wire ports, a sub-GHz radio, a display and the open FIBER platform."
---
import ProductSpin from '@site/src/components/ProductSpin';

# FIBER

**FIBER** is an industrial IoT gateway built on a **Raspberry Pi Compute Module 4**. It has **eight
1-Wire ports** for wired temperature probes, an **868/915 MHz radio** for wireless nodes, a display
with three buttons and a buzzer, and **Power over Ethernet** with a backup battery.

It runs **Raspberry Pi OS** with the open-source **FIBER platform**. You set it up from your
computer with **FIBER Setup**, tick the components you want (an MQTT broker, Node-RED, ChirpStack),
and build your application on a system that is already wired together: every probe, button and
radio node is on MQTT, and you keep full root access to plain Linux.

<ProductSpin width={329} product="fiber" variants={[{id: "basic", label: "FIBER"}]} ratio={1157 / 960} caption="Shown: FIBER" />

## Quick links

* [**Quick start guide**](/fiber/first-steps/): from the box to your first reading in about 15 minutes.
* [**Installation**](/fiber/installation/): FIBER Setup step by step, its settings, and what to do after the first start.
* [**Components**](/fiber/components/): what the FIBER platform brings, and how to turn each part on or off.
* [**MQTT API**](/fiber/mqtt/): the topics and requests your own programs use.
* [**Hardware description**](/fiber/category/hardware-description/): the board, its interfaces and the technical specifications.
* [**Changelog**](/fiber/changelog/): releases of FIBER Setup and the FIBER platform.

## How it fits together

```mermaid
flowchart LR
  P[1-Wire probes] --> A
  T[TOWER nodes] -->|868 MHz| A
  G[LoRaWAN gateways] -->|UDP 1700| C
  subgraph FIBER
    A[FIBER agent] <--> M[Mosquitto]
    C[ChirpStack] --> M
    N[Node-RED and its dashboard] <--> M
  end
  M <-->|MQTT| Y[Your systems]
```

- **The FIBER agent** owns the board: it reads the probes, drives the display, the buttons, the
  buzzer and the status LEDs, runs the radio, and shows all of it on MQTT under `fiber/`.
- **Mosquitto** is the broker everything talks through, on the FIBER and, when you allow it, from
  your network.
- **Node-RED** comes with a dashboard and a flow that already shows the thermometers.
- **ChirpStack** is a LoRaWAN network server for gateways on your network, and the gateway itself
  with a concentrator card in the FIBER.

Each one is a component you choose in FIBER Setup and can turn on or off later. See
[Components](/fiber/components/).

## Typical use cases

- Hospital environmental monitoring across wards, pharmacies, and storage
- Pharmaceutical cold-chain monitoring with logged temperature history and excursion alerts
- Retail refrigeration monitoring to prevent spoilage
- Laboratory environments requiring precision temperature control
- Energy infrastructure temperature monitoring (transformers, switchgear)
- Manufacturing: multi-point process temperature monitoring across production lines

## Key features

| Feature | Description |
|---|---|
| **Set up from your computer** | FIBER Setup for Windows, macOS and Linux writes the system over USB, up to eight FIBERs at once. The first start needs no internet. |
| **Open software** | Raspberry Pi OS Lite (64-bit) with the FIBER platform, MIT licensed. Full root access, no containers in the way. |
| **Wired probes** | Eight independent 1-Wire ports for DS18B20 probes, each with its own switchable power and a status LED. |
| **Wireless nodes** | An 868/915 MHz radio: a gateway for HARDWARIO TOWER nodes today, with support for STICKER sensors coming. |
| **LoRaWAN** | ChirpStack on the FIBER, for gateways on your network or a RAK5146 concentrator card in the mini-PCIe slot. |
| **Local interface** | A backlit display with five pages and a menu, three buttons, a buzzer, and a status LED per port. |
| **Everything on MQTT** | Probes, buttons, display, buzzer, LEDs and radio nodes, through one documented API. Over TLS too, as a setting. |
| **Flexible connectivity** | Gigabit Ethernet, Wi-Fi, Bluetooth Low Energy, and an LTE modem as an option. |
| **Power over Ethernet** | IEEE 802.3af, with a Li-ion backup battery. |
| **Industrial design** | –20 °C to +60 °C operating range, built around the Compute Module 4. |

## Open source

Both pieces of software are on GitHub under the MIT licence:

- [**hardwario/fiber-setup**](https://github.com/hardwario/fiber-setup): FIBER Setup, the desktop app and its command line.
- [**hardwario/fiber-platform**](https://github.com/hardwario/fiber-platform): everything that runs on the FIBER, from the components to the agent and the firmware of the board's two microcontrollers.

Issues and pull requests are welcome in both.
