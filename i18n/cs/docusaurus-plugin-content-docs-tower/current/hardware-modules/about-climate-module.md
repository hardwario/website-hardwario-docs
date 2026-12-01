---
slug: about-climate-module
title: O modulu Climate Module
description: "Climate Module pro TOWER: čtyři digitální senzory na sběrnici I²C pro teplotu, vlhkost, intenzitu osvětlení a atmosférický tlak a odkazy na jejich SDK."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/climate-module.webp')} alt="Climate Module, černá deska s ventilačními otvory nad integrovanými senzory prostředí" /></div>
    </div>
    <div class="col col--6">

        <b>Climate Module</b> obsahuje <b>4 senzory prostředí: teploty, vlhkosti, intenzity osvětlení a atmosférického tlaku</b>. Všechny senzory jsou digitální, mají úsporné provozní režimy a jsou připojené přes <b>sběrnici I²C</b>. Modul se výborně hodí pro <b>monitorování prostředí, meteorologické stanice</b> apod.

      <p>
      </p>
    </div>
  </div>
</div>

:::tip

  Spolu s moduly [**Mini Battery Module**](./about-mini-battery-module.md) a [**Core Module**](./about-core-module.md) postavíte z modulu **Climate Module** velmi kompaktní bezdrátový senzor prostředí.

:::

:::note

Tlak je absolutní; jak ho přepočítat na hladinu moře, popisuje [**O tagu Barometer Tag**](./about-barometer-tag.md).

:::

## Vlastnosti {#features}
- Integrované **4 senzory prostředí**: teplota, vlhkost, intenzita osvětlení a atmosférický tlak
- Všechny senzory jsou **digitální** a připojené přes **sběrnici I²C**
- Senzory mají **úsporné provozní režimy**
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 33 x 55 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/climate-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-climate)
- [**SDK – vlhkost a teplota, R2.x (SHT30)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_sht30.h)
- [**SDK – vlhkost a teplota, R1.x (SHT20)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_sht20.h)
- [**SDK – teplota, R1.x (TMP112)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tmp112.h)
- [**SDK – osvětlenost (OPT3001)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_opt3001.h)
- [**SDK – tlak (MPL3115A2)**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_mpl3115a2.h)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73735)
