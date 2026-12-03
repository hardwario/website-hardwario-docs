---
slug: about-climate-module
title: About Climate Module
description: "TOWER Climate Module with four digital I²C sensors for temperature, humidity, light intensity and atmospheric pressure, and SDK links for each sensor."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/climate-module.webp')} alt="Climate Module, a black board with ventilation slots over its integrated environmental sensors" /></div>
    </div>
    <div class="col col--6">

        The <b>Climate Module</b> integrates <b>4 environmental sensors: temperature, humidity, light intensity and atmospheric pressure</b>. All sensors are digital, feature low-power operating modes and connected by using the <b>I²C bus</b>. It is a great product for <b>environmental monitoring, weather stations</b>, etc.

      <p>
      </p>
    </div>
  </div>
</div>

:::tip

  You can use the **Climate Module** altogether with the [**Mini Battery Module**](./about-mini-battery-module.md) and the [**Core Module**](./about-core-module.md) to create a very compact wireless environmental sensor.

:::

:::note

The pressure is absolute; how to convert it to sea level is described in [**About Barometer Tag**](./about-barometer-tag.md).

:::

## Features
- Integrated **4 environmental sensors**: temperature, humidity, light intensity, and atmospheric pressure
- All sensors are **digital** and connected via **I²C bus**
- Sensors feature **low-power operating modes**
- Operating temperature range: -20 to 70 °C
- Mechanical dimensions: 33 x 55 mm

## References
- [**Store**](https://www.hardwario.store/p/climate-module)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-climate)
- [**SDK – Humidity & Temperature, R2.x (SHT30)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_sht30.h)
- [**SDK – Humidity & Temperature, R1.x (SHT20)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_sht20.h)
- [**SDK – Temperature, R1.x (TMP112)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tmp112.h)
- [**SDK – Light (OPT3001)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_opt3001.h)
- [**SDK – Pressure (MPL3115A2)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_mpl3115a2.h)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=73735)
