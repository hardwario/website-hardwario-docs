---
slug: requirements
title: Requirements
description: "Hardware and OS for CHESTER SDK development: CHESTER DevKit, SEGGER J-Link Compact Plus, Power Profiler Kit 2 and Ubuntu, macOS or Windows."
---
import Image from '@theme/IdealImage';

# Requirements

This **article** defines the requirements if you want to start development with the CHESTER SDK.

## Hardware setup

* Development board CHESTER DevKit

  * Can be provided by HARDWARIO

* USB programmer/debugger SEGGER J-Link Compact Plus + Cortex-M Adapter

  * Can be provided by HARDWARIO

* USB power source Power Profiler Kit 2 (PPK2)

  * Can be provided by HARDWARIO

* Two Micro-USB cables for J-Link and PPK2

  * Can be provided by HARDWARIO

* One of these operating systems:

  :::caution

  Despite all the operating systems being supported and working the same way, we have experienced extremely long build times on the Windows platform. For serious development, we recommend getting a PC with Ubuntu, or macOS. Alternatively, you will get better results in a virtualized environment (e.g. [VirtualBox](https://www.virtualbox.org/)).

  :::

  * Ubuntu 24.04 LTS or newer (64-bit Intel or AMD processor)
  * macOS on a Mac with Apple silicon
  * Windows 11 (64-bit Intel or AMD processor)

* Python 3.12 or newer

  :::info

  The **CHESTER SDK** v4 builds on **nRF Connect SDK** 3.4 and **Zephyr** 4.4, and these limits come from them. Ubuntu 22.04 has Python 3.10, so the build stops there, and Macs with an Intel processor are no longer supported.

  :::
