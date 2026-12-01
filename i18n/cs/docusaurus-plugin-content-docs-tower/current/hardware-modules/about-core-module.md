---
slug: about-core-module
title: O modulu Core Module
description: "Core Module pro TOWER: MCU STM32L083CZ, rádio SPIRIT1 pro 868/915 MHz, akcelerometr, teplotní senzor, bezpečnostní čip, pinout a proudové limity pinů."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/core-module.webp')} alt="Core Module s mikrokontrolérem STM32, sub-GHz rádiem, konektorem micro-USB a dvěma řadami zdířek" /></div>
    </div>
    <div class="col col--6">

        <b>Core Module</b> je základem každého <b>zařízení TOWER</b>. Má 32bitový mikrokontrolér ARM se 192 kB paměti flash a 20 kB RAM. Kromě integrovaného <b>sub-GHz rádia pro pásmo 868/915 MHz</b> obsahuje také digitální teplotní senzor, 3D akcelerometr a bezpečnostní čip.

    </div>
  </div>
</div>

:::caution

Maximální proud pro **jeden pin je 16 mA**.

Maximální proud pro **všechny GPIO dohromady je 90 mA**.

:::

| Pin  | Signál     | Pin MCU   | Tolerance 5 V |
| :--- | :--------- | :-------- | :------------ |
| 1    | P0/A0/TXD0 | PA0 (10)  |               |
| 2    | P1/A1/RXD0 | PA1 (11)  | Ano           |
| 3    | P2/A2/TXD1 | PA2 (12)  | Ano           |
| 4    | P3/A3/RXD1 | PA3 (13)  | Ano           |
| 5    | P4/A4/DAC0 | PA4 (14)  |               |
| 6    | P5/A5/DAC1 | PA5 (15)  |               |
| 7    | P6/RTS1    | PB1 (19)  | Ano           |
| 8    | P7/CTS1    | PA6 (16)  | Ano           |
| 9    | P8         | PB0 (18)  | Ano           |
| 10   | P9         | PB2 (20)  | Ano           |
| 21   | P10/RXD2   | PA10 (31) | Ano           |
| 22   | P11/TXD2   | PA9 (30)  | Ano           |
| 23   | P12/MISO   | PB14 (27) | Ano           |
| 24   | P13/MOSI   | PB15 (28) | Ano           |
| 25   | P14/SCLK   | PB13 (26) | Ano           |
| 26   | P15/CS     | PB12 (25) | Ano           |
| 27   | P16/SCL1   | PB8 (45)  | Ano           |
| 28   | P17/SDA1   | PB9 (46)  | Ano           |

<div class="container">
  <div class="row">
    <div class="col col--10">
      <div><Image img={require('../../../../../tower/hardware-modules/images/core-module-pinout.webp')} alt="Schéma vývodů modulu Core Module s piny 1–28 barevně rozlišenými jako GND, napájení, řízení, GPIO, ADC, sériová linka a DAC" /></div>
    </div>
    <div class="col col--0">
    </div>
  </div>
</div>

## Vlastnosti {#features}
- 32bitový MCU ARM Cortex M0+ STM32L083CZ (ST)
- 192 kB Flash / 20 kB RAM
- Rádiový modul (868/915 MHz) založený na SPIRIT1 (ST)
- Bezpečnostní čip ATSHA204A (Microchip)
- Digitální teplotní senzor TMP112 (TI)
- 3osý akcelerometr LIS2DH12 (ST)
- Červená LED
- Tlačítka RESET a BOOT (tlačítko BOOT je přístupné z MCU)
- Snadné programování přes USB (převodník USB–UART FTDI; nástroje přepnou MCU do zavaděče automaticky)
- 10pinový konektor SWD pro debugování
- Micro-USB pro komunikaci s hostitelem nebo napájení
- 18x GPIO (plně k dispozici aplikaci)
- 3x UART, 2x I²C, 1x SPI, 7x ADC, 2x DAC
- Režim hlubokého spánku: < 5 µA
- Rozsah provozního napětí: 2,0 V až 3,6 V
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 33 x 55 mm

:::note

Při připojeném USB ukazuje teplotní senzor kvůli teplu mikrokontroléru asi o 2 °C víc; viz [**Jak na: teplotní senzor**](../firmware-sdk/how-to/temperature-sensor.md).

:::

## Core Module R1.x {#core-module-r1x}

První série modulu Core Module (R1.x) nemá čip FTDI. USB zařízením je přímo mikrokontrolér (USB CDC, v Linuxu `/dev/ttyACM*`) a firmware se do něj nahrává přes zavaděč DFU mikrokontroléru STM32:

1. Nainstalujte `dfu-util` (v Linuxu `sudo apt install dfu-util`). Ve Windows nainstalujte nástrojem [Zadig](https://zadig.akeo.ie) ovladač WinUSB pro zařízení `0483:DF11`.
2. Přepněte Core Module do režimu DFU: připojte kabel USB, stiskněte a držte **BOOT** (označené **B**), stiskněte a pusťte **RESET** (označené **R**) a potom pusťte **BOOT**.
3. Nahrajte firmware s volbou `--dfu`:

```bash
bcf flash --dfu hardwario/twr-radio-push-button:latest
```

Jako rádiová brána potřebuje Core Module R1.x gateway firmware sestavený pro Core Module. Současný Core Module, připojený přes FTDI stejně jako Radio Dongle, používá gateway firmware pro Radio Dongle.

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/core-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-core)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=73681)
