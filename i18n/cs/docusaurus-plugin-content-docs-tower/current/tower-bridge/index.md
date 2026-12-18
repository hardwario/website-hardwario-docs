---
slug: /tower-bridge
title: TOWER Bridge
description: Aplikace TOWER Bridge pro počítač čte moduly a tagy HARDWARIO TOWER přes modul Bridge Module po USB a nevyžaduje žádné programování.
---

# TOWER Bridge {#tower-bridge}

TOWER Bridge je aplikace pro počítač, která čte moduly a tagy TOWER přes modul [**Bridge Module**](../hardware-modules/about-bridge-module.md) po USB. Core Module se neprogramuje: stačí osadit moduly na Bridge Module, připojit ho k počítači a hodnoty se zobrazí.

Aplikace běží na Windows, macOS a Linuxu, a to v angličtině, češtině, slovenštině, němčině a polštině. Hodí se každému, kdo chce hodnoty z modulů TOWER sledovat a zaznamenávat na počítači, například se sadou postavenou kolem modulu Bridge Module.

<img className="app-screenshot" src="/img/tower-bridge/cs/dashboard.webp" alt="Nástěnka aplikace TOWER Bridge s ovládáním relé a grafy teploty a vlhkosti z modulu Climate Module a tagu Humidity Tag" width="1200" height="780" />

## Co budete potřebovat {#what-you-need}

| Co | K čemu |
|---|---|
| [**Bridge Module**](../hardware-modules/about-bridge-module.md) | Připojuje moduly a tagy k počítači přes USB. |
| [**Podporovaný modul nebo tag**](supported-modules.md) | Něco, čím se měří, například Climate Module nebo Humidity Tag. |
| Kabel micro-USB | Napájí Bridge Module a přenáší data. |
| Počítač | Windows 10 nebo 11, macOS 11 nebo novější, případně Linux. |

## Co aplikace umí {#what-it-does}

- zobrazuje aktuální hodnoty na nástěnce a kreslí grafy jejich historie;
- ukládá každou naměřenou hodnotu a historii exportuje do CSV nebo XLSX;
- upozorní, když hodnota opustí nastavený rozsah;
- spíná Relay Module, ukazuje na mapě polohu z modulu GPS Module a zapisuje adresu URL do tagu NFC Tag;
- sdílí hodnoty přes MQTT, REST API, metriky pro Prometheus a MCP (protokol, kterým hodnoty čtou AI asistenti);
- běží i bez okna jako `tower-bridge-cli`, v terminálu nebo jako služba na Raspberry Pi.

MQTT, REST API, metriky pro Prometheus a MCP jsou vypnuté, dokud je nezapnete.

## Kde začít {#where-to-start}

| Situace | Stránka |
|---|---|
| Chcete co nejrychleji vidět první hodnoty | [**Rychlý start**](quick-start.md) |
| Chcete aplikaci stáhnout a poprvé spustit | [**Instalace**](installation.md) |
| Chcete vědět, jestli aplikace funguje s vaším modulem nebo tagem | [**Podporované moduly a tagy**](supported-modules.md) |
| Chcete vědět, kam moduly a tagy zapojit a na kterém kanálu jsou | [**Zapojení a kanály I²C**](wiring.md) |
| Chcete číst hodnoty a grafy na nástěnce | [**Nástěnka**](dashboard.md) |
| Chcete přepnout relé, sledovat polohu z GPS nebo zapsat NFC Tag | [**Ovládání modulů**](module-controls.md) |
| Chcete se podívat do historie nebo ji exportovat do CSV či XLSX | [**Data a export**](data-export.md) |
| Chcete oznámení, když hodnota opustí rozsah | [**Upozornění**](alerts.md) |
| Chcete změnit jazyk, jednotky, kanály I²C nebo kontrolu aktualizací | [**Nastavení**](settings.md) |
| Chcete posílat hodnoty do Home Assistant, Node-RED nebo jiného klienta MQTT | [**MQTT**](mqtt.md) |
| Chcete číst hodnoty ze skriptu, z Promethea, AI asistentem nebo v telefonu | [**API a MCP**](api.md) |
| Chcete používat TOWER Bridge v terminálu nebo ze skriptů | [**Příkazová řádka**](command-line.md) |
| Chcete spustit `tower-bridge-cli` jako službu na Raspberry Pi a sledovat ji z jiného počítače | [**Raspberry Pi**](raspberry-pi.md) |
| Aplikace nenajde Bridge Module ani senzory nebo hodnoty nevypadají správně | [**Řešení problémů**](troubleshooting.md) |

## Zdrojový kód a vydání {#source-code-and-releases}

TOWER Bridge je open source s licencí MIT.

- [**Vydání**](https://github.com/hardwario/tower-bridge/releases/latest): soubory ke stažení a seznam změn.
- [**Repozitář**](https://github.com/hardwario/tower-bridge): zdrojový kód a reference příkazové řádky, MQTT a API.
