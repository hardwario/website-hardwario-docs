---
slug: voc-lp-tag
title: VOC-LP Tag
description: "TOWER VOC-LP Tag with the Sensirion SGPC3 sensor on I²C: total volatile organic compounds from 0 to 60 000 ppb, reliable after 24 hours."
---
import Image from '@theme/IdealImage';

The **VOC-LP Tag** measures **total volatile organic compounds (TVOC)** in the air with the **SGPC3** sensor from Sensirion. It communicates over the I²C bus at address 0x58. Unlike the VOC Tag with the SGP30 sensor, it reports TVOC only.

:::caution

The sensor needs about **24 hours** of continuous operation before its readings are reliable; until then, it can report 0. Do not switch it off between measurements: after every power-up, it needs the 24 hours again. The firmware keeps the sensor powered and lets it measure every 30 seconds.

:::

## Features
- Air quality **sensor SGPC3 (Sensirion)**
- Total volatile organic compounds (TVOC): **0 to 60 000 ppb**
- Communication using the **I²C bus**, address 0x58

## Firmware

The firmware **Climate monitor** finds the tag by itself and reports its value as volatile compounds (VOC). See [**Devices and firmware**](../tower-playground/devices.md).

## References
- [**Store**](https://www.hardwario.store/tower/voc-lp-tag)
- [**Schematics**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-tag-voc-lp)
