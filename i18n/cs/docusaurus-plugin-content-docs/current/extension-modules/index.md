---
slug: extension-modules
title: Rozšiřující moduly
description: "Rozhraní základní desky CHESTER a rozšiřující moduly CHESTER-X, které přidávají vstupy pro senzory, I/O, napájení a možnosti připojení."
---
import Image from '@theme/IdealImage';

# Rozšiřující moduly {#extension-modules}

Základní deska CHESTER (CHESTER-M) obsahuje tato integrovaná rozhraní a periferie:

* Sběrnice I<sup>2</sup>C (včetně systému Sparkfun Qwiic Connect System)
* Sběrnice 1-Wire (s hardwarovým budičem sběrnice se silným pull-upem)
* Digitální teploměr I<sup>2</sup>C
* Tříosý akcelerometr MEMS
* Paměť NOR flash 8 MB
* Tříbarevná RGY LED
* Tlačítko

Klíčovou vlastností systému CHESTER je jeho hardwarová flexibilita daná širokou nabídkou rozšiřujících modulů. Tyto moduly se buď pájí ze spodní strany základní desky (k dispozici jsou dva sloty A+B), nebo se připojují přes systémovou sběrnici I2C (např. u modulů instalovaných v horním krytu krabičky).

:::tip

U varianty CHESTER DevKit lze moduly určené pro zadní stranu základní desky instalovat pomocí pružinových konektorů. Rozhraní tak můžete během vývoje rychle měnit. Pro ostré nasazení však důrazně doporučujeme moduly připájené přímo k základní desce (připájí je HARDWARIO).

:::

## Moduly na zadní straně {#backside-modules}

Moduly na zadní straně (na obrázku níže červeně) rozšiřují zařízení CHESTER o další rozhraní.
Modulární je i vývoj v CHESTER-SDK: každý modul má vlastní ovladač pro ZephyrRTOS, takže se snadno integruje.

<div class="container">
  <div class="row">
    <div class="col col--5">
      <div><Image img={require('../../../../../chester/extension-modules/images/explode-view.webp')} alt="Rozložený pohled na CHESTER: kryty krabičky, základní deska s baterií a dva červené rozšiřující moduly na zadní straně"/></div>
    </div>
    <div class="col col--8">
    </div>
  </div>
</div>
<br />

Když modul **X** osadíte do levého slotu **„A“**, jeho signály se vyvedou na dvě levé svorkovnice **TB1** a **TB2** (viz modrý čtverec na obrázku níže).
Obě levé svorkovnice **TB1** a **TB2** jsou propojené paralelně, takže ke stejnému signálu nebo napájení snáze připojíte více senzorů.

Totéž platí pro pravý slot **„B“** a svorkovnice **TB5** a **TB6** (viz zelený čtverec na obrázku níže).

Je-li zařízení CHESTER v krabičce, můžete po vyjmutí baterie přes malé otvory zkontrolovat číslo modulu **„X_“** a revizi hardwaru **„R1.0“** (viz dvě oranžová kolečka na obrázku níže).

<div class="container">
  <div class="row">
    <div class="col col--5">
      <div><Image img={require('../../../../../chester/extension-modules/images/documentation-top.webp')} alt="Nákres CHESTER-M: svorkovnice TB1/TB2 slotu A modře, svorkovnice TB5/TB6 slotu B zeleně, kontrolní otvory oranžově"/></div>
    </div>
    <div class="col col--8">
    </div>
  </div>
</div>
<br />

| Název modulu                      | Popis modulu                                                                                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**CHESTER-X0A**](chester-x0.md)  | 4 kanály, každý lze nastavit jako digitální nebo analogový vstup či výstup, proudovou smyčku 4–20 mA, napěťový vstup 0–26 V, bezpotenciálový kontakt nebo vstup NPN/PNP; se zvyšujícím měničem 5 V. |
| [**CHESTER-X0B**](chester-x0.md)  | 4 kanály, každý lze nastavit jako digitální nebo analogový vstup či výstup, proudovou smyčku 4–20 mA, napěťový vstup 0–26 V, bezpotenciálový kontakt nebo vstup NPN/PNP; bez zvyšujícího měniče 5 V.   |
| [**CHESTER-X1**](chester-x1.md)   | Až osm kanálů 1-Wire (např. pro digitální teplotní senzory Dallas DS18B20)                                                                                 |
| [**CHESTER-X2**](chester-x2.md)   | Rozhraní TTL/UART i RS-485 (např. pro komunikaci Modbus)                                                                                               |
| [**CHESTER-X3A**](chester-x3.md)  | Až 2 senzory RTD (odporové teplotní senzory), například Pt 100 a Pt 1000                                                                                   |
| [**CHESTER-X3B**](chester-x3.md)  | Až 2 termočlánkové kanály (typ K; typy B/C/E/J/N/R/S/T na vyžádání)                                                                                                            |
| [**CHESTER-X3C**](chester-x3.md)  | Až 2 kanály pro tenzometrické snímače (load cell) k měření hmotnosti                                                                                |
| [**CHESTER-X4**](chester-x4.md)   | DC/DC měnič pro napájení z externí linky 6-28 VDC (s měřením vstupního napětí)                                                               |
| [**CHESTER-X5**](chester-x5.md)   | Dvoukanálové izolované analogové vstupy pro měření napětí +/- 50 V                                                                                               |
| [**CHESTER-X6**](chester-x6.md)   | Rozhraní pro náš vlastní protokol S-Wire určený pro periferie s nízkou spotřebou                                                                                |
| [**CHESTER-X7**](chester-x7.md)   | Jednokanálový převodník s diferenciálním vstupem a softwarově řízeným zvyšujícím měničem 5 V pro proudové sondy a další průmyslové senzory                                |
| [**CHESTER-X8**](chester-x8.md)   | Ultrapřesný akcelerometr                                                                                                                                       |
| [**CHESTER-X9**](chester-x9.md)   | Čtyřkanálový výstupní modul s chytrým chráněným spínačem pro ovládání relé a solenoidů                                                                          |
| [**CHESTER-X10**](chester-x10.md) | DC/DC měnič + nabíječka Li-Po pro napájení z externí linky 6–28 VDC (s měřením vstupního napětí)                                               |
| [**CHESTER-X12**](chester-x12.md) | Sériové rozhraní RS-232 s vyhrazeným napájecím vstupem 6-28 VDC pro průmyslová sériová zařízení a starší techniku                                  |
| [**CHESTER-X13**](chester-x13.md) | Rozhraní sběrnice CAN s podporou CAN FD a vestavěným snižujícím měničem (až 28 V)                                                                             |
| [**CHESTER-X14**](chester-x14.md) | Připojení Ethernet 10/100 s vestavěným snižujícím měničem (až 28 V)                                                                                     |
| [**CHESTER-X16**](chester-x16.md) | Rozhraní 1-Wire v roli slave: CHESTER jako zařízení na sběrnici 1-Wire hostu, s vestavěným snižujícím měničem (až 28 V)                                 |
| [**CHESTER-X17**](chester-x17.md) | Spínané výstupy 5 V a 12 V pro externí senzory s vestavěným snižujícím měničem (až 28 V)                                                                |
| [**CHESTER-K1**](chester-k1.md)   | Čtyřkanálový převodník s diferenciálním vstupem a softwarově řízeným zvyšujícím měničem 5 V pro proudové sondy a další průmyslové senzory                                |

