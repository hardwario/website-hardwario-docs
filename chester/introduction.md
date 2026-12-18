---
slug: /
title: CHESTER
sidebar_label: Introduction
description: "HARDWARIO CHESTER is a configurable low-power IoT LPWAN platform for remote monitoring over LTE-M, NB-IoT and LoRaWAN, extensible with plug-in modules."
---
import Image from '@theme/IdealImage';
import ProductSpin from '@site/src/components/ProductSpin';

# CHESTER

**HARDWARIO CHESTER** is a highly configurable IoT **LPWAN** platform. Its primary function is to connect as many devices and environments as possible to the Internet, especially from places where there is no standard connection to the power grid and the Internet.

:::tip
### To get your CHESTER running, read the [**Quick Start Guide**](first-steps.md)
:::

<ProductSpin product="chester" variants={[{id: "basic", label: "CHESTER"}]} width={236} ratio={613 / 960} caption="Shown: CHESTER in the basic enclosure" />

## Quick links

* [**Quick Start Guide**](first-steps.md): Step-by-step setup guide.
* [**Platform Connectivity**](category/platform-connectivity): Configure and manage the platform.
* [**Catalog Applications**](catalog-applications/index.md): Ready-made firmware applications for devices in stock.
* [**Extension Modules**](extension-modules/index.md): Connect sensors and environments to the platform.
* [**Hardware Description**](category/hardware-description): Main parts and parameters of the CHESTER platform.
* [**Ordering Codes**](./ordering-codes.md): Complete reference of product ordering codes.
* [**Supported Sensors**](supported-devices/index.md): Which sensors and environments can be connected, and how.
* [**Power Management**](power-management.md): The platform's powering options.
* [**Firmware Flashing**](./firmware-flashing/index.md): Options to upload device firmware.
* [**Firmware SDK**](category/firmware-sdk): Create or modify a firmware application.
* [**Developer Tools**](category/developer-tools): Tool ecosystem for platform developers.
* [**Platform Security**](./platform-security/index.md): How the platform handles data security.
* [**Product video**](#product-video): What CHESTER is and six reasons to choose it, in three minutes.
* [**Videos**](videos-chester/index.md): The product video, the HARDWARIO Manager tutorial and adding CHESTER to HARDWARIO Cloud.

<!--

TODO Enable these articles

* How data is processed and sent from the platform to the Internet, see the article:<br/>
  **IoT Connectivity**

* How to integrate platform data with other systems, see the article:<br/>
  **Cloud Integrations**

* How to customize the platform and its behavior for your projects, see the article:<br/>
  **Customization**

-->

* [**Product Certification**](./product-certification.md): Complete reference of product certification.
* [**Catalog Application Changelog**](catalog-applications/changelog.md): Latest SDK releases, firmware versions, and per-application changes.
* [**CHESTER Platform Changelog**](./changelog.md): Complete platform log including SDK changes and hardware revisions.

## Product video

What CHESTER is and six reasons to choose it: pre-built or custom firmware, any sensor, years in the field, setup in minutes, LTE-M, NB-IoT or LoRaWAN connectivity and no data lost. Each reason with links to the details: [Six reasons in detail](videos-chester/chester-product-video.md).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
  <iframe
    src="https://www.youtube.com/embed/7lNQmMqkkec?rel=0"
    title="HARDWARIO CHESTER"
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

- Remote monitoring systems in places without standard power or internet
- Asset tracking and condition monitoring across LoRaWAN networks
- Smart agriculture: soil moisture, weather, and irrigation monitoring
- Industrial automation solutions
- Reliable deployment in harsh, rugged environments

## Key features

| Feature | Description |
|---|---|
| **Multi-Radio LPWAN** | NB-IoT, LTE-M, LoRaWAN, BLE, and GNSS radio technologies in a single platform: NB-IoT and LTE-M over the Nordic Semiconductor nRF9160, LoRaWAN over the Murata CMWX1ZZABZ-078 module, and BLE over the Nordic Semiconductor nRF52840. |
| **Catalog applications** | Ready-to-use firmware for common sensing and control use cases. |
| **Extension modules** | Extensible hardware for connecting sensors and external environments. |
| **HARDWARIO Cloud** | Managed and monitored through the HARDWARIO Cloud platform. |
| **Firmware SDK** | Open SDK for building fully custom applications. |
