---
slug: one-wire-bus
title: "Sběrnice 1-Wire"
description: "1-Wire je sériová sběrnice pro poloduplexní komunikaci s více zařízeními po jednom datovém vodiči; v TOWER se zařízení zapojují třemi vodiči."
---
import Image from '@theme/IdealImage';

1-Wire je sériová sběrnice, po které řídicí zařízení (master) 1-Wire komunikuje s jedním nebo více podřízenými zařízeními (slave) 1-Wire. Komunikace je **poloduplexní a obousměrná** po jediném datovém vodiči a zemi. V TOWER zapojujte zařízení 1-Wire **třemi vodiči** (VDD, GND a DATA): parazitní napájení z datového vodiče není podporováno.

:::info

Každé zařízení na sběrnici má pro identifikaci jedinečné 64bitové číslo (ID).

:::

1-Wire je zvláštní tím, že pokud některé zařízení ztratí kontakt nebo se odpojí od sběrnice, přejde do výchozího stavu po resetu. Po opětovném připojení se zařízení probudí a ohlásí svou přítomnost.

## Sběrnice 1-Wire na platformě TOWER {#1-wire-bus-usage-in-tower}

Zařízení 1-Wire k platformě TOWER připojíte snadno: vyvinuli jsme modul [**Sensor Module**](../hardware-modules/about-sensor-module.md), ke kterému jednoduše připojíte například některé z těchto zařízení:

- [**Soil Sensor**](https://www.hardwario.store/cs/accessories/soil-sensor)
- [**Machine Probe**](https://www.hardwario.store/cs/accessories/machine-probe)
- [**Teplotní senzor DS18B20**](https://www.hardwario.store/cs/accessories/temperature-sensor-ds18b20-10m)

Jak připojit teploměry DS18B20 k modulu Sensor Module, popisuje [**Zapojení 1-Wire**](../hardware-modules/about-sensor-module.md#1-wire-wiring).

## Doporučení pro zapojení {#wiring-recommendations}

- Na dlouhé trasy řaďte zařízení za sebou na jedno vedení; hvězdu použijte jen pro krátké odbočky.
- Kabely kolem 5 m k čidlu fungují v praxi spolehlivě.
- Sensor Module R1.0 spolehlivě napájí jen dvě čidla, R1.1 se svorkou VDD mnohem víc.
- Pokud se některá zařízení na větší sběrnici nečtou, přidejte k některým čidlům kondenzátor 1 až 10 µF mezi VDD a GND, nechte čidla trvale napájená a řiďte se dokumentem [**Guidelines for Reliable Long Line 1-Wire Networks**](https://www.analog.com/en/technical-articles/guidelines-for-reliable-long-line-1wire-networks.html).
