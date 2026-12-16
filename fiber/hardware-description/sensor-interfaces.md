---
title: Sensor interfaces
description: "FIBER sensor interfaces: eight independent 1-Wire ports with switchable power and a status LED each, and an 868/915 MHz radio for wireless nodes."
---

# Sensor interfaces

### 1-Wire inputs

* **Eight independent 1-Wire ports** on RJ12 sockets, one bus each (a DS2482-800 master on I2C)
* For DS18B20 temperature probes and similar 1-Wire sensors, several on one port if you like
* Each port's 3.3 V can be switched off and on, with a current limit of about 0.1 A
* A status LED per port, green, red or amber
* Pinout: data on pin 3, ground on pin 4, switched 3.3 V on pin 5

See [Thermometers](/fiber/thermometers/) for how the readings reach MQTT, the display and Node-RED.

### 868/915 MHz ISM radio {#868-mhz-ism-radio}

* An STM32WL55 sub-GHz radio (LoRa and GFSK), with one antenna jack; the band is set by software
* A gateway for **HARDWARIO TOWER** radio nodes, see [TOWER nodes](/fiber/tower-nodes/)
* **HARDWARIO STICKER** sensor nodes in LoRa P2P mode: support coming in a release of the FIBER
  platform
* Suitable for distributed sensing across buildings or facilities

LoRaWAN uses a separate concentrator card in the mini-PCIe slot, or a gateway on your network: see
[LoRaWAN with ChirpStack](/fiber/lorawan/).

### Display and local interaction

* **Backlit graphic LCD**, 128 × 64 pixels
* Three buttons: up, enter and down
* Pages for the FIBER, its components, the power, the thermometers and the radio, see
  [Front panel](/fiber/front-panel/)
