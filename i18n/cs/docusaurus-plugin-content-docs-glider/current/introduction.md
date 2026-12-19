---
slug: /
title: GLIDER
sidebar_label: Úvod
description: "HARDWARIO GLIDER je kompaktní IoT zařízení pro LTE-M a NB-IoT postavené na SoC Nordic nRF9151, připravené pro HARDWARIO Cloud."
---
import Image from '@theme/IdealImage';

# GLIDER {#glider}

**HARDWARIO GLIDER** je kompaktní IoT zařízení **LTE-M / NB-IoT** postavené na SoC Nordic **nRF9151**. Je určené k dlouhodobému a úspornému monitorování teploty, čítačů impulzů, událostí bezpotenciálových kontaktů a zařízení **Modbus RTU**. Z výroby je nastavené pro komunikaci s **HARDWARIO Cloud**.

:::tip
### Než zařízení GLIDER zprovozníte, přečtěte si [**Rychlého průvodce**](first-steps) {#to-get-your-glider-running-read-the-quick-start-guide}
:::

<div className="device-photo" style={{"--dp-w": "331px"}}>

<img src="/img/glider.webp" data-zoom-src="/img/glider.webp" alt="GLIDER" />

</div>

## Rychlé odkazy {#quick-links}

* [**Rychlý průvodce**](first-steps.md): Návod k nastavení krok za krokem.
* [**Nastavení HARDWARIO Cloud**](cloud-setup.md): Spárování zařízení s platformou.
* [**Popis hardwaru**](hardware-description.md): Hlavní části a parametry zařízení GLIDER.
* [**Externí senzory**](external-sensors/index.md): Zapojení a konfigurace externích senzorů.
* [**Nahrání firmwaru**](firmware-flashing/index.md): Možnosti nahrání firmwaru do zařízení.
* [**Přístup ke konzoli**](category/console-access): Komunikace se zařízením GLIDER přes USB-C nebo J-Link.
* [**Konfigurace**](configuration.md): Doladění chování firmwaru.
* [**Příkazy**](category/commands): Jaké příkazy zařízení rozumí.
* [**CBOR payload**](payload.md): Jak zařízení kóduje data odesílaná do cloudu.

## Typické využití {#typical-use-cases}

- Vzdálené monitorování teploty v chladicích řetězcích, skladech nebo sklenících
- Odečet měřidel čítáním impulzů (voda, plyn, elektřina)
- Záznam událostí ze dveří, oken a dalších bezpotenciálových kontaktů
- Integrace průmyslových senzorů Modbus RTU do HARDWARIO Cloud

## Klíčové vlastnosti {#key-features}

| Vlastnost | Popis |
|---|---|
| **Mobilní konektivita** | Kompaktní zařízení LTE-M / NB-IoT na čipu Nordic nRF9151. |
| **Dlouhodobé monitorování** | Úsporné sledování teploty, čítačů impulzů a událostí bezpotenciálových kontaktů. |
| **Podpora Modbus RTU** | Nativní integrace s průmyslovými senzory Modbus RTU. |
| **Připraveno pro HARDWARIO Cloud** | Z výroby je nastavené pro přímé připojení k HARDWARIO Cloud. |
| **Konzole USB-C / J-Link** | Konfigurace a diagnostika přes kteroukoli z nich. |
