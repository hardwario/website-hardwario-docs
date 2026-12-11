---
slug: supported-modules
title: Podporované moduly a tagy
description: Přehled modulů a tagů TOWER, které aplikace TOWER Bridge přes Bridge Module čte nebo ovládá, a důvody, proč ostatní potřebují Core Module.
---

# Podporované moduly a tagy {#supported-modules-and-tags}

Tato stránka uvádí moduly a tagy TOWER, se kterými aplikace TOWER Bridge přes Bridge Module pracuje, a ty, které použít nemůže.

## Co funguje {#what-works}

Tyto moduly a tagy aplikace najde sama na obou kanálech modulu Bridge Module. Kam je zapojit, popisuje stránka [**Zapojení a kanály I²C**](wiring.md).

| Modul | Přes TOWER Bridge | Proč ne |
|---|---|---|
| [**Climate Module**](../hardware-modules/about-climate-module.md) (R1 a R2) | Teplota, vlhkost, osvětlení, tlak a z tlaku vypočtená nadmořská výška. | |
| [**Humidity Tag**](../hardware-modules/about-humidity-tag.md) (R1 až R4) | Teplota a vlhkost. Revizi aplikace pozná podle čipu. | |
| [**Temperature Tag**](../hardware-modules/about-temperature-tag.md) | Teplota. | |
| [**Lux Meter Tag**](../hardware-modules/about-lux-meter-tag.md) | Osvětlení. | |
| [**Barometer Tag**](../hardware-modules/about-barometer-tag.md) | Tlak a nadmořská výška. | |
| [**CO2 Module**](../hardware-modules/about-co2-module.md) | Koncentrace CO<sub>2</sub>, s připojeným barometrem korigovaná na tlak vzduchu. | |
| [**VOC-LP Tag**](../hardware-modules/about-voc-lp-tag.md) | VOC (těkavé organické látky), každých 30 sekund. | |
| **VOC Tag** | VOC každou sekundu a eCO<sub>2</sub> (odhad CO<sub>2</sub> z VOC, ne měření CO<sub>2</sub>). | |
| [**Relay Module**](../hardware-modules/about-relay-module.md) | Spíná relé a vysílá časovaný impulz. | |
| [**GPS Module**](../hardware-modules/about-gps-module.md) | Poloha, nadmořská výška, přesnost a počet satelitů. | |
| **NFC Tag** | Čte a zapisuje webovou adresu. | |
| [**LCD Module**](../hardware-modules/about-lcd-module.md) | Barevná LED, obě tlačítka a senzor osvětlení. | Displej je připojený přes SPI, které Bridge Module nevede. |
| [**Sensor Module**](../hardware-modules/about-sensor-module.md) (R1.1) | Napájení na svorce VDD, vstup C a pull-up rezistory svorek A a B. | Svorky A a B vedou na piny P4 a P5, které Bridge Module nechává nezapojené, takže je nelze číst. |

## Co nefunguje {#what-does-not-work}

Aplikace TOWER Bridge s moduly komunikuje přes obě sběrnice I²C konektoru TOWER. Modul, který potřebuje jiný pin nebo sběrnici modulu Core Module, s ní nefunguje.

| Modul | Přes TOWER Bridge | Proč ne |
|---|---|---|
| [**Battery Module**](../hardware-modules/about-battery-module.md), [**Mini Battery Module**](../hardware-modules/about-mini-battery-module.md) | Ne | Baterie se měří analogovým vstupem modulu Core Module (pin P0), který Bridge Module nezapojuje. Bridge Module je napájený z USB. |
| [**Power Module**](../hardware-modules/about-power-module.md) | Ne | Relé a LED pásek se ovládají piny P0 a P1, které Bridge Module nezapojuje. |
| [**PIR Module**](../hardware-modules/about-pir-module.md) | Ne | Komunikuje přes piny P8 a P9, které Bridge Module nezapojuje. |
| [**Encoder Module**](../hardware-modules/about-encoder-module.md) | Ne | Enkodér používá piny P4 a P5 a jeho tlačítko linku BUTTON a Bridge Module nezapojuje ani jedno. |
| [**Button Module**](../hardware-modules/about-button-module.md) | Ne | Tlačítko používá linku BUTTON modulu Core Module, kterou Bridge Module nezapojuje. |
| [**LoRa Module**](../hardware-modules/about-lora-module.md) | Ne | Komunikuje přes UART, který aplikace TOWER Bridge nechává vypnutý. |
| [**1-Wire Slave Module**](../hardware-modules/about-one-wire-slave-module.md), [**Soil Sensor**](../hardware-modules/about-soil-sensor.md) | Ne | Připojují se po 1-Wire přes svorky A a B modulu Sensor Module, které Bridge Module číst neumí. |
| [**Core Module**](../hardware-modules/about-core-module.md) | Ne | Běží na něm vlastní firmware. Bridge Module zaujímá jeho místo ve stohu. |
| [**Radio Dongle**](../hardware-modules/about-radio-dongle.md) | Ne | Přijímá rádiové zprávy ze zařízení TOWER a pracuje s aplikací [**HARDWARIO Playground**](../desktop-programming/about-playground.md), ne s aplikací TOWER Bridge. |

Tag Module, Split Module a další moduly bez elektroniky signály jen předávají. Jak Tag Module rozděluje tagy mezi kanály, ukazuje stránka [**Zapojení a kanály I²C**](wiring.md).
