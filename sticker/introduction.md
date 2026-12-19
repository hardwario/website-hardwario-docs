---
slug: /
title: STICKER
sidebar_label: Introduction
description: "STICKER is an open IoT platform on STM32WL with LoRaWAN connectivity and a software-selectable LoRa P2P mode, configured over NFC with HARDWARIO Manager."
---
import Image from '@theme/IdealImage';
import ProductSpin from '@site/src/components/ProductSpin';

# STICKER

**STICKER** is an open IoT platform based on STM32WL with integrated LoRaWAN connectivity and a software-selectable proprietary **LoRa P2P** mode. Since firmware **v2.0.0**, P2P is part of the standard firmware: it talks directly to a **HARDWARIO FIBER** modem and a **ProXimos Hub**, for sites with no LoRaWAN network. It is a compact, battery-powered device with long lifetime and ready-to-use applications such as STICKER Clime, Input, and Motion.

:::tip
### To get your STICKER running, read the [**Quick Start Guide**](first-steps)
:::

<ProductSpin width={176} product="sticker" variants={[{id: "clime", label: "STICKER Clime"}]} caption="Shown: STICKER Clime" />

## Quick links

* [**Quick Start Guide**](first-steps): Step-by-step setup guide.
* [**Buy STICKER**](https://www.hardwario.store/sticker): Purchase from our store.
* [**Ordering Codes**](/sticker/ordering-codes): List of components and part numbers.
* [**Hardware Description**](/sticker/hardware-description): Technical details and hardware overview.
* [**Official Product Page**](https://www.hardwario.com/products/sticker/): Features and overview.
* [**Product video**](#product-video): Eight reasons to choose STICKER in three minutes.
* [**Changelog**](changelog): Latest SDK releases, firmware versions, and per-application changes.

## Product video

What STICKER is and eight reasons to choose it, in three minutes. Each reason with links to the details: [Eight reasons in detail](videos-sticker/sticker-product-video.md).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
  <iframe
    src="https://www.youtube.com/embed/dcHrXrVLbD0?rel=0"
    title="HARDWARIO STICKER"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%"
    }}
  ></iframe>
</div>

## Typical use cases

- Track and maintain optimal temperature conditions in various rooms for comfort and energy efficiency
- Ensure precise temperature control and monitoring during critical manufacturing operations
- Maintain appropriate storage conditions by monitoring temperature in warehouses to protect stored goods
- Monitor and regulate temperature to create ideal growing conditions for plants in greenhouses
- Integrate with PLCs or standalone sensors to gather essential data for manufacturing and industrial processes

## Key features

* **Ultra Low Power:** Multi-year operation powered by two standard AA batteries with intelligent sleep modes and factory Radio-Silent support.
* **Flexible Connectivity & NFC:** Long-range LoRaWAN or LoRa P2P communication combined with encrypted NFC for instant configuration and management.
* **Modular Ecosystem:** Pre-built catalog applications (Clime, Motion, Input) covering diverse environmental and industrial sensing tasks.
* **Open & Secure Firmware:** Built on Zephyr RTOS with no remote firmware-update path (SWD-only flashing, no field bootloader).