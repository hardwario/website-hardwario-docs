---
slug: catalog-applications
title: Catalog applications
description: "Catalog applications are ready-made CHESTER firmware for common use cases: what each one does, which hardware it needs and how its data looks."
---
import Image from '@theme/IdealImage';

# Catalog applications

This article provides information on the so-called **catalog application** for the **CHESTER** platform.

**CHESTER** is an extensible low-power IoT gateway with an open SDK built on top of the **Zephyr** operating system. For immediate deployment, **HARDWARIO** provides several applications for particular use cases. Those **catalog applications** are available from **HARDWARIO** with a short lead time. The applications have source codes available as part of the **CHESTER SDK** and are actively improved, maintained, and supported.

The **catalog applications** also serve as a great starting point for your own firmware application.

## Application list

For details on how each catalog application works, click on the application name in the table below.

Common features are described in the special [**Common Functionality**](common-functionality.md) article.

Firmwares are located in the [**Application Firmware**](#application-firmware) chapter.



| Application | Application goal | LoRaWAN | BLE Tags | Backup module (Z1) | 1-Wire (DS18B20) | External power supply |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| [**CHESTER Clime**](chester-clime.md) | Temperature, humidity, IAQ sensing | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> |
| [**CHESTER Control**](chester-control.md) | 4ch input/output control | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> |
| [**CHESTER Current**](chester-current.md) | AC/DC current sensing (4ch) | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> |
| [**CHESTER Meteo**](chester-meteo.md) | Wind, pressure, weather sensing | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> |
| [**CHESTER Motion**](chester-motion.md) | Dual PIR motion detection | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> |
| [**CHESTER Push**](chester-push.md) | Push button alerting | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> |
| [**CHESTER Range**](chester-range.md) | Ultrasonic distance measurement | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> |
| [**CHESTER Scale**](chester-scale.md) | Weight scale monitoring | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> |
| [**CHESTER Serial**](chester-serial.md) | RS-232/RS-485 Modbus gateway | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> |
| [**CHESTER wM-Bus**](chester-wm-bus.md) | Wireless M-Bus gateway | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/cross.png" width="27" data-zoomable="false" alt="Not supported" /> | <img src="/img/check.png" width="27" data-zoomable="false" alt="Supported" /> |



:::info

- **CHESTER Clime IAQ** variant uses CHESTER-X10 for external power input (6-28 V)
- **CHESTER Control** uses CHESTER-X4 module for step-down power supply and digital outputs
- **CHESTER Push** uses CHESTER-Z1-F which combines backup battery with power supply; can also run from battery only
- **CHESTER wM-Bus** is available in battery variant (2× Saft LSH 20, size D) or DC variant with external 230 V adapter
- **CHESTER Serial** uses CHESTER-X12 (RS-232) or CHESTER-X2 (RS-485) with external power input (6-28 V)

:::


## Application firmware for HARDWARIO Cloud {#application-firmware}

These firmwares are for communication with the current [**HARDWARIO Cloud**](/cloud/).

If your unit was already communicating with HARDWARIO Cloud, you can upgrade just main [**APP/BLE MCU firmware over BLE**](../platform-connectivity/hardwario-manager.md#firmware-update).

If your unit was previously used with Cloud Legacy, you have to first upgrade [**LTE modem firmware**](../firmware-sdk/how-to-lte-v2.md#flash-lte-modem-firmware).


:::info

Some catalog applications are built with NB-IoT/LTE and LoRaWAN functionality in a single firmware. You need to set the communication mode.

The default functionality is that a device **does not use any radio** (mode `none`), it is blinking orange LED and you need to set configuration parameter **mode**.

- `app config mode lte` for NB-IoT/LTE network
- `app config mode lrw` for LoRaWAN network

Then apply changes by typing `config save`. The device will reboot and use the correct network.

:::

Each application comes in two builds, **Standard** and **Secure boot**. Pick the one that matches the firmware your unit runs now: if its firmware bundle ends in `.sb`, use the **Secure boot** build, otherwise the **Standard** build. The `info show` command prints the bundle on the `firmware bundle` line, and [**HARDWARIO Cloud**](/cloud/devices/#device-detail) shows it in the device's **Firmware** field. What the secure boot builds add is described in [**Firmware Hardening**](../firmware-sdk/firmware-hardening.md).

### Available application firmware builds

*SDK **v4.1.0** · NCS **3.4.2** · Zephyr **4.4.2** · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.1.0)*

<div className="firmware-builds-table">

| Application name | Version | Standard | Secure boot | Build date | Remark |
| :--- | :--- | :---: | :---: | :---: | :--- |
| [**CHESTER Clime**](chester-clime.md#chester-clime) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/a21329ca7fb04c5e98a5d43ba74914ac)<br /><small>`a21329ca7fb04c5e98a5d43ba74914ac`</small> | [**Download**](https://firmware.hardwario.com/chester/6fb6caf8856f4ca2b7730fc8ff45e3d7)<br /><small>`6fb6caf8856f4ca2b7730fc8ff45e3d7`</small> | 2026-12-08 |  |
| [**CHESTER Clime IAQ**](chester-clime.md#chester-clime-iaq) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/ef784af6d4024a31a1b93ec1f3e4944b)<br /><small>`ef784af6d4024a31a1b93ec1f3e4944b`</small> | [**Download**](https://firmware.hardwario.com/chester/76d17b3721274b19bcb3b337d5d760d4)<br /><small>`76d17b3721274b19bcb3b337d5d760d4`</small> | 2026-12-08 |  |
| [**CHESTER Clime RTD**](chester-clime.md#chester-clime-rtd) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/56d642581929438f88dce83157c2cbc5)<br /><small>`56d642581929438f88dce83157c2cbc5`</small> | [**Download**](https://firmware.hardwario.com/chester/37d1f6ed71e044eb9c3f6bb101061f77)<br /><small>`37d1f6ed71e044eb9c3f6bb101061f77`</small> | 2026-12-08 |  |
| [**CHESTER Clime TC**](chester-clime.md#chester-clime-tc) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/de612e69fcb04518bbf0ec2b5e1a5486)<br /><small>`de612e69fcb04518bbf0ec2b5e1a5486`</small> | [**Download**](https://firmware.hardwario.com/chester/4af0aea0a22d40259a924c2b57aa5e38)<br /><small>`4af0aea0a22d40259a924c2b57aa5e38`</small> | 2026-12-08 |  |
| [**CHESTER Clime SPS30**](chester-clime.md) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/e22ca5a4d0bd47e99f42110b601a70df)<br /><small>`e22ca5a4d0bd47e99f42110b601a70df`</small> | [**Download**](https://firmware.hardwario.com/chester/d94dd172caa44c808c69ad497deb526f)<br /><small>`d94dd172caa44c808c69ad497deb526f`</small> | 2026-12-08 |  |
| [**CHESTER Clime Radon**](chester-clime.md) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/1df649a4fa3d442285ac69c05725994f)<br /><small>`1df649a4fa3d442285ac69c05725994f`</small> | [**Download**](https://firmware.hardwario.com/chester/234265542d8849dbb7cfb45a07ee2c3b)<br /><small>`234265542d8849dbb7cfb45a07ee2c3b`</small> | 2026-12-08 |  |
| [**CHESTER Control**](chester-control.md#chester-control) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/28f44091be2d4f6e9e1ccf76304d920d)<br /><small>`28f44091be2d4f6e9e1ccf76304d920d`</small> | [**Download**](https://firmware.hardwario.com/chester/79021883bbb9485884e2391cfb7618ee)<br /><small>`79021883bbb9485884e2391cfb7618ee`</small> | 2026-12-08 |  |
| [**CHESTER Control 8Ch**](chester-control.md) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/a1ab0ab8777b4ae7abb917220ba362ba)<br /><small>`a1ab0ab8777b4ae7abb917220ba362ba`</small> | [**Download**](https://firmware.hardwario.com/chester/ea1e8e34ef35440daaffc2374bc1fbe3)<br /><small>`ea1e8e34ef35440daaffc2374bc1fbe3`</small> | 2026-12-08 | Support for second X0 module in slot B (8 channels) |
| [**CHESTER Current**](chester-current.md#chester-current-1) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/4fa7b8226df249b987ca175a06da6ec4)<br /><small>`4fa7b8226df249b987ca175a06da6ec4`</small> | [**Download**](https://firmware.hardwario.com/chester/b78f82d3f12c4502b9e93ea6e20b3638)<br /><small>`b78f82d3f12c4502b9e93ea6e20b3638`</small> | 2026-12-08 |  |
| **CHESTER Demo** | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/24a007023e674cc593fbfc12a32a142d)<br /><small>`24a007023e674cc593fbfc12a32a142d`</small> | [**Download**](https://firmware.hardwario.com/chester/1526b3532e7045a2bc13b39d3bcb1cf8)<br /><small>`1526b3532e7045a2bc13b39d3bcb1cf8`</small> | 2026-12-08 |  |
| [**CHESTER Meteo**](chester-meteo.md#chester-meteo) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/baff38131784413ea2e75b43a9a486bd)<br /><small>`baff38131784413ea2e75b43a9a486bd`</small> | [**Download**](https://firmware.hardwario.com/chester/155c2f76fabf4108941002e3ec016ef7)<br /><small>`155c2f76fabf4108941002e3ec016ef7`</small> | 2026-12-08 |  |
| [**CHESTER Meteo P**](chester-meteo.md) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/d0ac347d36424488abb9d051744204a5)<br /><small>`d0ac347d36424488abb9d051744204a5`</small> | [**Download**](https://firmware.hardwario.com/chester/8d9fb063b8d54fdbae3f7f0af3816d2c)<br /><small>`8d9fb063b8d54fdbae3f7f0af3816d2c`</small> | 2026-12-08 | Support for pyranometer |
| [**CHESTER Meteo M**](chester-meteo.md) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/0b7398a90de34a34a4d63c539a80b5ed)<br /><small>`0b7398a90de34a34a4d63c539a80b5ed`</small> | [**Download**](https://firmware.hardwario.com/chester/1fb954e6c94b4bec86567abe4c44bac2)<br /><small>`1fb954e6c94b4bec86567abe4c44bac2`</small> | 2026-12-08 | Modbus variant supporting Lambrecht and Sensecap/OPM sensors (select via meteo-type) |
| [**CHESTER Motion**](chester-motion.md#chester-motion) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/96e78c3c44b8488e86844d79467190f3)<br /><small>`96e78c3c44b8488e86844d79467190f3`</small> | [**Download**](https://firmware.hardwario.com/chester/77059d7dc780451b85dd0fd51cc25e04)<br /><small>`77059d7dc780451b85dd0fd51cc25e04`</small> | 2026-12-08 |  |
| [**CHESTER Push**](chester-push.md#chester-push) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/fadbfe598f0c49dd82bcdd9dca9f62c1)<br /><small>`fadbfe598f0c49dd82bcdd9dca9f62c1`</small> | [**Download**](https://firmware.hardwario.com/chester/1b72adcacc4442aab5eb9e13394982e5)<br /><small>`1b72adcacc4442aab5eb9e13394982e5`</small> | 2026-12-08 |  |
| [**CHESTER Range**](chester-range.md#chester-range) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/311b270a75134f5abef5d7e330f16b5f)<br /><small>`311b270a75134f5abef5d7e330f16b5f`</small> | [**Download**](https://firmware.hardwario.com/chester/e4db8bebdee944e48bff9df86760aaac)<br /><small>`e4db8bebdee944e48bff9df86760aaac`</small> | 2026-12-08 |  |
| [**CHESTER Scale**](chester-scale.md#chester-scale) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/d5cf8781b54c433286c5615d16777e6a)<br /><small>`d5cf8781b54c433286c5615d16777e6a`</small> | [**Download**](https://firmware.hardwario.com/chester/6566e476c73d464ca1f3e9cf73d0f28d)<br /><small>`6566e476c73d464ca1f3e9cf73d0f28d`</small> | 2026-12-08 |  |
| [**CHESTER Serial RS-485**](chester-serial.md#chester-serial-rs-485) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/50c1ea001c4247b781f0d0e840aa6761)<br /><small>`50c1ea001c4247b781f0d0e840aa6761`</small> | [**Download**](https://firmware.hardwario.com/chester/4fb4f90fc813414e9a49e8d79e722151)<br /><small>`4fb4f90fc813414e9a49e8d79e722151`</small> | 2026-12-08 | RS-485 (multi-drop, max 8 devices) |
| [**CHESTER Serial RS-232**](chester-serial.md#chester-serial-rs-232) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/3259e230bb6b4bf98148ae23756e898e)<br /><small>`3259e230bb6b4bf98148ae23756e898e`</small> | [**Download**](https://firmware.hardwario.com/chester/abe3adc0df224db2bd0be4e593959c42)<br /><small>`abe3adc0df224db2bd0be4e593959c42`</small> | 2026-12-08 | RS-232 (point-to-point, max 1 device) |
| [**CHESTER wM-Bus**](chester-wm-bus.md#chester-wm-bus-1) | v4.1.0 | [**Download**](https://firmware.hardwario.com/chester/ba72695c9ace413a82836c3a8c543496)<br /><small>`ba72695c9ace413a82836c3a8c543496`</small> | [**Download**](https://firmware.hardwario.com/chester/e419e9e36ecd41448940f3b75737e7e4)<br /><small>`e419e9e36ecd41448940f3b75737e7e4`</small> | 2026-12-08 |  |

</div>

## Application firmware for Cloud legacy {#application-firmware-cloud-v1}

These firmwares are for communication with the older [**HARDWARIO Cloud Legacy**](/cloud/legacy).

The table below provides an overview of the available application firmware builds for **catalog applications**.

To flash the firmware use [**HARDWARIO Manager**](../platform-connectivity/hardwario-manager.md) app on your phone or follow the steps in the [**Firmware Flashing**](../firmware-flashing/index.md) article.

:::info

Starting from firmware **v2.3.0** the catalog applications are built with NB-IoT/LTE and LoRaWAN functionality in a single firmware. You need to set the mode
not only for new devices but also **when you are upgrading older firmware**.

The default functionality is that a device **does not use any radio** (mode `none`) and you need to set configuration parameter **mode**.

- `app config mode lte` for NB-IoT/LTE network
- `app config mode lrw` for LoRaWAN network

Then apply changes by typing `config save`. The device will reboot and use the correct network.

:::


| Application name | Version | Identifier | Build date | Remark |
| :--- | :--- | :---: | :---: | :--- |
| [**CHESTER Clime**](chester-clime.md#chester-clime) | [**v2.3.0**](https://firmware.hardwario.com/chester/55e7f6ba38c04b88aa68ad7ec2b3f353) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`55e7f6ba38c04b88aa68ad7ec2b3f353`</small> | 2023-08-02 |  |
| [**CHESTER Clime Z**](chester-clime.md#chester-clime-z) | [**v2.3.0**](https://firmware.hardwario.com/chester/ed45be6253344349a9b8ddc71a0cc673) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`ed45be6253344349a9b8ddc71a0cc673`</small> | 2023-08-02 | Support for **CHESTER-Z1** |
| [**CHESTER Clime IAQ**](chester-clime.md#chester-clime-iaq) | [**v2.3.2**](https://firmware.hardwario.com/chester/e0c41bfdc19a421c95bc245642c65813) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`e0c41bfdc19a421c95bc245642c65813`</small> | 2024-04-16 | Support for **CHESTER-X10** |
| [**CHESTER Clime 1W**](chester-clime.md#chester-clime-1w) | [**v2.3.0**](https://firmware.hardwario.com/chester/5658239a71e34ef8ab6f703e45c1bbc2) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`5658239a71e34ef8ab6f703e45c1bbc2`</small> | 2023-08-02 |  |
| [**CHESTER Clime 1WH**](chester-clime.md#chester-clime-1wh) | [**v2.3.0**](https://firmware.hardwario.com/chester/86c4d01e7bfc452aa4ecd2bfc3e0f7c1) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`86c4d01e7bfc452aa4ecd2bfc3e0f7c1`</small> | 2023-08-02 | Support for **CHESTER-S2**, **1-Wire** |
| [**CHESTER Clime RTD**](chester-clime.md#chester-clime-rtd) | [**v2.3.0**](https://firmware.hardwario.com/chester/78014d06151f41e39be6c491dbac696b) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`78014d06151f41e39be6c491dbac696b`</small> | 2023-08-02 |  |
| [**CHESTER Push**](chester-push.md#chester-push) | [**v2.3.0**](https://firmware.hardwario.com/chester/a2f47dd13c1f4a94ae68af09aa54e089) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`a2f47dd13c1f4a94ae68af09aa54e089`</small> | 2023-08-02 |  |
| [**CHESTER Push FM**](chester-push.md#chester-push) | [**v2.3.0**](https://firmware.hardwario.com/chester/cfdceffeaac04051a5dbd46a1ece73e5) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`cfdceffeaac04051a5dbd46a1ece73e5`</small> | 2023-08-02 |  |
| [**CHESTER Counter**](legacy/chester-counter.md#chester-counter) | [**v2.3.0**](https://firmware.hardwario.com/chester/31f2a2b55135499c896e1359373b5152) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`31f2a2b55135499c896e1359373b5152`</small> | 2023-08-02 |  |
| [**CHESTER Counter Z**](legacy/chester-counter.md#chester-counter-z) | [**v2.3.0**](https://firmware.hardwario.com/chester/b035e5e4b948433fb994634a118e20fb) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`b035e5e4b948433fb994634a118e20fb`</small> | 2023-08-02 | Support for **CHESTER-Z1** |
| [**CHESTER Input**](legacy/chester-input.md#chester-input) | [**v2.3.2**](https://firmware.hardwario.com/chester/e97898e1678d4dbdb36184d459824f42) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`e97898e1678d4dbdb36184d459824f42`</small> | 2023-08-28 | Support for **1-Wire** |
| [**CHESTER Input Z**](legacy/chester-input.md#chester-input-z) | [**v2.3.2**](https://firmware.hardwario.com/chester/9f88cb71a28446049a1be89d523447e7) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`9f88cb71a28446049a1be89d523447e7`</small> | 2023-08-28 | Support for **CHESTER-Z1**, **1-Wire** |
| [**CHESTER Input ZH**](legacy/chester-input.md#chester-input-zh) | [**v2.3.2**](https://firmware.hardwario.com/chester/2e1e0c362223406da9ad70b9da5b23d1) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`2e1e0c362223406da9ad70b9da5b23d1`</small> | 2023-08-28 | Support for **CHESTER-Z1**, **1-Wire**, **S2** |
| [**CHESTER Current**](chester-current.md#chester-current-1) | [**v2.3.0**](https://firmware.hardwario.com/chester/52177a80039543d38725d4d9f57590ea) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`52177a80039543d38725d4d9f57590ea`</small> | 2023-08-02 |  |
| [**CHESTER Current Z**](chester-current.md#chester-current-z) | [**v2.3.0**](https://firmware.hardwario.com/chester/fa2f25c0de5643e6ad77bcc118aad30c) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`fa2f25c0de5643e6ad77bcc118aad30c`</small> | 2023-08-02 | Support for **CHESTER-Z1** |
| [**CHESTER Current 1W**](chester-current.md#chester-current-1w) | [**v2.3.0**](https://firmware.hardwario.com/chester/80ecf08298914cdb9df632ca749e309e) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`80ecf08298914cdb9df632ca749e309e`</small> | 2023-08-02 |  |
| [**CHESTER Scale**](chester-scale.md#chester-scale) | [**v2.3.0**](https://firmware.hardwario.com/chester/c37b56df73cf4272b301a8f00eb1486d) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`c37b56df73cf4272b301a8f00eb1486d`</small> | 2023-08-02 |  |
| [**CHESTER Scale Z**](chester-scale.md#chester-scale-z) | [**v2.3.0**](https://firmware.hardwario.com/chester/489e5fb2b9d943d28d4f1b2aba3ed540) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`489e5fb2b9d943d28d4f1b2aba3ed540`</small> | 2023-08-02 | Support for **CHESTER-Z1** |
| [**CHESTER Meteo**](chester-meteo.md#chester-meteo) | [**v2.3.0**](https://firmware.hardwario.com/chester/7e886270374f4ebba8712324630c96b7) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`7e886270374f4ebba8712324630c96b7`</small> | 2023-08-02 |  |
| [**CHESTER Meteo Z**](chester-meteo.md#chester-meteo-z) | [**v2.3.0**](https://firmware.hardwario.com/chester/ef86634d1ad04d06a55c760333aa7a5e) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`ef86634d1ad04d06a55c760333aa7a5e`</small> | 2023-08-02 | Support for **CHESTER-Z1** |
| [**CHESTER Range**](chester-range.md#chester-range) | [**v2.3.1**](https://firmware.hardwario.com/chester/5c3cc2b6-b263-4f39-90ac-d409771bfaee) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`5c3cc2b6b2634f3990acd409771bfaee`</small> | 2024-03-20 |  |
| [**CHESTER Range Z**](chester-range.md#chester-range-z) | [**v2.3.1**](https://firmware.hardwario.com/chester/d45a7f55-4db8-469d-a4a4-1f221b14e117) [ℹ️](common-functionality.md#network-mode-configuration "Network Mode Configuration") | <small>`d45a7f554db8469da4a41f221b14e117`</small> | 2024-03-20 | Support for **CHESTER-Z1** |