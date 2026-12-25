---
slug: wm-bus_sensors
title: wM-Bus sensors
description: "CHESTER wM-Bus forwards any T1 or C1 wM-Bus meter, from a whitelist or all in range; see the BMeters and Zenner meters we have tested."
---

import Image from '@theme/IdealImage';

# wM-Bus sensors

**CHESTER wM-Bus supports all wM-Bus meters of the T1 and C1 classes, regardless of manufacturer.** It forwards the received telegrams as they are, and the decoding into meaningful units happens in the end IoT application.

The gateway sends either only the meters on its address list (**whitelist mode**) or every meter it hears (**pass-thru mode**), see [Operating modes](/chester/catalog-applications/chester-wm-bus#operating-modes).

:::info
The list below is therefore not a compatibility list. It contains the meters we have tested in-house and documented; any other T1/C1 wM-Bus device on the market works with the gateway as well. Meters from other manufacturers, with the mode their data sheets state, are listed in [Wireless M-Bus meters with T1 or C1](https://www.hardwario.com/blog/wireless-m-bus-meters-t1-c1/) on hardwario.com.
:::

## BMeters

| Name                                                                 | Type                   | Resources                                                                                                  |
|----------------------------------------------------------------------|------------------------|------------------------------------------------------------------------------------------------------------|
| BMeters RFM-TX1.1 | Water meter            | [Documentation](./wm-bus/bmeters-rfm-tx1.1.md) · [Web](https://www.bmeters.com/en/products/rfm-tx1/) |
| BMeters IWM-TX3   | Water meter            | [Documentation](./wm-bus/bmeters_iwm-tx3.md) · [Web](https://www.bmeters.com/en/products/iwm-tx3/) |
| BMeters IWM-TX5   | Water meter            | [Documentation](./wm-bus/bmeters_iwm-tx5.md) · [Web](https://www.bmeters.com/en/products/iwm-tx5/) |
| BMeters HYDROCAL-M4 | Thermal energy meter | [Documentation](./wm-bus/bmeters-hydrocal-m4.md) · [Web](https://www.bmeters.com/en/products/hydrocal-m4/) |
| BMeters HYDROCLIMA-2 | Heat cost allocator   | [Documentation](./wm-bus/bmeters-hydroclima-2.md) · [Web](https://www.bmeters.com/en/products/hydroclima-2/) |

## Zenner

| Name                                                                 | Type                 | Resources                                                                                                  |
|----------------------------------------------------------------------|----------------------|------------------------------------------------------------------------------------------------------------|
| Zenner C5-ISF        | Thermal energy meter | [Documentation](./wm-bus/zenner-c5-isf.md) · [Web](https://zenner.com/products/wmz_zelsius_c5_isf-2/) |
| Zenner caltos-E | Heat cost allocator  | [Documentation](./wm-bus/zenner-caltos-e.md) · [Web](https://zenner.com/products/hkv_caltos_e/) |
| Zenner Minomess | Water meter          | [Documentation](./wm-bus/zenner-minomess.md) · [Web](https://zenner.com/products/wwz_minomess_lorawan_wm-bus-2/) |

For the whole picture, from the meter to the billing system and the EU deadline of 1 January 2027, see [Remote meter reading](https://www.hardwario.com/applications/remote-meter-reading/) on hardwario.com.
