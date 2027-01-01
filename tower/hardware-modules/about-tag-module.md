---
slug: tag-module
title: Tag Module
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "306px"}}>

<Image img={require('./images/tag-module.webp')} alt="Tag Module with socket headers and three tag sockets on each of the two I2C buses" />

</div>

The <b>Tag Module</b> makes it possible to connect up to <b>six HARDWARIO tags</b>.
There are two independent I²C buses (<b>I2C0</b> and <b>I2C1</b>), one on each side.


:::info

Two independent I²C buses allow the connection of **two tags with the same I²C address** to a **single HARDWARIO TOWER node**. This is impossible without the **Tag Module**.

It also features pull-up resistors on **SDA/SCL** signals of the **I2C1 bus**.

:::

## Features
- 6x **5-pin socket position** for HARDWARIO TOWER tags
- 3x tag positions are connected to **I2C0 (right side)**
- 3x tag positions are connected to **I2C1 (left side)**
- Integrated pull-up resistors on **SDA/SCL signals of I2C1 bus**
- Operating temperature range: -20 to 70 °C
- Mechanical dimensions: 44 x 55 mm

## References
- [**Store**](https://www.hardwario.store/tower/tag-module)
- [**Schematics**](https://github.com/hardwario/twr-hardware/tree/master/out/bc-tag-barometer)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_barometer.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/inc/twr_tag_barometer.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/src/twr_tag_barometer.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=108578)

