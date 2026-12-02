---
slug: modbus-registers
title: Registry Modbus
description: "Registry Modbus TCP zařízení GAUGER: dvanáct registrů typu holding (45301–45312, FC03) s počty aktivací a deaktivací a se stavem každého ze čtyř vstupů."
---

# Registry Modbus {#modbus-registers}

Napočítané hodnoty lze ze zařízení vyčíst přes Modbus TCP. K dispozici je celkem dvanáct registrů typu holding. Na každý kanál připadají dva čítače: jeden počítá aktivace, druhý deaktivace. Třetí registr každého kanálu obsahuje aktuální stav vstupu: 0 = neaktivní, 1 = aktivní.

| Adresa  | Čtecí funkce     | Popis                                    |
| :------ | :--------------- | :--------------------------------------- |
| 45301   | FC03             | Počet aktivací 1. vstupu                 |
| 45302   | FC03             | Počet aktivací 2. vstupu                 |
| 45303   | FC03             | Počet aktivací 3. vstupu                 |
| 45304   | FC03             | Počet aktivací 4. vstupu                 |
| 45305   | FC03             | Počet deaktivací 1. vstupu               |
| 45306   | FC03             | Počet deaktivací 2. vstupu               |
| 45307   | FC03             | Počet deaktivací 3. vstupu               |
| 45308   | FC03             | Počet deaktivací 4. vstupu               |
| 45309   | FC03             | Stav 1. vstupu                           |
| 45310   | FC03             | Stav 2. vstupu                           |
| 45311   | FC03             | Stav 3. vstupu                           |
| 45312   | FC03             | Stav 4. vstupu                           |

## Rozsah a přetečení čítačů {#counter-range-and-overflow}

Každý čítač je jeden 16bitový registr typu holding (0 až 65535). Po hodnotě 65535 nastaví další aktivace (nebo deaktivace) registr na 1; hodnota 0 se objeví jen po [vynulování čítačů](http-api.md#post-apiv1counter_reset).

Registry čtěte tak často, aby žádný čítač mezi dvěma čteními neprošel celým cyklem, a přírůstek počítejte z předchozího čtení:

- pokud je nová hodnota stejná nebo vyšší než předchozí: `nová - předchozí`
- pokud je nižší (čítač přetekl): `nová - předchozí + 65535`

HTTP API vrací tytéž 16bitové hodnoty jako `active_count` a `inactive_count` v [`GET /api/v1/meta`](http-api.md#get-apiv1meta).
