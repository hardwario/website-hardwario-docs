---
slug: about-lux-meter-tag
title: O tagu Lux Meter Tag
description: "Lux Meter Tag pro TOWER se senzorem okolního světla TI OPT3001 na sběrnici I²C měří osvětlenost od 0,01 do 83 000 lux při aktivním proudu 1,8 µA."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/lux-meter-tag.webp')} alt="Lux Meter Tag, deska velikosti mince se senzorem intenzity světla OPT3001" /></div>
    </div>
    <div class="col col--6">

        <b>Lux Meter Tag</b> používá <b>senzor intenzity světla OPT3001</b> s vysokým dynamickým rozsahem, který měří osvětlenost od 0,01 do 83 000 lux. Senzor je digitální a kalibrovaný, komunikuje po sběrnici I²C a má velmi nízkou spotřebu a režim vypnutí.

    </div>
  </div>
</div>

:::tip

Senzor můžete použít k **detekci dne a noci** nebo jako doplňkovou informaci o něčí přítomnosti.

:::

## Vlastnosti {#features}
- Digitální senzor okolního **světla OPT3001 (TI)**
- Komunikace po sběrnici **I²C**
- Měří v rozsahu od **0,01 do 83 000 lux**
- Efektivní dynamický rozsah 23 bitů
- Volitelný výstup přerušení
- Spotřeba:
  - Proud v aktivním režimu: 1,8 µA
  - Proud ve vypnutém režimu: 0,3 µA
- Rozsah provozního napětí: 1,6 V až 3,6 V
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 16 x 16 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/lux-meter-tag)
- [**Schéma**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-lux-meter)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_lux_meter.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_lux_meter.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_tag_lux_meter.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=80227)
