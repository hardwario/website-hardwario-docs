---
slug: wiring
title: Wiring and I²C channels
description: How the Bridge Module splits the I²C bus into channel 0 and channel 1, where modules and tags go and how to avoid two chips at one address.
---

# Wiring and I²C channels

This page shows which modules and tags end up on which channel of the Bridge Module and how to place them so that each one gives correct values.

## Two channels

The Bridge Module has an I²C switch (a TCA9543A chip) that divides the I²C bus of the TOWER header into two channels. TOWER Bridge measures the channels one after the other, so the same chip can be on both channels at once: for example a Climate Module on one and a Humidity Tag on the other.

| Channel | Bus | Pins of the TOWER header |
|---|---|---|
| Channel 0 | I2C0 | 17 (SCL0) and 18 (SDA0) |
| Channel 1 | I2C1 | 27 (P16, SCL1) and 28 (P17, SDA1) |

The pins are described on the [**Header pinout**](../hardware-modules/header-pinout.md) page.

## Where each module goes

- **Modules in the stack**, such as the Climate Module, CO2 Module, Relay Module, LCD Module, GPS Module and Sensor Module, use I2C0, so they are on channel 0.
- **Tags on the Tag Module** are on the channel of their position. The schematic of the Tag Module marks the positions 1R to 3R and 1L to 3L. Positions 1R to 3R are on channel 0, positions 1L to 3L on channel 1.

A good setup puts the Climate Module in the stack on channel 0 and the tags in positions 1L to 3L on channel 1. The tags then never meet the chips of the Climate Module on one channel.

## Two chips at one address

Every I²C chip answers at its address. When two chips with the same address are on one channel, both answer at once and the values are wrong. Put one of them on the other channel. This happens, for example, with:

- a Lux Meter Tag or a Barometer Tag next to a Climate Module, which carries the same chips;
- a Humidity Tag R2 next to a Climate Module R1 or a Humidity Tag R3;
- a Humidity Tag R4 next to a Climate Module or a Lux Meter Tag;
- a VOC Tag next to a VOC-LP Tag.

Two tags of the same kind also belong on different channels. The addresses of all TOWER chips are in the [**TOWER I²C address space**](../hardware-interfaces/i2c-bus.md#tower-ic-address-space) table.

## Check where the app found them

- The **TOWER Bridge Module** card at the bottom of the dashboard lists the modules found on each channel. After you move a module or a tag, press **Rescan**.
- Point at the ⓘ icon of a panel to see the module, the channel, the address and the chip behind its values.
- **Settings → Measurement → I²C channels** sets where the app looks for the Climate Module and the tags. **Automatic** uses both channels.
