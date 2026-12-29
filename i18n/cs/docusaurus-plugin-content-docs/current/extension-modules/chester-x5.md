---
slug: chester-x5
title: CHESTER-X5 (2kanálový izolovaný vstup 50/10 V)
description: "Dvoukanálový rozšiřující modul pro CHESTER s izolovanými napěťovými vstupy, které měří ±50 V a ±10 V přes izolační zesilovače AMC3330."
keywords: [CHESTER-X5, izolovaný vstup, izolované měření napětí, 50V, 10V, AMC3330, ADS122C04, 24bitový ADC, I2C, galvanické oddělení, TVS, CHESTER]
---
import Image from '@theme/IdealImage';

# CHESTER-X5 {#chester-x5}

**CHESTER-X5** je rozšiřující modul s **dvěma izolovanými napěťovými vstupy** pro platformu CHESTER.

<div className="device-photo" style={{"--dp-w": "284px"}}>

<Image img={require('../../../../../chester/extension-modules/images/chester-x5-top.webp')} alt="Pohled na desku CHESTER-X5 shora se dvěma izolovanými zesilovači AMC3330 a ADC ADS122C04"/>

</div>

## Přehled modulu {#module-overview}

Modul CHESTER-X5 má **dva izolované napěťové vstupy**: kanál 1 s rozsahem **−50 V až +50 V** a kanál 2 s rozsahem **−10 V až +10 V**. Každý kanál používá izolační zesilovač (**AMC3330**) s integrovaným izolovaným DC-DC převodníkem, takže je vstup **galvanicky oddělený** od elektroniky zařízení CHESTER i od druhého kanálu. Izolace je funkční a dimenzovaná nejvýš na **50 V**; na standardní základní desce CHESTER-M spojují vstupy se zemí diody TVS na svorkovnicích (viz [Ochrana a izolace vstupů](#input-protection-and-isolation)). Přesný dělič s tolerancí 0,1 % přizpůsobí každý vstup rozsahu zesilovače. Diferenciální výstup zesilovače pak digitalizuje společný 24bitový převodník ADC **ADS122C04** na sběrnici I²C: kanál 1 na vstupech AIN0/AIN1, kanál 2 na AIN2/AIN3.

Izolovaný zesilovač každého kanálu se napájí přes vlastní zátěžový spínač (load switch, **TPS22917**), takže firmware může kanály zapínat nezávisle a v nečinnosti je kvůli úspoře energie nechat vypnuté. Nový vzorek hlásí převodník ADC signálem data-ready, který je vyvedený na pin GP0 slotu.

## Klíčové vlastnosti {#key-features}

* **Dva izolované vstupy:** Dva nezávislé napěťové kanály, každý galvanicky oddělený izolačním zesilovačem AMC3330 (funkční izolace do 50 V).
* **Vstupní rozsahy:** Kanál 1 měří −50 V až +50 V, kanál 2 měří −10 V až +10 V.
* **Přesné měření:** Izolované zesilovače AMC3330 se vstupními děliči 0,1 % a 24bitovým ADC ADS122C04.
* **Rozhraní I²C:** ADC se čte přes I²C; data-ready se signalizuje na GP0/A0.
* **Spínání napájení jednotlivých kanálů:** Každý kanál má vlastní zátěžový spínač (kanál 1 se zapíná přes GP2, kanál 2 přes GP1), což snižuje spotřebu.

## Typické aplikace {#typical-applications}

* **Izolované měření napětí:** Měření napětí, která musí být galvanicky oddělená od logiky.
* **Plovoucí napětí a napětí na straně high-side:** Měření signálů, které nejsou vztažené k systémové zemi, do 50 V proti ní.
* **Monitorování baterií a článků:** Sledování napětí baterií, článků nebo modulů.
* **Měření průmyslových signálů:** Průmyslová napětí do 50 V, u kterých je izolace nutná kvůli přesnosti.
* **Měření bez zemních smyček:** Vyloučení zemních smyček mezi měřeným obvodem a zařízením CHESTER.

## Technické parametry {#technical-specifications}

| Parametr | Hodnota |
| :--- | :--- |
| **Typ modulu** | 2kanálový izolovaný napěťový vstup |
| **Kanály** | 2 (nezávislé), galvanicky oddělené |
| **Vstupní rozsah** | Kanál 1: −50 V až +50 V; kanál 2: −10 V až +10 V |
| **Vstupní odpor** | Cca 200 kΩ |
| **Izolace** | Funkční; nejvýš 50 V mezi kanály a mezi kanálem a zemí CHESTER, včetně přechodných stavů |
| **Izolovaný zesilovač** | AMC3330DWE (integrovaný izolovaný DC-DC), jeden na kanál |
| **ADC** | ADS122C04 (24bitový, 4kanálový, I²C) |
| **Mapování kanálů** | Ch1 → AIN0/AIN1, Ch2 → AIN2/AIN3 |
| **Rozhraní k hostu** | I²C; data-ready (DRDY) na GP0/A0 |
| **Adresa I²C** | 0x40 (výchozí); 0x41 pomocí pájecí propojky S1 |
| **Zapnutí napájení kanálu** | GP2/A2 (kanál 1), GP1/A1 (kanál 2) |
| **Napájení logiky (VDD)** | 3,0 V |
| **Rozhraní desky** | Půlené prokovené otvory (castellated) na dvou protilehlých hranách, deska je připájená k základní desce CHESTER |
| **Revize hardwaru** | R2.1 |

## Klíčové součástky {#key-components}

| Součástka | Typové označení | Popis |
| :--- | :--- | :--- |
| **Izolovaný zesilovač (×2)** | AMC3330DWE | Izolační zesilovač s integrovaným izolovaným DC-DC; jeden na kanál |
| **ADC** | ADS122C04IPW | 24bitový 4kanálový I²C ADC digitalizující oba kanály |
| **Zátěžový spínač (×2)** | TPS22917DBV | Spínač napájení izolovaného zesilovače, jeden na kanál |

## Zapojení pinů {#pin-configuration}

Modul používá standardizované rozvržení konektoru kompatibilní se slotem pro rozšiřující moduly CHESTER.

:::note
Zobrazené zapojení pinů platí pro základní desku CHESTER-M CGLS.
:::

### Zapojení konektoru CHESTER-X5 {#chester-x5-connector-pinout}

![Zapojení svorkovnice CHESTER-X5: INP1 na pinech 1 a 2, INM1 na pinech 3 a 4, INM2 na pinech 5 a 6, INP2 na pinech 7 a 8](../../../../../chester/extension-modules/images/tb-chester-x5.webp)

| Pin | Svorka | Signál | Typ | Popis |
| :---: | :---: | :--- | :--- | :--- |
| 1 | A1 / B1 | INP1 | Izolovaný vstup | Kladný vstup kanálu 1 |
| 2 | A2 / B2 | INP1 | Izolovaný vstup | Kladný vstup kanálu 1 |
| 3 | A3 / B3 | INM1 | Izolovaný vstup | Záporný vstup kanálu 1 |
| 4 | A4 / B4 | INM1 | Izolovaný vstup | Záporný vstup kanálu 1 |
| 5 | A5 / B5 | INM2 | Izolovaný vstup | Záporný vstup kanálu 2 |
| 6 | A6 / B6 | INM2 | Izolovaný vstup | Záporný vstup kanálu 2 |
| 7 | A7 / B7 | INP2 | Izolovaný vstup | Kladný vstup kanálu 2 |
| 8 | A8 / B8 | INP2 | Izolovaný vstup | Kladný vstup kanálu 2 |

:::info
Každý vstup je vyvedený na **dvě sousední svorky**, které jsou na modulu spojené: INP1 na piny 1 a 2, INM1 na piny 3 a 4, INM2 na piny 5 a 6 a INP2 na piny 7 a 8. Stačí zapojit jednu svorku z každé dvojice. Kanál 1 měří **−50 V až +50 V** a kanál 2 **−10 V až +10 V**; izolace od elektroniky zařízení CHESTER i od druhého kanálu je funkční a dimenzovaná nejvýš na **50 V**.
:::

### Rozhraní k hostu (I²C) {#host-interface-ic}

Modul CHESTER-X5 se čte po standardní sběrnici **I²C** přes převodník ADC **ADS122C04** na desce, který digitalizuje oba izolované kanály (kanál 1 na AIN0/AIN1, kanál 2 na AIN2/AIN3). Horní řada slotu (pozice jako na stránce [CHESTER-M](../hardware-description/chester-m.md)) se používá takto:

| Pozice | Pin CHESTER-X | Směr | Funkce |
| :---: | :--- | :--- | :--- |
| 1 | +V | – | Nepoužívá se |
| 2 | GP3 / A3 | – | Nepoužívá se |
| 3 | GP2 / A2 | Výstup | Zapíná napájení kanálu 1 (zátěžový spínač) |
| 4 | GP1 / A1 | Výstup | Zapíná napájení kanálu 2 (zátěžový spínač) |
| 5 | GP0 / A0 | Vstup | Data-ready (DRDY) ADS122C04 |
| 6 | SDA | I²C | Komunikace s ADS122C04 |
| 7 | SCL | I²C | Komunikace s ADS122C04 |
| 8 | VDD | Napájení | Napájení ADC, zátěžových spínačů a izolačních zesilovačů |
| 9 | GND | Zem | Systémová zem |

Adresa ADC na I²C je ve výchozím stavu **0x40**; nastavením pájecí propojky **S1** se změní na **0x41**, takže lze na jednom zařízení CHESTER použít dva moduly CHESTER-X5 bez konfliktu.

## Připojení vstupu {#input-connection}

Zdroj napětí pro **kanál 1** připojte na **INP1** (pin 1 nebo 2) a **INM1** (pin 3 nebo 4), pro **kanál 2** na **INP2** (pin 7 nebo 8) a **INM2** (pin 5 nebo 6). Například kanál 1 na piny 2 (+) a 3 (−), kanál 2 na piny 7 (+) a 6 (−).

Protože jsou vstupy galvanicky oddělené, měřený obvod **nemusí** mít společnou zem se zařízením CHESTER a oba kanály jsou oddělené i mezi sebou. Podmínkou je základní deska CHESTER-M s upravenou ochranou vstupů, viz [Ochrana a izolace vstupů](#input-protection-and-isolation). Před měřením zapněte z firmwaru napájení kanálu (kanál 1 přes GP2, kanál 2 přes GP1).

:::warning
Nepřekračujte vstupní rozsah: **−50 V až +50 V** na kanálu 1 a **−10 V až +10 V** na kanálu 2, ani když je kanál vypnutý. Údaje mimo rozsah nejsou zaručené a modul přetížení nesignalizuje: diagnostický výstup AMC3330 není vyvedený na slot.
:::

### Průchod krabičkou {#enclosure-feed-through}

Vstupní kabeláž lze do krabičky přivést dvěma způsoby:

- **Kabelová vývodka (výchozí):** vodiče protáhnete vývodkou ve stěně krabičky a zapojíte do svorkovnice.
- **Panelový konektor (na vyžádání):** uživatel kabel jen zapojí do konektoru ve stěně krabičky a uvnitř nezůstane žádná volná kabeláž. Dodáváme na vyžádání.

## Ochrana a izolace vstupů {#input-protection-and-isolation}

Samotný modul CHESTER-X5 nemá na vstupech diody TVS. Ochrana je na základní desce CHESTER.

**Standardní základní deska CHESTER-M (R3.4).** Každá svorka slotu pro rozšiřující modul má jednosměrnou diodu TVS **SMA6J28A** proti zemi (slot A: D26–D33, slot B: D34–D41). S těmito diodami vstupy CHESTER-X5 **nejsou galvanicky oddělené**:

- každá vstupní svorka vede proti zemi CHESTER pod asi −0,7 V a nad asi +31 V;
- napětí mezi svorkami jednoho kanálu se omezí asi na ±32 V, takže rozsah ±50 V kanálu 1 nejde využít.

**CHESTER-M pro CHESTER-X5.** Aby vstupy zůstaly galvanicky oddělené a šlo využít celý vstupní rozsah, musí mít základní deska CHESTER-M s modulem CHESTER-X5 upravenou ochranu vstupů. Objednejte modul spolu s deskou CHESTER-M a tuto úpravu uděláme za vás; pokud už desku máte, nejdřív nás prosím [kontaktujte](https://www.hardwario.com/cs/contact/). Diody TVS daného slotu je nutné odpájet a na každý kanál osadit jednu obousměrnou diodu TVS **SMF51CA** (SOD-123F) **mezi INP a INM**, ne proti zemi. SMF51CA je osazená přes plošky katod dvou sousedních odpájených diod (katoda je na straně proužku, blíž ke svorkovnici); plošky anod jsou všechny na zemi a zůstávají volné.

| Slot | Kanál | Svorky (+ / −) | SMF51CA na plošky katod |
| :---: | :--- | :--- | :--- |
| A | Kanál 1 (±50 V) | A2 (INP1) / A3 (INM1) | D32 – D31 |
| A | Kanál 2 (±10 V) | A7 (INP2) / A6 (INM2) | D27 – D28 |
| B | Kanál 1 (±50 V) | B2 (INP1) / B3 (INM1) | D40 – D39 |
| B | Kanál 2 (±10 V) | B7 (INP2) / B6 (INM2) | D36 – D35 |

<div style={{ maxWidth: '700px' }}>

![Spodní strana CHESTER-M při pohledu zespodu, slot B vlevo a slot A vpravo: červené křížky označují odpájené diody TVS D26–D41, zelené rámečky pozice SMF51CA přes plošky katod D35–D36 a D39–D40 (slot B) a D27–D28 a D31–D32 (slot A)](../../../../../chester/extension-modules/images/chester-x5-tvs-modification.webp)

</div>

Pájecí propojky svorek slotu (na GND, VDD nebo DQ, viz [CHESTER-M](../hardware-description/chester-m.md)) musí zůstat rozpojené. S upravenou ochranou je odpor mezi každou vstupní svorkou a zemí CHESTER větší než 100 MΩ; kontroluje se multimetrem nebo měřičem izolace s napětím nejvýš 50 V.

Se SMF51CA platí:

- SMF51CA (závěrné napětí 51 V) ve vstupních rozsazích nevede a rozdílové přepětí mezi + a − kanálu omezí asi na 82 V;
- proti souhlasnému přepětí (kanál proti zemi CHESTER) ochrana není; musí ji zajistit instalace.

:::warning Dimenzování izolace
Vstupy odděluje zesilovač AMC3330, ale vstupní spoje slotu na základní desce CHESTER-M jsou od sebe jen asi **0,3 mm**. Izolace je **jen funkční**: dimenzujte ji nejvýš na **50 V** mezi kanály a mezi kanálem a zemí CHESTER, včetně přechodných stavů. Nechrání před úrazem elektrickým proudem. Izolaci nezkoušejte vysokým napětím.
:::

## Kompatibilní konfigurace CHESTER {#compatible-chester-configurations}

Modul CHESTER-X5 lze použít s různými konfiguracemi základních desek CHESTER. Níže jsou příklady kompatibilních sestav:

<div class="container">
<div class="row">
<div class="col col--6">
<h3>CHESTER-M (CGLS)</h3>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![Základní deska CHESTER-M CGLS s baterií velikosti D, superkondenzátory a svorkovnicemi A/B](../../../../../chester/extension-modules/images/chester-x5-cgls.webp)

</div>

</div>
<div class="col col--6">
<h3>CHESTER-C4</h3>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![Nosná deska CHESTER-C4, modrá deska s dvojitým držákem baterií velikosti D a svorkovnicemi](../../../../../chester/extension-modules/images/chester-x5-c4.webp)

</div>

</div>
</div>
</div>

## Schémata {#schematic-diagrams}

Kompletní schéma (dva izolované vstupní kanály AMC3330, jejich zátěžové spínače TPS22917 a ADC ADS122C04) je k dispozici jako PDF:

- [Schéma (PDF)](pathname:///chester/extension-modules/schematics/hio-chester-x5-r2.1.pdf)
- [Interaktivní prohlížeč CHESTER-X5](pathname:///download/ibom/hio-chester-x5-r2.1.html)

## Výkres modulu {#module-drawing}

<div style={{ maxWidth: '500px' }}>

![Výkres rozvržení desky CHESTER-X5 R2.1 při pohledu shora se signály slotu nahoře (+V až GND) a izolovanými vstupními piny dole (zleva INP2, INP2, INM2, INM2, INM1, INM1, INP1, INP1)](../../../../../chester/extension-modules/images/pc-chester-x5.webp)

</div>
