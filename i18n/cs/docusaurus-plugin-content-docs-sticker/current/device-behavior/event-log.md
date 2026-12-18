---
slug: event-log
title: Log událostí
description: Jak STICKER s firmwarem v2.1.0 ukládá každý začátek a konec alarmu do flash, posílá události na fPort 4 a chybějící pošle znovu přes req_events.
---

# Log událostí

Od firmwaru **v2.1.0** umí STICKER vést **log událostí**: každý začátek a konec alarmu (pravidel i vestavěných alarmů) se uloží do flash s pořadovým číslem a odesílá se po dávkách na **fPort 4**. Na rozdíl od hlášení alarmu na fPortu 3 se mezi uplinky nic neztratí: backend pozná mezeru v číslech a chybějící události si vyžádá příkazem `req_events`.

:::info Jen LoRaWAN, ve výchozím stavu vypnuto
Log událostí funguje jen v režimu LoRaWAN. V režimu LoRa P2P jdou alarmy jako dřív na fPort 3. Log je vypnutý, dokud ho nezapnete a nepřidělíte mu místo ve flash.
:::

## Zapnutí

Log událostí sdílí 32 KB flash s [**historií senzorů**](history-and-counters.md). Jeho podíl nastavuje `log-split`:

| `log-split` | Log událostí | Historie |
|---|---|---|
| `0` (výchozí) | žádný, log nefunguje | celá flash |
| `25` | 504 událostí | 3/4 flash |
| `50` | 1008 událostí | 1/2 |
| `75` | 1512 událostí | 1/4 |
| `100` | 2016 událostí | žádná |

```bash
config event-log-enable true
config log-split 25
settings save
```

:::caution
Změna `log-split` při dalším startu **smaže historii i log událostí** a čísla událostí začnou znovu od 1.
:::

Všechny parametry jdou nastavit i přes NFC nebo příkazem `set_param` na fPortu 85, viz [**Konfigurace**](../developer-access/configuration.md#event-log).

## Kdy se události odesílají

Čekající události se odešlou, jakmile se nasbírá `event-flush-count` nových událostí (výchozí 20) nebo uplyne `event-flush-interval` sekund (výchozí 3600), podle toho, co nastane dřív. Rámec nese tolik událostí, kolik se vejde při aktuální přenosové rychlosti; při rychlostech s 11 B (US915 DR0, AU915 / AS923 DR2) se log neodesílá, dokud rychlost nevzroste.

Odesílání využívá jen vysílací čas, který zbude po telemetrii a rezervě pro alarmy, takže nikdy nezdrží pravidelná hlášení.

`event-format` volí formát fPortu 4: `full` (všechna pole, výchozí), `compact` (čas, událost a pravidlo) nebo `raw` (3 B na událost).

Se zapnutým logem můžete vypnout zprávy ke každému alarmu: `alarm-send-detail false` zastaví hlášení alarmu na fPortu 3 a `alarm-send-report false` mimořádnou telemetrii při každém alarmu.

## Chybějící události

Každá událost má číslo (`seq`). Pošlete `req_events` na fPort 85 a zařízení vybrané události pošle znovu na fPort 4, označené jako opakování:

```json
{ "seq": 41, "command": "req_events", "req_events": { "ranges": [[20, 3], [77, 6]] } }
{ "seq": 42, "command": "req_events", "req_events": { "seqs": [13, 50, 100, 131] } }
{ "seq": 43, "command": "req_events", "req_events": { "from_unix": 1794224900, "to_unix": 1794225100 } }
```

- `ranges`: dvojice první číslo a počet, nejvýš 8 dvojic.
- `seqs`: jednotlivá čísla vzestupně, nejvýš 20.
- `from_unix` / `to_unix`: časové okno.

Události, které už přepsaly novější, znovu poslat nejde; každé odeslání nese nejstarší uložené číslo. Události zaznamenané dřív, než zařízení znalo čas, nesou čas od startu a mají `time_synced: false`.

Přes NFC čte HARDWARIO Manager log po stránkách, i s vypnutým rádiem.
