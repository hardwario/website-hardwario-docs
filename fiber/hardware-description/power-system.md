---
title: Power system
description: "FIBER power system: Power over Ethernet (IEEE 802.3af) and an integrated Li-ion backup battery that keeps the FIBER running through power cuts."
---

# Power system

* **Power over Ethernet** (IEEE 802.3af, 36 V to 57 V), through a PoE module that makes 12 V
* An integrated **Li-ion backup battery** (one 18650 cell, 3350 mAh) with its charger
* Keeps the FIBER running through power interruptions
* The input and the battery voltage are measured, and shown on the display's **Power** page, by
  `fiber power` and on MQTT (`fiber/power`)
* The mini-PCIe slot takes its power from the battery's rail: a card in it needs the cell fitted
