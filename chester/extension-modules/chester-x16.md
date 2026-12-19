---
slug: chester-x16
title: CHESTER-X16 (1-Wire slave)
description: "Extension module that makes CHESTER a device on a host's 1-Wire bus: DS28E17 bridge for 3.0–5.5 V buses, a 6–28 VDC power input and input voltage measurement."
keywords: [CHESTER-X16, 1-Wire slave, 1-Wire device, DS28E17, 1-Wire to I2C bridge, level translator, BSS138BKS, step-down, TPS62933, ADS1013, input voltage measurement, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Draft (branch docs/chester-x16, 2026-12-07): hardware revision v1 before the first prototype (HPS.261005.01-R2).
    Before publishing: photo of the real board instead of the 3D render, CHESTER SDK shields ctr_x16_a / ctr_x16_b and
    the I2C target firmware with its register map, schematic and iBOM from the v1 release tag, images imported to the
    artwork library. */}

# CHESTER-X16

The **CHESTER-X16** is a **1-Wire slave** extension module for the CHESTER platform. It makes CHESTER a device on another system's **1-Wire** bus: a 1-Wire host finds CHESTER by its ROM ID and reads and writes its data. The module can also power CHESTER from an external **6–28 VDC** line.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('./images/chester-x16-top.webp')} alt="3D render of the red CHESTER-X16 v1 board showing the DS28E17 bridge, the step-down converter with its inductor, the input and output capacitors and the two Schottky diodes"/>

</div>

## Module overview

CHESTER-X16 connects CHESTER to an existing 1-Wire installation as one more device on the bus, next to the usual sensors. A data logger, a controller, a Linux computer or another CHESTER with a 1-Wire master can read what CHESTER measures.

The module carries the Analog Devices **DS28E17** 1-Wire-to-I²C bridge. The host sees it as a 1-Wire device with family code `0x19` and a unique 64-bit ROM ID. The bridge turns every host transaction into an I²C transfer on a **dedicated I²C bus** between the bridge and the CHESTER processor, where CHESTER answers as the I²C target. The system I²C bus of CHESTER stays separate: the bridge cannot reach the other devices on it.

An N-channel MOSFET level translator (**BSS138BKS**) connects the bridge to the host's bus. The module therefore works on host buses pulled up to **3.0–5.5 V**, which covers the 1-Wire masters of the CHESTER family, and a host bus that stays live never powers CHESTER while it is off. The bus pull-up is the host's.

An external **6–28 VDC** line on **+VIN** feeds the on-board **TPS62933** step-down converter. Its 4.56 V output powers the CHESTER mainboard (+V) through a Schottky OR-ing diode, so the mainboard runs from the DC line while it is present and from its own battery otherwise. A Schottky diode (**PMEG6010ELR**) protects the DC input.

An on-board **ADS1013** 12-bit ADC, read over the system **I²C** bus, measures the voltage on +VIN through a precision divider.

## Key features

* **1-Wire Device:** DS28E17 bridge with family code `0x19` and a unique 64-bit ROM ID; standard speed (15 kbps) and overdrive (77 kbps).
* **Host Buses from 3.0 to 5.5 V:** MOSFET level translator; the host supplies the pull-up, and a live bus never back-powers CHESTER.
* **Dedicated I²C Bus:** The bridge talks only to the CHESTER processor; the system I²C bus stays separate.
* **Sleep and Wake-Up:** CHESTER puts the bridge to sleep and wakes it on its SLEEP and WAKEUP lines; the S1 solder bridge adds a wake-up on bus activity.
* **Wide DC Input:** Optional external **6–28 VDC** on +VIN via the on-board TPS62933 step-down converter, which also powers the CHESTER mainboard.
* **Input Protection:** Schottky diode (PMEG6010ELR) on the DC input.
* **Input Voltage Measurement:** 12-bit I²C ADC (ADS1013) with its address set by the S2 solder bridge.

## Typical applications

