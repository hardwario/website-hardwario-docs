---
slug: radio-dongle
title: Radio Dongle
description: "Radio Dongle, brána USB rádiové sítě HARDWARIO pro až 32 uzlů TOWER, s MCU STM32L083CZ, rádiem pro 868/915 MHz a dvojitým bezpečnostním čipem."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "325px"}}>

<Image img={require('../../../../../tower/hardware-modules/images/radio-dongle.webp')} alt="Radio Dongle, černý USB stick s červeným logem HARDWARIO" />

</div>

Radio Dongle je hlavním prvkem rádiové sítě HARDWARIO: funguje jako brána pro uzly HARDWARIO. Vypadá jako USB flash disk a zapojíte ho do stolního počítače, do Raspberry Pi nebo do routeru Turris Omnia. Můžete ho brát i jako přístupový bod pro až 32 uzlů HARDWARIO TOWER.

Je plně kompatibilní s modulem Core Module. Má 32bitový mikrokontrolér ARM se 192 kB paměti flash a 20 kB RAM. Kromě integrovaného sub-GHz rádia pro pásmo 868/915 MHz obsahuje také dva bezpečnostní čipy ATSHA204A. Seznam spárovaných uzlů (až 32 uzlů HARDWARIO TOWER) se ukládá do paměti EEPROM mikrokontroléru.


## Vlastnosti {#features}
- 32bitový MCU ARM Cortex M0+ STM32L083CZ (ST)
- 192 kB Flash / 20 kB RAM
- Rádiový modul (868/915 MHz) založený na SPIRIT1 (ST)
- Dvojitý bezpečnostní čip ATSHA204A (Microchip)
- Převodník USB na UART FT231X (FTDI)
- Červená LED
- 10pinový konektor SWD pro debugování (**neosazeno**)
- Konektor USB-A pro komunikaci s hostitelem nebo napájení
- Rozsah provozního napětí: 4,5 V až 5,5 V
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 25 x 60 mm

## Párování a výměna {#pairing-and-replacement}

- Radio Dongle je brána sítě. Uzly, které jsou s ním spárované, si pamatuje: přežijí aktualizaci firmwaru i přenesení Radio Dongle k jinému počítači.
- Po výměně Radio Dongle spárujte všechny uzly znovu.

## Jak zlepšit dosah {#improving-the-range}

- Radio Dongle umístěte svisle anténou nahoru, například na prodlužovací kabel USB, a dál od kovových předmětů, jako jsou okenní rámy nebo radiátory.
- Uzly umístěte, kde to jde, výš nad zem.
- Varianty **EA** zařízení [**Radio Dongle**](https://www.hardwario.store/cs/tower/radio-dongle-ea) a modulu [**Core Module**](https://www.hardwario.store/cs/tower/core-module-ea) mají konektor pro externí anténu, která dosah dál prodlouží.

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/cs/tower/radio-dongle)
- [**E-shop: Radio Dongle EA**](https://www.hardwario.store/cs/tower/radio-dongle-ea)
- [**Schémata**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-usb-dongle)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73696)
