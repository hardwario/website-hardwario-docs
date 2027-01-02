---
slug: flows
title: Flows (Node-RED)
title_meta: "Flows s Node-RED (TOWER Playground)"
description: Node-RED je součástí aplikace TOWER Playground. Jak ho zapnout, číst hodnoty z uzlů TOWER, posílat jim příkazy a nakreslit vlastní dashboard.
---

# Flows (Node-RED) {#flows-node-red}

[**Node-RED**](https://nodered.org) je editor, ve kterém se bloky spojují do flow: vlevo přichází, co uzel hlásí, a vpravo se něco stane. Je součástí aplikace TOWER Playground, nic se neinstaluje ani nenastavuje.

Node-RED svým blokům také říká *nodes*, tedy uzly. Na této stránce je **uzel** deska TOWER a **blok** to, co v editoru spojujete.

## Zapnutí {#turn-it-on}

1. Otevřete **Flows** a klikněte na **Zapnout Flows**. Poprvé to trvá až minutu a zabere asi 250 MB na disku.
2. Editor se otevře s flow *První kroky*. Stiskněte na některém uzlu tlačítko: událost se objeví vpravo na panelu **Debug**. **Dashboard** nad editorem ukazuje poslední teplotu.
3. Něco změňte a klikněte na **Deploy**. Běží jen to, co takto nasadíte.

Vaše flow pak běží, kdykoli je aplikace otevřená, ať jste na kterékoli stránce. **Otevřít v prohlížeči** otevře stejný editor ve větším okně.

Na macOS potřebují Flows verzi 13.5 nebo novější.

## Čtení hodnot a posílání příkazů {#read-values-and-send-commands}

Všechno zastanou dva bloky, **mqtt in** a **mqtt out**. Vyberte v nich server **TOWER Playground**; je už nastavený.

| Co chcete | Blok | Topic | Zpráva |
|---|---|---|---|
| Číst, co uzly měří | **mqtt in** | `tower/nodes/+/state/#` | `{"value": 21.5, "ts": 1700000000}` |
| Reagovat na tlačítko nebo pohyb | **mqtt in** | `tower/nodes/+/event/+` | `{"value": "click", "count": 42, ...}` |
| Něco sepnout nebo nastavit | **mqtt out** | `tower/nodes/0x0000cd34/set/power-relay` | `true` |

- `+` zastupuje kterýkoli uzel. Přesné topicy každého uzlu zkopírujete v aplikaci na **Propojení → Topicy uzlu**.
- Naměřené číslo je v `msg.payload.value`. Samotné číslo dostanete blokem **change**, který nastaví `msg.payload` na `msg.payload.value`.
- V bloku **mqtt out**, který něco nastavuje, nechte **Retain** prázdné. Takový požadavek brána odmítne.

## Příklady {#examples}

Otevřete nabídku editoru a zvolte **Import → Examples → tower-playground**:

| Příklad | Co dělá |
|---|---|
| *Temperature chart* | Kreslí teplotu každého uzlu jako čáru v jednom grafu. |
| *Button switches a relay* | Tlačítko kteréhokoli uzlu přepne všechna relé. Totéž udělá přepínač na dashboardu. |
| *Motion calls a web address* | Pohyb zavolá adresu na webu. Jiný program na tomto počítači může flow také spustit, přes jeho vlastní adresu. |

Po importu klikněte na **Deploy**.

## Vlastní dashboard {#your-own-dashboard}

Flow může kreslit vlastní stránku s grafy, budíky, tlačítky a přepínači. Použijte bloky **Dashboard 2.0**, které v editoru už jsou, a stránku otevřete nahoře volbou **Dashboard**.

## Další bloky {#more-blocks}

**Manage palette → Install** v nabídce editoru přidá bloky od jiných autorů. Přidaný blok je program, který běží na vašem počítači s vašimi právy, instalujte proto jen to, co znáte.

## Když flow nefunguje {#when-a-flow-does-not-work}

- Záznam nahoře na stránce ukazuje, co hlásí Node-RED a bloky.
- **Restartovat Node-RED** ho spustí znovu. Co jste nenasadili, zůstane v editoru.
- Když flow dvakrát ukončí Node-RED, aplikace flow ukáže, ale nespustí. Opravte to chybné a klikněte na **Deploy**.

Jak přenést flow z předchozí aplikace, říká stránka [**Přechod z HARDWARIO Playground**](migration.md#3-move-your-flows).
