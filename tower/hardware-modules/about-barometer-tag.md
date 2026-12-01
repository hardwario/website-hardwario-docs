---
slug: about-barometer-tag
title: About Barometer Tag
description: "TOWER Barometer Tag with the NXP MPL3115A2 sensor on I²C, measuring absolute pressure from 20 to 110 kPa or altitude at an absolute accuracy of ±0.4 kPa."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/barometer-tag.webp')} alt="Barometer Tag, a coin-sized board with the MPL3115A2 pressure sensor" /></div>
    </div>
    <div class="col col--6">

        The <b>Barometer Tag</b> allows you to measure absolute pressure in the range from <b>20 kPa</b> to <b>110 kPa</b>, or altitude above sea level in meters. It uses a <b>low-power I²C sensor MPL3115A2</b> with an absolute accuracy of ±0.4 kPa. It features a very low active and standby current.

        Monitoring of absolute pressure is useful for <b>weather forecast</b> and it is also an important parameter in biometeorology because absolute pressure <b>can affect our health.</b>

    </div>
  </div>
</div>

:::info

The tag measures **absolute pressure**. Weather services publish pressure reduced to sea level, which is higher: at 442 m and 20 °C, for example, 968 hPa absolute corresponds to about 1019 hPa at sea level. To compare, convert the reading with the altitude of the place *h* (m) and the temperature *T* (°C):

*P*₀ = *P* × (1 − 0.0065 *h* / (*T* + 0.0065 *h* + 273.15))<sup>−5.257</sup>

The **altitude** reported by the sensor is calculated from the pressure for a standard atmosphere, so it changes with the weather; it is not a measurement of height. Over MQTT, the pressure comes in pascals and the altitude in meters.

:::

## Features
- Absolute pressure sensor **MPL3115A2 (NXP)**
- The sensor only needs an I²C bus
- Pressure range: from 20 kPa to 110 kPa
- Altitude range: from -698 to 11 775 m
- Absolute accuracy: ±0.4 kPa
- Optional interrupt output
- Power consumption:
  - 40 µA average current (1 Hz sample rate)
  - 2 µA standby current
- Operating voltage range: 2.0 V to 3.6 V
- Operating temperature range: -40 to 85 °C
- Mechanical dimensions: 16 x 16 mm

## References
- [**Store**](https://www.hardwario.store/p/barometer-tag)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-barometer)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_barometer.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/inc/twr_tag_barometer.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/src/twr_tag_barometer.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=108578)
