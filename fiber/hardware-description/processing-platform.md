---
title: Processing platform
description: "FIBER is built on the Raspberry Pi Compute Module 4: quad-core Cortex-A72 at 1.8 GHz, 1–8 GB RAM, 8–32 GB eMMC, running Raspberry Pi OS."
---

# Processing platform

**FIBER** is built on the **Raspberry Pi Compute Module 4 (CM4)**, an ARM-based computer with the whole
Raspberry Pi and Debian ecosystem behind it. It runs **Raspberry Pi OS Lite (64-bit)** with the
[FIBER platform](/fiber/components/).

* Quad-core Cortex-A72 (ARMv8, 64-bit) at 1.8 GHz
* Memory options: 1, 2, 4 or 8 GB RAM, and 8, 16 or 32 GB eMMC storage
* Wi-Fi and Bluetooth on the module
* Industrial temperature options
* Compatible with upstream Linux packages and standard development workflows

Two microcontrollers on the board take the work that needs exact timing, each on its own serial link
of the CM4, which also writes their firmware:

* **South bridge** (STM32C031): the status LEDs, the power of the 1-Wire ports, and the input and
  battery voltages.
* **North bridge** (STM32WL55): the 868/915 MHz radio. It has its own regulator, so the radio keeps
  running while the CM4 restarts.

The FIBER agent carries the firmware of both and writes it to them when theirs differs, also after a
write cut short by a power cut.

The board also has a **real-time clock** (PCF85063A, with a CR2032 backup cell) and an
**accelerometer** (LIS2DH12) for tilt.
