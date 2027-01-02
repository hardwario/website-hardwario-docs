---
slug: previous-generation
title: Předchozí generace TOWER
sidebar_label: Předchozí generace
description: "Příručka pro TOWER s C SDK a aplikací HARDWARIO Playground: soubory ke stažení, všechen starý firmware, server, topicy MQTT, LoRa, vlastní firmware a závady."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Předchozí generace TOWER {#previous-generation-of-tower}

TOWER má nový firmware a novou aplikaci [**TOWER Playground**](tower-playground/index.md). Moduly zůstávají stejné. Tato stránka je pro všechny, kdo ještě používají to, co bylo předtím: firmware v jazyce C (`twr-sdk`) a aplikaci HARDWARIO Playground.

Předchozí generace je uzavřená. Nic nového v ní nepřibývá a z jejích mnoha repozitářů je teď jeden, [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy). Všechno, co potřebujete, abyste ji udrželi v chodu, opravili nebo upravili, najdete v něm a na této stránce. Pokud s platformou TOWER teprve začínáte, pokračujte na [**rychlý start**](tower-playground/quick-start.md).

| Chci… | Kde to najdu |
|---|---|
| zjistit, co mám | [Kterou generaci mám?](#which-generation-do-i-have) |
| vědět, co už nefunguje | [Co ještě funguje](#what-still-works) |
| přejít na nový firmware | [Přechod na současnou generaci](#moving-to-the-present-generation) |
| najít firmware a nahrát ho | [Všechen starý firmware](#all-firmware), [Nahrání firmwaru](#installing-firmware) |
| přidat, přejmenovat nebo přenést uzly | [Spárování uzlu](#pairing-a-node), [Jiný počítač, jiný Radio Dongle](#another-computer) |
| provozovat síť bez aplikace | [Server bez aplikace](#on-a-server) |
| připojit Home Assistant nebo databázi | [Home Assistant](#home-assistant), [Grafy a historie](#history) |
| najít topic | [Topicy MQTT](#mqtt-topics) |
| nastavit uzel s LoRa | [Uzly s LoRa](#lora) |
| upravit vlastní firmware nebo ho znovu sestavit | [Sestavení firmwaru](#building-the-firmware) |
| něco opravit | [Když něco nefunguje](#troubleshooting) |

## Kterou generaci mám? {#which-generation-do-i-have}

| | Předchozí | Současná |
|---|---|---|
| Aplikace | HARDWARIO Playground | TOWER Playground |
| Firmware | Názvy jako `twr-radio-push-button`, starší `bcf-radio-push-button` | Názvy jako **Tlačítko** |
| Topicy MQTT | `node/push-button:0/…` | `tower/nodes/0x0000ab12/…` |
| Příkazová řádka | `bcf`, `bcg`, `bch` | `tower` |
| Vlastní firmware | C, `twr-sdk` | Rust, [`hardwario/tower`](https://github.com/hardwario/tower) |

Stará aplikace má červený titulek se svým názvem a vlevo šedé menu:

<img className="app-screenshot" src="/img/previous-generation/devices-dongle-connected.webp" alt="HARDWARIO Playground 1.6.0, záložka Devices: připojený Radio Dongle a jeden spárovaný uzel, 1wire-thermometer:0" width="978" height="304" loading="lazy" />

Starší názvy týchž věcí, z doby značky BigClown, začínají na `bc-` a `bcf-` místo `twr-` a ve zdrojovém kódu na `bc_` místo `twr_`. Všechno je to tato generace.

Obě generace si po rádiu nerozumějí. Všechny desky jedné sítě musí být ze stejné generace.

## Co ještě funguje {#what-still-works}

Síť, která funguje, bude fungovat dál. Uzly, Radio Dongle, aplikace ani vaše flow nic z internetu nepotřebují. Stará aplikace i nástroj `bcf` dál nabízejí seznam firmwaru a nahrávají z něj. Skončilo jen to, co z našich bývalých repozitářů stahovalo SDK:

| | Dnes | Co s tím |
|---|---|---|
| Uzly, Radio Dongle, flow, dashboard | Fungují | |
| HARDWARIO Playground 1.6.0 | Funguje | |
| `bcf`, `bcg`, `bch` z PyPI | Fungují | |
| Vlastní projekt s SDK jako submodulem Gitu | Nový klon si SDK nestáhne | [Opravte odkaz na SDK](#sdk-link) |
| Rozšíření HARDWARIO TOWER pro VS Code | Sestaví a nahraje projekt, který už máte, a ukáže jeho log; nezaloží nový a neaktualizuje SDK | [Začněte kopií `twr-skeleton`](#building-the-firmware) |
| HARDWARIO Code, HARDWARIO Raspbian | Už je nenabízíme | VS Code s rozšířením; [server bez aplikace](#on-a-server) |
| HARDWARIO Forum | [Je na webu](https://forum.hardwario.com) | |

## Přechod na současnou generaci {#moving-to-the-present-generation}

Provede vás návod [**Přechod z HARDWARIO Playground**](tower-playground/migration.md): který nový firmware nahrazuje který starý, jak uzly spárovat a co se změní ve vašich flow.

**Přejděte,** pokud vaši síť tvoří tlačítka, senzory klimatu, CO₂ nebo pohybu, relé, LED pásky nebo termostat. Získáte šifrované rádiové zprávy, grafy a historii přímo v aplikaci a firmware, který se dál vyvíjí.

**Zatím zůstaňte,** pokud potřebujete něco, co nový firmware ještě nemá, například [**LoRa Module**](hardware-modules/about-lora-module.md), [**GPS Module**](hardware-modules/about-gps-module.md) nebo [**Encoder Module**](hardware-modules/about-encoder-module.md), nebo pokud závisíte na vlastním firmwaru v C. Co už má náhradu, ukazuje tabulka [všeho starého firmwaru](#all-firmware).

**Používejte obojí,** pokud máte dvě zařízení Radio Dongle: v jednom domě může běžet síť každé generace. Na jednom počítači ale spouštějte vždy jen jednu z aplikací, protože obě používají port MQTT 1883.

**Cesta zpět** je otevřená. Nahrajte na Radio Dongle i na každý uzel starý firmware a smažte při tom paměť. Potom uzly znovu spárujte:

```bash
bcf flash --device /dev/ttyUSB0 --erase-eeprom firmware.bin
```

U desky Core Module R1.x napište `--dfu` místo `--device /dev/ttyUSB0`.

## Ke stažení {#downloads}

Všechno si můžete prohlížet přímo na webu v repozitáři [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy):

- [`applications`](https://github.com/hardwario/tower-legacy/tree/main/applications): zdrojové kódy aplikací
- [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries): vydaný firmware připravený k nahrání, všechny verze
- [`sdk`](https://github.com/hardwario/tower-legacy/tree/main/sdk) a [`tools`](https://github.com/hardwario/tower-legacy/tree/main/tools): SDK, HARDWARIO Playground a nástroje pro příkazovou řádku
- [`hardware`](https://github.com/hardwario/tower-legacy/tree/main/hardware): schémata modulů a krabičky pro 3D tisk
- [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation): dřívější dokumentace s průvodcem SDK a všemi návody

Soubory ke stažení jsou ve [**vydání**](https://github.com/hardwario/tower-legacy/releases/latest):

| Soubor | Co obsahuje |
|---|---|
| `tower-legacy.zip` (350 MB) | Všechno výše uvedené v jednom souboru, každý bývalý repozitář s celou historií. |
| `hio-playground-v1.6.0-…` | HARDWARIO Playground 1.6.0 pro Windows, macOS a Linux. |

Pokud váš projekt na předchozí generaci závisí, uložte si soubor ZIP k němu. Kteroukoli aplikaci z něj sestavíte i bez internetu.

:::caution

Používejte HARDWARIO Playground **1.6.0**. Verze 1.7.0 a 2.0.0 mají kritickou bezpečnostní zranitelnost: dokud aplikace běží, může kdokoli ve vaší síti číst a měnit soubory ve vašem počítači. Přečtěte si [**bezpečnostní upozornění**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## Všechen starý firmware {#all-firmware}

Název vede na zdrojový kód, číslo pod ním na soubory poslední verze.

**Který firmware má můj uzel?** Řekne vám to jeho alias: je to název firmwaru bez `twr-radio-` a číslo, takže v uzlu `push-button:0` běží `twr-radio-push-button`. Kde je alias jiný, tabulka ho uvádí.

**868, nebo 915 MHz:** soubor s `us915` v názvu je pro Ameriku (915 MHz), soubor bez něj pro Evropu (868 MHz). Hotové soubory pro 915 MHz má brána, tlačítko, klimatický monitor, detektor pohybu a ovladač napájení. [Ostatní si sestavte](#release-build).

### Brána a hotové sady {#firmware-kits}

<div className="firmware-table">

| Firmware | Co dělá | Nový firmware |
|---|---|---|
| [twr-gateway-radio-dongle](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle)<br/>[1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0) | Brána v zařízení Radio Dongle | **Brána** |
| [twr-radio-push-button](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-push-button)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-push-button/v1.6.0) | Tlačítko, orientace a teplota | **Tlačítko** |
| [twr-radio-climate-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-climate-monitor)<br/>[1.8.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-climate-monitor/v1.8.0) | Teplota, vlhkost, osvětlenost a tlak vzduchu z modulu Climate Module nebo z tagů | **Klimatický monitor** |
| [twr-radio-co2-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-co2-monitor)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-co2-monitor/v1.6.0) | CO₂ Module s tagy | **Klimatický monitor** |
| [twr-radio-air-quality-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-air-quality-monitor)<br/>[1.4.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-air-quality-monitor/v1.4.0) | VOC, teplota, vlhkost a tlak vzduchu na modulu LCD Module | **Klimatický monitor** |
| [twr-radio-motion-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-motion-detector)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-motion-detector/v1.7.0) | PIR Module | **Detektor pohybu a vibrací** |
| [twr-radio-flood-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-flood-detector)<br/>[1.5.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-flood-detector/v1.5.0) | Až tři sondy LD-81 na modulu Sensor Module | **Počítadlo a půdní čidlo** |
| [twr-radio-power-controller](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-power-controller)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-power-controller/v1.7.0) | Relé a LED pásek na modulu Power Module; soubor vyberte podle pásku, například `rgbw144` pro RGBW se 144 LED | **Ovládání relé a světel** |
| [twr-radio-lcd-thermostat](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-lcd-thermostat)<br/>[1.7.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-lcd-thermostat/v1.7.0) | Termostat na modulu LCD Module | **Termostat** |
| [twr-generic-node](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-generic-node)<br/>[1.11.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-generic-node/v1.11.0) | Jeden firmware pro mnoho modulů; soubor `battery` je pro uzly na baterie, `power-module-…` pro Power Module | Podle použitých modulů |

</div>

### Všechno ostatní {#firmware-others}

<details className="plain-details">
<summary>Další senzory a ovladače s rádiem</summary>

<div className="firmware-table">

| Firmware | Co dělá | Nový firmware |
|---|---|---|
| [twr-radio-soil-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-soil-sensor)<br/>[1.6.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-soil-sensor/v1.6.0) | Vlhkost a teplota půdy | **Počítadlo a půdní čidlo** |
| [twr-radio-pulse-counter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pulse-counter)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pulse-counter/v1.1.0) | Impulzy vodoměru, plynoměru nebo elektroměru; alias `radio-pulse-counter` | **Počítadlo a půdní čidlo** |
| [twr-radio-door-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-door-sensor)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-door-sensor/v1.0.0) | Dva kontakty dveří nebo oken | **Počítadlo a půdní čidlo** |
| [twr-radio-1wire-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-1wire-thermometer)<br/>[1.2.1](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-1wire-thermometer/v1.2.1) | Teploměry DS18B20 | **Počítadlo a půdní čidlo** |
| [twr-radio-1wire-thermometer-ice](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-1wire-thermometer-ice)<br/>[1.0.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-1wire-thermometer-ice/v1.0.2) | Teploměry DS18B20 pro nízké teploty |  |
| [twr-radio-ds18b20-with-lcd](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-ds18b20-with-lcd)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-ds18b20-with-lcd/v1.2.0) | Teploměry DS18B20 s modulem LCD Module; alias `printer-temperature-monitor` |  |
| [twr-radio-pt1000-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pt1000-thermometer)<br/>[1.3.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pt1000-thermometer/v1.3.2) | Teploměr PT1000 |  |
| [twr-radio-pool-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-pool-sensor)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-pool-sensor/v1.2.0) | Teplota vody v bazénu, vzduch a světlo; alias `radio-pool-sensor` |  |
| [twr-radio-shock-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-shock-sensor)<br/>[1.1.2](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-shock-sensor/v1.1.2) | Otřesy dveří, stolu nebo stroje | **Detektor pohybu a vibrací** |
| [twr-radio-move-detector](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-move-detector)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-move-detector/v1.1.0) | Pohyb v jedné ose, pro každou jeden soubor; alias `x-axis-detector` | **Detektor pohybu a vibrací** |
| [twr-radio-wind-and-rain-station](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-wind-and-rain-station)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-wind-and-rain-station/v1.1.0) | Rychlost a směr větru, srážky; alias `wind-station` |  |
| [twr-radio-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-maxbotix-ultrasound-distance)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-maxbotix-ultrasound-distance/v1.0.0) | Vzdálenost, ultrazvukový senzor MaxBotix; alias `ultrasound-distance` |  |
| [twr-radio-sensor-module-analog-inputs](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-sensor-module-analog-inputs)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-sensor-module-analog-inputs/v1.0.0) | Napětí na třech vstupech modulu Sensor Module; alias `sensor-module` |  |
| [twr-radio-ir-co2-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-ir-co2-monitor)<br/>[1.0.5](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-ir-co2-monitor/v1.0.5) | Jiný infračervený senzor CO₂ |  |
| [twr-radio-lcd-as504x-absolute-encoder](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-lcd-as504x-absolute-encoder)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-lcd-as504x-absolute-encoder/v1.1.0) | Úhel z enkodéru AS504x, s modulem LCD Module; alias `magnetic-encoder` |  |
| [twr-radio-key-code](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-key-code)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-key-code/v1.2.0) | Klávesnice pro zadání kódu; alias `code-terminal` |  |
| [twr-radio-modbus-relay](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-modbus-relay)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-modbus-relay/v1.1.0) | Osm relé na RS-485; alias `twr-rs485-relay` |  |
| [twr-radio-window-servo-control](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-window-servo-control)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-window-servo-control/v1.1.0) | Servo, které otevírá okno; alias `window-servo` |  |
| [twr-radio-stem-power-controller](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-stem-power-controller)<br/>[1.0.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-stem-power-controller/v1.0.0) | Ovladač napájení do školní třídy |  |
| [twr-radio-presenter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-presenter)<br/>[1.3.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-radio-presenter/v1.3.0) | Tlačítko jako dálkové ovládání prezentace; alias `radio-presenter` |  |
| [twr-radio-led-strip-sound-level-meter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-radio-led-strip-sound-level-meter)<br/>jen zdrojový kód | Hladina zvuku na LED pásku; alias `noise` |  |

</div>

</details>

<details className="plain-details">
<summary>LoRaWAN</summary>

Nic z toho zatím nemá nový firmware. Jak uzly nastavit, je v části [Uzly s LoRa](#lora).

<div className="firmware-table">

| Firmware | Co dělá |
|---|---|
| [twr-lora-climate-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-climate-monitor)<br/>[1.5.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-climate-monitor/v1.5.0) | Teplota, vlhkost, osvětlenost a tlak vzduchu |
| [twr-lora-push-button](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-push-button)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-push-button/v1.2.0) | Tlačítko |
| [twr-lora-1wire-thermometer](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-1wire-thermometer)<br/>[1.3.1](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-1wire-thermometer/v1.3.1) | Teploměry DS18B20 |
| [twr-lora-ds18b20-with-lcd](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-ds18b20-with-lcd)<br/>jen zdrojový kód | Teploměry DS18B20 s modulem LCD Module |
| [twr-lora-soil-moisture-sensor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-soil-moisture-sensor)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-soil-moisture-sensor/v1.1.0) | Vlhkost půdy |
| [twr-lora-pulse-counter](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-pulse-counter)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-pulse-counter/v1.2.0) | Impulzy měřiče |
| [twr-lora-air-quality-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-air-quality-monitor)<br/>jen zdrojový kód | Kvalita vzduchu |
| [twr-lora-iaq-monitor](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-iaq-monitor)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-iaq-monitor/v1.1.0) | Kvalita vzduchu v místnosti |
| [twr-lora-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-maxbotix-ultrasound-distance)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-maxbotix-ultrasound-distance/v1.1.0) | Vzdálenost, ultrazvukový senzor MaxBotix |
| [twr-lora-class-c-relay](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-class-c-relay)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-class-c-relay/v1.2.0) | Relé, které stále naslouchá (třída C) |
| [twr-lora-tester](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-tester)<br/>[1.13.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-tester/v1.13.0) | Tester pokrytí sítě LoRaWAN |
| [twr-lora-tester-lcd-gps-ttnmapper](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lora-tester-lcd-gps-ttnmapper)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lora-tester-lcd-gps-ttnmapper/v1.1.0) | Tester s modulem LCD Module a GPS pro TTN Mapper |

</div>

</details>

<details className="plain-details">
<summary>Bez rádia, ukázky a příklady</summary>

<div className="firmware-table">

| Firmware | Co dělá |
|---|---|
| [twr-skeleton](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-skeleton)<br/>jen zdrojový kód | Prázdný projekt, ze kterého vyjdete s vlastním firmwarem |
| [twr-lcd-clock-with-stopwatch](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lcd-clock-with-stopwatch)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lcd-clock-with-stopwatch/v1.1.0) | Hodiny a stopky na modulu LCD Module |
| [twr-lcd-maxbotix-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-lcd-maxbotix-ultrasound-distance)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-lcd-maxbotix-ultrasound-distance/v1.1.0) | Vzdálenost na modulu LCD Module |
| [twr-infra-grid-lcd-mirror](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-infra-grid-lcd-mirror)<br/>[1.2.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-infra-grid-lcd-mirror/v1.2.0) | Tepelný obraz z modulu Infra Grid Module na modulu LCD Module |
| [twr-game-snake](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-game-snake)<br/>[1.3.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-game-snake/v1.3.0) | Hra Snake na modulu LCD Module |
| [twr-ping-pong-table](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-ping-pong-table)<br/>[1.1.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-ping-pong-table/v1.1.0) | Skóre stolního tenisu na LED pásku |
| [twr-gps-demo](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gps-demo)<br/>jen zdrojový kód | GPS Module |
| [twr-usb-rs485-module](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-usb-rs485-module)<br/>jen zdrojový kód | Převod USB na RS-485 |
| [twr-usb-hc-sr04-ultrasound-distance](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-usb-hc-sr04-ultrasound-distance)<br/>jen zdrojový kód | Vzdálenost ze senzoru HC-SR04 po USB |
| [twr-at-universal-tester](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-at-universal-tester)<br/>jen zdrojový kód | Tester z naší výroby |
| [twr-tester-chester-x0](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-tester-chester-x0)<br/>jen zdrojový kód | Tester z naší výroby |

