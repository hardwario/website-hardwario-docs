---
slug: about-sensor-module
title: About Sensor Module
description: "TOWER Sensor Module with up to four universal analog or digital inputs or outputs on a pluggable terminal block, 1-Wire master and selectable pull-ups."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('./images/sensor-module.webp')} alt="Sensor Module with a five-pole pluggable terminal block for the universal inputs and outputs" /></div>
    </div>
    <div class="col col--6">

        The Sensor Module features up to four universal inputs or outputs on a pluggable terminal block with 1-Wire bus master support. The terminals can be used as both analog and digital input/output. For example, you can connect various external digital, analog or resistive sensors. Also, you can communicate with other devices on a 1-Wire bus.

        The terminals are connected to the HARDWARIO TOWER header signals. A is P4/A4/DAC0, B is P5/A5/DAC1 and C is P7/A6.

    </div>
  </div>
</div>

:::tip

On Sensor Module R1.1, the VDD pin in the middle of the terminal block is controlled by software: it can supply 3 V to the connected sensors.

:::

## Features
- Configurable terminal modes:
  - Analog input or output
  - Digital input or output
  - Pull-up resistor none/4.7 kΩ/56 Ω
- Examples interfaces:
  - Digital temperature sensor on a 1-Wire bus (DS18B20)
  - Resistance temperature sensor (Pt 100, Pt 1000, etc.)
  - Analog temperature sensor (LM35, TMP37, etc.)
  - NTC temperature sensor
  - Control of digital 1-Wire relay block
  - Button or any type of switch
  - Voltage measurement
- Plug-in screw terminal block: 5-pin on R1.1, 4-pin on R1.0
- Operating voltage range: 1.65 V to 5.5 V
- Operating temperature range: -20 to 70 °C
- Dimensions: 33 x 55 mm

## Revisions

- **R1.1** has a 5-pin terminal block: A, GND, VDD, C, B. The VDD terminal powers the connected sensors, and many 1-Wire sensors can share the bus.
- **R1.0** has a 4-pin terminal block without the VDD terminal. A 1-Wire device takes its power from channel A through the 56 Ω pull-up, which reliably powers only two sensors.

The SDK detects the revision itself (`twr_module_sensor_get_revision()`). The 1-Wire wiring for both revisions is in [**How to: DS18B20 Thermometer**](../firmware-sdk/how-to/ds18b20.md#wiring).

## References
- [**Store**](https://www.hardwario.store/p/sensor-module)
- [**Schematics**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-sensor)
- [**SDK Library**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_sensor.h)
- [**Header File**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_sensor.h)
- [**Source File**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_module_sensor.c)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=73750)
