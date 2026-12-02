---
slug: connector-description
title: Connector description
description: "GAUGER connectors: terminal blocks for redundant power and four digital inputs, RJ-45 Ethernet, SMA antenna, Mini USB-B and the 10-pin JTAG header."
---

# Connector description

The device has two terminal blocks. The first one contains two redundant pairs of power supply pins. The second one is for connecting the digital inputs. It has eight pins, a `DIx+` and a `DIx-` pin for each of the four inputs.

The board also contains an RJ-45 port for Ethernet, an SMA connector for connecting a wireless antenna, a Mini USB-B connector and a 10-pin JTAG connector on the back side of the PCB.

## Digital inputs

Each input is its own `DIx+` and `DIx-` pair, galvanically isolated from the device and from the other inputs. `DIx-` is not a common ground. The input receiver (TI ISO1211) limits the input current to about 2.2 mA, so no pull-up resistor is needed. The maximum input voltage is 28 V DC.

| Signal source             | `DIx+`                     | `DIx-`         |
| :------------------------ | :------------------------- | :------------- |
| PNP sensor                | Sensor output              | Sensor 0 V     |
| NPN sensor                | +24 V                      | Sensor output  |
| Dry (mechanical) contact  | +24 V through the contact  | 0 V            |