</div>

</details>

## Jak udržet stávající síť v chodu {#keeping-an-existing-network-running}

Každý uzel posílá své zprávy rádiem do zařízení Radio Dongle. Aplikace nebo na serveru služba `bcg` z nich dělá zprávy MQTT a všechno ostatní pracuje s nimi.

```mermaid
flowchart LR
  N([Core Module]) <-->|868 / 915 MHz| D[Radio Dongle]
  D <-->|USB| P["HARDWARIO Playground<br/>/ bcg"]
  P <-->|MQTT| B[MQTT broker]
  B <--> R[Node-RED]
  B <--> H[Home Assistant]
  classDef hero stroke-width:1.5px;
  classDef ext stroke-dasharray:4 3;
  class P hero;
  class H ext;
```

### HARDWARIO Playground {#playground}

| Záložka | K čemu je |
|---|---|
| **Devices** | Připojí Radio Dongle; páruje, přejmenuje a odebere uzly. |
| **Bridge** | Připojí [Bridge Module](hardware-modules/about-bridge-module.md). |
| **Messages** | Ukazuje zprávy MQTT a umí zprávu odeslat. |
| **Functions** | Node-RED 3.0, ve kterém spojujete zprávy s akcemi. |
| **Dashboard** | Ukazuje stránku, kterou jste složili z bloků `dashboard`. |
| **Firmware** | Nahraje firmware do desky. |

