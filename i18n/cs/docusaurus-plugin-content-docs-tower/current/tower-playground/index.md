---
slug: /tower-playground
title: TOWER Playground
description: TOWER Playground je aplikace pro počítač a rádiovou síť TOWER. Nahraje firmware, spáruje uzly, ukáže jejich hodnoty a spouští pravidla i flow v Node-RED.
---

# TOWER Playground {#tower-playground}

TOWER Playground je aplikace pro počítač, která se stará o bezdrátovou síť z modulů TOWER. Nahraje do desek firmware, spáruje je přes rádio, ukazuje a ukládá, co měří, a nechá je spolupracovat. Všechno běží na vašem počítači; nepotřebujete účet ani cloud.

Aplikace běží na Windows, macOS a Linuxu, v češtině, slovenštině, angličtině, němčině a polštině. Příručku má v sobě: na kterékoli stránce stiskněte <kbd>F1</kbd>.

<img className="app-screenshot" src="/img/tower-playground/cs/dashboard.webp" alt="Přehled v aplikaci TOWER Playground s kartami pěti uzlů, jejich hodnotami a malými grafy" width="1200" height="908" />

## Co budete potřebovat {#what-you-need}

| Co | K čemu |
|---|---|
| [**Radio Dongle**](../hardware-modules/about-radio-dongle.md) | **Brána**. Zůstává v portu USB počítače a slyší všechny uzly. |
| [**Core Module**](../hardware-modules/about-core-module.md) | **Uzel**: teploměr, tlačítko, detektor pohybu nebo spínač, podle firmwaru a podle modulů, které na něm jsou. |
| Kabel micro-USB | Přenese firmware do modulu Core Module. Musí to být datový kabel, mnohé jen nabíjejí. |
| Počítač | Windows 10 nebo 11, macOS 11 nebo novější, případně Linux. |

Jedna brána obslouží až 16 uzlů. Chcete-li se jen rozhlédnout a žádný hardware nemáte, zvolte na stránce Přehled **Zkusit ukázku**: aplikace předvede malou domácnost ze simulovaných uzlů.

## Co aplikace umí {#what-it-does}

- nahraje firmware brány i uzlů, který je její součástí;
- páruje uzly po kabelu nebo bezdrátově, každý s vlastním šifrovacím klíčem;
- ukazuje aktuální hodnoty a jejich historii ukládá ve vašem počítači, s grafy a exportem do CSV;
- spíná relé, ovládá LED pásek a nastavuje termostat;
- spouští pravidla, například „rozsviť, když se někdo pohne“, bez programování;
- obsahuje Node-RED na všechno, na co pravidlo nestačí;
- předává všechny hodnoty dalším programům přes MQTT, připojí Home Assistant a s vaším svolením pustí k síti AI asistenta.

## Kde začít {#where-to-start}

| Situace | Stránka |
|---|---|
| Chcete co nejrychleji vidět první hodnoty | [**Rychlý start**](quick-start.md) |
| Chcete aplikaci stáhnout a nainstalovat | [**Instalace**](installation.md) |
| Chcete vybrat, nahrát nebo aktualizovat firmware | [**Zařízení a firmware**](devices.md) |
| Chcete přidat uzel, nastavit ho nebo odebrat | [**Uzly a párování**](nodes.md) |
| Chcete číst hodnoty, porovnat uzly nebo exportovat data | [**Přehled a historie**](dashboard.md) |
| Chcete, aby se něco dělo samo | [**Pravidla**](rules.md) |
| Chcete vlastní logiku v Node-RED | [**Flows**](flows.md) |
| Chcete připojit Home Assistant, skript nebo AI asistenta | [**Propojení s dalšími programy**](connect.md) |
| Chcete vidět zprávy MQTT nebo záznam z desky | [**Zprávy a konzole**](messages-console.md) |
| Chcete změnit jazyk, bránu nebo broker | [**Nastavení**](settings.md) |
| Chcete vědět, jak jsou chráněné rádio a vaše data | [**Zabezpečení**](security.md) |
| Máte sadu, která pracovala s aplikací HARDWARIO Playground | [**Přechod z HARDWARIO Playground**](migration.md) |
| Něco nefunguje | [**Řešení problémů**](troubleshooting.md) |

## TOWER Playground, nebo TOWER Bridge? {#tower-playground-or-tower-bridge}

Obě aplikace ukazují hodnoty z modulů TOWER. Každá používá jiný hardware:

| | TOWER Playground | TOWER Bridge |
|---|---|---|
| K počítači je připojený | Radio Dongle | Bridge Module |
| Moduly jsou | kdekoli v dosahu rádia, na baterie | na modulu Bridge Module, na kabelu USB |
| Firmware | nahrajete z aplikace | žádný |

[**TOWER Bridge**](../tower-bridge/index.md) má v této dokumentaci vlastní část.

## Zdrojový kód a vydání {#source-code-and-releases}

TOWER Playground je open source s licencí MIT.

- [**Vydání**](https://github.com/hardwario/tower/releases/latest): soubory ke stažení a seznam změn.
- [**Repozitář**](https://github.com/hardwario/tower): zdrojový kód aplikace, firmwaru a programu `tower` pro příkazovou řádku.
