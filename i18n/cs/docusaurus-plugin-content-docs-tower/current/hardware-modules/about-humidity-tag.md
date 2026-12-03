---
slug: about-humidity-tag
title: O tagu Humidity Tag
description: "Humidity Tag pro TOWER měří relativní vlhkost v rozsahu 0 až 100 % kalibrovaným senzorem Sensirion SHT30 na sběrnici I²C; popis i starších revizí."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/humidity-tag.webp')} alt="Humidity Tag, deska velikosti mince se senzorem vlhkosti SHT20" /></div>
    </div>
    <div class="col col--6">

        Humidity Tag používá vysoce přesný senzor vlhkosti SHT30 s typickou přesností ±2 %. Senzor je digitální a kalibrovaný, komunikuje po sběrnici I²C a má velmi nízkou spotřebu a režim vypnutí. Starší revize mají jiné senzory, viz [revize](#revisions).

    </div>
  </div>
</div>

:::tip

Relativní vlhkost je **klíčový parametr** prostředí, ve kterém žijeme. Doporučený rozsah v interiéru je mezi **30 % a 60 %**.

Hodnoty pod tímto rozsahem (**suchý vzduch**) mohou vést k různým **zdravotním potížím**. Naopak vyšší hodnoty mohou způsobit **problémy s vlhkostí**.

:::

## Vlastnosti {#features}
- Integrovaný senzor vlhkosti **SHT30 (Sensirion)**, revize R4
- Komunikace po **sběrnici I²C**
- Rozsah měření: 0 % až 100 %
- Přesnost měření: ±2 %
- Volitelný výstup přerušení
- Provozní proud: 10 µA
- Rozsah provozního napětí: 1,8 V až 3,3 V
- Rozsah provozních teplot: -40 až 125 °C
- Mechanické rozměry: 16 x 16 mm

## Revize {#revisions}

Můžete narazit na všechny tyto revize; aktuální je R4.

| Revize        | Senzor  | Adresa I²C (výchozí, alternativní) | Kanál MQTT na I2C0 |
| :------------ | :------ | :--------------------------------- | :----------------- |
| R4 (aktuální) | SHT30   | 0x44, 0x45                         | `0:6`, `0:7`       |
| R3            | SHT20   | 0x40                               | `0:4`              |
| R2            | HDC2080 | 0x40, 0x41                         | `0:2`, `0:3`       |
| R1            | HTS221  | 0x5F                               | `0:0`              |

- **R4** má dvě adresy, takže se na jednu sběrnici I²C vejdou dva tagy. Pozor na ostatní zařízení na sběrnici: Lux Meter Tag používá také 0x44 a 0x45, senzor osvětlenosti v Climate Module 0x44 a senzor vlhkosti v Climate Module R2.x 0x45.
- **R3** má jedinou adresu 0x40, kterou používá i Climate Module R1.x.
- **R2** ukazovala příliš vysoké hodnoty a nahradila ji R3.

Ve firmwaru předejte revizi svého tagu funkci `twr_tag_humidity_init()`, např. `TWR_TAG_HUMIDITY_REVISION_R4`.

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/humidity-tag)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-humidity)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_humidity.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_humidity.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_tag_humidity.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=108576)
