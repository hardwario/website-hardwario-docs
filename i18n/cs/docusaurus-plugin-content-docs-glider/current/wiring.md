---
slug: wiring
title: Zapojení
description: "Co připojit k základní desce GLIDER-M: napájení, digitální vstupy, teploměry na sběrnici 1-Wire a anténu LTE."
title_meta: "Zapojení (GLIDER)"
---

# Zapojení {#wiring}

Tato stránka popisuje, co se k základní desce GLIDER-M připojuje a k čemu jednotlivá připojení slouží.

## Než začnete zapojovat {#before-you-connect}

- Než cokoli zapojíte, odpojte napájení.
- Šroubové svorkovnice jsou odnímatelné. Vytáhnete je i se zapojenými vodiči a jednotku vyměníte, aniž byste cokoli přepojovali.

## Napájení {#power}

Deska GLIDER-M se napájí napětím 9–36 V DC. Napájecí vstup je chráněný proti přepěťovým špičkám a přepólování.

## Digitální vstupy {#digital-inputs}

Deska GLIDER-M má 2 galvanicky oddělené digitální vstupy pro signály NPN nebo PNP. Vstup hlásí své změny jako události a umí také čítat impulzy, například z vodoměru nebo elektroměru. Chování vstupů nastavíte v [konfiguraci](configuration.md#digital-inputs).

## Teploměry {#thermometers}

Teploměry DS18B20 se připojují na sběrnici 1-Wire. Na jedné sběrnici může být více teploměrů.

## Anténa a SIM {#antenna-and-sim}

Anténu LTE připojte ke konektoru SMA. SIM je osazená z výroby, takže žádnou nevkládáte.

## Další konektory {#other-connectors}

- **USB-C:** galvanicky oddělený servisní port. Pro běžný provoz ho nepotřebujete.
- **RS-485:** galvanicky oddělenou sběrnici RS-485 firmware zatím nepoužívá.
- **Rozšiřující konektor:** sem se zapojují přídavné moduly. Viz [tabulku modulů](introduction.md#mainboard-and-add-on-modules).
