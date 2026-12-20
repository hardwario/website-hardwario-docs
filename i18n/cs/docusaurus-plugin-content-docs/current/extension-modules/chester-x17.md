---
slug: chester-x17
title: CHESTER-X17 (výstupy 5 V a 12 V)
description: "Napájecí rozšiřující modul pro CHESTER: spínané výstupy 5 V a 12 V pro externí senzory z baterie zařízení CHESTER, volitelný vstup 6–28 V DC."
keywords: [CHESTER-X17, napájecí modul, výstup 5 V, výstup 12 V, napájení senzorů, zvyšující měnič, step-down, TPS62933, TLV61047, TPS22917, ADS1013, měření vstupního napětí, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Návrh (větev docs/chester-x17, 2026-12-07): revize hardwaru v1 před prvním prototypem. Před zveřejněním: fotografie
    skutečné desky místo 3D renderu, změřené výstupní proudy, shield v CHESTER SDK, schéma a iBOM z release tagu v1, obrázky v knihovně
    artwork. */}

# CHESTER-X17 {#chester-x17}

**CHESTER-X17** je **napájecí** rozšiřující modul pro platformu CHESTER. Externím senzorům dává spínaný výstup **5 V** a **12 V**. Oba výstupy běží i jen z baterie zařízení CHESTER; volitelná externí linka **6–28 V DC** může místo ní napájet zařízení CHESTER i oba výstupy.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('../../../../../chester/extension-modules/images/chester-x17-top.webp')} alt="3D render červené desky CHESTER-X17 v1 se snižujícím měničem, dvěma zvyšujícími měniči s tlumivkami a dvěma vratnými pojistkami"/>

</div>

## Přehled modulu {#module-overview}

CHESTER-X17 je určený pro senzory, kterým nestačí napětí baterie zařízení CHESTER: senzory na 5 V a senzory a převodníky na 12 V. Základní deska CHESTER spíná výstupy přes piny GP slotu modulu, takže senzor je napájený jen po dobu měření.

Externí linka **6–28 V DC** na **+VIN** napájí snižující měnič **TPS62933** na desce. Jeho výstup napájí základní desku CHESTER (+V) přes Schottkyho diodu (diodové OR), takže dokud je linka připojená, běží základní deska z ní, jinak z vlastní baterie. Stejnosměrný vstup chrání Schottkyho dioda (**PMEG6010ELR**).

Výstupy se vytvářejí z napájení základní desky (+V), takže fungují z baterie zařízení CHESTER stejně jako ze stejnosměrné linky. Zátěžový spínač **TPS22917** připojuje +V ke zvyšujícímu měniči **TLV61047**, který vytváří větev **5 V**. Druhý TPS22917 připojuje větev 5 V ke druhému TLV61047, který vytváří **12 V**. Zátěžové spínače omezují proudový náraz při zapnutí a vypnutý výstup 12 V má 0 V. Každý výstup vede na svorkovnici přes vratnou pojistku PTC (**0ZCG0050AF2C**).

12bitový převodník ADC **ADS1013** na desce, čtený po **I²C**, měří přes přesný dělič napětí na +VIN. Dělič se připojuje jen na dobu měření, takže mezi měřeními z linky neodebírá žádný proud.

## Klíčové vlastnosti {#key-features}

* **Spínaný výstup 5 V:** Zvyšující měnič TLV61047 za zátěžovým spínačem TPS22917, který spíná základní deska CHESTER.
* **Spínaný výstup 12 V:** Druhý zvyšující měnič TLV61047, napájený z větve 5 V a spínaný vlastním zátěžovým spínačem TPS22917.
* **Ochrana výstupů:** Každý výstup má vlastní vratnou pojistku PTC.
* **Široký stejnosměrný vstup:** Volitelné externí napájení **6–28 V DC** na +VIN přes snižující měnič TPS62933 na desce, který napájí i základní desku CHESTER.
* **Provoz z baterie:** Bez stejnosměrné linky běží oba výstupy z baterie zařízení CHESTER.
* **Ochrana vstupu:** Schottkyho dioda (PMEG6010ELR) na stejnosměrném vstupu.
* **Měření vstupního napětí:** 12bitový ADC na I²C (ADS1013) s děličem, který se mezi měřeními odpojuje.

