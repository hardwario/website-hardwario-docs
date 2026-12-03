---
slug: about-radio-dongle
title: About Radio Dongle
description: "Radio Dongle, the USB gateway of the HARDWARIO radio network for up to 32 TOWER nodes, with an STM32L083CZ MCU, 868/915 MHz radio and dual security chip."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/radio-dongle.webp')} alt="Radio Dongle, a black USB stick with a red HARDWARIO label" /></div>
    </div>
    <div class="col col--6">

        The Radio Dongle is the main element of the HARDWARIO radio network. This product works as a gateway for HARDWARIO nodes. It looks like a USB stick. You can plug it into your desktop, Raspberry Pi, or Turris Omnia. Also, you can look at it as an access point for up to 32 HARDWARIO TOWER nodes.

        This item is fully compatible with the Core Module. It has a 32-bit ARM microcontroller with 192 kB of flash memory and 20 kB of RAM. Besides the integrated sub-GHz radio for the 868/915 MHz band, it also features two ATSHA204A security chips. The list of paired nodes (up to 32 HARDWARIO TOWER nodes) is stored in the EEPROM of its microcontroller.

    </div>
  </div>
</div>

## Features
- ARM Cortex M0+ 32-bit MCU STM32L083CZ (ST)
- 192 kB Flash / 20 kB RAM
- Radio module (868/915 MHz) based on SPIRIT1 (ST)
- Dual security chip ATSHA204A (Microchip)
- USB to UART bridge FT231X (FTDI)
- Red color LED
- 10-pin SWD connector for debugging (**not populated**)
- USB-A connector for host communication and/or power
- Operating voltage range: 4.5 V to 5.5 V
- Operating temperature range: -20 to 70 °C
- Mechanical dimensions: 25 x 60 mm

## Pairing and replacement

- The list of paired nodes and their aliases are stored in the EEPROM of the Radio Dongle. They survive a firmware update and moving the Radio Dongle to another computer.
- To back them up or copy them to another Radio Dongle, use the [**firmware tool**](../command-line-tools/firmware-tool.md): `bcf eeprom --read dongle.bin` and `bcf eeprom --write dongle.bin`.
- After replacing the Radio Dongle, pair again the nodes that receive commands (relays, LCD, LED strips, own topics).
- The **Radio Dongle EA** variant has a connector for an external antenna; see [**improving the range**](../radio-communication/sub-ghz-radio.md#improving-the-range).

## References
- [**Store**](https://www.hardwario.store/p/radio-dongle)
- [**Store: Radio Dongle EA**](https://www.hardwario.store/p/radio-dongle-ea)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-usb-dongle)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=73696)
