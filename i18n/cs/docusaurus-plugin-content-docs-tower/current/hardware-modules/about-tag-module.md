---
slug: about-tag-module
title: O modulu Tag Module
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/tag-module.webp')} alt="Tag Module s dutinkovými lištami a třemi paticemi pro tagy na každé z obou sběrnic I2C" /></div>
    </div>
    <div class="col col--6">

        K modulu <b>Tag Module</b> připojíte až <b>šest tagů HARDWARIO</b>.
        K dispozici jsou dvě nezávislé sběrnice I²C (<b>I2C0</b> a <b>I2C1</b>), na každé straně jedna.

    </div>
  </div>
</div>

:::info

Díky dvěma nezávislým sběrnicím I²C můžete k **jednomu uzlu HARDWARIO TOWER** připojit **dva tagy se stejnou adresou I²C**. Bez modulu **Tag Module** to nejde.

Modul má také pull-up rezistory na signálech **SDA/SCL** sběrnice **I2C1**.

:::

## Vlastnosti {#features}
- 6x **pozice pro 5pinovou dutinkovou lištu** pro tagy HARDWARIO TOWER
- 3x pozice pro tag na sběrnici **I2C0 (pravá strana)**
- 3x pozice pro tag na sběrnici **I2C1 (levá strana)**
- Integrované pull-up rezistory na **signálech SDA/SCL sběrnice I2C1**
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 44 x 55 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/tag-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-barometer)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_barometer.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/inc/twr_tag_barometer.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/HEAD/twr/src/twr_tag_barometer.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=108578)
