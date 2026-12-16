---
slug: usb-interface
title: Rozhraní USB
description: Možnosti připojení přes USB u modulů HARDWARIO TOWER Core Module a Bridge Module a u zařízení Radio Dongle.
---

Chování USB závisí na tom, který modul TOWER je k hostiteli připojen:

- Modul [Core Module](../hardware-modules/about-core-module.md) R2.x používá konektor Micro-USB k napájení, ke komunikaci s hostitelem a k nahrávání firmwaru přes převodník USB–UART FTDI. Hlásí se jako sériový port (v Linuxu `/dev/ttyUSB*`) a nástroje pro nahrávání firmwaru přepnou MCU do zavaděče automaticky.
- Modul [Core Module R1.3](../hardware-modules/about-core-module.md#core-module-r1x) (první série) nemá čip FTDI: USB zařízením je přímo mikrokontrolér (USB CDC, v Linuxu `/dev/ttyACM*`) a firmware se nahrává přes jeho zavaděč DFU.
- Zařízení [Radio Dongle](../hardware-modules/about-radio-dongle.md) připojí počítač nebo bránu přes USB k rádiové síti TOWER v pásmu sub-GHz.
- Modul [Bridge Module](../hardware-modules/about-bridge-module.md) zpřístupní hostiteli USB podporovaná rozhraní modulů přes převodník USB FT260.

Postup práce na počítači popisují kapitoly [Instalace aplikace HARDWARIO Playground](../desktop-programming/playground-installation.md), [Správa rádiové sítě](../desktop-programming/radio-network-management.md) a [Nahrání firmwaru](../desktop-programming/firmware-flashing.md).
