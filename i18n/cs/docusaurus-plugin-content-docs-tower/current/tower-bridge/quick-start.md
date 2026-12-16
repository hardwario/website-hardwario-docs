---
slug: quick-start
title: Rychlý start
title_meta: "Rychlý start (TOWER Bridge)"
description: Nejkratší cesta od modulu Bridge Module z krabice k prvním hodnotám na nástěnce aplikace TOWER Bridge na Windows, macOS nebo Linuxu.
---

# Rychlý start {#quick-start}

Tato stránka vás provede od modulu Bridge Module a modulu nebo tagu k prvním hodnotám na nástěnce. Každý krok odkazuje na stránku s podrobnostmi.

## 1. Zkontrolujte, co potřebujete {#1-check-what-you-need}

Potřebujete Bridge Module, modul nebo tag, který aplikace TOWER Bridge podporuje, kabel micro-USB a počítač s Windows, macOS nebo Linuxem. Jestli váš modul nebo tag přes Bridge Module funguje, ukazuje stránka [**Podporované moduly a tagy**](supported-modules.md).

Podrobnosti: [**Co budete potřebovat**](index.md#what-you-need).

## 2. Osaďte moduly a tagy na Bridge Module {#2-put-the-modules-and-tags-on-the-bridge-module}

Climate Module nebo jiný modul osaďte do stohu na Bridge Module; je na kanálu 0. Tagy osaďte na Tag Module na pozice 1L až 3L, které jsou na kanálu 1. Dva čipy se stejnou adresou nesmějí být na jednom kanálu.

Podrobnosti: [**Zapojení a kanály I²C**](wiring.md).

## 3. Stáhněte a spusťte aplikaci {#3-download-and-start-the-app}

Stáhněte soubor pro svůj systém z [**nejnovějšího vydání**](https://github.com/hardwario/tower-bridge/releases/latest). Na Windows spusťte soubor `.exe`. Na macOS přetáhněte aplikaci do složky Aplikace. Na Linuxu nastavte souboru AppImage právo ke spuštění a nainstalujte pravidlo udev.

Podrobnosti: [**Instalace**](installation.md#install-and-start).

## 4. Připojte Bridge Module {#4-connect-the-bridge-module}

Připojte Bridge Module k počítači kabelem USB. Aplikace ho i jeho moduly najde během několika sekund. Pokud má Bridge Module otevřený jiný program, například HARDWARIO Playground, zavřete ho.

Podrobnosti: [**Připojení modulu Bridge Module**](installation.md#connect-the-bridge-module).

## 5. Čtěte hodnoty na nástěnce {#5-read-the-values-on-the-dashboard}

Nástěnka ukazuje pro každou měřenou veličinu panel s poslední hodnotou a grafem. Karta **TOWER Bridge Module** dole vypisuje moduly nalezené na každém kanálu. Ve výchozím nastavení aplikace měří každých 20 s.

Podrobnosti: [**Nástěnka**](dashboard.md).

Pokud se hodnoty neobjeví, podívejte se do [**Řešení problémů**](troubleshooting.md). Upozornění, export, MQTT a další funkce najdete v tabulce [**Kde začít**](index.md#where-to-start).
