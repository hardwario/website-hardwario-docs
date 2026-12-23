---
slug: alarms
title: Alarmy
description: Které alarmy zařízení GLIDER vyvolává, kdy začínají a končí a jak vás o nich GLIDER Cloud informuje.
---

# Alarmy {#alarms}

Tato stránka vysvětluje, které alarmy zařízení GLIDER vyvolává, kdy začínají a končí a jak vás o nich GLIDER Cloud informuje.

## Alarmy, které vyvolává zařízení {#alarms-the-device-raises}

| Alarm | Kdy začne | Kdy skončí | Závažnost |
|---|---|---|---|
| **Vstup aktivován** | Digitální vstup se aktivuje a zůstane aktivní po dobu danou nastavením **Zpoždění aktivace (s)** | Vstup je neaktivní po dobu danou nastavením **Zpoždění deaktivace (s)** | Kritické |
| **Vysoká teplota** | Teploměr naměří víc, než je **Práh vysokého alarmu (°C)** | Některé z dalších hlášení obsahuje hodnotu pod prahem sníženým o hysterezi | Kritické |
| **Nízká teplota** | Teploměr naměří méně, než je **Práh nízkého alarmu (°C)** | Některé z dalších hlášení obsahuje hodnotu nad prahem zvýšeným o hysterezi | Kritické |
| **Porucha teploměru** | Čtení teploměru třikrát po sobě selže | Některé z dalších hlášení obsahuje platnou hodnotu | Varování |
| **Nastavení APN vráceno zpět** | Zařízení se s novým APN nepřipojilo a vrátilo se k předchozímu, viz [**Konektivita**](connectivity.md#changing-the-apn) | Nekončí; je to jednorázové oznámení | Varování |

GLIDER Cloud do textu doplní název vstupu nebo teploměru, například **Vstup … aktivován** nebo **Poplach vysoké teploty na …**.

Vlastní alarmy může vyvolat i skript, který na zařízení běží, viz [**Příkazy a skripty**](commands-and-scripts.md#scripts).

### Vstupy {#inputs}

Vstup vyvolává alarmy jen v režimu vstupu Digital. Každý vstup může nahlásit 6 změn rychle po sobě a potom jednu každých 10 s. Další změny se pozdrží a odešle se jen poslední z nich. Deaktivace má závažnost Informace.

### Teploměry {#thermometers}

Zařízení kontroluje teploměry každých 5 s a alarm pošle, jakmile hodnota překročí práh. Konec alarmu neposílá; ukončí ho GLIDER Cloud podle hodnot v následujících hlášeních.

Nový teploměr má práh vysokého alarmu 30 °C, práh nízkého alarmu 20 °C a hysterezi 0,5 °C. Prahy lze nastavit od −55 do +125 °C, což je rozsah teploměru DS18B20.

Příklad: práh vysokého alarmu 30 °C s hysterezí 0,5 °C.

| Naměřená hodnota | Co se stane |
|---|---|
| 30,2 °C | Začne alarm vysoké teploty |
| 29,7 °C | Alarm trvá, hodnota je stále nad 29,5 °C |
| 29,4 °C | Alarm skončí |

## Zařízení offline {#device-offline}

Alarm **Zařízení offline** vyvolává sám GLIDER Cloud, když zařízení přestane posílat zprávy, viz [**Konektivita**](connectivity.md#when-the-cloud-shows-a-device-as-offline). Zařízení o něm neví. Alarm skončí s další zprávou od zařízení.

## Doručení {#delivery}

- **Ze zařízení:** zařízení drží alarm, dokud ho GLIDER Cloud nepotvrdí, a když ho nemůže doručit, uloží ho do paměti flash, viz [**Konektivita**](connectivity.md#while-the-connection-is-down). V režimu **Úsporný režim** alarm zařízení okamžitě probudí.
- **V aplikaci:** alarmy se objevují mezi oznámeními v GLIDER Cloud. Nastavení **Hlášení při aktivaci** a **Hlášení při deaktivaci** u vstupu a **Notifikace alarmu** u teploměru určují, ze kterých alarmů vznikne oznámení. Výchozí hodnota všech je **None**, takže z alarmů vstupů a teplot nevznikne oznámení, Web Push ani e-mail, dokud to nezměníte; na stránce **Protokoly** se zaznamenávají dál. Z poruchy teploměru a z alarmu **Nastavení APN vráceno zpět** vznikne oznámení vždy.
- **Web Push:** oznámení vám přijdou i na telefon nebo počítač, pokud je v prohlížeči povolíte.
- **E-mail:** posílá se jen u kritických alarmů a když zařízení přejde do stavu offline, a jen pokud máte e-maily zapnuté.
- **Tichý režim a limity:** v době tichého režimu neposílá GLIDER Cloud Web Push ani e-maily. Když jedno zařízení vyvolá víc než 30 alarmů za minutu, GLIDER Cloud na alarmy nad tento limit neupozorňuje; zaznamenají se ale dál.
- **Webhooky:** webhook přihlášený k odběru alarmů dostane každý alarm. Každý požadavek je podepsaný pomocí HMAC-SHA256 v hlavičce `X-Webhook-Signature`, takže váš systém může ověřit, že přišel z GLIDER Cloud, viz [**Cloud API**](cloud-api.md#webhooks).

## Uzavírání alarmů {#closing-alarms}

Alarm vstupu nebo teploměru se uzavře sám, když se hodnoty vrátí do normálu, jak popisuje tabulka výše. Potvrzování alarmů neexistuje: oznámení můžete označit jako přečtené nebo ho smazat, ale alarm se tím nezmění.
