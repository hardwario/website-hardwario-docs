---
title: Uživatelské rozhraní
description: "Místní ovládání zařízení FIBER: podsvícený displej 128 × 64 s pěti stránkami a nabídkou, tři tlačítka, stavová LED u každého portu 1-Wire a bzučák."
---

# Uživatelské rozhraní {#user-interface}

Zařízení **FIBER** nabízí několik místních rozhraní navržených pro přehlednost a rychlou
diagnostiku:

### LCD displej {#lcd-display}

* Podsvícený grafický displej, 128 × 64 pixelů, s bílým podsvícením, které se ztlumí minutu po
  posledním stisku
* Pět stránek: název, adresa a čas zařízení FIBER; jeho součásti; napájení; teploměry; rádio
* Zprávy od vašich programů přes stránky

### Tlačítka {#buttons}

* Nahoru, enter a dolů: stránky a nabídka (spárování uzlu, informace o zařízení, restart)
* Každý stisk je zároveň událost MQTT, kterou mohou použít vaše programy

### Stavové LED {#status-leds}

* Jedna LED u každého portu 1-Wire a LED napájení
* Vizuální zpětná vazba o napájení portu a jeho sondách

### Akustický bzučák {#acoustic-buzzer}

* Cvaknutí při každém stisku a alarmy, které spouštějí vaše programy

Podrobnosti popisuje stránka [Přední panel](/fiber/front-panel/).
