---
slug: commands-and-scripts
title: Příkazy a skripty
description: Které příkazy může GLIDER Cloud poslat do zařízení GLIDER, jak se příkaz doručuje a která nastavení se v zařízení používají.
---

# Příkazy a skripty {#commands-and-scripts}

Tato stránka vysvětluje, které příkazy může GLIDER Cloud poslat do zařízení, jak se příkaz doručuje a která nastavení se v zařízení používají.

## Příkazy {#commands}

Příkazy můžete posílat z webové aplikace GLIDER Cloud, přes REST API nebo nástrojem glider-cli pro příkazový řádek. Posílat je smí jen administrátor nebo manažer a token použitý přes REST API potřebuje oprávnění `control`.

| Příkaz | Co dělá |
|---|---|
| `set_counter` | Nastaví čítač impulzů vstupu na zadanou hodnotu |
| `script_message` | Předá zprávu skriptu, který na zařízení běží, viz [**Skripty**](#scripts) |
| `set_output` | Sepne nebo rozepne výstup. Potřebuje modul GLIDER-A |

Příkazem nelze zařízení restartovat ani spustit aktualizaci firmwaru.

## Jak se příkaz doručuje {#how-a-command-is-delivered}

GLIDER Cloud drží každý příkaz ve frontě pro dané zařízení. V režimu **Nízká latence** ho zařízení dostane hned; v režimu **Úsporný režim** příkaz čeká na příští probuzení, nejvýš jeden **Wake interval (s)**. Příkaz prochází těmito stavy:

| Stav | Význam |
|---|---|
| `pending` | Čeká ve frontě |
| `sent` | Odeslaný do zařízení |
| `acked` | Zařízení ho provedlo |
| `failed` | Zařízení ho odmítlo |
| `expired` | Jeho platnost vypršela dřív, než ho zařízení potvrdilo |
| `superseded` | Před odesláním ho nahradil novější příkaz stejného druhu |
| `cancelled` | Zrušili jste ho, dokud ještě čekal |

Každý příkaz má dobu platnosti (TTL). Pro `set_counter` je výchozí doba 24 h. Pro `script_message` je to dvojnásobek hodnoty **Heartbeat interval (s)** nebo **Wake interval (s)**, kterou zařízení naposledy nahlásilo, nejméně však 60 s. Po vypršení platnosti se příkaz už neodešle.

## Nastavení {#settings}

Když v GLIDER Cloud uložíte nastavení, cloud dá zařízení vědět, že se změnilo, a zařízení si změněnou sekci stáhne a použije. V režimu **Úsporný režim** se i tady čeká na příští probuzení. Deska GLIDER-M používá tato nastavení:

| Sekce | Nastavení |
|---|---|
| **Vstupy** | **Povoleno**, **Režim vstupu** (na GLIDER-M funguje jen Digital), **Zpoždění aktivace (s)**, **Zpoždění deaktivace (s)**, **Interval vzorkování (s)**, **Čítač**, **Potlačení zákmitů čítače (ms)**, **Hlášení při aktivaci** a **Hlášení při deaktivaci** |
| **Teploměry** | **Povoleno**, **Adresa zařízení**, **Práh vysokého alarmu (°C)**, **Práh nízkého alarmu (°C)**, **Hystereze vysokého alarmu (°C)**, **Hystereze nízkého alarmu (°C)** a **Notifikace alarmu** |
| **Nastavení zařízení** | **Device name**, **Time Zone**, **Status Reports Interval (s)**, **Power mode**, **Heartbeat interval (s)**, **Wake interval (s)**, **Network APN**, **APN user** a **APN password** |

**Hlášení při aktivaci**, **Hlášení při deaktivaci** a **Notifikace alarmu** zůstávají v GLIDER Cloud, kde určují, ze kterých alarmů vznikne oznámení, viz [**Alarmy**](alarms.md#delivery). Nastavení napájení a sítě vysvětlují stránky [**Napájení**](power.md) a [**Konektivita**](connectivity.md).

## Skripty {#scripts}

Zařízení GLIDER umí spustit váš vlastní skript v jazyce Lua nahraný z GLIDER Cloud. Nahrát ho smí jen administrátor nebo manažer. Rozhraní skriptů se ještě mění, proto ho tato dokumentace zatím nepopisuje.