## Slot A a slot B ve firmwaru {#slot-a-and-slot-b-in-firmware}

V CHESTER SDK označuje přípona `_a` nebo `_b` **slot** modulu na zadní straně, ne variantu modulu: `ctr_x0_b` je CHESTER-X0 (X0A nebo X0B) ve slotu B. Slot určuje, které čtyři signály GPIO ovladač použije, a u modulů na sběrnici I²C také adresu, kterou nastavuje pájecí můstek ADR na modulu (viz [**adresní prostor I²C**](../hardware-description/i2c-address-space.md)).

- Modul zapnete jeho shieldem (`ctr_x0_b`) nebo featurou [**Project Generatoru**](../firmware-sdk/how-to-project-generator.md) (`hardware-chester-x0-b`).
- V kódu použijte node label slotu: `DEVICE_DT_GET(DT_NODELABEL(ctr_x0_b))`.
- Adresu I²C modulu ověříte skenem sběrnice příkazem [**`i2c scan`**](../firmware-sdk/how-to-i2c-bus.md).

## Moduly do krytu {#cover-modules}

| Název modulu                      | Popis modulu                                                                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CHESTER-A1                        | AC/DC měnič pro napájení 110/230 V                                                                                                          |
| CHESTER-A1A                       | AC/DC měnič pro napájení 110/230 V se dvěma výkonovými relé 230 V/16A                                                                                           |
| CHESTER-G1                        | Osmikanálový galvanicky oddělený vstupní modul s izolovaným DC/DC napájením                                                                                       |
| CHESTER-S1                        | Modul pro monitorování prostředí se senzory teploty, vlhkosti, oxidu uhličitého (CO2), osvětlenosti, atmosférického tlaku, hluku a pohybu (PIR)            |
| [**CHESTER-Z1**](chester-z1.md)   | Modul záložního napájení z baterie Li-Ion s DC/DC měničem a nabíječkou, vstup z linky 6-26 VDC nebo 12 V solárního panelu                                                               |
| [**CHESTER-Z1-F**](chester-z1.md) | Modul záložního napájení z baterie Li-Ion s DC/DC měničem a nabíječkou, vstup z linky 6-26 VDC nebo 12 V solárního panelu + až 4 RGB podsvícená tlačítka s akustickou zpětnou vazbou |

## Nosné desky {#carrier-boards}

:::info

Tyto nosné desky vyžadují větší krabičku.

:::

| Název modulu                    | Popis modulu                                                                                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CHESTER-B1                      | Držáky pro až 6 baterií velikosti D nebo 8 baterií velikosti C + LED mimo základní desku                                                                                     |
| CHESTER-B1-W                    | Držáky pro až 6 baterií velikosti D nebo 8 baterií velikosti C + LED mimo základní desku + bezdrátový M-Bus (wM-Bus)                                                           |
| [**CHESTER-C1**](chester-c1.md) | Deska rozhraní s DC/DC měničem, 2 výkonovými relé, svorkami 1-Wire, 4 digitálními/analogovými vstupy a rozhraním RS-485 + držák pro 4 baterie velikosti C          |
| [**CHESTER-C4**](../hardware-description/chester-u1-module.md#chester-c4-carrier-board) | Nosná deska pro modul CHESTER-U1 se sloty pro dva zadní rozšiřující moduly a několika variantami bateriového nebo externího napájení |
| [**CHESTER-C5**](chester-c5.md) | Zakázková nosná deska pro modul CHESTER-U1 s až 16 kanály 1-Wire, záložním napájením z baterie Li-Ion, DC/DC měničem a nabíječkou, vstupem z linky 6-28 VDC nebo 12 V solárního panelu a podporou QWIIC OLED |

:::caution

Pokud jste pro svůj projekt nenašli vhodný modul, kontaktujte HARDWARIO. Plán vývoje hardwarových rozšíření se řídí konkrétními potřebami projektů.

:::
