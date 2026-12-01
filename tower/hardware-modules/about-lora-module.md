---
slug: about-lora-module
title: About LoRa Module
description: "TOWER LoRa Module for LoRaWAN at 868 MHz, built on the Murata CMWX1ZZABZ-078 with UART and AT commands, an SMA antenna and 2 μA standby consumption."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/lora-module.webp')} alt="LoRa Module with a shielded LoRa radio and an SMA antenna connector" /></div>
    </div>
    <div class="col col--6">

        The <b>LoRa Module</b> allows you to communicate to the <b>LoRaWAN wireless network</b>, a network made for the IoT. This technology makes it possible to communicate from a battery-powered device directly to a server, even for several years. The LoRa Module uses <b>radio frequency 868 MHz</b>.

        Thanks to specific zig-zag modulation, the LoRa device can communicate with the gateway over a distance of tens of kilometers.

        This network has a wide range of applications. Its use is particularly useful in energy consumption meters (e.g. water meters, gas meters, etc.), environmental sensors (e.g. a CO₂ sensor), and also in applications for early reports of accidents or defects (e.g. water leak detector).

    </div>
  </div>
</div>

## Features
- LoRaWAN module **CMWX1ZZABZ-078 (Murata)**
- Communication using UART and AT commands
- SMA antenna **ANT-SS900**
- Standby power consumption 2 μA
- Operating voltage range: 1.8 to 3.6 V
- Operating temperature range: -20 to 70 °C
- Dimensions: 33 x 55 mm

## Modem firmware

The modem of the LoRa Module comes with the firmware from Murata. The open-source [**LoRa modem firmware**](https://github.com/hardwario/lora-modem) is an alternative with a compatible AT command interface and support for LoRaWAN 1.0.4 and 1.1; how to flash it into the LoRa Module is described in its [**wiki**](https://github.com/hardwario/lora-modem/wiki/LoRa-Module-Firmware-Update).

## References
- [**Store**](https://www.hardwario.store/p/lora-module)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-lora)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_cmwx1zzabz.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_cmwx1zzabz.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_cmwx1zzabz.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=74067)
