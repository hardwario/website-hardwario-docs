---
slug: about-lora-module
title: O modulu LoRa Module
description: "LoRa Module připojí zařízení TOWER k síti LoRaWAN na 868 MHz: modul Murata CMWX1ZZABZ-078, příkazy AT přes UART, anténa SMA a pohotovostní spotřeba 2 μA."
---
import Image from '@theme/IdealImage';

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div><Image img={require('../../../../../tower/hardware-modules/images/lora-module.webp')} alt="LoRa Module se stíněným rádiem LoRa a anténním konektorem SMA" /></div>
    </div>
    <div class="col col--6">

        <b>LoRa Module</b> komunikuje v <b>bezdrátové síti LoRaWAN</b>, tedy v síti určené pro IoT. Zařízení na baterie s ní může posílat data přímo na server i několik let. Modul pracuje na <b>rádiové frekvenci 868 MHz</b>.

        Díky specifické zig-zag modulaci může zařízení LoRa komunikovat s bránou na vzdálenost desítek kilometrů.

        Síť má široké využití: hodí se hlavně pro měřiče spotřeby energií (např. vodoměry nebo plynoměry), pro senzory prostředí (např. senzor CO₂) a také pro včasné hlášení havárií nebo závad (např. detektor úniku vody).

    </div>
  </div>
</div>

## Vlastnosti {#features}
- Modul LoRaWAN **CMWX1ZZABZ-078 (Murata)**
- Komunikace přes UART pomocí příkazů AT
- Anténa SMA **ANT-SS900**
- Spotřeba v pohotovostním režimu 2 μA
- Rozsah provozního napětí: 1,8 až 3,6 V
- Rozsah provozních teplot: -20 až 70 °C
- Rozměry: 33 x 55 mm

## Firmware modemu {#modem-firmware}

Modem modulu LoRa Module má z výroby firmware od firmy Murata. Alternativou je open-source [**firmware LoRa modemu**](https://github.com/hardwario/lora-modem) s kompatibilním rozhraním příkazů AT a podporou LoRaWAN 1.0.4 a 1.1; jak ho do modulu LoRa Module nahrát, popisuje jeho [**wiki**](https://github.com/hardwario/lora-modem/wiki/LoRa-Module-Firmware-Update).

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/lora-module)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-module-lora)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_cmwx1zzabz.h)
- [**Hlavičkový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_cmwx1zzabz.h)
- [**Zdrojový soubor**](https://github.com/hardwario/twr-sdk/blob/master/twr/src/twr_cmwx1zzabz.c)
- [**Projekty**](https://www.hackster.io/hardwario/projects?part_id=74067)
