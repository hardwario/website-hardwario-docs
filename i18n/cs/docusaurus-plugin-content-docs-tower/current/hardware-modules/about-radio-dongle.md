---
slug: about-radio-dongle
title: O zařízení Radio Dongle
description: "Radio Dongle, brána USB rádiové sítě HARDWARIO pro až 32 uzlů TOWER, s MCU STM32L083CZ, rádiem pro 868/915 MHz a dvojitým bezpečnostním čipem."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/radio-dongle.webp')} alt="Radio Dongle, černý USB stick s červeným logem HARDWARIO" /></div>
    </div>
    <div class="col col--6">

        Radio Dongle je hlavním prvkem rádiové sítě HARDWARIO: funguje jako brána pro uzly HARDWARIO. Vypadá jako USB flash disk a zapojíte ho do stolního počítače, do Raspberry Pi nebo do routeru Turris Omnia. Můžete ho brát i jako přístupový bod pro až 32 uzlů HARDWARIO TOWER.

        Je plně kompatibilní s modulem Core Module. Má 32bitový mikrokontrolér ARM se 192 kB paměti flash a 20 kB RAM. Kromě integrovaného sub-GHz rádia pro pásmo 868/915 MHz obsahuje také dva bezpečnostní čipy ATSHA204A. Seznam spárovaných uzlů (až 32 uzlů HARDWARIO TOWER) se ukládá do paměti EEPROM mikrokontroléru.

    </div>
  </div>
</div>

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

- Seznam spárovaných uzlů a jejich aliasy se ukládají do paměti EEPROM zařízení Radio Dongle. Přežijí aktualizaci firmwaru i přenesení Radio Dongle k jinému počítači.
- Zálohu nebo kopii do jiného Radio Dongle uděláte [**nástrojem pro nahrávání firmwaru**](../command-line-tools/firmware-tool.md): `bcf eeprom --read dongle.bin` a `bcf eeprom --write dongle.bin`.
- Po výměně Radio Dongle spárujte znovu uzly, které přijímají příkazy (relé, LCD, LED pásky, vlastní topicy).
- Varianta **Radio Dongle EA** má konektor pro externí anténu; viz [**jak zlepšit dosah**](../radio-communication/sub-ghz-radio.md#improving-the-range).

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/radio-dongle)
- [**E-shop: Radio Dongle EA**](https://www.hardwario.store/p/radio-dongle-ea)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-usb-dongle)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73696)
