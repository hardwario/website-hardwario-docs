---
slug: /
title: FIBER
sidebar_label: Úvod
description: "FIBER je průmyslová brána IoT na modulu Raspberry Pi Compute Module 4 s osmi porty 1-Wire, rádiem sub-GHz, displejem a otevřenou platformou FIBER."
---
import ProductSpin from '@site/src/components/ProductSpin';

# FIBER {#fiber}

**FIBER** je průmyslová brána IoT postavená na modulu **Raspberry Pi Compute Module 4**. Má **osm
portů 1-Wire** pro kabelové teplotní sondy, **rádio 868/915 MHz** pro bezdrátové uzly, displej se
třemi tlačítky a bzučákem a **Power over Ethernet** se záložní baterií.

Běží na něm **Raspberry Pi OS** s otevřenou **platformou FIBER**. Nastavíte ho ze svého počítače
v aplikaci **FIBER Setup**, zaškrtnete součásti, které chcete (broker MQTT, Node-RED, ChirpStack),
a svou aplikaci stavíte na systému, který už je propojený: každá sonda, tlačítko i rádiový uzel jsou
na MQTT a plný přístup root k běžnému Linuxu vám zůstává.

<ProductSpin width={329} product="fiber" variants={[{id: "basic", label: "FIBER"}]} ratio={1157 / 960} caption="Na ukázce: FIBER" />

## Rychlé odkazy {#quick-links}

* [**Rychlý průvodce**](/fiber/first-steps/): od vybalení k prvnímu měření asi za 15 minut.
* [**Instalace**](/fiber/installation/): FIBER Setup krok za krokem, jeho nastavení a co dělat po prvním startu.
* [**Součásti**](/fiber/components/): co přináší platforma FIBER a jak každou její část zapnout nebo vypnout.
* [**MQTT API**](/fiber/mqtt/): topicy a požadavky, které používají vaše vlastní programy.
* [**Popis hardwaru**](/fiber/category/hardware-description/): deska, její rozhraní a technické specifikace.
* [**Seznam změn**](/fiber/changelog/): vydání aplikace FIBER Setup a platformy FIBER.

## Jak spolu části souvisejí {#how-it-fits-together}

```mermaid
flowchart LR
  P[1-Wire probes] --> A
  T[TOWER nodes] -->|868 MHz| A
  G[LoRaWAN gateways] -->|UDP 1700| C
  subgraph FIBER
    A[FIBER agent] <--> M[Mosquitto]
    C[ChirpStack] --> M
    N[Node-RED and its dashboard] <--> M
  end
  M <-->|MQTT| Y[Your systems]
```

- **Agent FIBER** spravuje desku: čte sondy, ovládá displej, tlačítka, bzučák a stavové LED,
  obsluhuje rádio a všechno to zveřejňuje na MQTT pod `fiber/`.
- **Mosquitto** je broker, přes který spolu všechno komunikuje, na zařízení FIBER a, pokud to
  povolíte, i z vaší sítě.
- **Node-RED** přichází s dashboardem a s flow, který už teploměry zobrazuje.
- **ChirpStack** je síťový server LoRaWAN pro brány ve vaší síti a s kartou koncentrátoru
  v zařízení FIBER i samotná brána.

Každá z těchto částí je součást, kterou vyberete v aplikaci FIBER Setup a později ji můžete zapnout
nebo vypnout. Viz [Součásti](/fiber/components/).

## Typické využití {#typical-use-cases}

- Monitorování prostředí v nemocnicích: na odděleních, v lékárnách a skladech
- Monitorování farmaceutického chladového řetězce se záznamem historie teplot a upozorněním na odchylky
- Monitorování chladicích zařízení v maloobchodě, aby se zboží nezkazilo
- Laboratorní prostředí vyžadující přesnou regulaci teploty
- Monitorování teploty v energetické infrastruktuře (transformátory, rozvaděče)
- Výroba: vícebodové monitorování procesních teplot na výrobních linkách

## Klíčové vlastnosti {#key-features}

| Vlastnost | Popis |
|---|---|
| **Nastavení z počítače** | FIBER Setup pro Windows, macOS a Linux zapíše systém přes USB, až do osmi zařízení FIBER najednou. První start nepotřebuje internet. |
| **Otevřený software** | Raspberry Pi OS Lite (64bitový) s platformou FIBER pod licencí MIT. Plný přístup root, žádné kontejnery, které by překážely. |
| **Kabelové sondy** | Osm nezávislých portů 1-Wire pro sondy DS18B20, každý s vlastním spínatelným napájením a stavovou LED. |
| **Bezdrátové uzly** | Rádio 868/915 MHz: už dnes brána pro uzly HARDWARIO TOWER, podpora senzorů STICKER se připravuje. |
| **LoRaWAN** | ChirpStack přímo na zařízení FIBER, pro brány ve vaší síti nebo kartu koncentrátoru RAK5146 ve slotu mini-PCIe. |
| **Místní ovládání** | Podsvícený displej s pěti stránkami a nabídkou, tři tlačítka, bzučák a stavová LED u každého portu. |
| **Všechno na MQTT** | Sondy, tlačítka, displej, bzučák, LED i rádiové uzly přes jedno zdokumentované API. I přes TLS, jako nastavení. |
| **Flexibilní konektivita** | Gigabitový Ethernet, Wi-Fi, Bluetooth Low Energy a volitelně modem LTE. |
| **Power over Ethernet** | IEEE 802.3af, se záložní baterií Li-ion. |
| **Průmyslové provedení** | Provozní teplota –20 °C až +60 °C, postaveno na modulu Compute Module 4. |

## Otevřený zdrojový kód {#open-source}

Obě části softwaru najdete na GitHubu pod licencí MIT:

- [**hardwario/fiber-setup**](https://github.com/hardwario/fiber-setup): FIBER Setup, aplikace pro počítač a její příkazový řádek.
- [**hardwario/fiber-platform**](https://github.com/hardwario/fiber-platform): všechno, co běží na zařízení FIBER, od součástí po agenta a firmware obou mikrokontrolérů desky.

V obou repozitářích jsou vítána hlášení problémů (issues) i pull requesty.
