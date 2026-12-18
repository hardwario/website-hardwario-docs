---
slug: /hardware
title: Popis hardwaru
description: "Popis hardwaru TAPPER: Raspberry Pi Zero 2 W, modul NFC PN532, krabička a zapojení."
title_meta: "Popis hardwaru (TAPPER)"
---

import Image from '@theme/IdealImage';

# Popis hardwaru TAPPER {#tapper-hardware-description}

Tento článek popisuje hardwarovou konfiguraci zařízení TAPPER.

## Základní parametry {#basic-parameters}

| **Elektrické vlastnosti**            |                           |
| :----------------------------------- | ------------------------: |
| Minimální napájecí napětí            |                      10 V |
| Maximální napájecí napětí            |                      30 V |
| Typická spotřeba                     |                     1,4 W |
| Maximální spotřeba                   |                     2,5 W |
| **Vstupy**                           |                           |
| Jmenovitý průřez vodiče svorkovnice  |        1,5 mm<sup>2</sup> |
| Napájecí konektor DC jack            |               1.35x3.5 mm |
| **Výstupy**                          |                           |
| RGB LED                              | 355 mcd, 710 mcd, 140 mcd |
| Bzučák                               |          80 dBA / 2,7 kHz |
| **Fyzické vlastnosti**               |                           |
| Rozměry krabičky                     |            155x84x21.3 mm |
| Materiál krabičky                    |        ASA+PC (UL 94 V-0) |
| Krytí krabičky                       |                      IP40 |
| Barva krabičky                       |    dopravní bílá RAL 9016 |
| Provozní teplota                     |          -20 °C až +60 °C |

## Schéma zapojení {#schematic-diagram}

- [Schéma R1.1 (PDF)](pathname:///tapper/media/hio-tapper-r1.1-schematic.pdf)

### Napájení {#power}

![Schéma napájení TAPPER R1.1: vstup 10–30 V přes svorkovnici nebo DC jack, snižující převodník L6981CDR s výstupem 5 V](../../../../tapper/images/hio-tapper-r1.1-schematic-1.webp)

### Raspberry Pi + breakout deska PN532 {#raspberry-pi--pn532-breakout-board}

![Schéma TAPPER R1.1: propojení GPIO Raspberry Pi Zero 2 W s breakout deskou PN532 přes SPI](../../../../tapper/images/hio-tapper-r1.1-schematic-2.webp)

### Periferie {#peripherals}

![Schéma periferií TAPPER R1.1: RGB LED a bzučák spínané tranzistory a vstup spínače tamper](../../../../tapper/images/hio-tapper-r1.1-schematic-3.webp)
