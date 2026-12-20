---
slug: chester-x17
title: CHESTER-X17 (5 V and 12 V outputs)
description: "Power extension module for CHESTER: switchable 5 V and 12 V outputs for external sensors from the CHESTER battery, optional 6–28 VDC input."
keywords: [CHESTER-X17, power module, 5 V output, 12 V output, sensor power supply, boost converter, step-down, TPS62933, TLV61047, TPS22917, ADS1013, input voltage measurement, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Draft (branch docs/chester-x17, 2026-12-07): hardware revision v1 before the first prototype. Before publishing:
    photo of the real board instead of the 3D render, measured output currents, CHESTER SDK shield, schematic and iBOM from the v1 release tag, images
    imported to the artwork library. */}

# CHESTER-X17

The **CHESTER-X17** is a **power** extension module for the CHESTER platform. It supplies external sensors with a switchable **5 V** and **12 V** output. Both outputs run from the CHESTER battery alone; an optional external **6–28 VDC** line can power CHESTER and both outputs instead.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('./images/chester-x17-top.webp')} alt="3D render of the red CHESTER-X17 v1 board showing the step-down converter, the two boost converters with their inductors, and the two resettable fuses"/>

</div>

## Module overview

CHESTER-X17 is built for sensors that need more than the CHESTER battery voltage: 5 V sensors, and 12 V sensors and transmitters. The CHESTER mainboard switches the outputs through the module slot's GP pins, so a sensor is powered only while it is measured.

An external **6–28 VDC** line on **+VIN** feeds the on-board **TPS62933** step-down converter. Its output powers the CHESTER mainboard (+V) through a Schottky OR-ing diode, so the mainboard runs from the DC line while it is present and from its own battery otherwise. A Schottky diode (**PMEG6010ELR**) protects the DC input.

The outputs are made from the mainboard supply (+V), so they work from the CHESTER battery as well as from the DC line. A **TPS22917** load switch connects +V to a **TLV61047** boost converter, which makes the **5 V** rail. A second TPS22917 connects the 5 V rail to a second TLV61047, which makes **12 V**. The load switches limit the inrush current, and the 12 V output is at 0 V while it is switched off. Each output reaches the terminal block through a resettable PTC fuse (**0ZCG0050AF2C**).

An on-board **ADS1013** 12-bit ADC, read over **I²C**, measures the voltage on +VIN through a precision divider. The divider is connected only for the measurement, so it draws no current from the DC line in between.

## Key features

* **Switchable 5 V Output:** TLV61047 boost converter behind a TPS22917 load switch, switched by the CHESTER mainboard.
* **Switchable 12 V Output:** Second TLV61047 boost converter, made from the 5 V rail and switched by its own TPS22917 load switch.
* **Output Protection:** Each output has its own resettable PTC fuse.
* **Wide DC Input:** Optional external **6–28 VDC** on +VIN via the on-board TPS62933 step-down converter, which also powers the CHESTER mainboard.
* **Runs from the Battery:** Without the DC line, both outputs run from the CHESTER battery.
* **Input Protection:** Schottky diode (PMEG6010ELR) on the DC input.
* **Input Voltage Measurement:** 12-bit I²C ADC (ADS1013) with a divider that is switched off between measurements.

## Typical applications

* **Industrial Sensors:** Powering 12 V sensors and transmitters, such as pressure and level transmitters.
* **5 V Sensors:** Ultrasonic distance sensors and other 5 V devices.
* **Battery-Powered Measurement:** Sensors switched on only for the measurement, to save the battery.
* **DC-Powered Installations:** Running CHESTER and its sensors from a 6–28 VDC line, with input voltage monitoring.

## Technical specifications

| Parameter | Value |
| :--- | :--- |
| **Module type** | Power module with switchable 5 V and 12 V outputs |
| **Power input (+VIN)** | 6–28 VDC (optional external supply) |
| **Power output (+V)** | Step-down output through a Schottky OR-ing diode, powers the CHESTER mainboard |
| **5 V output** | 5.0 V, switched by the CHESTER mainboard, PTC fuse |
| **12 V output** | 12.0 V, switched by the CHESTER mainboard (runs together with the 5 V output), PTC fuse |
| **Voltage monitoring** | On-board 12-bit I²C ADC (ADS1013), measures +VIN |
| **Host interface** | I²C, GP0–GP2 control outputs |
| **Board interface** | Castellated holes on two opposite edges, soldered to the CHESTER mainboard |
| **Hardware revision** | v1 |

{/* Output currents: add after the measurement on the prototype. */}

## Key components

