---
slug: wm-bus_sensors
title: Senzory wM-Bus
description: "CHESTER wM-Bus přeposílá měřiče wM-Bus T1 a C1 ze seznamu adres nebo všechny v dosahu; přehled otestovaných měřičů BMeters a Zenner."
---

import Image from '@theme/IdealImage';

# Senzory wM-Bus {#wm-bus-sensors}

**CHESTER wM-Bus podporuje všechny měřiče wM-Bus tříd T1 a C1 bez ohledu na výrobce.** Přijaté telegramy přeposílá beze změny a na smysluplné jednotky je dekóduje až koncová aplikace IoT.

Brána odesílá buď jen měřiče ze svého seznamu adres (**režim whitelist**), nebo každý měřič, který zachytí (**režim pass-thru**), viz [Režimy provozu](/chester/catalog-applications/chester-wm-bus#operating-modes).

:::info
Seznam níže proto není výčtem kompatibilních měřičů. Obsahuje měřiče, které jsme sami otestovali a zdokumentovali; s bránou funguje i jakékoli jiné zařízení wM-Bus T1/C1 na trhu. Měřiče dalších výrobců s režimem, který uvádějí jejich technické listy, najdete v článku [Měřidla s bezdrátovým M-Bus T1 a C1](https://www.hardwario.com/cs/blog/wireless-m-bus-meters-t1-c1/) na hardwario.com.
:::

## BMeters {#bmeters}

| Název                                                                 | Typ                   | Odkazy                                                                                                  |
|----------------------------------------------------------------------|------------------------|------------------------------------------------------------------------------------------------------------|
| BMeters RFM-TX1.1 | Vodoměr             | [Dokumentace](./wm-bus/bmeters-rfm-tx1.1.md) · [Web](https://www.bmeters.com/en/products/rfm-tx1/) |
| BMeters IWM-TX3   | Vodoměr             | [Dokumentace](./wm-bus/bmeters_iwm-tx3.md) · [Web](https://www.bmeters.com/en/products/iwm-tx3/) |
| BMeters IWM-TX5   | Vodoměr             | [Dokumentace](./wm-bus/bmeters_iwm-tx5.md) · [Web](https://www.bmeters.com/en/products/iwm-tx5/) |
| BMeters HYDROCAL-M4 | Měřič tepelné energie | [Dokumentace](./wm-bus/bmeters-hydrocal-m4.md) · [Web](https://www.bmeters.com/en/products/hydrocal-m4/) |
| BMeters HYDROCLIMA-2 | Indikátor topných nákladů   | [Dokumentace](./wm-bus/bmeters-hydroclima-2.md) · [Web](https://www.bmeters.com/en/products/hydroclima-2/) |

## Zenner {#zenner}

| Název                                                                 | Typ                 | Odkazy                                                                                                  |
|----------------------------------------------------------------------|----------------------|------------------------------------------------------------------------------------------------------------|
| Zenner C5-ISF        | Měřič tepelné energie | [Dokumentace](./wm-bus/zenner-c5-isf.md) · [Web](https://zenner.com/products/wmz_zelsius_c5_isf-2/) |
| Zenner caltos-E | Indikátor topných nákladů  | [Dokumentace](./wm-bus/zenner-caltos-e.md) · [Web](https://zenner.com/products/hkv_caltos_e/) |
| Zenner Minomess | Vodoměr           | [Dokumentace](./wm-bus/zenner-minomess.md) · [Web](https://zenner.com/products/wwz_minomess_lorawan_wm-bus-2/) |

Celý dálkový odečet od měřidla po rozúčtovací systém a termín EU 1. ledna 2027 popisuje stránka [Dálkový odečet měřidel](https://www.hardwario.com/cs/applications/remote-meter-reading/) na hardwario.com.
