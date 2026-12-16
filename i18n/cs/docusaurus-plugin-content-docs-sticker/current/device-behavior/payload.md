---
slug: payload
title: Payload a dekodér
description: Co nese který uplink zařízení STICKER, kde získat dekodér a jak vypadají dekódovaná data.
---

import StickerTelemetryExample from '@site/src/components/StickerTelemetryExample';

# Payload a dekodér {#payload-and-decoder}

Zařízení STICKER posílá data jako krátké binární uplinky (zprávy ze zařízení) a dekodér na síťovém serveru je převádí na JSON. Na této stránce zjistíte, co který uplink nese, kde dekodér získat a jak vypadají dekódovaná data.

## Co nese který uplink {#what-each-uplink-carries}

Co uplink nese, poznáte podle čísla fPort, které má každá zpráva LoRaWAN.

| fPort | Obsah |
|---|---|
| 2 | **Telemetrie:** pravidelná měření a k nim hlášení navíc po alarmu nebo příkazu |
| 3 | **Alarmový report:** alarmové události s časem a hodnotou |
| 4 | **Log událostí** (v2.1.0+, jen LoRaWAN, ve výchozím stavu vypnuto): každý začátek a konec alarmu s pořadovým číslem, viz [**Log událostí**](event-log.md) |
| 11 | **Kompaktní telemetrie** (v2.1.0+): telemetrie, když se do uplinku vejde jen 11 B, viz níže |
| 85 | **Uplink Info** (informace o zařízení), **uplink s nastavením** (hlavní parametry), odpovědi na příkazy a vyčtené záznamy historie. Tento port používají i příkazy do zařízení. |
| 10 | Jen v kalibračním režimu (test ve výrobě) |

- **Telemetrie** začíná napětím baterie, příznakem `boot` (`true` v prvním hlášení po startu) a stavem alarmů. Za nimi následují hodnoty všech zapnutých senzorů.
- **Jednotky:** dekodér vrací hodnoty v běžných jednotkách, například °C, %, hPa, lx a V.
- **Části:** kolik bajtů se vejde do jednoho uplinku, závisí na přenosové rychlosti, a ta je u zařízení daleko od brány nízká. Hlášení, které se nevejde, se rozdělí na části odeslané zhruba 3 s po sobě. Dekodér každou část označí, například `"pages": "1/2"`.
- **Kompaktní telemetrie (fPort 11):** při nejnižších přenosových rychlostech US915 (DR0) a AU915 / AS923 (DR2 s limitem dwell 400 ms) unese uplink jen 11 B. Od firmwaru v2.1.0 pak zařízení pošle hlášení jako několik malých bitově zhuštěných rámců na fPort 11: základní rámec (baterie, teplota, vlhkost, tlak, osvětlenost, orientace, počty událostí) a po jednom rámci pro čítače, analogové vstupy, sondy 1-Wire a MACHINE PROBE. Dekodér vrací stejné klíče jako na fPort 2. Alarmové reporty, log událostí a odpovědi na `get_config`, `get_settings` a `get_info` se při této přenosové rychlosti neposílají (odpověď je `BUDGET_TOO_SMALL`). Přes LoRa P2P zařízení vždy používá fPort 2.
- **Číslo záznamu:** od firmwaru v2.1.0 nese telemetrie také `record_seq`, číslo záznamu historie zapsaného pro toto hlášení, takže backend si může chybějící záznamy vyžádat podle čísla, viz [**Historie a čítače**](history-and-counters.md).
- **LoRa P2P:** ProXimos Hub dekóduje stejné uplinky stejným dekodérem, viz [**Režim LoRa P2P**](../connectivity/lora-p2p.md).

## Chybějící hodnoty {#missing-values}

Klíč s hodnotou `null` znamená, že senzor je zapnutý, ale nemá platné měření, například kvůli odpojené sondě. Když klíč úplně chybí, je senzor v nastavení vypnutý.

## Dekodér {#the-decoder}

