---
slug: supported-modules
title: Supported modules and tags
description: Which TOWER modules and tags TOWER Bridge reads or controls through the Bridge Module and why the others need a Core Module.
---

# Supported modules and tags

This page lists the TOWER modules and tags that TOWER Bridge works with through the Bridge Module and the ones it cannot use.

## What works

The app finds these modules and tags by itself on both channels of the Bridge Module. Where to plug them in is on the [**Wiring and I²C channels**](wiring.md) page.

| Module | Through TOWER Bridge | Why not |
|---|---|---|
| [**Climate Module**](../hardware-modules/about-climate-module.md) (R1 and R2) | Temperature, humidity, illuminance, pressure and the altitude calculated from the pressure. | |
| [**Humidity Tag**](../hardware-modules/about-humidity-tag.md) (R1 to R4) | Temperature and humidity. The app tells the revision by its chip. | |
| [**Temperature Tag**](../hardware-modules/about-temperature-tag.md) | Temperature. | |
| [**Lux Meter Tag**](../hardware-modules/about-lux-meter-tag.md) | Illuminance. | |
| [**Barometer Tag**](../hardware-modules/about-barometer-tag.md) | Pressure and altitude. | |
| [**CO2 Module**](../hardware-modules/about-co2-module.md) | CO<sub>2</sub> concentration, corrected for air pressure when a barometer is connected. | |
| [**VOC-LP Tag**](../hardware-modules/about-voc-lp-tag.md) | VOC (volatile organic compounds), every 30 seconds. | |
| **VOC Tag** | VOC every second and eCO<sub>2</sub> (an estimate of CO<sub>2</sub> from the VOCs, not a measurement of CO<sub>2</sub>). | |
| [**Relay Module**](../hardware-modules/about-relay-module.md) | Switches the relay and sends a timed pulse. | |
| [**GPS Module**](../hardware-modules/about-gps-module.md) | Position, altitude, accuracy and the number of satellites. | |
| **NFC Tag** | Reads and writes a web address. | |
| [**LCD Module**](../hardware-modules/about-lcd-module.md) | The RGB LED, the two buttons and the light sensor. | The display is connected over SPI, which the Bridge Module does not carry. |
| [**Sensor Module**](../hardware-modules/about-sensor-module.md) (R1.1) | The supply on terminal VDD, input C and the pull-up resistors of terminals A and B. | Terminals A and B lead to pins P4 and P5, which the Bridge Module leaves unconnected, so they cannot be read. |

## What does not work

TOWER Bridge talks to the modules over the two I²C buses of the TOWER header. A module that needs another pin or bus of the Core Module does not work with it.

| Module | Through TOWER Bridge | Why not |
|---|---|---|
| [**Battery Module**](../hardware-modules/about-battery-module.md), [**Mini Battery Module**](../hardware-modules/about-mini-battery-module.md) | No | The battery is measured with an analog input of the Core Module (pin P0), which the Bridge Module does not connect. The Bridge Module is powered over USB. |
| [**Power Module**](../hardware-modules/about-power-module.md) | No | The relay and the LED strip are driven from pins P0 and P1, which the Bridge Module does not connect. |
| [**PIR Module**](../hardware-modules/about-pir-module.md) | No | It talks over pins P8 and P9, which the Bridge Module does not connect. |
| [**Encoder Module**](../hardware-modules/about-encoder-module.md) | No | The encoder uses pins P4 and P5 and its button the BUTTON line, none of which the Bridge Module connects. |
| [**Button Module**](../hardware-modules/about-button-module.md) | No | The button uses the BUTTON line of the Core Module, which the Bridge Module does not connect. |
| [**LoRa Module**](../hardware-modules/about-lora-module.md) | No | It talks over UART, which TOWER Bridge keeps switched off. |
| [**1-Wire Slave Module**](../hardware-modules/about-one-wire-slave-module.md), [**Soil Sensor**](../hardware-modules/about-soil-sensor.md) | No | They connect over 1-Wire through terminals A and B of the Sensor Module, which the Bridge Module cannot read. |
| [**Core Module**](../hardware-modules/about-core-module.md) | No | It runs its own firmware. The Bridge Module takes its place in the stack. |
| [**Radio Dongle**](../hardware-modules/about-radio-dongle.md) | No | It receives radio messages from TOWER devices and works with [**HARDWARIO Playground**](../desktop-programming/about-playground.md), not with TOWER Bridge. |

The Tag Module, the Split Module and the other modules without electronics only pass the signals on. The [**Wiring and I²C channels**](wiring.md) page shows how the Tag Module divides the tags between the channels.
