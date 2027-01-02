---
slug: migration
title: Přechod z HARDWARIO Playground
title_meta: "Přechod z HARDWARIO Playground (TOWER)"
description: Jak převést sadu TOWER z aplikace HARDWARIO Playground do TOWER Playground, s novým firmwarem pro desky a úpravou flow v Node-RED.
---

# Přechod z HARDWARIO Playground {#moving-from-hardwario-playground}

TOWER Playground nahrazuje HARDWARIO Playground. Moduly zůstávají stejné, ale desky potřebují nový firmware: nová aplikace a firmware předchozí generace si nerozumějí.

:::caution

HARDWARIO Playground 1.7.0 a 2.0.0 má kritickou bezpečnostní zranitelnost. Pokud některou z těchto verzí používáte, přečtěte si [**bezpečnostní upozornění**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## Než začnete {#before-you-start}

Ověřte, že pro to, co vaše uzly dělají, existuje nový firmware:

| Dřívější firmware | Nový firmware |
|---|---|
| `twr-gateway-radio-dongle` | **Brána** |
| `twr-radio-push-button` | **Tlačítko** |
| `twr-radio-climate-monitor` | **Klimatický monitor** |
| `twr-radio-co2-monitor` | **Klimatický monitor** |
| `twr-radio-air-quality-monitor` | **Klimatický monitor** |
| `twr-radio-motion-detector`, `twr-radio-move-detector`, `twr-radio-shock-sensor` | **Detektor pohybu a vibrací** |
| `twr-radio-soil-sensor`, `twr-radio-pulse-counter`, `twr-radio-flood-detector`, `twr-radio-door-sensor`, `twr-radio-1wire-thermometer` | **Počítadlo a půdní čidlo** |
| `twr-radio-power-controller` | **Ovládání relé a světel** |
| `twr-radio-lcd-thermostat` | **Termostat** |
| `twr-lora-…` a další | Zatím není |

Síť má jednu bránu a ta mluví jen s jednou generací. Pokud potřebujete uzel, který nový firmware ještě nemá, nechte celou síť, jak je, nebo pro novou použijte druhý Radio Dongle. Co potřebuje dřívější síť, najdete na stránce [**Předchozí generace TOWER**](../previous-generation.md).

## 1. Nainstalujte novou aplikaci {#1-install-the-new-app}

:::info

První vydání aplikace TOWER Playground připravujeme. Dokud nevyjde, je na stránce s vydáními jen program `tower` pro příkazovou řádku.

:::

1. V aplikaci HARDWARIO Playground exportujte svá flow: na záložce **Functions** otevřete nabídku editoru a zvolte **Export**.
2. Zavřete HARDWARIO Playground. Obě aplikace používají stejný Radio Dongle a stejný port MQTT.
3. [**Nainstalujte TOWER Playground**](installation.md) a spusťte ho.

## 2. Nahrajte nový firmware {#2-install-the-new-firmware}

1. Připojte Radio Dongle, otevřete **Zařízení** a klikněte na **Nahrát bránu**.
2. Připojujte moduly Core Module jeden po druhém, každému vyberte firmware a spárujte ho. Viz [**Zařízení a firmware**](devices.md).

Všechny uzly spárujte znovu. Spárování předchozí generace se nepřenáší.

## 3. Přeneste svá flow {#3-move-your-flows}

Zapněte [**Flows**](flows.md), importujte exportovaná flow a změňte tři věci.

**Server.** V každém bloku **mqtt** vyberte server **TOWER Playground**.

**Topicy.** Začínaly `node/` a jménem uzlu, například `node/push-button:0/`. Teď začínají `tower/nodes/` a adresou uzlu, například `tower/nodes/0x0000ab12/`. Změnilo se i to, co následuje:

| | Dříve | Nyní |
|---|---|---|
| Tlačítko | `push-button/-/event-count` | `event/button` |
| Teplota, Core Module | `thermometer/0:1/temperature` | `state/temperature/system` |
| Teplota, Climate Module | `thermometer/0:0/temperature` | `state/temperature/climate` |
| Vlhkost | `hygrometer/0:4/relative-humidity` | `state/humidity` |
| Osvětlenost | `lux-meter/0:0/illuminance` | `state/illuminance` |
| Tlak vzduchu | `barometer/0:0/pressure` v Pa | `state/pressure` v hPa |
| CO₂ | `co2-meter/-/concentration` | `state/co2` |
| Pohyb | `pir/-/event-count` | `event/motion` |
| Relé modulu Power Module | `relay/-/state/set` | `set/power-relay` |
| Relay Module | `relay/0:0/state/set` | `set/signal-relay` |
| LED pásek | `led-strip/-/effect/set`, `color/set`, `brightness/set` | `set/strip-effect`, `strip-color`, `strip-brightness` |

**Zpráva.** Dřív to bylo samotné číslo, například `24.69`. Teď je to objekt s hodnotou a jejím časem. Za blok **mqtt in** dejte blok **change**, který nastaví `msg.payload` na `msg.payload.value`. Událost místo počtu říká, co se stalo, například `"click"`.

Bloky dashboardu z dřívější aplikace (`node-red-dashboard`) nahrazuje **Dashboard 2.0**. Má podobné bloky, ale musíte je umístit znovu. Dobrým začátkem je příklad *Temperature chart*.