* **CHESTER as a 1-Wire Device:** A controller or data logger with a 1-Wire master reads values that CHESTER measures or receives.
* **Linux Gateways:** The Linux 1-Wire subsystem (driver `w1_ds28e17`) presents each module as an I²C adapter.
* **CHESTER to CHESTER:** A CHESTER with its own 1-Wire master reads another CHESTER through the DS28E17 driver of the CHESTER SDK.
* **DC-Powered Installations:** Running CHESTER from a 6–28 VDC line, with input voltage monitoring.

## Technical specifications

| Parameter | Value |
| :--- | :--- |
| **Module type** | 1-Wire slave interface module |
| **1-Wire bridge** | DS28E17, family code `0x19`, unique 64-bit ROM ID |
| **1-Wire speed** | Standard 15 kbps, overdrive 77 kbps |
| **Host bus voltage** | 3.0–5.5 V, pull-up provided by the host |
| **CHESTER side** | Dedicated I²C bus on GP0 (SCL) and GP1 (SDA), 100 kHz; CHESTER is the I²C target |
| **Transfer size** | 1–255 bytes per command |
| **Bridge current** | 2.6 mA typical awake, 0.3 µA typical asleep |
| **Power input (+VIN)** | 6–28 VDC (optional external supply) |
| **Power output (+V)** | Step-down output (4.56 V) through a Schottky OR-ing diode, powers the CHESTER mainboard, up to 1 A |
| **Voltage monitoring** | On-board 12-bit I²C ADC (ADS1013), measures +VIN with 16 mV resolution |
| **Host interface** | Dedicated I²C bus (GP0, GP1), SLEEP and WAKEUP lines (GP2, GP3), system I²C bus for the ADC |
| **Board interface** | Castellated holes on two opposite edges, soldered to the CHESTER mainboard |
| **Hardware revision** | v1 |

## Key components

| Component | Part number | Description |
| :--- | :--- | :--- |
| **1-Wire Bridge** | DS28E17 | 1-Wire slave to I²C master bridge |
| **Level Translator** | BSS138BKS | Dual N-channel MOSFET, 60 V; connects the bridge to the host's bus |
| **DC-DC Converter** | TPS62933 | Step-down converter, 6–28 VDC input |
| **Voltage-Monitoring ADC** | ADS1013 | 12-bit I²C ADC; measures +VIN; I²C address set by the S2 solder bridge |
| **Protection** | PMEG6010ELR | Schottky diodes (input protection, OR-ing) |

## Pin configuration

The module uses a standardized header layout compatible with CHESTER extension slots.

:::note
The pin configuration shown is for the CHESTER-M CGLS mainboard.
:::

### CHESTER-X16 connector pinout

![CHESTER-X16 terminal block pinout: GND, DQ, NC, NC, NC, +V, GND, +VIN on pins 1-8](images/tb-chester-x16.webp)

| Pin | Signal | Type | Description |
| :---: | :--- | :--- | :--- |
| 1 | GND | Ground | 1-Wire return |
| 2 | DQ | Data I/O | 1-Wire data, to the host's bus (3.0–5.5 V) |
| 3 | NC | | Not connected |
| 4 | NC | | Not connected |
| 5 | NC | | Not connected |
| 6 | +V | Power Output | CHESTER supply rail: the step-down output after the OR-ing diode with +VIN present, the battery voltage without it |
| 7 | GND | Ground | Supply return |
| 8 | +VIN | Power Input | Optional external DC input to the on-board step-down (6–28 VDC) |

:::info
The module can run directly from the CHESTER mainboard. When an external **6–28 VDC** supply is connected to **+VIN** (Pin 8), the on-board TPS62933 step-down converter powers the CHESTER mainboard.
:::

:::caution
Pin 6 carries the CHESTER supply rail without a fuse: a short on pin 6 shorts the CHESTER supply. A load on pin 6 draws from the CHESTER battery when +VIN is not connected.
:::

### Control signals

The CHESTER mainboard controls the module through the GP pins of the module slot:

