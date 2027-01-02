---
slug: sensor-module
title: Sensor Module
description: "Sensor Module pro TOWER: až čtyři analogové či digitální vstupy nebo výstupy na odnímatelné svorkovnici, master sběrnice 1-Wire a volitelný pull-up rezistor."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "308px"}}>

<Image img={require('../../../../../tower/hardware-modules/images/sensor-module.webp')} alt="Sensor Module s pětipólovou odnímatelnou svorkovnicí pro univerzální vstupy a výstupy" />

</div>

Sensor Module má až čtyři univerzální vstupy nebo výstupy na odnímatelné svorkovnici a podporuje režim master na sběrnici 1-Wire. Svorky fungují jako analogové i digitální vstupy a výstupy, takže k nim můžete připojit například různé externí digitální, analogové nebo odporové senzory. Přes sběrnici 1-Wire můžete komunikovat i s dalšími zařízeními.

Svorky jsou připojené k signálům konektoru HARDWARIO TOWER: A je P4/A4/DAC0, B je P5/A5/DAC1 a C je P7/A6.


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
  - Počítání impulzů z měřičů a průtokoměrů
- Odnímatelná šroubovací svorkovnice: 5pinová u R1.1, 4pinová u R1.0
- Rozsah provozního napětí: 1,65 V až 5,5 V
- Rozsah provozních teplot: -20 až 70 °C
- Rozměry: 33 x 55 mm

## Revize {#revisions}

- **R1.1** má 5pinovou svorkovnici: A, GND, VDD, C, B. Svorka VDD napájí připojená čidla a na sběrnici může být mnoho čidel 1-Wire. Z výroby je svorka C spojená s GND (R20 = 0 Ω, R21 neosazený); kanál C (P7/A6) na ni dostanete přesunutím nulového rezistoru z R20 na R21.
- **R1.0** má 4pinovou svorkovnici bez svorky VDD. Zařízení 1-Wire se napájí z kanálu A přes pull-up 56 Ω, který spolehlivě napájí jen dvě čidla.

Firmware revizi rozpozná sám.

## Zapojení 1-Wire {#1-wire-wiring}

Teploměry DS18B20 i [**Soil Sensor**](about-soil-sensor.md) se připojují třemi vodiči. Datový vodič je vždy na kanálu **B**, svorka pro napájení záleží na revizi:

| Vodič DS18B20             | Sensor Module R1.1 | Sensor Module R1.0 |
| :------------------------ | :----------------- | :----------------- |
| Červený (VDD)             | VDD                | A                  |
| Černý (GND)               | GND                | GND                |
| Žlutý nebo bílý (DATA)    | B                  | B                  |

Parazitní napájení (dvouvodičové zapojení bez VDD) není podporováno. K dlouhým kabelům a větším sběrnicím viz [**doporučení pro zapojení**](../hardware-interfaces/one-wire-bus.md#wiring-recommendations).

## Dělič napětí {#voltage-divider}

Vstupy Sensor Module měří asi do 3 V. Pro vyšší napětí osaďte dělič přímo na desce Sensor Module R1.1 (viz [**schéma**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-sensor)):

- **Kanál A:** nulový rezistor R15 nahraďte horním rezistorem děliče a jako dolní osaďte R4 (z výroby neosazený).
- **Kanál B:** stejně R16 a R11.

Rezistory volte v řádu kiloohmů: STM32L083 potřebuje pro přesný vzorek nízkou impedanci zdroje (R<sub>AIN</sub> v jeho datasheetu, podle doby vzorkování až asi 50 kΩ). U uzlu na baterie připojujte dělič jen po dobu měření.

:::caution

Analogový vstup měří od 0 V do napájecího napětí modulu Core Module, tedy asi **3 V**. Vyšší napětí může pin poškodit: tolerance 5 V v [**zapojení pinů Core Module**](about-core-module.md) platí jen pro digitální vstupy.

:::

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/cs/tower/sensor-module)
- [**Schémata**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-sensor)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73750)
