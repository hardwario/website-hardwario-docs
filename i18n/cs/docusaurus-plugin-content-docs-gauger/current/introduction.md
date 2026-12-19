---
slug: /
title: GAUGER
description: "GAUGER je konfigurovatelné zařízení s rozhraním Wi-Fi a Ethernet, které čítá impulzy až na čtyřech galvanicky oddělených digitálních vstupech."
sidebar_label: Úvod
---

# GAUGER {#gauger}

**GAUGER** je konfigurovatelné zařízení s rozhraním Wi-Fi a Ethernet, které čítá impulzy až na čtyřech galvanicky oddělených digitálních vstupech.

Zařízení se konfiguruje přes vestavěné webové rozhraní a ovládat ho lze také přes HTTP API. Stavy čítačů můžete číst přes Modbus TCP.

:::tip
### Jak zařízení GAUGER zprovoznit, popisuje návod [**Počáteční konfigurace**](operation-instructions/initial-configuration.md) {#to-get-your-gauger-running-read-the-initial-configuration-guide}
:::

<div className="device-photo" style={{"--dp-w": "300px"}}>

<img src="/img/gauger-intro.webp" data-zoom-src="/img/gauger-intro.webp" alt="GAUGER" />

</div>

## Rychlé odkazy {#quick-links}

* [**Počáteční konfigurace**](operation-instructions/initial-configuration.md): První připojení k zařízení GAUGER a jeho nastavení.
* [**Popis hardwaru**](hardware-description.md): Elektrické a mechanické parametry a specifikace vstupů.
* [**Podrobný popis**](category/detailed-description): Konektory, stavy zařízení, chování DHCP, HTTP API, registry Modbus, napájení.
* [**Návod k obsluze**](category/operation-instructions): Reset konfigurace, vyhledání zařízení, správa firmwaru.
* [**Seznam změn**](changelog): Nejnovější změny firmwaru a platformy.

## Typické využití {#typical-use-cases}

- Měření průtoku vody a spotřeby plynu na těžko dostupných místech
- Počítání osob infračervenými branami v přestupních a dopravních stanicích
- Sledování otáček strojů a výtěžnosti výrobní linky
- Průmyslové IoT měření v budovách a ve městech

## Klíčové vlastnosti {#key-features}

| Vlastnost | Popis |
|---|---|
| **Galvanicky oddělené vstupy** | Až čtyři izolované digitální vstupy pro čítání impulzů. |
| **Připojení přes Ethernet** | Drátová síť 10/100 Base-T. |
| **Připojení přes Wi-Fi** | 2,4 GHz Wi-Fi (802.11 b/g/n). |
| **Montáž na DIN lištu** | Průmyslová krabička na DIN lištu. |
| **Server Modbus TCP** | Čtení stavů čítačů přes Modbus TCP. |
| **Webová konfigurace** | Vestavěné webové rozhraní pro konfiguraci. |
| **HTTP API** | Konfigurační API přes HTTP. |
| **Aktualizace OTA** | Bezdrátová aktualizace firmwaru. |
