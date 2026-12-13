---
title: Rozhraní pro senzory
description: "Rozhraní pro senzory zařízení FIBER: osm nezávislých portů 1-Wire, každý se spínatelným napájením a stavovou LED, a rádio 868/915 MHz pro bezdrátové uzly."
---

# Rozhraní pro senzory {#sensor-interfaces}

### Vstupy 1-Wire {#1-wire-inputs}

* **Osm nezávislých portů 1-Wire** v konektorech RJ12, každý s vlastní sběrnicí (master DS2482-800
  na I2C)
* Pro teplotní sondy DS18B20 a podobné senzory 1-Wire, klidně i několik na jednom portu
* 3,3 V každého portu lze vypnout a zapnout, s proudovým omezením asi 0,1 A
* Stavová LED u každého portu, zelená, červená nebo jantarová
* Zapojení pinů: data na pinu 3, zem na pinu 4, spínané 3,3 V na pinu 5

Jak se měření dostanou na MQTT, na displej a do Node-RED, popisuje stránka
[Teploměry](/fiber/thermometers/).

### Rádio ISM 868/915 MHz {#868-mhz-ism-radio}

* Rádio sub-GHz STM32WL55 (LoRa a GFSK) s jedním konektorem pro anténu; pásmo se nastavuje
  softwarově
* Brána pro rádiové uzly **HARDWARIO TOWER**, viz [Uzly TOWER](/fiber/tower-nodes/)
* Senzorové uzly **HARDWARIO STICKER** v režimu LoRa P2P: podpora přijde v jednom z vydání platformy
  FIBER
* Vhodné pro distribuované měření v rámci budov nebo provozů

LoRaWAN používá samostatnou kartu koncentrátoru ve slotu mini-PCIe, nebo bránu ve vaší síti: viz
[LoRaWAN s ChirpStack](/fiber/lorawan/).

### Displej a místní ovládání {#display-and-local-interaction}

* **Podsvícený grafický LCD**, 128 × 64 pixelů
* Tři tlačítka: nahoru, enter a dolů
* Stránky pro FIBER, jeho součásti, napájení, teploměry a rádio, viz
  [Přední panel](/fiber/front-panel/)