Aplikace spouští vlastní MQTT broker na portu **1883** a Node-RED na portu **1880**. Oba jsou přístupné jen programům na stejném počítači a nemají heslo. Ve webovém prohlížeči na tomto počítači je editor na adrese `http://127.0.0.1:1880` a dashboard na `http://127.0.0.1:1880/ui`. Pokud už na portu 1883 běží jiný broker, aplikace použije ten.

**Hotová flow.** Na záložce **Functions** otevřete menu vpravo nahoře, zvolte **Import** a potom **Local**. Jsou tam čtyři: CO2 Monitor, Climate Monitor, Motion Detector a Power Controller. Každé kreslí své hodnoty na záložku **Dashboard**:

<img className="app-screenshot" src="/img/previous-generation/dashboard-tab.webp" alt="Dashboard v HARDWARIO Playground: ručičkové ukazatele teploty, CO2 a vlhkosti a graf CO2 za celý den" width="695" height="648" loading="lazy" />

<details className="plain-details">
<summary>Příklad: tlačítko přepíná relé</summary>

Každý krátký stisk tlačítka `push-button:0` zapne nebo vypne relé uzlu `power-controller:0`. Text zkopírujte, na záložce **Functions** zvolte v menu **Import**, vložte ho, klikněte na **Import** a potom na **Deploy**.

