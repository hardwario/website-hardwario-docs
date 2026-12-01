---
slug: about-sensor-module
title: O modulu Sensor Module
description: "Sensor Module pro TOWER: až čtyři analogové či digitální vstupy nebo výstupy na odnímatelné svorkovnici, master sběrnice 1-Wire a volitelný pull-up rezistor."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/sensor-module.webp')} alt="Sensor Module s pětipólovou odnímatelnou svorkovnicí pro univerzální vstupy a výstupy" /></div>
    </div>
    <div class="col col--6">

        Sensor Module má až čtyři univerzální vstupy nebo výstupy na odnímatelné svorkovnici a podporuje režim master na sběrnici 1-Wire. Svorky fungují jako analogové i digitální vstupy a výstupy, takže k nim můžete připojit například různé externí digitální, analogové nebo odporové senzory. Přes sběrnici 1-Wire můžete komunikovat i s dalšími zařízeními.

        Svorky jsou připojené k signálům konektoru HARDWARIO TOWER: A je P4/A4/DAC0, B je P5/A5/DAC1 a C je P7/A6.

    </div>
  </div>
</div>

:::tip

U modulu Sensor Module R1.1 se prostřední pin VDD svorkovnice ovládá softwarově: může napájet připojená čidla napětím 3 V.

:::

## Vlastnosti {#features}
- Konfigurovatelné režimy svorek:
  - Analogový vstup nebo výstup
  - Digitální vstup nebo výstup
  - Pull-up rezistor žádný/4,7 kΩ/56 Ω
- Příklady rozhraní:
  - Digitální teplotní senzor na sběrnici 1-Wire (DS18B20)
  - Odporový teplotní senzor (Pt 100, Pt 1000 atd.)
  - Analogový teplotní senzor (LM35, TMP37 atd.)
  - Teplotní senzor NTC
  - Ovládání digitálního reléového bloku 1-Wire
  - Tlačítko nebo jakýkoli typ spínače
  - Měření napětí
  - Počítání pulzů z měřičů a průtokoměrů (viz [**Jak na: čítač pulzů**](../firmware-sdk/how-to/pulse-counter.md))
- Odnímatelná šroubovací svorkovnice: 5pinová u R1.1, 4pinová u R1.0
- Rozsah provozního napětí: 1,65 V až 5,5 V
- Rozsah provozních teplot: -20 až 70 °C
- Rozměry: 33 x 55 mm

## Revize {#revisions}

- **R1.1** má 5pinovou svorkovnici: A, GND, VDD, C, B. Svorka VDD napájí připojená čidla a na sběrnici může být mnoho čidel 1-Wire. Z výroby je svorka C spojená s GND (R20 = 0 Ω, R21 neosazený); kanál C (P7/A6) na ni dostanete přesunutím nulového rezistoru z R20 na R21.
- **R1.0** má 4pinovou svorkovnici bez svorky VDD. Zařízení 1-Wire se napájí z kanálu A přes pull-up 56 Ω, který spolehlivě napájí jen dvě čidla.

SDK revizi rozpozná samo (`twr_module_sensor_get_revision()`). Zapojení 1-Wire pro obě revize najdete v [**Jak na: teploměr DS18B20**](../firmware-sdk/how-to/ds18b20.md#wiring).

## Dělič napětí {#voltage-divider}

Vstupy Sensor Module měří asi do 3 V. Pro vyšší napětí osaďte dělič přímo na desce Sensor Module R1.1 (viz [**schéma**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-sensor)):

- **Kanál A:** nulový rezistor R15 nahraďte horním rezistorem děliče a jako dolní osaďte R4 (z výroby neosazený).
- **Kanál B:** stejně R16 a R11.

Jak rezistory zvolit, popisuje [**Jak na: Analogově-digitální převodník**](../firmware-sdk/how-to/analog-digital-converter.md#input-range-and-protection).

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/sensor-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-sensor)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_sensor.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_sensor.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_module_sensor.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73750)
