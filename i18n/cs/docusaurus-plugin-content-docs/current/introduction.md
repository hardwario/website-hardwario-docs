---
slug: /
title: CHESTER
description: "HARDWARIO CHESTER je konfigurovatelná platforma IoT LPWAN s nízkou spotřebou pro vzdálený monitoring přes LTE-M, NB-IoT a LoRaWAN, rozšiřitelná o moduly."
sidebar_label: Úvod
---
import Image from '@theme/IdealImage';
import ProductSpin from '@site/src/components/ProductSpin';

# CHESTER {#chester}

**HARDWARIO CHESTER** je vysoce konfigurovatelná platforma IoT pro sítě **LPWAN**. Jejím hlavním úkolem je připojit k internetu co nejvíc zařízení a prostředí, a to hlavně z míst, kam nevede elektrická síť ani běžné připojení k internetu.

:::tip
### Než zařízení CHESTER uvedete do provozu, přečtěte si [**Rychlého průvodce**](first-steps.md) {#to-get-your-chester-running-read-the-quick-start-guide}
:::

<ProductSpin width={230} product="chester" variants={[{id: "basic", label: "CHESTER"}]} ratio={613 / 960} caption="Na ukázce: CHESTER v základní krabičce" />

## Rychlé odkazy {#quick-links}

* [**Rychlý průvodce**](first-steps.md): Návod k nastavení krok za krokem.
* [**Konektivita platformy**](category/platform-connectivity): Konfigurace a správa platformy.
* [**Katalogové aplikace**](catalog-applications/index.md): Hotové aplikace firmwaru pro zařízení dodávaná skladem.
* [**Rozšiřující moduly**](extension-modules/index.md): Připojení senzorů a prostředí k platformě.
* [**Popis hardwaru**](category/hardware-description): Hlavní části a parametry platformy CHESTER.
* [**Objednací kódy**](./ordering-codes.md): Kompletní přehled objednacích kódů produktů.
* [**Podporované senzory**](supported-devices/index.md): Které senzory a prostředí lze připojit a jak.
* [**Správa napájení**](power-management.md): Možnosti napájení platformy.
* [**Nahrání firmwaru**](./firmware-flashing/index.md): Možnosti nahrání firmwaru do zařízení.
* [**Firmware SDK**](category/firmware-sdk): Vytvoření nebo úprava firmwarové aplikace.
* [**Nástroje pro vývojáře**](category/developer-tools): Nástroje pro vývojáře, kteří na platformě staví.
* [**Bezpečnost platformy**](./platform-security/index.md): Jak platforma chrání data.
* [**Produktové video**](#product-video): Co je CHESTER a šest důvodů, proč si ho vybrat, za tři minuty.
* [**Videa**](videos-chester/index.md): Produktové video, videonávod HARDWARIO Manager a přidání zařízení CHESTER do HARDWARIO Cloud.

<!--

TODO Enable these articles

* How data is processed and sent from the platform to the Internet, see the article:<br/>
  **IoT Connectivity**

* How to integrate platform data with other systems, see the article:<br/>
  **Cloud Integrations**

* How to customize the platform and its behavior for your projects, see the article:<br/>
  **Customization**

-->

* [**Certifikace produktů**](./product-certification.md): Kompletní přehled certifikací produktů.
* [**Seznam změn katalogových aplikací**](catalog-applications/changelog.md): Nejnovější vydání SDK, verze firmwaru a změny jednotlivých aplikací.
* [**Seznam změn platformy CHESTER**](./changelog.md): Úplný seznam změn platformy včetně změn SDK a revizí hardwaru.

## Produktové video {#product-video}

Co je CHESTER a šest důvodů, proč si ho vybrat: hotový nebo vlastní firmware, libovolný senzor, roky v terénu, nastavení za pár minut, konektivita LTE-M, NB-IoT nebo LoRaWAN a žádná ztracená data. Každý důvod s odkazy na podrobnosti: [Šest důvodů podrobně](videos-chester/chester-product-video.md).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
  <iframe
    src="https://www.youtube.com/embed/7lNQmMqkkec?rel=0"
    title="HARDWARIO CHESTER"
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

## Typické využití {#typical-use-cases}

- Vzdálený monitoring v místech bez elektrické sítě nebo internetu
- Sledování polohy a stavu zařízení v sítích LoRaWAN
- Chytré zemědělství: monitoring vlhkosti půdy, meteorologických podmínek a zavlažování
- Průmyslová automatizace
- Spolehlivý provoz v náročném a drsném prostředí

## Klíčové vlastnosti {#key-features}

| Vlastnost | Popis |
|---|---|
| **Multi-Radio LPWAN** | Rádiové technologie NB-IoT, LTE-M, LoRaWAN, BLE a GNSS v jedné platformě: NB-IoT a LTE-M obsluhuje čip Nordic Semiconductor nRF9160, LoRaWAN modul Murata CMWX1ZZABZ-078 a BLE čip Nordic Semiconductor nRF52840. |
| **Katalogové aplikace** | Hotový firmware pro běžné úlohy měření a řízení. |
| **Rozšiřující moduly** | Rozšiřitelný hardware pro připojení senzorů a externích prostředí. |
| **HARDWARIO Cloud** | Správa a monitoring přes platformu HARDWARIO Cloud. |
| **Firmware SDK** | Otevřené SDK pro tvorbu plně vlastních aplikací. |
