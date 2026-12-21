---
slug: /
title: STICKER
sidebar_label: Úvod
description: "STICKER je otevřená IoT platforma na STM32WL s LoRaWAN a volitelným režimem LoRa P2P, která se nastavuje přes NFC v aplikaci HARDWARIO Manager."
---
import Image from '@theme/IdealImage';
import ProductSpin from '@site/src/components/ProductSpin';

# STICKER {#sticker}

**STICKER** je otevřená IoT platforma postavená na STM32WL. Má integrovanou konektivitu LoRaWAN a softwarově volitelný proprietární režim **LoRa P2P**. Od firmwaru **v2.0.0** je režim P2P součástí standardního firmwaru: zařízení v něm komunikuje přímo s modemem **HARDWARIO FIBER** a se zařízením **ProXimos Hub**, takže se hodí i tam, kde není síť LoRaWAN. Je to kompaktní zařízení na baterie s dlouhou výdrží a s hotovými aplikacemi, jako jsou STICKER Clime, Input a Motion.

:::tip
### Jak zařízení STICKER zprovoznit, popisuje [**Rychlý průvodce**](first-steps) {#to-get-your-sticker-running-read-the-quick-start-guide}
:::

<ProductSpin width={176} product="sticker" variants={[{id: "clime", label: "STICKER Clime"}]} caption="Na ukázce: STICKER Clime" />

## Rychlé odkazy {#quick-links}

* [**Rychlý průvodce**](first-steps): Zprovoznění krok za krokem.
* [**Koupit STICKER**](https://www.hardwario.store/cs/sticker): Nákup v našem e-shopu.
* [**Objednací kódy**](/sticker/ordering-codes): Seznam součástí a jejich objednacích čísel.
* [**Popis hardwaru**](/sticker/hardware-description): Technické údaje a přehled hardwaru.
* [**Oficiální stránka produktu**](https://www.hardwario.com/products/sticker/): Funkce a přehled.
* [**Produktové video**](#product-video): Osm důvodů, proč si vybrat STICKER, za tři minuty.
* [**Seznam změn**](changelog): Nejnovější vydání SDK, verze firmwaru a změny v jednotlivých aplikacích.

## Produktové video {#product-video}

Co je STICKER a osm důvodů, proč si ho vybrat, za tři minuty. Každý důvod s odkazy na podrobnosti: [Osm důvodů podrobně](videos-sticker/sticker-product-video.md).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
  <iframe
    src="https://www.youtube.com/embed/dcHrXrVLbD0?rel=0"
    title="HARDWARIO STICKER"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%"
    }}
  ></iframe>
</div>

## Typická použití {#typical-use-cases}

- Sledování a udržování optimální teploty v místnostech kvůli pohodlí a úspoře energie
- Přesné řízení a sledování teploty při kritických výrobních operacích
- Hlídání teploty ve skladech, aby uložené zboží zůstalo ve vhodných podmínkách
- Sledování a regulace teploty ve sklenících pro ideální podmínky pěstování rostlin
- Napojení na PLC nebo samostatné senzory a sběr dat pro výrobní a průmyslové procesy

## Klíčové vlastnosti {#key-features}

* **Extrémně nízká spotřeba:** Několik let provozu na dvě běžné baterie AA díky inteligentním režimům spánku a režimu Radio-Silent, ve kterém zařízení z výroby nevysílá.
* **Flexibilní konektivita a NFC:** Komunikace LoRaWAN nebo LoRa P2P na velké vzdálenosti a šifrované NFC pro okamžitou konfiguraci a správu.
* **Modulární ekosystém:** Hotové katalogové aplikace (Clime, Motion, Input) pro nejrůznější měření prostředí i průmyslových veličin.
* **Otevřený a bezpečný firmware:** Postavený na Zephyr RTOS, bez možnosti vzdálené aktualizace firmwaru (nahrávání jen přes SWD, žádný bootloader v nasazených zařízeních).
