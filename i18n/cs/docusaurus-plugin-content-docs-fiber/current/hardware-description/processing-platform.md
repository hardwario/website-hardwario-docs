---
title: Výpočetní platforma
description: "FIBER stojí na modulu Raspberry Pi Compute Module 4: čtyřjádrový Cortex-A72 na 1,8 GHz, 1–8 GB RAM, 8–32 GB eMMC a systém Raspberry Pi OS."
---

# Výpočetní platforma {#processing-platform}

Zařízení **FIBER** je postavené na modulu **Raspberry Pi Compute Module 4 (CM4)**, počítači
s architekturou ARM, za kterým stojí celý ekosystém Raspberry Pi a Debianu. Běží na něm
**Raspberry Pi OS Lite (64bitový)** s [platformou FIBER](/fiber/components/).

* Čtyřjádrový Cortex-A72 (ARMv8, 64bitový) na 1,8 GHz
* Varianty paměti: 1, 2, 4 nebo 8 GB RAM a 8, 16 nebo 32 GB úložiště eMMC
* Wi-Fi a Bluetooth přímo na modulu
* Varianty pro průmyslový teplotní rozsah
* Kompatibilita s balíčky Linuxu z upstreamu a se standardními vývojovými postupy

Dva mikrokontroléry na desce přebírají práci, která vyžaduje přesné časování, každý na vlastní
sériové lince modulu CM4, který jim také zapisuje firmware:

* **South bridge** (STM32C031): stavové LED, napájení portů 1-Wire a vstupní napětí a napětí
  baterie.
* **North bridge** (STM32WL55): rádio 868/915 MHz. Má vlastní regulátor, takže rádio běží dál, i když
  se CM4 restartuje.

Agent FIBER nese firmware obou mikrokontrolérů a zapíše ho do nich, když se ten jejich liší, i po
zápisu přerušeném výpadkem napájení.

Deska má také **hodiny reálného času** (PCF85063A se záložním článkem CR2032) a **akcelerometr**
(LIS2DH12) pro zjištění náklonu.
