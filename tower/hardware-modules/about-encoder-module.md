---
slug: about-encoder-module
title: About Encoder Module
description: "TOWER Encoder Module: Bourns PEC12R rotary encoder with 12 positions per revolution and a push button, three tag sockets, made to pair with the LCD Module."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/encoder-module.webp')} alt="Encoder Module with a rotary encoder knob and three TAG I2C0 sockets" /></div>
    </div>
    <div class="col col--6">

        The <b>Encoder Module</b> can be useful for controlling your applications. The module is equipped with a high-quality rotary encoder manufactured by <b>Bourns</b> and features high reliability and durability. The rotary encoder is also equipped with a <b>push-button switch</b>.

        The rotary encoder has <b>12 positions per revolution</b>. The rotation range is not limited such as with a potentiometer and can be rotated in either direction at any number of revolutions.

        The module was designed primarily to complement the <a href="../about-lcd-module"><b>LCD Module</b></a>. A typical application is a wireless thermostat for setting up the temperature by rotating with the encoder or it could be used as a convenient navigation control in the graphical menu.

    </div>
  </div>
</div>

:::info

The aluminum knob on the photo is not a part of the module and is sold as an [**optional accessory separately**](https://www.hardwario.store/p/encoder-knob-small-black).

:::

## Features
- Rotary encoder **PEC12R (Bourns)**
- 12 positions per revolution
- Integrated **push-button switch**
- 3x connector for TOWER Tags
- Operating temperature range: -20 to 70 °C
- Minimum lifetime: **30 000 revolution cycles**
- Dimensions: 88 x 55 mm

## References
- [**Store**](https://www.hardwario.store/p/encoder-module)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-encoder)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_encoder.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_encoder.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_module_encoder.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=738388)