```json
[
  {"id": "b1", "type": "mqtt in", "name": "Button clicked", "topic": "node/push-button:0/push-button/-/event-count", "qos": "1", "broker": "mq", "x": 160, "y": 80, "wires": [["f1"]]},
  {"id": "f1", "type": "function", "name": "Switch over", "func": "const on = !context.get(\"on\");\ncontext.set(\"on\", on);\nmsg.payload = on;\nreturn msg;", "outputs": 1, "x": 360, "y": 80, "wires": [["o1"]]},
  {"id": "o1", "type": "mqtt out", "name": "Relay", "topic": "node/power-controller:0/relay/-/state/set", "qos": "1", "retain": "false", "broker": "mq", "x": 530, "y": 80, "wires": []},
  {"id": "mq", "type": "mqtt-broker", "name": "", "broker": "127.0.0.1", "port": "1883", "keepalive": "60", "cleansession": true}
]
```

</details>

**Záloha.** Vaše flow jsou v souboru `node-red/flows.json`, jejich hesla v `node-red/flows_cred.json` a nastavení aplikace v `settings.json`. Zkopírujte si celou složku:

| Systém | Složka |
|---|---|
| Windows | `%APPDATA%\HARDWARIO Playground` |
| macOS | `~/Library/Application Support/HARDWARIO Playground` |
| Linux | `~/.config/HARDWARIO Playground` |

### Nahrání firmwaru {#installing-firmware}

