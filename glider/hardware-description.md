---
slug: hardware-description
title: Hardware description
description: What the GLIDER-M mainboard has on board, which interfaces it offers and which add-on modules plug into it.
---

# Hardware description

This page describes the hardware of the GLIDER-M mainboard and its add-on modules. What the firmware does with it is on the other pages of this section.

## System

| Part | Description |
|---|---|
| **Microcontroller and modem** | Nordic nRF9151: Arm Cortex-M33 with TrustZone at 64 MHz, 1 MB flash, 256 KB RAM and an integrated cellular modem in one package |
| **External memory** | 8 MB NOR flash |
| **Onboard sensors** | 3-axis accelerometer and a digital thermometer |
| **User interface** | Tri-color status LED (red, yellow, green) and a push button. The firmware does not use the red color and the button yet |
| **Programming** | SWD header for production programming and debugging |

## Interfaces

| Interface | Description |
|---|---|
| **Digital inputs** | 2 galvanically isolated inputs for NPN or PNP signals |
| **RS-485** | Galvanically isolated |
| **1-Wire** | Integrated bus master for DS18B20 thermometers, several on one bus |
| **USB-C** | Galvanically isolated service port |
| **Field wiring** | Pluggable screw terminal blocks, so a unit can be swapped without rewiring |

The digital inputs, the RS-485 isolator and the USB bridge get power only while they are in use.

## Cellular connectivity

| Part | Description |
|---|---|
| **Modem** | Integrated in the nRF9151 |
| **Antenna** | External, on an SMA connector |
| **SIM** | Nano-SIM holder |

How the device uses the modem is described on [**Connectivity**](connectivity.md).

## Power input

GLIDER-M runs on 9–36 V DC. The input is protected against transients and reverse polarity. More on [**Power**](power.md).

## Extension connector

Add-on modules plug into a 2 × 14 pin header with 2.54 mm pitch on the bottom of the mainboard. It carries:

- 8 general-purpose lines GP0–GP7
- I²C, UART and 1-Wire
- an interrupt line
- the power rails VSYS, 3.8 V and 3.3 V

## Add-on modules

| Module | What it adds |
|---|---|
| **GLIDER-A** | 2 relays with manual control, isolated 0–10 V input, isolated 4–20 mA input, supercapacitor backup that lets the device send a last message when power fails |
| **GLIDER-B** | Primary lithium cell of size C or D, battery state measurement |
| **GLIDER-Z** | Li-ion 18650 backup cell with charger and state measurement, optionally 8 isolated inputs |
| **GLIDER-T** | Interface to HARDWARIO TOWER |
| **GLIDER-X** | Interface to HARDWARIO CHESTER, accepts CHESTER-X modules |

## Mounting

GLIDER-M mounts in a DIN rail enclosure for cabinets and switchboards or in an IP67 enclosure for outdoor sites.
