---
slug: temperature-tag
title: Temperature Tag
description: "TOWER Temperature Tag with the TI TMP112 sensor on the I²C bus: ±0.1 °C typical accuracy at 25 °C, 12-bit resolution and 7 µA active current."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "322px"}}>

<Image img={require('./images/temperature-tag.webp')} alt="Temperature Tag, a coin-sized board with the TMP112 temperature sensor" />

</div>

The <b>Temperature Tag</b> uses a high-accuracy temperature sensor <b>TMP112</b> with a typical accuracy of <b>±0.1 °C at 25 °C</b>. This sensor is digital and calibrated. It communicates using an <b>I²C bus</b> and features a very low power operation and shutdown mode.


## Features
- Integrated temperature sensor **TMP112 (TI)**
- Communication using the **I²C bus**
- **Temperature accuracy (typical values):**
  - ±0.1 °C at 25 °C
  - ±0.25 °C in the range from 0 °C to 65 °C
- ±0.5 °C in the range from -40 °C to 125 °C
- **12-bit resolution (0.0625 °C)**
- Optional interrupt output
- **Power consumption:**
  - 7 µA active current (4 Hz sample rate)
  - 0.5 µA shutdown current
- Operating voltage range: 1.4 V to 3.6 V
- Operating temperature range: -40 to 125 °C
- Mechanical dimensions: 16 x 16 mm

## References
- [**Store**](https://www.hardwario.store/tower/temperature-tag)
- [**Schematics**](https://github.com/hardwario/twr-hardware/tree/master/out/bc-tag-temperature)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_temperature.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_temperature.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_tag_temperature.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=108577)
