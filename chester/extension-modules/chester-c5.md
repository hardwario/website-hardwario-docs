---
slug: chester-c5
title: CHESTER-C5 (1-Wire collector)
description: "CHESTER-C5 carrier board for CHESTER-U1: an NB-IoT and LTE-M gateway for 1-Wire sensor arrays, 8 channels, 6–28 V DC or solar input and Li-Ion backup."
---
import Image from '@theme/IdealImage';

# CHESTER-C5
This article describes the **CHESTER-C5** carrier board.

## Module overview

**CHESTER-C5** is a custom carrier board for **CHESTER-U1** designed as an **NB-IoT / LTE-M** gateway for connecting arrays of **1-Wire sensors** (e.g. DS18B20). It is equipped with a Lithium-Ion battery backup and implements a step-down DC/DC converter providing power from an external 6-28 VDC line (VIN) or a 12 V solar panel. It can measure the input DC voltage, and the QWIIC interface can be used for connecting an OLED display.

The board implements the Maxim DS2482S-800+ providing 8 independent 1-Wire channels on CHESTER-X slot A, wired like a CHESTER-X1 module in that slot. Slot B takes a CHESTER-X module whose I2C addresses do not collide with the board's own devices (see the caution below), for example a CHESTER-X1 set to 0x1F with 8 more 1-Wire channels.

**CHESTER-C5** fits with the Polycase WH-04-02 enclosure.

:::caution

Do not fit any CHESTER-X module in slot A. The terminal lines A1 to A8 of this slot are the board's own 1-Wire channels (DS2482S-800+ IO3, IO2, IO1, IO0 and IO4 to IO7), and the slot's GP0 line (GP0A) enables the TPS61046 boost converter that supplies the 1-Wire interface. A module in slot A would share these lines, and a module that drives or powers its terminals can damage the 1-Wire interface.

The board's own I2C devices use the addresses 0x1E (DS2482S-800+), 0x3E (TCA9534A) and 0x49 (TLA2024), so a module in slot B must not use any of them: a CHESTER-X1 there must be set to 0x1F, a CHESTER-X16 or CHESTER-X17 must keep its default address 0x4A, and the CHESTER-X4, CHESTER-X10 and CHESTER-X12 (fixed address 0x49) cannot be used on this board.

:::

## Technical specification

* Input DC voltage range (VIN): **6-28 VDC**, suitable also for **12-18 V solar panels\***
* Nominal battery voltage: **3.7 V**
* Battery charging current: **200 mA**
* Battery idle current consumption **&lt;10 μA** (without CHESTER-M)
* Recommended battery type for outdoor use: Samsung ICR18650-22P**
* Operating temperature: **-40 to +70 °C** (without Li-Ion Battery)
* Storage temperature: **-40 to +85 °C** (without Li-Ion Battery)

_\*Optimal photovoltaic solar panel for CHESTER: 12 V / 10 W_

_\**Appropriate for solar panel application, charging temperature range -20 to +45 °C, discharging -20 to +70 °C_

## Battery charger and protection circuit
**CHESTER-C5** implements the MCP73833 charger IC and the AP9101C protection IC protecting the battery by detecting overcharge voltage, overdischarge voltage, overcharge/discharge current.

:::caution

For the initial start powered from the battery without a DC input power supply, it is necessary to **long press the Bypass button (BYPASS)**.

:::

## Module drawing: top

![CHESTER-C5 top drawing: 18650 battery holder BT1, two 1-Wire RJ-45 jacks, buttons, and terminal rows A1-A8/B1-B8](images/chester-c5-top.webp)

## Module drawing: bottom

![CHESTER-C5 bottom drawing with CHESTER-X soldering slots A2/A3 and the power-supply circuitry](images/chester-c5-bot.webp)

## Module drawing description

