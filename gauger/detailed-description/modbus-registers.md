---
slug: modbus-registers
title: Modbus registers
description: "GAUGER Modbus TCP register map: twelve holding registers (45301–45312, FC03) with activation and deactivation counts and the state of all four inputs."
---

# Modbus registers

The counted data can be read out from the device through Modbus TCP. There are twelve holding registers in total. Two of them count each channel: one holds the number of activations, the other one the number of deactivations. A further register per channel holds the current state of the input: 0 = inactive, 1 = active.

| Address | Reading function | Description                              |
| :------ | :--------------- | :--------------------------------------- |
| 45301   | FC03             | Number of activations of the 1st input   |
| 45302   | FC03             | Number of activations of the 2nd input   |
| 45303   | FC03             | Number of activations of the 3rd input   |
| 45304   | FC03             | Number of activations of the 4th input   |
| 45305   | FC03             | Number of deactivations of the 1st input |
| 45306   | FC03             | Number of deactivations of the 2nd input |
| 45307   | FC03             | Number of deactivations of the 3rd input |
| 45308   | FC03             | Number of deactivations of the 4th input |
| 45309   | FC03             | State of the 1st input                   |
| 45310   | FC03             | State of the 2nd input                   |
| 45311   | FC03             | State of the 3rd input                   |
| 45312   | FC03             | State of the 4th input                   |

## Counter range and overflow

Each counter is a single 16-bit holding register (0 to 65535). After 65535, the next activation (or deactivation) sets the register to 1; the value 0 appears only after a [counter reset](http-api.md#post-apiv1counter_reset).

Poll the registers often enough that no counter can complete a full cycle between two readings, and compute the increment from the previous reading:

- if the new value is equal to or higher than the previous one: `new - previous`
- if it is lower (the counter has wrapped): `new - previous + 65535`

The HTTP API returns the same 16-bit values as `active_count` and `inactive_count` in [`GET /api/v1/meta`](http-api.md#get-apiv1meta).
