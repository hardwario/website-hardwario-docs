---
slug: wiring
title: Wiring
description: "What to connect to the GLIDER-M mainboard: power, digital inputs, 1-Wire thermometers and the LTE antenna."
title_meta: "Wiring (GLIDER)"
---

# Wiring

This page describes what you connect to the GLIDER-M mainboard and what each connection is for.

## Before you connect

- Disconnect the power supply before you wire anything.
- The screw terminal blocks are pluggable. You can unplug them with the wires in place and swap the unit without rewiring.

## Power

GLIDER-M runs on 9–36 V DC. The power input is protected against transients and reverse polarity.

## Digital inputs

GLIDER-M has 2 galvanically isolated digital inputs for NPN or PNP signals. An input reports its changes as events, and it can also count pulses, for example from a water or energy meter. You set how the inputs behave in [Configuration](configuration.md#digital-inputs).

## Thermometers

DS18B20 thermometers connect to the 1-Wire bus. Several thermometers can share one bus.

## Antenna and SIM

Connect an LTE antenna to the SMA connector. The SIM is fitted at the factory, so you do not insert one.

## Other connectors

- **USB-C:** galvanically isolated service port. You do not need it for normal operation.
- **RS-485:** the firmware does not use the isolated RS-485 bus yet.
- **Extension connector:** add-on modules plug in here. See the [module table](introduction.md#mainboard-and-add-on-modules).
