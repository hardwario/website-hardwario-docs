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
- **CHESTER wM-Bus** is available in battery variant (6x D-cells) or DC variant with external 230 V adapter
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

#### Available application firmware builds

*SDK **v4.0.1** · NCS **3.4.1** · Zephyr **4.4.2** · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.0.1)*

<div className="firmware-builds-table">

| Application name | Version | Standard | Secure boot | Build date | Remark |
| :--- | :--- | :---: | :---: | :---: | :--- |
| [**CHESTER Clime**](chester-clime.md#chester-clime) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/59489e4e91d741da930ab15b1ab9e31f)<br /><small>`59489e4e91d741da930ab15b1ab9e31f`</small> | – | 2026-09-07 |  |
| [**CHESTER Clime IAQ**](chester-clime.md#chester-clime-iaq) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/5dc54c6153974e879f5499d2483433c9)<br /><small>`5dc54c6153974e879f5499d2483433c9`</small> | – | 2026-09-07 |  |
| [**CHESTER Clime RTD**](chester-clime.md#chester-clime-rtd) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/f1cd7285ec574e159eb16ec9447163b6)<br /><small>`f1cd7285ec574e159eb16ec9447163b6`</small> | – | 2026-09-07 |  |
| [**CHESTER Clime TC**](chester-clime.md#chester-clime-tc) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/94d596f453d24ac3bef6fc8195b80028)<br /><small>`94d596f453d24ac3bef6fc8195b80028`</small> | – | 2026-09-07 |  |
| [**CHESTER Clime SPS30**](chester-clime.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/2d964ba3d4db4ea8902c9ce01d1838b0)<br /><small>`2d964ba3d4db4ea8902c9ce01d1838b0`</small> | – | 2026-09-07 |  |
| [**CHESTER Clime Radon**](chester-clime.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/14682da830f04ce6bf1f48e3f165c288)<br /><small>`14682da830f04ce6bf1f48e3f165c288`</small> | – | 2026-09-07 |  |
| [**CHESTER Control**](chester-control.md#chester-control) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/d3c2bf66783643f6be3431d32adb11ac)<br /><small>`d3c2bf66783643f6be3431d32adb11ac`</small> | – | 2026-09-07 |  |
| [**CHESTER Control 8Ch Z**](chester-control.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/1e29c5be1d604788908a1a728ae38415)<br /><small>`1e29c5be1d604788908a1a728ae38415`</small> | – | 2026-09-07 | Support for second X0 module in slot B (8 channels) and CHESTER-Z |
| [**CHESTER Control Z**](chester-control.md#chester-control-z) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/9d8514b702144c2d956640ee31f65cb0)<br /><small>`9d8514b702144c2d956640ee31f65cb0`</small> | – | 2026-09-07 | Support for CHESTER-Z |
| [**CHESTER Current**](chester-current.md#chester-current-1) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/98f42b431dfb4ba681abfea1958f0ef9)<br /><small>`98f42b431dfb4ba681abfea1958f0ef9`</small> | – | 2026-09-07 |  |
| [**CHESTER Current Z**](chester-current.md#chester-current-z) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/bd7bf21e742f4172ae48378ae55a3d6a)<br /><small>`bd7bf21e742f4172ae48378ae55a3d6a`</small> | – | 2026-09-07 | Support for CHESTER-Z |
| **CHESTER Demo** | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/fe66508fdb6a4d78b90b6e4a07d1e929)<br /><small>`fe66508fdb6a4d78b90b6e4a07d1e929`</small> | – | 2026-09-07 |  |
| [**CHESTER Meteo**](chester-meteo.md#chester-meteo) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/60a5b9b6cddf40659d47cf125e123f86)<br /><small>`60a5b9b6cddf40659d47cf125e123f86`</small> | – | 2026-09-07 |  |
| [**CHESTER Meteo Z**](chester-meteo.md#chester-meteo-z) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/f3ce30b40ad6404b9ef3e661330d2f24)<br /><small>`f3ce30b40ad6404b9ef3e661330d2f24`</small> | – | 2026-09-07 | Support for CHESTER-Z |
| [**CHESTER Meteo P**](chester-meteo.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/8ae50ff5d08b436f8caf0926a994bc70)<br /><small>`8ae50ff5d08b436f8caf0926a994bc70`</small> | – | 2026-09-07 | Support for pyranometer |
| [**CHESTER Meteo M**](chester-meteo.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/0b1d815d983b40118c26ee0e425e9f76)<br /><small>`0b1d815d983b40118c26ee0e425e9f76`</small> | – | 2026-09-07 | Modbus variant supporting Lambrecht and Sensecap/OPM sensors (select via meteo-type) |
| [**CHESTER Motion**](chester-motion.md#chester-motion) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/56cbeef2fcae46bcb69e76025800a33b)<br /><small>`56cbeef2fcae46bcb69e76025800a33b`</small> | – | 2026-09-07 |  |
| [**CHESTER Push**](chester-push.md#chester-push) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/a218e5f6eeea4fefaa3656ada720d163)<br /><small>`a218e5f6eeea4fefaa3656ada720d163`</small> | – | 2026-09-07 |  |
| [**CHESTER Push FM**](chester-push.md) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/001543e218a04ffdbf65082532202736)<br /><small>`001543e218a04ffdbf65082532202736`</small> | – | 2026-09-07 |  |
| [**CHESTER Range**](chester-range.md#chester-range) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/ace9410d06b24f6da06a15ca70587094)<br /><small>`ace9410d06b24f6da06a15ca70587094`</small> | – | 2026-09-07 |  |
| [**CHESTER Range Z**](chester-range.md#chester-range-z) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/a7fe82069e234fcdae96a69d798a807b)<br /><small>`a7fe82069e234fcdae96a69d798a807b`</small> | – | 2026-09-07 | Support for CHESTER-Z |
| [**CHESTER Scale**](chester-scale.md#chester-scale) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/bd797484aa61413b82c3cbd041339d48)<br /><small>`bd797484aa61413b82c3cbd041339d48`</small> | – | 2026-09-07 |  |
| [**CHESTER Scale Z**](chester-scale.md#chester-scale-z) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/41adb245a2c74438a2baaf300b815abb)<br /><small>`41adb245a2c74438a2baaf300b815abb`</small> | – | 2026-09-07 | Support for CHESTER-Z |
| [**CHESTER Serial RS-485**](chester-serial.md#chester-serial-rs-485) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/cc16bc72ff9d41a5addc516e77abdec5)<br /><small>`cc16bc72ff9d41a5addc516e77abdec5`</small> | – | 2026-09-07 | RS-485 (multi-drop, max 8 devices) |
| [**CHESTER Serial RS-232**](chester-serial.md#chester-serial-rs-232) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/8be3907b12b5445b847fa03cb2970d6d)<br /><small>`8be3907b12b5445b847fa03cb2970d6d`</small> | – | 2026-09-07 | RS-232 (point-to-point, max 1 device) |
| [**CHESTER wM-Bus**](chester-wm-bus.md#chester-wm-bus-1) | v4.0.1 | [**Download**](https://firmware.hardwario.com/chester/07488f3fd70e481aa21072ce3ac211e8)<br /><small>`07488f3fd70e481aa21072ce3ac211e8`</small> | – | 2026-09-07 |  |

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