---
slug: voc-lp-tag
title: VOC-LP Tag
description: "VOC-LP Tag pro TOWER se senzorem Sensirion SGPC3 na I²C: celkové těkavé organické látky od 0 do 60 000 ppb, spolehlivé hodnoty po 24 hodinách."
---
import Image from '@theme/IdealImage';

**VOC-LP Tag** měří **celkové těkavé organické látky (TVOC)** ve vzduchu senzorem **SGPC3** od firmy Sensirion. Komunikuje po sběrnici I²C na adrese 0x58. Na rozdíl od VOC Tagu se senzorem SGP30 hlásí jen TVOC.

:::caution

Senzor potřebuje asi **24 hodin** nepřetržitého provozu, než jsou jeho hodnoty spolehlivé; do té doby může hlásit 0. Mezi měřeními ho nevypínejte: po každém zapnutí potřebuje 24 hodin znovu. Firmware nechává senzor napájený a nechá ho měřit každých 30 sekund.

:::

## Vlastnosti {#features}
- **Senzor kvality vzduchu SGPC3 (Sensirion)**
- Celkové těkavé organické látky (TVOC): **0 až 60 000 ppb**
- Komunikace po **sběrnici I²C**, adresa 0x58

## Firmware {#firmware}

Firmware **Klimatický monitor** si tag najde sám a jeho hodnotu hlásí jako těkavé látky (VOC). Viz [**Zařízení a firmware**](../tower-playground/devices.md).

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/cs/tower/voc-lp-tag)
- [**Schémata**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-tag-voc-lp)