| Position | Name        | Signal description                        |
| -------- | ----------- | ----------------------------------------- |
| A1       | CHESTER-U1  | CHESTER-U1 soldering slot                 |
| A2       | CHESTER-X A | CHESTER-X soldering slot A*               |
| A3       | CHESTER-X B | CHESTER-X soldering slot B                |
| BT1      | BATTERY     | 18650 Li-Ion battery holder               |
| JP1      | APP SWD     | Application MCU SWD / debug connector     |
| JP2      | NET SWD     | LTE Modem SWD / debug connector           |
| JP3      | 1-Wire A    | Integrated 8-ch 1-Wire interface terminal |
| JP4      | I2C         | I2C interface terminal                    |
| JP5      | VIN         | 6-28 V DC Power Input terminal            |
| JP6      | SYSTEM      | CHESTER SYSTEM JST connector              |
| JP7      | QWIIC       | QWIIC connector (i.e. for OLED)           |
| JP8      | X slot B    | CHESTER-X slot B terminal                 |
| JP9      | BT/LED      | External Button + LED JST connector       |
| JP10     | X slot B    | CHESTER-X slot B JST con                  |
| JP11     | TAMPER      | Tamper input (normally open)              |
| JP12     | A1-A4       | 1-Wire A1-A4 + 4xGND RJ-45 con.           |
| JP13     | A5-A8       | 1-Wire A5-A8 + 4xGND RJ-45 con.           |
| JP14     | GND         | Terminal with 8xGND                       |
| JP15     | GND         | Terminal with 8xGND                       |
| JP16     | BATT        | External battery or PPK input             |
| JP17     | VIN         | 6-28 V DC Power Input JST connector       |
| JP19     | 1-Wire A    | Integrated 8-ch 1-Wire interface JST con. |
| LED      | RGY LED     | RGY LED indication                        |
| S1       | BUTTON      | CHESTER button                            |
| S53      | BYPASS      | Battery protection bypass button**        |

_\* Slot A carries the board's own 1-Wire interface: do not fit any CHESTER-X module there. Slot B takes a CHESTER-X module whose I2C addresses do not collide with the board's own devices._

_\** Use the BYPASS BUTTON to initiate start from the battery without DC input power_

## Pinout description

### BT/LED connector

![BT/LED connector pinout, pins 1-4: VDD, LED EXT, GND, BTN EXT](images/btn-ext.webp)

### SYSTEM connector

![SYSTEM connector pinout, pins 1-7: NC, +V, GND, VDD, SCL, SDA, INT](images/system.webp)

### BATTERY connector

![BATTERY connector pinout, pins 1-2: +BATT EXT, GND](images/batt.png)

### 1-Wire RJ-45 connectors

![RJ-45 pinouts: JP12 carries 1-Wire channels A1-A4, JP13 carries A5-A8, each alternating with GND](images/rj-45.webp)

## Schematic diagram

A schematic diagram is useful if you program low-level hardware-related code or if you're just curious about how the system is designed.

- [Schematic (PDF)](pathname:///chester/extension-modules/schematics/hio-chester-c5-r1.1.pdf)

<!--
- [TODO Interactive PCB connector, part, testpoint and signal browser]
-->

![CHESTER-C5 schematic sheet 1: CHESTER-U1 module, two CHESTER-X slots, and APP/NET SWD debug headers](images/hio-chester-c5-r1.1-1.webp)
![CHESTER-C5 schematic sheet 2: Block A/B terminals, 1-Wire RJ-45 jacks, I2C, QWIIC, buttons, tamper, and RGY LED](images/hio-chester-c5-r1.1-2.webp)
![CHESTER-C5 schematic sheet 3: external battery input, 6-28 V DC input, and TPS62933 step-down converter](images/hio-chester-c5-r1.1-3.png)
![CHESTER-C5 schematic sheet 4: MCP73833 charger, AP9101C battery protection with bypass button, GPIO expander, and ADC](images/hio-chester-c5-r1.1-4.webp)
![CHESTER-C5 schematic sheet 5: 6 V boost and 5.5 V LDO rails plus the DS2482S-800 8-channel 1-Wire master](images/hio-chester-c5-r1.1-5.png)