Dekodér je soubor `decoder.js` z repozitáře firmwaru STICKER, viz [**decoder.js na GitHubu**](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js). Do firmwaru v2.0.0 se jmenoval `ttn.js`; dekodér z v2.1.0 dekóduje i uplinky z v2.0.0. Od v2.1.0 obsahuje [vydání na GitHubu](https://github.com/hardwario/sticker-firmware/releases) také `decoder.tts.js`, minifikované sestavení pro The Things Stack, jehož formátovač přijme jen zhruba 40 kB.

- **Instalace:** na síťovém serveru nastavte soubor jako formátovač payloadu pro uplink i downlink, viz [**The Things Stack**](../connectivity/lorawan-tts.md) a [**ChirpStack v4**](../connectivity/lorawan-chirpstack.md).
- **Příkazy:** když soubor slouží i jako formátovač downlinků, můžete příkazy zařazovat do fronty v JSON, viz [**Příkazy přes downlink**](../connectivity/downlink-commands.md). ChirpStack v3 soubor použije jen k dekódování uplinků, proto tam příkazy posílejte v hex.
- **Bez spojování:** dekodér zpracuje každý uplink samostatně a části nikdy nespojuje. Části odpovědi spojí až vaše aplikace podle DevEUI, fPortu a pořadového čísla.

## Příklady {#examples}

Kliknutím na zprávu přejdete na její příklad. Každý příklad ukazuje surová data (hex) a JSON, který vrátí dekodér v2.1.0.

| Zpráva | fPort | Kdy přijde |
|---|---|---|
| [**Telemetrie**](#example-telemetry) | 2 | každý `interval-report`, po alarmu nebo příkazu |
| [**Kompaktní telemetrie (v2.1.0+)**](#example-compact) | 11 | místo telemetrie, když se vejde jen 11 B (US915 DR0, AU915 / AS923 DR2) |
| [**Hlášení alarmu**](#example-alarm) | 3 | při začátku nebo konci alarmu |
| [**Log událostí (v2.1.0+)**](#example-event-log) | 4 | po dávkách nebo jako odpověď na `req_events` |
| [**Info**](#example-info) | 85 | po každém startu a připojení, každých `interval-announce` hodin, na `get_info` |
| [**Nastavení**](#example-settings) | 85 | po Info, každých `interval-announce` hodin, na `get_settings` |
| [**Přehrání historie**](#example-history) | 85 | jako odpověď na `req_history` |

### Telemetrie {#example-telemetry}

Vyberte čidla a uvidíte, která pole dekódovaná telemetrie obsahuje:

<StickerTelemetryExample />

<details open>
<summary><b>Příklad telemetrie</b></summary>

Hlášení ze zařízení se zapnutým akcelerometrem a oběma Hallovými spínači (fPort 2). Baterie má 3,36 V, teplota je 23,65 °C a vlhkost 54 %. Hodnoty Hallových spínačů se posílají, i když oba čítače ukazují 0, protože jsou spínače zapnuté.

```text
0108a801100018fa24206c4002900100980104a00100a80104
```

```json
{
  "voltage": 3.36,
  "boot": false,
  "alarm_status": 0,
  "alarm_status_flags": [],
  "temperature": 23.65,
  "humidity": 54,
  "orientation": 2,
  "hall_left_count": 0,
  "hall_left_is_active": true,
  "hall_right_count": 0,
  "hall_right_is_active": true
}
```

</details>

### Kompaktní telemetrie (v2.1.0+) {#example-compact}

<details open>
<summary><b>Příklad kompaktní telemetrie</b></summary>

Základní rámec kompaktního hlášení (fPort 11): baterie 3,0 V, 23,5 °C, 50 %, 1013,2 hPa a 294 lx. Čítače, vstupy a 1-Wire čidla následují ve vlastních rámcích, každý se svým typem `compact`.

```text
00bc133132ee2d77000000
```

```json
{
  "boot": false,
  "compact": "base",
  "voltage": 3,
  "temperature": 23.5,
  "humidity": 50,
  "pressure": 1013.2,
  "illuminance": 294
}
```

</details>

### Hlášení alarmu {#example-alarm}

<details open>
<summary><b>Příklad hlášení alarmu</b></summary>

Dvě změny alarmů v jednom uplinku (fPort 3): pravidlo 7 (teplota na desce nad prahem, 26,6 °C) a pravidlo 0 (sepnutý levý Hallův senzor). `rule` je `null` u vestavěného alarmu, například vybité baterie nebo chybějících dat.

```text
010880cae2d00610021a09200a28c829380748021a08200f280248035005
```

```json
{
  "base_time": 1780000000,
  "total": 2,
  "time_synced": true,
  "alarms": [
    {
      "slot": "mb",
      "channel": "temperature",
      "rule": 7,
      "event": "activate",
      "type": "high",
      "value": 26.6,
      "time": 1780000010
    },
    {
      "slot": "mb",
      "channel": "hall-left-state",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000015
    }
  ],
  "truncated": false
}
```

</details>

### Log událostí (v2.1.0+) {#example-event-log}

<details open>
<summary><b>Příklad logu událostí</b></summary>

Tři události z logu událostí (fPort 4) poslané znovu jako odpověď na `req_events` (`replay: true`). Každá událost má číslo `seq`; `oldest_seq` je nejstarší událost, kterou zařízení ještě uchovává. Běžné odeslání vypadá stejně, jen bez `replay` a `oldest_seq`.

```text
010880cae2d00610031a062802480350111a0a100120052800480350111a0a2009280248035011604d384640014803
```

```json
{
  "base_time": 1780000000,
  "total": 3,
  "time_synced": true,
  "first_seq": 70,
  "replay": true,
  "oldest_seq": 3,
  "events": [
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000000,
      "seq": 70
    },
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "deactivate",
      "type": "trigger",
      "value": 0,
      "time": 1780000005,
      "seq": 71
    },
    {
      "slot": "mb",
      "channel": "accel-motion",
      "rule": 0,
      "event": "activate",
      "type": "trigger",
      "value": 1,
      "time": 1780000009,
      "seq": 77
    }
  ]
}
```

</details>

### Info {#example-info}

<details open>
<summary><b>Příklad Info</b></summary>

Hlavní pole dekódovaného uplinku Info (fPort 85): sestavení release, doba běhu 42 s, baterie 3062 mV a žádné aktivní alarmy.

```text
011a13080228d285d8cc04302a50f617580570808004
```

```json
{
  "info": {
    "fw_version": "2.0.0",
    "build_type_name": "main",
    "debug": false,
    "serial_number": 1234567890,
    "uptime_s": 42,
    "battery": 3062,
    "active_alarms": []
  }
}
```

</details>

### Nastavení {#example-settings}

<details open>
<summary><b>Příklad nastavení</b></summary>

Uplink nastavení (fPort 85) zařízení se zapnutým jen senzorem teploty a vlhkosti na desce: hlášení každých 300 s, měření těsně před hlášením, bez historie, všechny čtyři 1-Wire sloty prázdné. Zařízení s více nastaveními uplink rozdělí na stránky.

```text
0122292207100018ac0220002a18080010002800300040004800b00101d80100e00100e801003a0400000000
```

```json
{
  "config_dump": {
    "application": {
      "interval_sample": 0,
      "interval_report": 300,
      "history_enable": 0
    },
    "sensors": {
      "cap_hall_left": 0,
      "cap_hall_right": 0,
      "cap_light_sensor": 0,
      "cap_barometer": 0,
      "cap_w1_sensors": 0,
      "cap_accelerometer": 0,
      "cap_sht": 1,
      "cap_gpio_mode": "none",
      "cap_gpio_input_a": "none",
      "cap_gpio_input_b": "none"
    },
    "w1_slot_type": [
      "empty",
      "empty",
      "empty",
      "empty"
    ]
  }
}
```

</details>

### Přehrání historie {#example-history}

<details open>
<summary><b>Příklad přehrání historie</b></summary>

Jeden rámec přehrání historie (fPort 85), odpověď na `req_history` se `seq` 7: dva záznamy po 60 s se šesti kanály. `null` značí hodnotu, kterou zařízení v tu chvíli nemělo.

```text
0108072a3610011880cae2d006221866085af3fd01d204000085ffff7fffff7f00ffffffffff7f283f303c380152060001200f06155a0402000000
```

```json
{
  "seq": 7,
  "history_frame": {
    "records": [
      {
        "time": 1780000000,
        "temperature": 21.5,
        "humidity": 45,
        "s1_temperature": -5.25,
        "pir_motion": 1,
        "hall_left_count": 1234,
        "altitude": -123
      },
      {
        "time": 1780000060,
        "temperature": null,
        "humidity": null,
        "s1_temperature": null,
        "pir_motion": 0,
        "hall_left_count": null,
        "altitude": null
      }
    ],
    "frame_count": 1,
    "frame_index": 0,
    "t0_unix": 1780000000,
    "present": 63,
    "interval_s": 60,
    "time_synced": true,
    "channels": [
      "temperature",
      "humidity",
      "s1_temperature",
      "pir_motion",
      "hall_left_count",
      "altitude"
    ],
    "w1_types": [
      2,
      0,
      0,
      0
    ]
  }
}
```

</details>
