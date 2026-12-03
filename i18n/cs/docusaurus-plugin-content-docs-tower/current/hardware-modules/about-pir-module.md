---
slug: about-pir-module
title: O modulu PIR Module
description: "PIR Module pro TOWER, pasivní infračervený detektor pohybu se senzorem Excelitas PYQ-1648-7053, detekčním úhlem 98°, dosahem 5 m a spotřebou asi 3 μA."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/pir-module.webp')} alt="Čelní panel modulu PIR Module s bílou kopulovitou čočkou pasivního infračerveného detektoru pohybu" /></div>
    </div>
    <div class="col col--6">

        <b>PIR Module</b> je <b>detektor pohybu</b> založený na <b>pasivním infračerveném principu (PIR)</b>. Typicky slouží jako bezdrátový detektor pohybu na stěně nebo na stropě.

        Modul je osazen <b>digitálním senzorem s ultranízkou spotřebou</b> z rodiny <b>DigiPyro®</b> společnosti Excelitas.

    </div>
  </div>
</div>

## Vlastnosti {#features}
- Digitální PIR detektor **PYQ-1648-7053 (Excelitas)**
- Plně **digitální zpracování** (analýza signálu probíhá v senzoru)
- Čtyřprvkový typ senzoru
- Všesměrová čočka Carclo Diamond 37
- Rozlišení vnitřního A/D převodníku: 14 bitů
- Detekční úhel: 98° (vodorovně i svisle)
- Maximální detekční vzdálenost: 5 m
- Spotřeba: přibližně 3 μA
- Rozsah provozního napětí: 2,5 V až 3,6 V
- Rozsah provozních teplot: -20 až 70 °C
- Rozměry: 33 x 55 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/pir-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-pir)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_pir.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_pir.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_module_pir.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73716)
