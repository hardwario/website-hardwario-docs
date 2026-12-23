---
slug: payload
title: Zprávy a payload
description: Které zprávy zařízení GLIDER posílá do GLIDER Cloud, kdy je posílá a co znamenají hodnoty v hlášení.
---

# Zprávy a payload {#messages-and-payload}

Tato stránka vysvětluje, které zprávy zařízení GLIDER posílá do GLIDER Cloud, kdy je posílá a co znamenají hodnoty v hlášení. Zpráva je JSON o velikosti nejvýš 1000 B; prázdný je jen heartbeat.

## Zprávy {#messages}

| Zpráva | Kdy ji zařízení posílá | Co obsahuje |
|---|---|---|
| **Stav** (`device_status`) | Po startu, po každém novém připojení a při změně režimu napájení nebo jeho intervalu | Verzi firmwaru a právě používaný režim napájení. Jednou za připojení také IMEI, IMSI, ICCID, pásmo LTE a sílu signálu (RSRP) |
| **Heartbeat** | V režimu **Nízká latence**, když se po dobu **Heartbeat interval (s)** neposlalo nic jiného; v režimu **Úsporný režim** při každém probuzení | Nic; dává cloudu vědět, že je zařízení online |
| **Hlášení** (`device_report`) | Každý **Status Reports Interval (s)**; v režimu **Úsporný režim** nejvýš 6krát za interval probuzení | Vstupy, čítače a teploměry |
| **Alarm** (`device_alert`) | Když alarm začne, a u vstupu také když skončí | Co se stalo, na kterém vstupu nebo teploměru, a hodnotu, viz [**Alarmy**](alarms.md) |

Alarm neobsahuje žádný text, s výjimkou alarmu vyvolaného skriptem. Text každého alarmu a události sestavuje GLIDER Cloud v jazyce toho, kdo ho čte.

## Hodnoty v hlášení {#values-in-a-report}

| Pole | Význam |
|---|---|
| `timestamp` | Čas hlášení v milisekundách od 1. ledna 1970 (UTC) |
| `inputs` | Stav digitálních vstupů `in1` a `in2`: `true` aktivní, `false` neaktivní, `null` vypnutý nebo bez platného čtení |
| `counters` | Pro každý vstup se zapnutým čítačem: `count`, celkový počet impulzů, a `delta`, počet impulzů od předchozího hlášení |
| `thermometers` | Teplota ve °C pro každou pozici teploměru `t1` až `t10`; `null`, když pozice nemá přiřazený teploměr nebo teploměr nemá platné čtení |

Zkrácený příklad hodnot v hlášení s oběma vstupy, čítačem na vstupu 1 a dvěma teploměry:

```json
{
  "timestamp": 1765966800000,
  "inputs": { "in1": true, "in2": false },
  "counters": { "in1": { "count": 12345, "delta": 7 } },
  "thermometers": { "t1": 22.4375, "t2": 4.5, "t3": null }
}
```

Úplné hlášení obsahuje také pozice `t4` až `t10` a diagnostická pole.

## Data v GLIDER Cloud {#data-in-glider-cloud}

GLIDER Cloud ukazuje poslední hodnoty každého zařízení, kreslí je do grafů a naměřené hodnoty exportuje jako CSV. Jiné systémy mohou zprávy přijímat přes webhooky nebo je číst přes REST API, viz [**Cloud API**](cloud-api.md).
