---
slug: payload
title: Payload a dekodér
description: Co nese který uplink zařízení STICKER, kde získat dekodér a jak vypadají dekódovaná data.
---

import {PayloadExplorer} from '@site/src/components/StickerPayload';

# Payload a dekodér {#payload-and-decoder}

Zařízení STICKER posílá data jako krátké binární uplinky (zprávy ze zařízení) a dekodér na síťovém serveru je převádí na JSON. Na této stránce zjistíte, co který uplink nese, kde dekodér získat a jak vypadají dekódovaná data.

## Co nese který uplink {#what-each-uplink-carries}

Co uplink nese, poznáte podle čísla fPort, které má každá zpráva LoRaWAN.

| fPort | Obsah |
|---|---|
| 2 | **Telemetrie:** pravidelná měření a k nim hlášení navíc po alarmu nebo příkazu |
| 3 | **Log alarmů:** každý začátek a konec alarmu s časem, hodnotou a pořadovým číslem, ve formátu `full`, `compact` nebo `raw` (`event-format`), viz [**Log událostí**](event-log.md). Od v2.1.0 se fPort 4 nepoužívá. |
| 11 | **Kompaktní telemetrie** (v2.1.0+): telemetrie, když se do uplinku vejde jen 11 B, viz níže |
| 85 | **Uplink Info** (informace o zařízení), **uplink s nastavením** (hlavní parametry), odpovědi na příkazy a vyčtené záznamy historie. Tento port používají i příkazy do zařízení. |
| 10 | Jen v kalibračním režimu (test ve výrobě) |

- **Telemetrie** začíná napětím baterie, příznakem `boot` (`true` v prvním hlášení po startu) a stavem alarmů. Za nimi následují hodnoty všech zapnutých senzorů.
- **Jednotky:** dekodér vrací hodnoty v běžných jednotkách, například °C, %, hPa, lx a V.
- **Části:** kolik bajtů se vejde do jednoho uplinku, závisí na přenosové rychlosti, a ta je u zařízení daleko od brány nízká. Hlášení, které se nevejde, se rozdělí na části odeslané zhruba 3 s po sobě. Dekodér každou část označí klíči `page_index` a `page_count`.
- **Kompaktní telemetrie (fPort 11):** při nejnižších přenosových rychlostech US915 (DR0) a AU915 / AS923 (DR2 s limitem dwell 400 ms) unese uplink jen 11 B. Od firmwaru v2.1.0 pak zařízení pošle hlášení jako několik malých bitově zhuštěných rámců na fPort 11: základní rámec (baterie, teplota, vlhkost, tlak, osvětlenost, orientace, počty událostí) a po jednom rámci pro čítače, analogové vstupy, sondy 1-Wire a MACHINE PROBE. Dekodér vrací stejné klíče jako na fPort 2. Log alarmů a odpovědi na `get_config`, `get_settings` a `get_info` se při této přenosové rychlosti neposílají (odpověď je `BUDGET_TOO_SMALL`). Přes LoRa P2P zařízení vždy používá fPort 2.
- **Číslo záznamu:** od firmwaru v2.1.0 nese telemetrie také `record_seq`, číslo záznamu historie zapsaného pro toto hlášení, takže backend si může chybějící záznamy vyžádat podle čísla, viz [**Historie a čítače**](history-and-counters.md).
- **LoRa P2P:** ProXimos Hub dekóduje stejné uplinky stejným dekodérem, viz [**Režim LoRa P2P**](../connectivity/lora-p2p.md).

## Chybějící hodnoty {#missing-values}

Klíč s hodnotou `null` znamená, že senzor je zapnutý, ale nemá platné měření, například kvůli odpojené sondě. Když klíč úplně chybí, je senzor v nastavení vypnutý.

## Dekodér {#the-decoder}

Dekodér je soubor `decoder.js` z repozitáře firmwaru STICKER, viz [**decoder.js na GitHubu**](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js). Do firmwaru v2.0.0 se jmenoval `ttn.js`; dekodér z v2.1.0 dekóduje i uplinky z v2.0.0. Od v2.1.0 obsahuje [vydání na GitHubu](https://github.com/hardwario/sticker-firmware/releases) také `decoder.tts.js`, minifikované sestavení pro The Things Stack, jehož formátovač přijme jen zhruba 40 kB.

- **Instalace:** na síťovém serveru nastavte soubor jako formátovač payloadu pro uplink i downlink, viz [**The Things Stack**](../connectivity/lorawan-tts.md) a [**ChirpStack v4**](../connectivity/lorawan-chirpstack.md).
- **Příkazy:** když soubor slouží i jako formátovač downlinků, můžete příkazy zařazovat do fronty v JSON, viz [**Příkazy přes downlink**](../connectivity/downlink-commands.md). ChirpStack v3 soubor použije jen k dekódování uplinků, proto tam příkazy posílejte v hex.
- **Firmware v1.x:** `decoder.js` dekóduje jen firmware v2.0.0 a novější. Zařízení s firmwarem v1.x potřebují `decoder-v1.js` (`decoder-v1.tts.js`), takže aplikace s oběma generacemi potřebuje jeden formátovač na skupinu zařízení. Neznámý fPort (například fPort 10 kalibrace) vrátí chybu `unsupported fPort N`.
- **Klíče JSON ve v2.1.0:** každá hodnota má jednu čitelnou podobu: `alarm_status`, `device_status` a `reset_cause` jsou seznamy názvů, `w1_sensors[].type` a `build_type` jsou názvy, `fw_version` je řetězec a každý alarm nese vlastní `time`. Pomocné klíče z v2.0.0 (`*_flags`, `*_name`, `type_name`, `units`, `pages`, `base_time`, `fw_major`, …) zmizely.
- **Bez spojování:** dekodér zpracuje každý uplink samostatně a části nikdy nespojuje. Části odpovědi spojí až vaše aplikace podle DevEUI, fPortu a pořadového čísla.

## Příklady {#examples}

Zprávu vyberte v tabulce nebo v seznamu v příkladu. Každý příklad ukazuje surová data (hex) a JSON, který vrátí dekodér v2.1.0.

| Zpráva | fPort | Kdy přijde |
|---|---|---|
| [**Telemetrie**](#example-telemetry) | 2 | každý `interval-report`, po alarmu nebo příkazu |
| [**Kompaktní telemetrie (v2.1.0+)**](#example-compact) | 11 | místo telemetrie, když se vejde jen 11 B (US915 DR0, AU915 / AS923 DR2) |
| [**Log alarmů**](#example-alarm) | 3 | při začátku nebo konci alarmu (podle `alarm-send-count` / `alarm-send-interval`) nebo jako odpověď na `req_events` |
| [**Info**](#example-info) | 85 | po každém startu a připojení, každých `interval-announce` hodin, na `get_info` |
| [**Nastavení**](#example-settings) | 85 | po Info, každých `interval-announce` hodin, na `get_settings` |
| [**Přehrání historie**](#example-history) | 85 | jako odpověď na `req_history` |


<PayloadExplorer />
