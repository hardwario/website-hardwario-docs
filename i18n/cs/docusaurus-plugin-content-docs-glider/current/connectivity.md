---
slug: connectivity
title: Konektivita
description: Jak se zařízení GLIDER připojuje ke GLIDER Cloud přes LTE-M, jak režimy napájení využívají síť a co se děje při výpadku spojení.
---

# Konektivita {#connectivity}

Tato stránka vysvětluje, jak se zařízení GLIDER spojuje s GLIDER Cloud, jak oba režimy napájení využívají síť, co se děje se zprávami při výpadku spojení a kdy cloud ukáže zařízení jako offline.

## Mobilní síť {#cellular-network}

Zařízení GLIDER se připojuje přes **LTE-M**. Modem umí i NB-IoT, firmware ale tuto technologii nepoužívá.

- **SIM:** je osazená z výroby. Pokud ji vyměníte za vlastní, použijte nano-SIM, která podporuje LTE-M a nemá PIN.
- **APN:** nastavíte ho v GLIDER Cloud na stránce **Nastavení**, v záložce **Nastavení**, v řádcích **Network APN**, **APN user** a **APN password** (nejvýš 63, 31 a 31 znaků). Když všechny tři necháte prázdné, modem zvolí APN automaticky.
- **Čas:** zařízení přebírá čas z mobilní sítě, a pokud ho síť neposkytne, z GLIDER Cloud.

### Změna APN {#changing-the-apn}

Nové APN zařízení použije asi 5 s poté, co ho přijme, a znovu se připojí k síti. Pokud se do 10 min nespojí s GLIDER Cloud, vrátí se k předchozímu APN a vyvolá alarm **Nastavení APN vráceno zpět**. Překlep v APN tak zařízení neodřízne natrvalo.

## Spojení s GLIDER Cloud {#connection-to-glider-cloud}

Zařízení GLIDER komunikuje s GLIDER Cloud přímo, bez brány. Používá CoAP přes UDP na portu 5684, zabezpečený DTLS (viz [**Zabezpečení**](security.md)).

## Režimy napájení v síti {#power-modes-on-the-network}

Zařízení pracuje v jednom ze dvou režimů, který určuje nastavení **Power mode**, viz [**Napájení**](power.md#power-modes).

| | **Nízká latence** | **Úsporný režim** |
|---|---|---|
| **Spojení** | Zůstává otevřené | Modem mezi probuzeními spí (PSM, úsporný režim sítě LTE-M) |
| **Příkazy a nastavení** | Projeví se hned | Čekají na příští probuzení, nejvýš jeden **Wake interval (s)** |
| **Nastavení intervalu** | **Heartbeat interval (s)**: 30–120 s, výchozí 120 s | **Wake interval (s)**: 900–10800 s, výchozí 3600 s |
| **Alarmy** | Odešlou se hned | Probudí zařízení a odešlou se hned |

Heartbeat je prázdná zpráva, která udržuje spojení a dává cloudu vědět, že je zařízení online. Zařízení ji pošle, když po dobu **Heartbeat interval (s)** neodeslalo nic jiného. V režimu **Úsporný režim** ji pošle při každém probuzení.

## Interval hlášení {#report-interval}

Naměřené hodnoty posílá zařízení každý **Status Reports Interval (s)**, ve výchozím nastavení po 300 s. Interval může být 5 s až 24 h. V režimu **Úsporný režim** vytvoří zařízení nejvýš 6 hlášení za jeden interval probuzení, takže mezi nimi je aspoň šestina **Wake interval (s)**, i když je nastavený interval kratší, a odešle je při příštím probuzení.

## Při výpadku spojení {#while-the-connection-is-down}

- **Zprávy:** zařízení drží až 14 zpráv v paměti RAM. Když je fronta plná, zahodí nejstarší hlášení. Zprávy v paměti RAM se restartem ztratí.
- **Alarmy:** zařízení drží až 4 alarmy, které GLIDER Cloud ještě nepotvrdil. Alarm, který se nepodaří doručit, uloží do paměti flash, takže přežije restart a dorazí, až se zařízení znovu připojí. Opakované změny jednoho vstupu se sloučí do té poslední.
- **Opětovné připojení:** zařízení to zkusí znovu po 5 s a čekání zdvojnásobuje až na 5 min. V režimu **Úsporný režim** po 3 neúspěšných pokusech počká na další probuzení. Po hodině bez spojení restartuje modem.

## Kdy cloud ukáže zařízení jako offline {#when-the-cloud-shows-a-device-as-offline}

GLIDER Cloud označí zařízení jako offline, když od něj nic nepřijde po dobu 2,5násobku **Heartbeat interval (s)** v režimu **Nízká latence**, nebo po dobu **Wake interval (s)** plus 10 min v režimu **Úsporný režim**. Oznámení, které k tomu pošle, popisuje stránka [**Alarmy**](alarms.md#device-offline).
