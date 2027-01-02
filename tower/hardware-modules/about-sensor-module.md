---
slug: sensor-module
title: Sensor Module
description: "TOWER Sensor Module with up to four universal analog or digital inputs or outputs on a pluggable terminal block, 1-Wire master and selectable pull-ups."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "308px"}}>

<Image img={require('./images/sensor-module.webp')} alt="Sensor Module with a five-pole pluggable terminal block for the universal inputs and outputs" />

</div>

The Sensor Module features up to four universal inputs or outputs on a pluggable terminal block with 1-Wire bus master support. The terminals can be used as both analog and digital input/output. For example, you can connect various external digital, analog or resistive sensors. Also, you can communicate with other devices on a 1-Wire bus.

The terminals are connected to the HARDWARIO TOWER header signals. A is P4/A4/DAC0, B is P5/A5/DAC1 and C is P7/A6.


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
  - Pulse counting from meters and flow sensors
- Plug-in screw terminal block: 5-pin on R1.1, 4-pin on R1.0
- Operating voltage range: 1.65 V to 5.5 V
- Operating temperature range: -20 to 70 °C
- Dimensions: 33 x 55 mm

## Revisions

- **R1.1** has a 5-pin terminal block: A, GND, VDD, C, B. The VDD terminal powers the connected sensors, and many 1-Wire sensors can share the bus. From the factory, the C terminal is connected to GND (R20 = 0 Ω, R21 not fitted); to get channel C (P7/A6) on it, move the 0 Ω resistor from R20 to R21.
- **R1.0** has a 4-pin terminal block without the VDD terminal. A 1-Wire device takes its power from channel A through the 56 Ω pull-up, which reliably powers only two sensors.

The firmware detects the revision itself.

## 1-Wire wiring

DS18B20 thermometers and the [**Soil Sensor**](about-soil-sensor.md) are connected with three wires. The data line is always on channel **B**; the power terminal depends on the revision:

| DS18B20 wire           | Sensor Module R1.1 | Sensor Module R1.0 |
| :--------------------- | :----------------- | :----------------- |
| Red (VDD)              | VDD                | A                  |
| Black (GND)            | GND                | GND                |
| Yellow or white (DATA) | B                  | B                  |

Parasitic power (a two-wire connection without VDD) is not supported. For long cables and larger buses, see the [**wiring recommendations**](../hardware-interfaces/one-wire-bus.md#wiring-recommendations).

## Voltage divider

The inputs of the Sensor Module measure up to about 3 V. For a higher voltage, fit a divider on the board of Sensor Module R1.1 (see the [**schematics**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-sensor)):

- **Channel A:** replace the 0 Ω resistor R15 with the upper resistor of the divider and fit R4 (not fitted from the factory) as the lower one.
- **Channel B:** R16 and R11 in the same way.

Keep the resistors in the order of kilohms: the STM32L083 needs a low source impedance for an exact sample (R<sub>AIN</sub> in its datasheet, up to about 50 kΩ depending on the sampling time). On a battery-powered node, connect the divider only for the measurement.

:::caution

An analog input measures from 0 V to the supply voltage of the Core Module, about **3 V**. A higher voltage can damage the pin: the 5 V tolerance in the [**Core Module pinout**](about-core-module.md) applies to digital inputs only.

:::

## References
- [**Store**](https://www.hardwario.store/tower/sensor-module)
- [**Schematics**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-sensor)
- [**Projects**](https://www.hackster.io/hardwario/projects?part_id=73750)
