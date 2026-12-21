---
slug: hardware-description
title: Popis hardwaru
description: Co je na základní desce GLIDER-M, jaká rozhraní nabízí a které přídavné moduly se do ní zapojují.
---

# Popis hardwaru {#hardware-description}

Tato stránka popisuje hardware základní desky GLIDER-M a jejích přídavných modulů. Co s ním dělá firmware, najdete na ostatních stránkách této sekce.

## Systém {#system}

| Část | Popis |
|---|---|
| **Mikrokontrolér a modem** | Nordic nRF9151: Arm Cortex-M33 s TrustZone a taktem 64 MHz, 1 MB flash, 256 KB RAM a integrovaný mobilní modem v jednom pouzdře |
| **Externí paměť** | 8 MB NOR flash |
| **Senzory na desce** | Tříosý akcelerometr a digitální teploměr |
| **Uživatelské rozhraní** | Tříbarevná stavová LED (červená, žlutá, zelená) a tlačítko. Červenou barvu a tlačítko firmware zatím nepoužívá |
| **Programování** | Konektor SWD pro programování ve výrobě a ladění |

## Rozhraní {#interfaces}

| Rozhraní | Popis |
|---|---|
| **Digitální vstupy** | 2 galvanicky oddělené vstupy pro signály NPN nebo PNP |
| **RS-485** | Galvanicky oddělená |
| **1-Wire** | Integrovaný řadič sběrnice pro teploměry DS18B20, více teploměrů na jedné sběrnici |
| **USB-C** | Galvanicky oddělený servisní port |
| **Připojení vodičů** | Odnímatelné šroubové svorkovnice, takže jednotku lze vyměnit bez přepojování |

Digitální vstupy, izolátor RS-485 a převodník USB jsou napájené, jen když se používají.

## Mobilní připojení {#cellular-connectivity}

| Část | Popis |
|---|---|
| **Modem** | Integrovaný v čipu nRF9151 |
| **Anténa** | Externí, na konektoru SMA |
| **SIM** | Držák nano-SIM |

Jak zařízení modem používá, popisuje stránka [**Konektivita**](connectivity.md).

## Napájecí vstup {#power-input}

Deska GLIDER-M se napájí napětím 9–36 V DC. Vstup je chráněný proti přepěťovým špičkám a přepólování. Více na stránce [**Napájení**](power.md).

## Rozšiřující konektor {#extension-connector}

Přídavné moduly se zapojují do konektoru 2 × 14 pinů s roztečí 2,54 mm na spodní straně základní desky. Jsou na něj vyvedeny:

- 8 univerzálních linek GP0–GP7
- I²C, UART a 1-Wire
- linka přerušení
- napájecí větve VSYS, 3,8 V a 3,3 V

## Přídavné moduly {#add-on-modules}

| Modul | Co přidává |
|---|---|
| **GLIDER-A** | 2 relé s ručním ovládáním, izolovaný vstup 0–10 V, izolovaný vstup 4–20 mA, záloha superkapacitorem, díky které zařízení při výpadku napájení odešle poslední zprávu |
| **GLIDER-B** | Primární lithiový článek velikosti C nebo D, měření stavu baterie |
| **GLIDER-Z** | Záložní článek Li-ion 18650 s nabíječkou a měřením stavu, volitelně 8 izolovaných vstupů |
| **GLIDER-T** | Rozhraní k platformě HARDWARIO TOWER |
| **GLIDER-X** | Rozhraní k platformě HARDWARIO CHESTER, lze do něj zapojit moduly CHESTER-X |

## Montáž {#mounting}

Deska GLIDER-M se montuje do krabičky na DIN lištu pro rozvaděče a rozvodnice nebo do krabičky s krytím IP67 pro venkovní použití.
