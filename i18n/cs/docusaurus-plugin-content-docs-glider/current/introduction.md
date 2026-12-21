---
slug: /
title: GLIDER
sidebar_label: Úvod
description: "HARDWARIO GLIDER je průmyslová IoT řídicí jednotka s izolovanými vstupy, RS-485 a 1-Wire, která posílá data přes LTE-M do GLIDER Cloud."
---
import ProductSpin from '@site/src/components/ProductSpin';

# GLIDER {#glider}

**HARDWARIO GLIDER** je průmyslová IoT řídicí jednotka pro monitorování a řízení postavená na čipu Nordic **nRF9151**. Čte senzory, vstupy a měřidla, s modulem GLIDER-A spíná výstupy a data posílá přes **LTE-M** do **GLIDER Cloud**. Montuje se na DIN lištu nebo do krabičky s krytím IP67.

:::tip
### Chcete zařízení GLIDER zprovoznit? Přečtěte si [**Rychlého průvodce**](first-steps.md) {#to-get-your-glider-running-read-the-quick-start-guide}
:::

<ProductSpin product="glider" variants={[{id: "din", label: "GLIDER-M"}]} width={446} ratio={1199 / 720} caption="Na ukázce: základní deska GLIDER-M v držáku na DIN lištu" />

## Základní deska a přídavné moduly {#mainboard-and-add-on-modules}

GLIDER-M je základní deska a funguje i samostatně. Přídavné moduly se zapojují do jejího rozšiřujícího konektoru a přidávají výstupy, napájení z baterie nebo rozhraní k jiné platformě HARDWARIO.

| Část | Co přidává |
|---|---|
| **GLIDER-M** | Základní deska: 2 izolované digitální vstupy, izolovaná sběrnice RS-485, 1-Wire pro teploměry, izolovaný port USB-C, napájení 9–36 V DC, konektor pro přídavné moduly |
| **GLIDER-A** | 2 relé s ručním ovládáním, izolovaný vstup 0–10 V, izolovaný vstup 4–20 mA, záloha superkapacitorem, díky které zařízení při výpadku napájení odešle poslední zprávu |
| **GLIDER-B** | Primární lithiový článek velikosti C nebo D, měření stavu baterie |
| **GLIDER-Z** | Záložní článek Li-ion 18650 s nabíječkou a měřením stavu, volitelně 8 izolovaných vstupů |
| **GLIDER-T** | Rozhraní k platformě HARDWARIO TOWER |
| **GLIDER-X** | Rozhraní k platformě HARDWARIO CHESTER, lze do něj zapojit moduly CHESTER-X |

## Konektivita {#connectivity}

Zařízení GLIDER komunikuje s GLIDER Cloud přímo přes LTE-M, bez brány. Zprávy se přenášejí protokolem CoAP zabezpečeným DTLS. Každé zařízení má vlastní klíč a jeho identitou je IMEI.

Zařízení pracuje v jednom ze dvou režimů napájení:

- **Nízká latence:** spojení zůstává otevřené a příkazy z cloudu se provedou hned.
- **Úsporný režim:** zařízení spí a probouzí se v nastaveném intervalu, což se hodí pro provoz na baterii.

Firmware si zařízení aktualizuje bezdrátově.

## Aplikace {#applications}

- **GLIDER Cloud:** webová aplikace (PWA) pro přehled zařízení, nastavení, ovládání výstupů, alarmy a uživatele. Nabízí REST API a webhooky a posílá oznámení v aplikaci, přes Web Push a e-mailem.
- **glider-cli:** nástroj pro příkazový řádek a MCP server nad API GLIDER Cloud.

## Typické využití {#typical-use-cases}

- Kotelny, výměníkové a čerpací stanice
- Chladírny a sklady
- Rozvaděče
- Odečty měřidel přes impulzní vstupy
- Hlídání poruchových kontaktů
- Hlídání teplot

Zařízení GLIDER je určené integrátorům a správcům budov a technologií tam, kde by bylo PLC předimenzované a kde není místní síť.

## Klíčové vlastnosti {#key-features}

| Vlastnost | Popis |
|---|---|
| **Mobilní připojení** | LTE-M na čipu Nordic nRF9151, přímo do GLIDER Cloud bez brány. |
| **Izolovaná rozhraní** | Digitální vstupy, sběrnice RS-485 a servisní port USB-C jsou galvanicky oddělené. |
| **Přídavné moduly** | Relé, analogové vstupy, napájení z baterie a rozhraní k platformám TOWER a CHESTER. |
| **Logika v zařízení** | Prahy s hysterezí a alarmy se vyhodnocují přímo v zařízení. S modulem GLIDER-A spínají jeho výstupy pravidla (událost → výstup) a kalendář. |
| **Fronta zpráv** | Při výpadku spojení čekají zprávy ve frontě. |
| **Správa na dálku** | Nastavení z GLIDER Cloud a bezdrátová aktualizace firmwaru. |