## Typické aplikace {#typical-applications}

* **Průmyslové senzory:** Napájení senzorů a převodníků na 12 V, například převodníků tlaku a hladiny.
* **Senzory na 5 V:** Ultrazvukové senzory vzdálenosti a další zařízení na 5 V.
* **Měření z baterie:** Senzory zapnuté jen na dobu měření, aby se šetřila baterie.
* **Instalace se stejnosměrným napájením:** Provoz zařízení CHESTER a jeho senzorů z linky 6–28 V DC se sledováním vstupního napětí.

## Technické parametry {#technical-specifications}

| Parametr | Hodnota |
| :--- | :--- |
| **Typ modulu** | Napájecí modul se spínanými výstupy 5 V a 12 V |
| **Napájecí vstup (+VIN)** | 6–28 V DC (volitelné externí napájení) |
| **Napájecí výstup (+V)** | Výstup snižujícího měniče přes Schottkyho diodu (diodové OR), napájí základní desku CHESTER |
| **Výstup 5 V** | 5,0 V, spíná základní deska CHESTER, pojistka PTC |
| **Výstup 12 V** | 12,0 V, spíná základní deska CHESTER (běží spolu s výstupem 5 V), pojistka PTC |
| **Monitorování napětí** | 12bitový ADC na I²C (ADS1013) na desce, měří +VIN |
| **Rozhraní k hostu** | I²C, ovládací výstupy GP0–GP2 |
| **Rozhraní desky** | Půlené prokovené otvory (castellated) na dvou protilehlých hranách, deska je připájená k základní desce CHESTER |
| **Revize hardwaru** | v1 |

{/* Výstupní proudy: doplnit po měření na prototypu. */}

## Klíčové součástky {#key-components}

| Součástka | Označení | Popis |
| :--- | :--- | :--- |
| **Měnič DC-DC** | TPS62933 | Snižující měnič, vstup 6–28 V DC |
| **Zvyšující měniče** | TLV61047 (2×) | Zvyšující měniče pro výstupy 5 V a 12 V |
| **Zátěžové spínače** | TPS22917 (2×) | Spínají napájení zvyšujících měničů 5 V a 12 V |
| **ADC pro měření napětí** | ADS1013 | 12bitový ADC na I²C; měří +VIN; adresu I²C nastavuje pájecí propojka S1 |
| **Spínač děliče** | DMP4065S, MMUN2234 | Tranzistor MOSFET s kanálem P a jeho budič, připojují dělič +VIN na dobu měření |
| **Ochrana** | PMEG6010ELR, 0ZCG0050AF2C | Schottkyho diody (ochrana vstupu, diodové OR) a vratné pojistky PTC na výstupech |

## Zapojení pinů {#pin-configuration}

Modul používá standardizované rozvržení konektoru kompatibilní se slotem pro rozšiřující moduly CHESTER.

:::note
Zobrazené zapojení pinů platí pro základní desku CHESTER-M CGLS.
:::

### Zapojení konektoru CHESTER-X17 {#chester-x17-connector-pinout}

![Zapojení svorkovnice CHESTER-X17: GND, +12V, GND, +5V, NC, NC, GND, +VIN na pinech 1-8](../../../../../chester/extension-modules/images/tb-chester-x17.webp)

| Pin | Signál | Typ | Popis |
| :---: | :--- | :--- | :--- |
| 1 | GND | Zem | Systémová zem |
| 2 | +12V | Napájecí výstup | Spínaný výstup 12 V pro externí senzory |
| 3 | GND | Zem | Systémová zem |
| 4 | +5V | Napájecí výstup | Spínaný výstup 5 V pro externí senzory |
| 5 | NC | | Nezapojeno |
| 6 | NC | | Nezapojeno |
| 7 | GND | Zem | Systémová zem |
| 8 | +VIN | Napájecí vstup | Volitelný externí stejnosměrný vstup do snižujícího měniče na desce (6–28 V DC) |

