---
slug: bridge-module
title: Bridge Module
description: "TOWER Bridge Module connects modules and tags to a computer or Raspberry Pi over Micro-USB: FT260 converter, two I2C buses, UART and power for the modules."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "311px"}}>

<Image img={require('./images/bridge-module.webp')} alt="Bridge Module with micro-USB connector and USB-UART converter for connecting modules to a USB host" />

</div>

The <b>Bridge Module</b> provides an easy path to connect some of the TOWER modules and/or tags to the USB host like Raspberry Pi or any desktop/laptop computer.

MicroUSB connector not only <b>provides communication link</b> but also <b>delivers power</b> for Bridge Module and peripherals connected to it.


## Features
- Integrated USB HID to I2C/UART converter FT260
- Micro-USB connector
- Two independent I2C buses provided by I2C multiplexer TCA9543
- Red color LED (driven from FT260 GPIO pin)
- Operating voltage range: 3.0 to 3.6 V or from the USB host
- Operating temperature range: -20 to 70 °C
- Mechanical dimensions: 33 x 55 mm

## References
- [**Store**](https://www.hardwario.store/tower/bridge-module)
- [**Schematics**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-bridge)