| CHESTER-X pin | Function | Description |
| :--- | :--- | :--- |
| GP0 | 1W_SCL | SCL of the dedicated I²C bus between the bridge and CHESTER (10 kΩ pull-up) |
| GP1 | 1W_SDA | SDA of the dedicated I²C bus (10 kΩ pull-up) |
| GP2 | SLEEP | A falling edge puts the bridge to sleep (330 kΩ pull-up) |
| GP3 | WAKEUP | A rising edge wakes the bridge in 300 µs (330 kΩ pull-down) |
| SDA, SCL | I²C | ADS1013 ADC |

### 1-Wire host requirements

The host reaches CHESTER through the **DS28E17** device commands, not by emulating a 1-Wire sensor. Hosts that read only fixed sensor families, such as DS18B20 thermometers, are not supported.

* **Commands:** Write Data With Stop (`4Bh`), Read Data With Stop (`87h`), Write, Read Data With Stop (`2Dh`) and the other DS28E17 commands, each with a CRC16. The host waits out each I²C transfer by a delay or by polling single bits.
* **Addressing:** Match ROM with the ROM ID of the module on a bus with more devices; Skip ROM only when the module is the only device on the bus.
* **Hosts:** Linux with the kernel driver `w1_ds28e17`, a CHESTER with the DS28E17 driver of the CHESTER SDK, or any host whose 1-Wire stack implements the DS28E17 commands.

With +VIN connected, the bridge stays awake. On battery, the bridge sleeps between sessions and CHESTER wakes it. The **S1** solder bridge (open when the module leaves the factory) joins WAKEUP to the 1-Wire pin of the bridge, so the host's own reset pulse wakes it. The first reset after sleep then only wakes the bridge, and the host repeats it. With S1 closed, the 330 kΩ WAKEUP pull-down (R9) draws about 10 µA from VDD while the bus is idle; leave R9 out in such an assembly.

### Host interface (I²C)

The on-board **ADS1013** ADC measures +VIN on its AIN0 input through a **330 kΩ / 22 kΩ** divider (0.1 % resistors), with 16 mV resolution.

The I²C address of the ADC is set by the **S2** solder bridge on the module. S2 is closed when the module leaves the factory:

| Solder bridge S2 | I²C address |
| :--- | :---: |
| Closed (default) | `0x4a` |
| Cut | `0x49` |

Address `0x4a` is free on every CHESTER mainboard and carrier board, so the module works in either slot as delivered.

:::caution
Cut S2 only when the other slot holds a module that also uses `0x4a`: a CHESTER-X3 set for slot B or a CHESTER-X17 with its S1 closed. Do not cut S2 on the CHESTER-C5 carrier board or next to a CHESTER-X4, CHESTER-X10 or CHESTER-X12: they use `0x49`. To restore `0x4a`, close S2 again with solder.
:::

## Compatible CHESTER configurations

The CHESTER-X16 module can be used with various CHESTER mainboard configurations. Below are examples of compatible setups:

<div class="container">
<div class="row">
<div class="col col--6">
<h4>CHESTER-M (CGLS)</h4>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![CHESTER-M CGLS mainboard with D-cell battery, supercapacitors, and A/B terminal blocks](images/chester-x16-cgls.webp)

</div>

</div>
<div class="col col--6">
<h4>CHESTER-C4</h4>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![CHESTER-C4 carrier board, a blue PCB with dual D-cell battery holder and terminal blocks](images/chester-x16-c4.webp)

</div>

</div>
</div>
</div>

## Schematic diagrams

The complete schematic, covering the main page, the power input and voltage measurement, and the 1-Wire bridge, is available as a PDF:

- [Schematic (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x16-v1.pdf)
- [Interactive CHESTER-X16 browser](pathname:///download/ibom/hwio-chester-x16-v1.html)

## Module drawing

<div style={{ maxWidth: '500px' }}>

![CHESTER-X16 v1 board layout drawing with edge signals: +V, WAKEUP, SLEEP, 1W_SDA, 1W_SCL, SDA, SCL, VDD, GND on top; +VIN, GND, +V, DQ, GND on the terminal block](images/pc-chester-x16.webp)

</div>