:::info
Modul může běžet přímo ze základní desky CHESTER. Když je na **+VIN** (pin 8) připojené externí napájení **6–28 V DC**, napájí snižující měnič TPS62933 na desce základní desku CHESTER a přes ni i oba výstupy.
:::

### Ovládací signály {#control-signals}

Základní deska CHESTER ovládá modul přes piny GP slotu modulu:

| Pin CHESTER-X | Funkce | Popis |
| :--- | :--- | :--- |
| GP0 | ADC_EN | Připojí dělič +VIN k ADC pro měření |
| GP1 | PWR_ON | Zapne výstup 5 V (zátěžový spínač a zvyšující měnič 5 V) |
| GP2 | EN_12V | Zapne výstup 12 V (zátěžový spínač zvyšujícího měniče 12 V); potřebuje PWR_ON |
| GP3 | NC | Nezapojeno |
| SDA, SCL | I²C | ADC ADS1013 |

Výstup 5 V zapnete signálem **PWR_ON**. Výstup 12 V zapnete signály **PWR_ON** a **EN_12V**: měnič 12 V se napájí z větve 5 V, proto je výstup 5 V zapnutý vždy, když je zapnutý výstup 12 V. Při vypínání nejdřív vypněte **EN_12V**.

### Rozhraní k hostu (I²C) {#host-interface-ic}

ADC **ADS1013** na desce měří +VIN na vstupu AIN0 přes dělič **180 kΩ / 10 kΩ** (rezistory 0,1 %), který pokryje celý vstupní rozsah 6–28 V DC. Před měřením nastavte **ADC_EN** (GP0) a po měření ho vypněte.

Adresu I²C převodníku nastavuje pájecí propojka **S1** na modulu. Z výroby je S1 spojená:

| Pájecí propojka S1 | Adresa I²C |
| :--- | :---: |
| Spojená (výchozí) | `0x4a` |
| Přeříznutá | `0x49` |

Adresa `0x4a` je volná na každé základní i nosné desce CHESTER, takže modul tak, jak je dodaný, funguje v obou slotech.

:::caution
Propojku S1 přeřízněte jen tehdy, když je ve druhém slotu modul, který také používá `0x4a`: CHESTER-X3 nastavený pro slot B, CHESTER-X16 se spojenou S2 nebo druhý CHESTER-X17. Na nosné desce CHESTER-C5 ani vedle modulu CHESTER-X4, CHESTER-X10 nebo CHESTER-X12 S1 nepřeřezávejte: ty používají `0x49`. Adresu `0x4a` obnovíte opětovným spojením S1 cínem.
:::

## Kompatibilní konfigurace CHESTER {#compatible-chester-configurations}

Modul CHESTER-X17 lze použít s různými konfiguracemi základních desek CHESTER. Níže jsou příklady kompatibilních sestav:

<div class="container">
<div class="row">
<div class="col col--6">
<h4>CHESTER-M (CGLS)</h4>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![Základní deska CHESTER-M CGLS s baterií velikosti D, superkondenzátory a svorkovnicemi A/B](../../../../../chester/extension-modules/images/chester-x17-cgls.webp)

</div>

</div>
<div class="col col--6">
<h4>CHESTER-C4</h4>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![Nosná deska CHESTER-C4, modrá deska s dvojitým držákem baterií velikosti D a svorkovnicemi](../../../../../chester/extension-modules/images/chester-x17-c4.webp)

</div>

</div>
</div>
</div>

## Schémata {#schematic-diagrams}

Kompletní schéma s hlavní stránkou, napájecím vstupem a měřením napětí a výstupy 5 V a 12 V je k dispozici v PDF:

- [Schéma (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x17-v1.pdf)
- [Interaktivní prohlížeč CHESTER-X17](pathname:///download/ibom/hwio-chester-x17-v1.html)

## Výkres modulu {#module-drawing}

<div style={{ maxWidth: '500px' }}>

![Výkres rozvržení desky CHESTER-X17 v1 se signály na hranách: +V, PWR_ON, EN_12V, ADC_EN, SDA, SCL, VDD, GND nahoře (GP3 nezapojený); +VIN, GND, +5V, +12V na svorkovnici](../../../../../chester/extension-modules/images/pc-chester-x17.webp)

</div>
