---
slug: about-humidity-tag
title: About Humidity Tag
description: "TOWER Humidity Tag with the calibrated Sensirion SHT30 sensor on the I²C bus, measuring relative humidity from 0 to 100 %; older revisions described."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/humidity-tag.webp')} alt="Humidity Tag, a coin-sized board with the SHT20 humidity sensor" /></div>
    </div>
    <div class="col col--6">

        The Humidity Tag uses a high-accuracy humidity sensor SHT30 with a typical accuracy of ±2 %. This sensor is digital and calibrated. It communicates using an I²C bus and features a very low power operation and shutdown mode. Older revisions have other sensors, see the [revisions](#revisions).

    </div>
  </div>
</div>

:::tip

Relative humidity is the **essential attribute** of the environment we live in. The recommended indoor range is between **30 % and 60 %**.

Values below this range (**dry air**) can lead to various **health issues**. On the other hand, the values above this range may result in **trouble with moisture**.

:::

## Features
- Integrated humidity sensor **SHT30 (Sensirion)**, revision R4
- Communication using the **I²C bus**
- Measurement range: 0 % to 100 %
- Measurement accuracy: ±2 %
- Optional interrupt output
- Operating current: 10 µA
- Operating voltage range: 1.8 V to 3.3 V
- Operating temperature range: -40 to 125 °C
- Mechanical dimensions: 16 x 16 mm

## Revisions

You can come across all of these revisions; the current one is R4.

| Revision     | Sensor  | I²C address (default, alternate) | MQTT channel on I2C0 |
| :----------- | :------ | :------------------------------- | :------------------- |
| R4 (current) | SHT30   | 0x44, 0x45                       | `0:6`, `0:7`         |
| R3           | SHT20   | 0x40                             | `0:4`                |
| R2           | HDC2080 | 0x40, 0x41                       | `0:2`, `0:3`         |
| R1           | HTS221  | 0x5F                             | `0:0`                |

- **R4** has two addresses, so two tags fit on one I²C bus. Mind the other devices on the bus: the Lux Meter Tag uses 0x44 and 0x45 too, the light sensor of the Climate Module 0x44 and the humidity sensor of the Climate Module R2.x 0x45.
- **R3** has a single address, 0x40, which the Climate Module R1.x also uses.
- **R2** measured too high values and was replaced by R3.

In the firmware, pass the revision of your tag to `twr_tag_humidity_init()`, e.g. `TWR_TAG_HUMIDITY_REVISION_R4`.

## References
- [**Store**](https://www.hardwario.store/p/humidity-tag)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-humidity)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_humidity.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_humidity.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_tag_humidity.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=108576)