| Component | Part number | Description |
| :--- | :--- | :--- |
| **DC-DC Converter** | TPS62933 | Step-down converter, 6–28 VDC input |
| **Boost Converters** | TLV61047 (2x) | Boost converters for the 5 V and 12 V outputs |
| **Load Switches** | TPS22917 (2x) | Switch the supply of the 5 V and 12 V boost converters |
| **Voltage-Monitoring ADC** | ADS1013 | 12-bit I²C ADC; measures +VIN; I²C address set by the S1 solder bridge |
| **Divider Switch** | DMP4065S, MMUN2234 | P-channel MOSFET with its driver, connects the +VIN divider for the measurement |
| **Protection** | PMEG6010ELR, 0ZCG0050AF2C | Schottky diodes (input protection, OR-ing) and resettable PTC fuses on the outputs |

## Pin configuration

The module uses a standardized header layout compatible with CHESTER extension slots.

:::note
The pin configuration shown is for the CHESTER-M CGLS mainboard.
:::

### CHESTER-X17 connector pinout

![CHESTER-X17 terminal block pinout: GND, +12V, GND, +5V, NC, NC, GND, +VIN on pins 1-8](images/tb-chester-x17.webp)

| Pin | Signal | Type | Description |
| :---: | :--- | :--- | :--- |
| 1 | GND | Ground | System ground reference |
| 2 | +12V | Power Output | Switchable 12 V output for external sensors |
| 3 | GND | Ground | System ground reference |
| 4 | +5V | Power Output | Switchable 5 V output for external sensors |
| 5 | NC | | Not connected |
| 6 | NC | | Not connected |
| 7 | GND | Ground | System ground reference |
| 8 | +VIN | Power Input | Optional external DC input to the on-board step-down (6–28 VDC) |

:::info
The module can run directly from the CHESTER mainboard. When an external **6–28 VDC** supply is connected to **+VIN** (Pin 8), the on-board TPS62933 step-down converter powers the CHESTER mainboard and, through it, both outputs.
:::

### Control signals

The CHESTER mainboard controls the module through the GP pins of the module slot:

| CHESTER-X pin | Function | Description |
| :--- | :--- | :--- |
| GP0 | ADC_EN | Connects the +VIN divider to the ADC for a measurement |
| GP1 | PWR_ON | Turns on the 5 V output (load switch and 5 V boost converter) |
| GP2 | EN_12V | Turns on the 12 V output (load switch of the 12 V boost converter); needs PWR_ON |
| GP3 | NC | Not connected |
| SDA, SCL | I²C | ADS1013 ADC |

To turn on the 5 V output, set **PWR_ON**. To turn on the 12 V output, set **PWR_ON** and **EN_12V**: the 12 V converter is supplied from the 5 V rail, so the 5 V output is on whenever the 12 V output is. Clear **EN_12V** first when switching off.

### Host interface (I²C)

The on-board **ADS1013** ADC measures +VIN on its AIN0 input through a **180 kΩ / 10 kΩ** divider (0.1 % resistors), which covers the whole 6–28 VDC input range. Set **ADC_EN** (GP0) before the measurement and clear it afterwards.

The I²C address of the ADC is set by the **S1** solder bridge on the module. S1 is closed when the module leaves the factory:

| Solder bridge S1 | I²C address |
| :--- | :---: |
| Closed (default) | `0x4a` |
| Cut | `0x49` |

Address `0x4a` is free on every CHESTER mainboard and carrier board, so the module works in either slot as delivered.

:::caution
Cut S1 only when the other slot holds a module that also uses `0x4a`: a CHESTER-X3 set for slot B, a CHESTER-X16 with its S2 closed, or a second CHESTER-X17. Do not cut S1 on the CHESTER-C5 carrier board or next to a CHESTER-X4, CHESTER-X10 or CHESTER-X12: they use `0x49`. To restore `0x4a`, close S1 again with solder.
:::

## Compatible CHESTER configurations

The CHESTER-X17 module can be used with various CHESTER mainboard configurations. Below are examples of compatible setups:

<div class="container">
<div class="row">
<div class="col col--6">
<h4>CHESTER-M (CGLS)</h4>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![CHESTER-M CGLS mainboard with D-cell battery, supercapacitors, and A/B terminal blocks](images/chester-x17-cgls.webp)

</div>

</div>
<div class="col col--6">
<h4>CHESTER-C4</h4>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![CHESTER-C4 carrier board, a blue PCB with dual D-cell battery holder and terminal blocks](images/chester-x17-c4.webp)

</div>

</div>
</div>
</div>

## Schematic diagrams

The complete schematic, covering the main page, the power input and voltage measurement, and the 5 V and 12 V outputs, is available as a PDF:

- [Schematic (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x17-v1.pdf)
- [Interactive CHESTER-X17 browser](pathname:///download/ibom/hwio-chester-x17-v1.html)

## Module drawing

<div style={{ maxWidth: '500px' }}>

![CHESTER-X17 v1 board layout drawing with edge signals: +V, PWR_ON, EN_12V, ADC_EN, SDA, SCL, VDD, GND on top (GP3 not connected); +VIN, GND, +5V, +12V on the terminal block](images/pc-chester-x17.webp)

</div>