HARDWARIO Playground i `bcf` mají seznam starého firmwaru a vybraný firmware si samy stáhnou. Soubory jsou i v [tabulce níže](#all-firmware).

<Tabs groupId="legacy-flash">
<TabItem value="app" label="HARDWARIO Playground">

1. Připojte desku kabelem USB. Pokud je to Radio Dongle, nejdřív klikněte na záložce **Devices** na **Disconnect**.
2. Otevřete záložku **Firmware** a vyberte firmware a jeho verzi. Vlastní soubor `.bin` otevřete třemi tečkami vedle volby **Show all**.
3. V poli **Device** vyberte desku a klikněte na **Flash firmware**.

<img className="app-screenshot" src="/img/previous-generation/playground-firmware.webp" alt="Záložka Firmware v HARDWARIO Playground: tlačítko se třemi tečkami vedle volby Show all otevře soubor" width="981" height="587" loading="lazy" />

</TabItem>
<TabItem value="bcf" label="Příkazová řádka">

Nástroj `bcf` nainstaluje [`uv`](https://docs.astral.sh/uv/). Zadáte mu název ze seznamu, soubor nebo webovou adresu:

```bash
uv tool install bcf
bcf devices
bcf flash --device /dev/ttyUSB0 hardwario/twr-radio-push-button:latest
```

Ve Windows je port například `COM3`. Úplně první příkaz skončí chybou `Error load source yml`; spusťte ho ještě jednou. Další užitečné příkazy:

| Příkaz | Co udělá |
|---|---|
| `bcf search radio` | Vypíše firmware, který má v názvu `radio`. |
| `bcf flash --device PORT --log firmware.bin` | Nahraje firmware a ukáže jeho log. |
| `bcf flash --device PORT --erase-eeprom firmware.bin` | Smaže navíc paměť se spárováním a nastavením. |
| `bcf log --device PORT` | Ukáže log desky. |
| `bcf reset --device PORT` | Restartuje desku. |
| `bcf eeprom --device PORT --read memory.bin` | Uloží paměť se spárováním a nastavením do souboru. |

</TabItem>
<TabItem value="dfu" label="Core Module R1.x">

Core Module R1.x má dvě tlačítka a vlastní USB. Potřebuje program `dfu-util`, [**režim DFU**](hardware-modules/about-core-module.md#core-module-r1x) a volbu `--dfu`:

```bash
bcf flash --dfu firmware.bin
```

</TabItem>
</Tabs>

### Spárování uzlu {#pairing-a-node}

Uzel žádá o spárování jen při svém startu. Proto musíte nejdřív odpojit jeho napájení.

1. Odpojte uzel od napájení: vyjměte baterie, odpojte kabel USB nebo napájecí adaptér.
2. V aplikaci HARDWARIO Playground otevřete záložku **Devices**, připojte Radio Dongle a klikněte na **Start pairing**. Tlačítko zčervená.
3. Připojte napájení uzlu. Jeho LED se na dvě sekundy rozsvítí, LED zařízení Radio Dongle na jednu sekundu a uzel se objeví v seznamu.
4. Opakujte to s dalšími uzly a potom párování ukončete stejným tlačítkem.

Jeden Radio Dongle pojme 31 uzlů. Když je plný, jeho LED svítí pět sekund a uzel se nepřidá: odeberte některý uzel, který nepoužíváte.

**Jména.** Uzel dostane alias podle svého firmwaru a k němu číslo, například `push-button:0`. Tlačítkem **Rename** mu dáte jiný, například `kitchen`. Alias je součástí každého topicu, proto ho změňte i ve svých flow.

### Jiný počítač, jiný Radio Dongle {#another-computer}

Seznam spárovaných uzlů a jejich jména jsou v paměti zařízení Radio Dongle, ne v počítači.

- **Jiný počítač:** přeneste Radio Dongle, nainstalujte aplikaci a zkopírujte [složku se svými flow](#playground). Nic znovu nepárujete.
- **Jiný Radio Dongle:** nahrajte do něj [`twr-gateway-radio-dongle`](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle) [1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0) a všechny uzly znovu spárujte. Číslování začíná znovu od 0: uzly párujte ve stejném pořadí nebo je přejmenujte a flow měnit nemusíte.
- **Dvě zařízení Radio Dongle** na jednom počítači: aplikace pracuje s jedním. Na serveru spusťte pro každé vlastní `bcg` s vlastním `name`.

### Server bez aplikace {#on-a-server}

Práci aplikace HARDWARIO Playground zastanou na Raspberry Pi nebo jiném stále zapnutém počítači tři programy: MQTT broker Mosquitto, služba brány `bcg` a nástroj `bch`. Příkazy jsou pro Debian, Ubuntu a Raspberry Pi OS.

**1. Nainstalujte programy.** `bcg` potřebuje Python 3.11 nebo starší; `uv` si ho stáhne sám.

```bash
sudo apt install mosquitto mosquitto-clients curl
curl -LsSf https://astral.sh/uv/install.sh | sh
source ~/.local/bin/env
uv tool install --python 3.11 bcg
uv tool install bch
uv tool install bcf
sudo usermod -aG dialout $USER
mkdir -p ~/tower
```

Odhlaste se a znovu přihlaste, aby nová skupina začala platit.

**2. Popište bránu.** Příkazem `ls /dev/serial/by-id/` najděte stálý název zařízení Radio Dongle. Napište soubor `~/tower/bcg.yaml` a tento název dejte na první řádek:

```yaml
device: /dev/serial/by-id/usb-…
name: usb-dongle
mqtt:
  host: 127.0.0.1
  port: 1883
```

**3. Spusťte ji jako službu,** která se zapne s počítačem a po chybě se sama znovu spustí:

```bash
sudo tee /etc/systemd/system/bcg.service <<U
[Unit]
Description=TOWER gateway service (bcg)
After=network.target mosquitto.service

[Service]
User=$USER
ExecStart=$HOME/.local/bin/bcg -c $HOME/tower/bcg.yaml
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
U
sudo systemctl enable --now bcg
journalctl -u bcg -f
```

**4. Spárujte uzly a sledujte jejich zprávy:**

| Příkaz | Co udělá |
|---|---|
| `bch gw list` | Ukáže bránu. |
| `bch pairing --start`, `bch pairing --stop` | Zahájí a ukončí párování. |
| `bch node list` | Ukáže uzly. |
| `bch node rename push-button:0 kitchen` | Dá uzlu jiné jméno. |
| `bch node remove kitchen` | Odebere uzel. |
| `bch sub` | Ukazuje všechny zprávy, `bch sub "node/kitchen/#"` jen zprávy jednoho uzlu. |

**5. Otevřete broker do své sítě,** pokud ho potřebují i jiné počítače. Dokud Mosquitto nenastavíte jinak, přijímá jen programy na stejném počítači. Dejte mu přitom i heslo:

```bash
sudo mosquitto_passwd -c /etc/mosquitto/passwd tower
sudo chown mosquitto: /etc/mosquitto/passwd
sudo tee /etc/mosquitto/conf.d/tower.conf <<U
listener 1883
password_file /etc/mosquitto/passwd
U
sudo systemctl restart mosquitto
```

Potom v souboru `bcg.yaml` přidejte pod `mqtt:` řádky `username: tower` a `password: …`, soubor ochraňte příkazem `chmod 600 ~/tower/bcg.yaml` a službu restartujte příkazem `sudo systemctl restart bcg`. Nástroj `bch` má volby `--mqtt-username` a `--mqtt-password`.

Node-RED pro vaše flow v tom není; nainstalujete ho podle jeho [**návodu pro Raspberry Pi**](https://nodered.org/docs/getting-started/raspberrypi). Potom do něj importujte soubor `flows.json` z aplikace.

### Home Assistant {#home-assistant}

Home Assistant čte uzly z brokeru. Potřebuje integraci **MQTT** připojenou k vašemu brokeru a několik řádků v souboru `configuration.yaml`:

```yaml
mqtt:
  sensor:
    - name: Living room temperature
      unique_id: climate_monitor_0_temperature
      state_topic: node/climate-monitor:0/thermometer/0:0/temperature
      unit_of_measurement: "°C"
      device_class: temperature
  switch:
    - name: Heater
      unique_id: power_controller_0_relay
      state_topic: node/power-controller:0/relay/-/state
      command_topic: node/power-controller:0/relay/-/state/set
      payload_on: "true"
      payload_off: "false"
```

Broker v aplikaci HARDWARIO Playground je přístupný jen ze stejného počítače. Pokud Home Assistant běží jinde, použijte [server](#on-a-server).

### Grafy a historie {#history}

Záložka **Dashboard** své grafy zapomene, když aplikaci zavřete. Aby hodnoty zůstaly, zapisuje je nástroj [`mqtt2influxdb`](https://github.com/hardwario/mqtt2influxdb) do databáze InfluxDB a Grafana je kreslí. Verze 2 je pro InfluxDB 3, verze 1.5.2 pro InfluxDB 1.x. Dřívější návody jsou v archivu: [ukládání zpráv MQTT](https://github.com/hardwario/tower-legacy/tree/main/documentation/command-line-tools/mqtt-to-influx-db.md) a [Grafana](https://github.com/hardwario/tower-legacy/tree/main/documentation/platform-integrations/grafana-visualization.md).

## Topicy MQTT {#mqtt-topics}

- `{id}` je alias uzlu, například `push-button:0`, nebo jeho ID z 12 hexadecimálních číslic.
- `{name}` je název brány, u zařízení Radio Dongle `usb-dongle`.
- Každý obsah zprávy je JSON: text je v uvozovkách (`"#250000"`), prázdný obsah znamená `null`.

Vyzkoušejte si to na počítači s aplikací. První příkaz ukazuje všechno, co uzly hlásí, druhý zapne relé:

```bash
mosquitto_sub -v -t 'node/#'
mosquitto_pub -t 'node/power-controller:0/relay/-/state/set' -m 'true'
```

### Co uzly hlásí {#node-topics}

| Hodnota | Topic |
|---|---|
| Firmware a jeho verze | `node/{id}/info` |
| Napětí baterie (V) | `node/{id}/battery/-/voltage` |
| Teplota, Core Module (°C) | `node/{id}/thermometer/0:1/temperature` |
| Teplota, Climate Module nebo tag (°C) | `node/{id}/thermometer/0:0/temperature` |
| Teplota nastavená na termostatu (°C) | `node/{id}/thermometer/set-point/temperature` |
| Relativní vlhkost (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Osvětlenost (lx) | `node/{id}/lux-meter/0:0/illuminance` |
| Tlak vzduchu (Pa), nadmořská výška (m) | `node/{id}/barometer/0:0/pressure`, `…/altitude` |
| CO₂ (ppm) | `node/{id}/co2-meter/-/concentration` |
| Tlačítko: krátké stisky, dlouhé stisky, délka stisku | `node/{id}/push-button/-/event-count`, `…/hold-count`, `…/hold-duration` |
| Tlačítka modulu LCD Module | `node/{id}/push-button/lcd:left/event-count`, `…/lcd:right/event-count` |
| Pohyb | `node/{id}/pir/-/event-count` |
| Vibrace | `node/{id}/accelerometer/-/event-count` |

V zápisu `0:4` je první číslo sběrnice I²C a druhé označuje revizi senzoru a jeho adresu.

**Jak často?** Většina uzlů měří každých několik sekund a hlásí hodnoty každých 15 minut, nebo hned, když se změní: teplota o 0,2 °C, u detektoru pohybu o 1 °C. CO₂ a vlhkost půdy chodí každých 5 minut, pohyb nejvýš jednou za minutu, napětí baterie jednou za hodinu. Po startu se uzel na čas hlásí častěji.

### Topicy jednotlivých aplikací {#application-topics}

<details className="plain-details">
<summary>Zobrazit topicy</summary>

| Alias | Topicy za `node/{id}/` |
|---|---|
| `1wire-thermometer` | `thermometer/{sensor}/temperature`, s adresou každého DS18B20 |
| `soil-sensor` | `soil-sensor/{sensor}/temperature`, `…/moisture`, `…/raw` |
| `radio-pulse-counter` | `pulse-counter/a/count`, každých 5 minut |
| `flood-detector` | `flood-detector/a/alarm`, `…/b/alarm`, `…/c/alarm`: `true` nebo `false` |
| `door-sensor` | `door-sensor/a/state`, `…/b/state`: `true` je otevřeno |
| `air-quality-monitor` | `voc-lp-sensor/0:0/tvoc` (ppb) |
| `motion-detector` | `presence/-/state`, `presence/-/events`, `orientation` |
| `push-button` | `orientation` |
| `co2-monitor` | `co2-meter/-/calibration`: `"start"`, zbývající kroky, `"end"` |
| `wind-station` | `wind/speed/current`, `wind/speed/maximal`, `wind/direction/degrees`, `rainfall/interval/mm`, `rainfall/total/mm`, `battery/standard/voltage` nebo `battery/mini/voltage` |
| `ultrasound-distance` | `distance/-/centimeters` |
| `pt1000-thermometer` | `temperature`, `battery/warning` |
| `sensor-module` | `sensormodule/a/voltage`, `…/b/voltage`, `…/c/voltage` |
| `ir-co2-monitor` | `concentration`, `concentration/ppm`, `temperature` |
| `magnetic-encoder` | `encoder/-/rotation` |
| `code-terminal` | `code` |
| `window-servo` | `servo/-/opened`, `servo/-/closed`, `servo/-/safety-stop` |
| `twr-rs485-relay` | k nastavení: `rs485-relay/q1/state/set` až `…/q8/state/set` |
| `stem-power-controller` | k nastavení: `led-strip/0/color/set` až `led-strip/10/color/set` |

</details>

### Co můžete nastavit {#set-topics}

| Co | Topic | Příklad |
|---|---|---|
| Relé, Power Module | `node/{id}/relay/-/state/set`, `…/get` | `true` |
| Relé, Relay Module | `node/{id}/relay/0:0/state/set`, `…/get` | `false` |
| Druhý Relay Module | `node/{id}/relay/0:1/state/set`, `…/get` | `true` |
| Impulz, Relay Module (ms) | `node/{id}/relay/0:0/pulse/set` | `{"duration": 200, "direction": true}` |
| LED, Core Module | `node/{id}/led/-/state/set`, `…/get` | `true` |
| LED pásek: jas (%) | `node/{id}/led-strip/-/brightness/set` | `50` |
| LED pásek: barva, v závorce bílá | `node/{id}/led-strip/-/color/set` | `"#250000"`, `"#250000(80)"` |
| LED pásek: části | `node/{id}/led-strip/-/compound/set` | `[20, "#ff0000", 20, "#00ff00"]` |
| LED pásek: efekt | `node/{id}/led-strip/-/effect/set` | `{"type": "rainbow", "wait": 50}` |
| LED pásek: teploměr | `node/{id}/led-strip/-/thermometer/set` | `{"temperature": 22.5, "min": -20, "max": 50}` |
| LCD Module: text | `node/{id}/lcd/-/text/set` | `{"x": 5, "y": 10, "text": "HARDWARIO", "font": 15}` |
| LCD Module: smazání | `node/{id}/lcd/-/screen/clear` | |

- Efekty jsou `test`, `rainbow`, `rainbow-cycle`, `theater-chase-rainbow` a s barvou `color` také `color-wipe`, `theater-chase`, `stroboscope`, `icicle` a `pulse-color`.
- Velikosti písma jsou 11, 13, 15, 24, 28 a 33.
- Uzel na baterie spí a příkaz slyší jen chvíli po své vlastní zprávě. Relé a LED pásek jsou pro uzly se stálým napájením, které naslouchají pořád.

### Brána {#gateway-topics}

| Co | Topic a obsah | Odpověď |
|---|---|---|
| O bráně | `gateway/all/info/get` | `gateway/{name}/info` |
| Zahájit párování | `gateway/{name}/pairing-mode/start` | `gateway/{name}/attach` s ID každého nového uzlu |
| Ukončit párování | `gateway/{name}/pairing-mode/stop` | `gateway/{name}/pairing-mode` |
| Seznam uzlů | `gateway/{name}/nodes/get` | `gateway/{name}/nodes` |
| Přidat uzel | `gateway/{name}/nodes/add` `"{id}"` | `gateway/{name}/attach` |
| Odebrat uzel | `gateway/{name}/nodes/remove` `"{id}"` | `gateway/{name}/detach` |
| Odebrat všechny uzly | `gateway/{name}/nodes/purge` | `gateway/{name}/nodes` |
| Přejmenovat uzel | `gateway/{name}/alias/set` `{"id": "{id}", "alias": "kitchen"}` | `gateway/{name}/alias/set/ok` |

## Uzly s LoRa {#lora}

Uzel s modulem [**LoRa Module**](hardware-modules/about-lora-module.md) nastavíte po USB. Připojte jeho Core Module a otevřete jeho sériový port v programu terminálu: 115200 baudů, 8N1, každý řádek zakončený znaky CR a LF. Potom uzel se stejnými hodnotami zaregistrujte ve své síti LoRaWAN.

| Příkaz | Co udělá |
|---|---|
| `AT$HELP` | Vypíše příkazy firmwaru. |
| `AT$DEVEUI?` | Ukáže DevEUI uzlu. |
| `AT$APPEUI=…`, `AT$APPKEY=…` | Nastaví AppEUI a AppKey pro aktivaci OTAA. |
| `AT$MODE=1` | Aktivace OTAA; `0` je ABP. |
| `AT$BAND=5` | EU868; `8` je US915. |
| `AT$NWK=1` | Veřejná síť, například The Things Network; `0` je privátní. |
| `AT$JOIN` | Připojí uzel k síti a odpoví `$JOIN_OK` nebo `$JOIN_ERROR`. |

Pokud se uzel nepřipojí, zkontrolujte nejdřív `AT$NWK`: je to nejčastější příčina. `AT$DEBUG=1` ukazuje komunikaci s modemem, `AT$FRESET` vrátí modem do továrního nastavení.

Obsah zpráv každého firmwaru popisuje README v [jeho složce](https://github.com/hardwario/tower-legacy/tree/main/applications), často je vedle něj i hotový dekodér v Pythonu nebo JavaScriptu (soubory jako `decode.py`, `decoder.js` nebo `ttn.js`).

## Sestavení firmwaru {#building-the-firmware}

Potřebujete Git, CMake, Ninja a GNU Arm Embedded Toolchain (`arm-none-eabi-gcc`).

```bash
git clone https://github.com/hardwario/tower-legacy.git
cd tower-legacy/applications/twr-radio-push-button
cmake -B obj/debug -G Ninja -DTYPE=debug -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/debug
bcf flash --device /dev/ttyUSB0 --log out/debug/firmware.bin
```

V každé aplikaci je `sdk` odkaz na složku `sdk/twr-sdk`. Ve Windows ho nahraďte kopií této složky. Pro vlastní firmware si zkopírujte složku `twr-skeleton`; váš kód patří do souboru `src/application.c`.

**Jak se SDK naučit:** přečtěte si [průvodce](https://github.com/hardwario/tower-legacy/tree/main/documentation/firmware-sdk) a jeho 29 [návodů](https://github.com/hardwario/tower-legacy/tree/main/documentation/firmware-sdk/how-to), od tlačítka po půdní senzor, a vyzkoušejte [příklady](https://github.com/hardwario/tower-legacy/tree/main/sdk/twr-sdk/_examples).

**Ve VS Code** má rozšíření [**HARDWARIO TOWER**](https://marketplace.visualstudio.com/items?itemName=HARDWARIO.hardwario-tower) tlačítka pro stejné kroky: sestavení, nahrání, log a ladění se sondou J-Link.

### Release a 915 MHz {#release-build}

Sestavení typu debug ukazuje log. Release je menší, po chybě se sám restartuje a hlásí svou verzi:

```bash
FW_VERSION=v1.0.0 cmake -B obj/release -G Ninja -DTYPE=release -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/release
```

Výsledek je `out/release/firmware.bin`. Pro Ameriku napište před příkaz `cmake` ještě `BAND=915`. Všechny desky sítě včetně zařízení Radio Dongle musí mít stejné pásmo.

### Když váš projekt nenajde SDK {#sdk-link}

Projekty této generace mají SDK jako submodul Gitu z repozitáře, který už není. Nový klon pak skončí s prázdnou složkou `sdk`. Nahraďte odkaz soubory:

```bash
git clone --depth 1 https://github.com/hardwario/tower-legacy.git
cd my-project
git rm --cached sdk
rm -rf sdk .gitmodules
cp -R ../tower-legacy/sdk/twr-sdk sdk
git add -A -f sdk
git commit -am "SDK as plain files"
```

Pokud má váš projekt i jiné submoduly, soubor `.gitmodules` nechte a smažte v něm jen část o `sdk`.

Tak dostanete poslední SDK z října 2023. Starší projekt se s ním nemusí sestavit, hlavně projekt se souborem `Makefile`, který SDK od září 2022 nemá. Takový projekt potřebuje svou vlastní verzi SDK. Je v souboru `tower-legacy.zip`, který má celou historii:

```bash
cd my-project
git config submodule.sdk.url "/path/to/tower-legacy/sdk/twr-sdk"
git -c protocol.file.allow=always submodule update --init
```

**Kód s předponou `bc_`** je z doby před prosincem 2020, kdy se funkce přejmenovaly na `twr_`. Přepisovat ho nemusíte: vložte do něj soubor `bcl.h`, který poslední SDK stále má a který staré názvy překládá.

## Když něco nefunguje {#troubleshooting}

| Co vidíte | Co s tím |
|---|---|
| Radio Dongle není v seznamu | Zkuste jiný kabel a port. V Linuxu přidejte svého uživatele do skupiny `dialout`. Ve Windows nainstalujte [**ovladač FTDI**](https://ftdichip.com/drivers/vcp-drivers/). |
| **Connect** skončí chybou | Port používá jiný program: zavřete TOWER Playground, `bcg` nebo terminál. Když to nepomůže, nahrajte do zařízení Radio Dongle [`twr-gateway-radio-dongle`](https://github.com/hardwario/tower-legacy/tree/main/applications/twr-gateway-radio-dongle) [1.15.0](https://github.com/hardwario/tower-legacy/tree/main/binaries/twr-gateway-radio-dongle/v1.15.0). |
| Uzel se při párování neobjeví | Než začnete, musí být jeho napájení odpojené a párování zapnuté. Zkontrolujte, že uzel i Radio Dongle mají firmware stejné generace a stejného pásma. |
| LED zařízení Radio Dongle svítí pět sekund | Radio Dongle je plný: pojme 31 uzlů. |
| Po přejmenování uzlu přestaly chodit zprávy | Jméno je součástí topicu. Změňte ho ve svých flow. |
| Relé nereaguje | Obsah zprávy musí být `true` nebo `false`, ne `on` nebo `1`. Uzel potřebuje stálé napájení a firmware, který naslouchá, například `twr-radio-power-controller`. |
| Teplota chodí jen občas | To je v pořádku: viz [jak často se uzly hlásí](#node-topics). |
| CO₂ je příliš vysoké nebo nízké | Zkalibrujte ho (firmware `twr-radio-co2-monitor`): vezměte uzel ven a podržte jeho tlačítko. LED bliká asi 36 minut; nechte tam uzel, dokud nepřestane. Dalším podržením kalibraci ukončíte dřív. |
| Seznam na záložce **Firmware** je prázdný | Aplikace si ho stahuje při spuštění. Připojte počítač k internetu a aplikaci spusťte znovu, nebo [nahrajte firmware ze souboru](#installing-firmware). |
| Flow se nespustí nebo aplikace hlásí port 1883 | Na počítači běží jiný broker, třeba i TOWER Playground. Jeden z nich zavřete. |
| LED desky opakuje krátká a dlouhá bliknutí jako SOS | Firmware se zastavil na chybě. Důvod ukáže `bcf log`. |
| `bcg` se nenainstaluje | Potřebuje Python 3.11 nebo starší: `uv tool install --python 3.11 bcg`. |

Nenašli jste, co hledáte? Podívejte se do [**dřívější dokumentace**](https://github.com/hardwario/tower-legacy/tree/main/documentation) nebo se zeptejte na [**fóru HARDWARIO**](https://forum.hardwario.com).
