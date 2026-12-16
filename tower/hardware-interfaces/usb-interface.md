---
slug: usb-interface
title: USB interface
description: USB connectivity options for the HARDWARIO TOWER Core Module, Radio Dongle, and Bridge Module.
---

USB behavior depends on the TOWER module connected to the host:

- The [Core Module](../hardware-modules/about-core-module.md) R2.x uses its Micro-USB connector for power, host communication, and firmware programming through its FTDI USB-to-UART bridge. It appears as a serial port (`/dev/ttyUSB*` on Linux), and the flashing tools switch the MCU to its bootloader automatically.
- The [Core Module R1.3](../hardware-modules/about-core-module.md#core-module-r1x) (the first series) has no FTDI chip: the MCU itself is the USB device (USB CDC, `/dev/ttyACM*` on Linux), and firmware is flashed through its DFU bootloader.
- The [Radio Dongle](../hardware-modules/about-radio-dongle.md) connects a computer or gateway to the TOWER sub-GHz radio network through USB.
- The [Bridge Module](../hardware-modules/about-bridge-module.md) exposes supported module interfaces to a USB host through its FT260 USB bridge.

For the desktop workflow, see [Playground installation](../desktop-programming/playground-installation.md), [radio network management](../desktop-programming/radio-network-management.md), and [firmware flashing](../desktop-programming/firmware-flashing.md).
