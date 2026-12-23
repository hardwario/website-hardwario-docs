---
slug: power
title: Napájení
description: Jak se zařízení GLIDER napájí a jak nastavení režimu napájení volí mezi trvalým spojením a spícím zařízením.
---

# Napájení {#power}

Tato stránka vysvětluje, jak se zařízení GLIDER napájí a jak nastavení **Power mode** určuje, jestli zařízení zůstává připojené, nebo mezi probuzeními spí.

## Napájecí zdroj {#power-supply}

Deska GLIDER-M se napájí napětím 9–36 V DC a má ochranu proti přepěťovým špičkám a přepólování. Přídavné moduly GLIDER-B a GLIDER-Z přidávají napájení z baterie nebo záložní článek a modul GLIDER-A zálohu superkapacitorem, viz [**Popis hardwaru**](hardware-description.md#add-on-modules).

## Režimy napájení {#power-modes}

Nastavení **Power mode** v GLIDER Cloud (stránka **Nastavení**, záložka **Nastavení**) má tři hodnoty:

| Hodnota | Co zařízení dělá |
|---|---|
| **Automaticky** (výchozí) | Řídí se zdrojem napájení. Deska GLIDER-M bez bateriového modulu používá režim **Nízká latence**. |
| **Nízká latence** | Drží spojení otevřené, takže se příkazy a nastavení projeví hned. |
| **Úsporný režim** | Spí a probouzí se každý **Wake interval (s)**. Alarm ho probudí okamžitě. |

Změna režimu napájení se projeví, jakmile zařízení nastavení přijme. Jak se oba režimy chovají v síti a jaké mají intervaly, popisuje stránka [**Konektivita**](connectivity.md#power-modes-on-the-network).
