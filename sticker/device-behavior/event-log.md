---
slug: event-log
title: Event log
description: How STICKER firmware v2.1.0 records every alarm start and end in flash, uploads the events on fPort 4 and sends missing events again with req_events.
---

# Event log

From firmware **v2.1.0**, STICKER can keep an **event log**: every start and end of an alarm (rules and built-in alarms) is stored in flash with a sequence number and uploaded in batches on **fPort 4**. Unlike the alarm report on fPort 3, nothing is lost between uplinks: your backend sees a gap in the numbers and asks for the missing events with `req_events`.

:::info LoRaWAN only, off by default
The event log works only in LoRaWAN mode. In LoRa P2P mode the alarms go on fPort 3 as before. The log is off until you turn it on and give it flash space.
:::

## Turning it on

The event log shares the 32 KB history flash with the [**sensor history**](history-and-counters.md). `log-split` sets the event log's share:

| `log-split` | Event log | History |
|---|---|---|
| `0` (default) | none, the log does not work | whole flash |
| `25` | 504 events | 3/4 of the flash |
| `50` | 1008 events | 1/2 |
| `75` | 1512 events | 1/4 |
| `100` | 2016 events | none |

```bash
config event-log-enable true
config log-split 25
settings save
```

:::caution
A change of `log-split` **erases the history and the event log** at the next restart, and the event numbers start again at 1.
:::

All parameters can also be set over NFC or with `set_param` on fPort 85, see [**Configuration**](../developer-access/configuration.md#event-log).

## When events are uploaded

Waiting events are uploaded when `event-flush-count` new events have collected (default 20) or `event-flush-interval` seconds have passed (default 3600), whichever comes first. A frame carries as many events as fit the current data rate; at the 11 B data rates (US915 DR0, AU915 / AS923 DR2) the log is not uploaded until the data rate rises.

Uploads use only the airtime left after the telemetry and a reserve for alarms, so they never hold the regular reports.

`event-format` selects the fPort 4 format: `full` (all fields, default), `compact` (time, event and rule) or `raw` (3 B per event).

With the log on you can switch off the per-alarm messages: `alarm-send-detail false` stops the alarm report on fPort 3 and `alarm-send-report false` stops the extra telemetry at each alarm.

## Missing events

Each event has a number (`seq`). Send `req_events` on fPort 85 and the device sends the selected events again on fPort 4, marked as a replay:

```json
{ "seq": 41, "command": "req_events", "req_events": { "ranges": [[20, 3], [77, 6]] } }
{ "seq": 42, "command": "req_events", "req_events": { "seqs": [13, 50, 100, 131] } }
{ "seq": 43, "command": "req_events", "req_events": { "from_unix": 1794224900, "to_unix": 1794225100 } }
```

- `ranges`: pairs of first number and count, up to 8 pairs.
- `seqs`: single numbers in ascending order, up to 20.
- `from_unix` / `to_unix`: a time window.

Events that were already overwritten by newer ones cannot be sent again; every upload carries the oldest number still stored. Events recorded before the device had the time carry the time since its start and are marked `time_synced: false`.

Over NFC, HARDWARIO Manager reads the log page by page, also with the radio off.
