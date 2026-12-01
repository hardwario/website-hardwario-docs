---
slug: about-mini-battery-module
title: O modulu Mini Battery Module
description: "Mini Battery Module pro TOWER: napájení ze dvou článků AAA přes zvyšující měnič TPS61099 (3,1 V), odpojení baterií a měření jejich napětí na vstupu A0."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/mini-battery-module.webp')} alt="Pohled na Mini Battery Module shora s vyznačením dvou alkalických článků AAA 1,5 V; držáky jsou na spodní straně" /></div>
    </div>
    <div class="col col--6">

        <b>Mini Battery Module</b> slouží jako zdroj napájení pro <b>jednotky na baterie</b>. Integrovaný zvyšující měnič s nízkou spotřebou dosahuje vynikající účinnosti při napájení <b>ze dvou alkalických článků AAA 1,5 V</b>. Patici má vyvedenou na spodní stranu, takže sestavená jednotka zůstane nízká.

        Obvod pro odpojení zátěže umí <b>odpojit baterie, pokud je k systému připojen jakýkoli jiný zdroj napájení</b> (např. síťový adaptér nebo kabel USB). Napětí baterie lze měřit na jednom z analogových vstupů standardizovaného konektoru (<b>P0/A0/TXD0</b>).

    </div>
  </div>
</div>

:::tip

Pokud má zařízení vydržet ještě déle a nezáleží vám na rozměrech, použijte standardní [**Battery Module**](about-battery-module.md).

:::

## Vlastnosti {#features}
- Vysoce účinný **DC/DC měnič TPS61099 (TI)**
- Velmi nízký klidový proud &lt;5 μA
- Účinnost až 93 % při 10 mA
- Doporučené typy baterií:
  - **2x AAA 1,5 V alkalické**
  - **2x AAA Eneloop NiMH**
- Jmenovité výstupní napětí 3,1 V
- Obvod pro odpojení baterie
- Ochrana proti přepólování
- Měření vstupního napětí přes vstup ADC
- Rozsah provozních teplot: -20 až 70 °C
- Rozměry: 33 x 55 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/mini-battery-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-battery-mini)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_battery.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_battery.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_module_battery.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73682)
