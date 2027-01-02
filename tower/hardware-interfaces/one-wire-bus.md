---
slug: one-wire-bus
title: "1-Wire bus"
description: "1-Wire is a serial bus for half-duplex communication with many devices over one data line; in TOWER the devices connect with three wires."
---
import Image from '@theme/IdealImage';

1-Wire is a serial bus for a **half-duplex bidirectional communication** of a 1-Wire master with one or multiple 1-Wire slaves over a single data line and ground. In TOWER, connect 1-Wire devices with **three wires** (VDD, GND and DATA): parasitic power from the data line is not supported.

:::info

To identify the devices on the bus each device has a unique 64-bit identification number (ID).

:::

1-Wire is special because if some device loses contact or disconnects from the bus, it is put into the default reset state. After the device is connected back it wakes up and signals its presence.

## 1-Wire bus usage in TOWER

We made it easy for our users to connect 1-Wire devices to the TOWER device. For this we developed a [**Sensor Module**](../hardware-modules/about-sensor-module.md) which you can use to simply connect, for example, one of the following devices.

- [**Soil Sensor**](https://www.hardwario.store/accessories/soil-sensor)
- [**Machine Probe**](https://www.hardwario.store/accessories/machine-probe)
- [**Temperature sensor DS18B20**](https://www.hardwario.store/accessories/temperature-sensor-ds18b20-10m)

How to connect DS18B20 thermometers to the Sensor Module is described in [**1-Wire wiring**](../hardware-modules/about-sensor-module.md#1-wire-wiring).

## Wiring recommendations

- For long runs, chain the devices one after another on one line; use a star only for short branches.
- Cables of around 5 m to a sensor work reliably in practice.
- Sensor Module R1.0 reliably powers only two sensors; R1.1, with its VDD terminal, many more.
- When some devices on a larger bus are not read, add a capacitor of 1 to 10 µF between VDD and GND at some of the sensors, keep the sensors powered all the time, and follow [**Guidelines for Reliable Long Line 1-Wire Networks**](https://www.analog.com/en/technical-articles/guidelines-for-reliable-long-line-1wire-networks.html).

