---
slug: chester-x17
title: CHESTER-X17 (výstupy 5 V a 12 V)
description: "Napájecí rozšiřující modul pro CHESTER: spínané výstupy 5 V a 12 V pro externí senzory z baterie zařízení CHESTER, volitelný vstup 6–28 V DC."
keywords: [CHESTER-X17, napájecí modul, výstup 5 V, výstup 12 V, napájení senzorů, zvyšující měnič, step-down, TPS62933, TLV61047, TPS22917, ADS1013, měření vstupního napětí, ctr_x17, CHESTER SDK, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Revize hardwaru v1 popsaná podle tagu v1-rc2 (2026-12-20, objednáno pět vzorků); PDF schématu a iBOM jsou z v1-rc2:
    před vydáním je znovu vygenerovat z finálního tagu v1. Část CHESTER SDK popisuje PR #15 v chester-sdk (ovladač ctr_x17)
    s opravami F1-F4 od fw-lead, ke dni 2026-12-20 nesloučený: tuto stránku sloučit až po něm. Zbývá: fotografie skutečné
    desky místo 3D renderu, výstupní proudy změřené na vzorcích, obrázky v knihovně artwork. */}

# CHESTER-X17 {#chester-x17}

**CHESTER-X17** je **napájecí** rozšiřující modul pro platformu CHESTER. Externím senzorům dává spínaný výstup **5 V** a **12 V**. Oba výstupy běží i jen z baterie zařízení CHESTER; volitelná externí linka **6–28 V DC** může místo ní napájet zařízení CHESTER i oba výstupy.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('../../../../../chester/extension-modules/images/chester-x17-top.webp')} alt="3D render červené desky CHESTER-X17 v1 se snižujícím měničem, dvěma zvyšujícími měniči s tlumivkami a dvěma vratnými pojistkami"/>

</div>

## Přehled modulu {#module-overview}

CHESTER-X17 je určený pro senzory, kterým nestačí napětí baterie zařízení CHESTER: senzory na 5 V a senzory a převodníky na 12 V. Základní deska CHESTER spíná výstupy přes piny GP slotu modulu, takže senzor může být napájený jen po dobu měření.

Externí linka **6–28 V DC** na **+VIN** napájí snižující měnič **TPS62933** na desce. Jeho výstup 4,56 V napájí základní desku CHESTER (+V) přes Schottkyho diodu (diodové OR), takže dokud je linka připojená, běží základní deska z ní, jinak z vlastní baterie, pokud je baterie připojená přes vlastní sériovou diodu, což je výchozí zapojení. Stejnosměrný vstup chrání proti přepólování sériová Schottkyho dioda (**PMEG6010ELR**); vlastní přepěťovou ochranu modul nemá. Obojí popisuje část [Připojení senzorů a napájení](#sensor-and-power-connection).

Výstupy se vytvářejí z napájení základní desky (+V), takže fungují z baterie zařízení CHESTER stejně jako ze stejnosměrné linky. Zátěžový spínač **TPS22917** připojuje +V ke zvyšujícímu měniči **TLV61047**, který vytváří větev **5 V**. Druhý TPS22917 připojuje větev 5 V ke druhému TLV61047, který vytváří **12 V**. Zátěžové spínače omezují proudový náraz při zapnutí. Vypnutý výstup 12 V klesne na 0 V; bez zátěže to může trvat desítky sekund, protože se jeho výstupní kondenzátory vybíjejí jen přes zpětnovazební dělič. Každý výstup vede na svorkovnici přes vratnou pojistku PTC (**0ZCG0050AF2C**).

12bitový převodník ADC **ADS1013** na desce, čtený po **I²C**, měří přes přesný dělič vstupní napětí za ochrannou diodou. Dělič se připojuje jen na dobu měření, takže mezi měřeními z linky neodebírá prakticky žádný proud (jen svodový).

## Klíčové vlastnosti {#key-features}

* **Spínaný výstup 5 V:** Zvyšující měnič TLV61047 za zátěžovým spínačem TPS22917, který spíná základní deska CHESTER.
* **Spínaný výstup 12 V:** Druhý zvyšující měnič TLV61047, napájený z větve 5 V a spínaný vlastním zátěžovým spínačem TPS22917.
* **Ochrana výstupů:** Každý výstup má vlastní vratnou pojistku PTC proti přetížení.
* **Široký stejnosměrný vstup:** Volitelné externí napájení **6–28 V DC** na +VIN přes snižující měnič TPS62933 na desce, který napájí i základní desku CHESTER.
* **Provoz z baterie:** Bez stejnosměrné linky běží oba výstupy z baterie zařízení CHESTER.
* **Ochrana proti přepólování:** Sériová Schottkyho dioda (PMEG6010ELR) na stejnosměrném vstupu.
* **Měření vstupního napětí:** 12bitový ADC na I²C (ADS1013) v celém vstupním rozsahu, s děličem který se mezi měřeními odpojuje.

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
| **Napájecí výstup (+V)** | Výstup snižujícího měniče (4,56 V) přes Schottkyho diodu (diodové OR), napájí základní desku CHESTER |
| **Výstup 5 V** | Jmenovitě 5 V (typicky 5,04 V, zhruba ±3 %; při zátěži zmenšeno o úbytek na pojistce), spíná základní deska CHESTER, pojistka PTC |
| **Výstup 12 V** | Jmenovitě 12 V (typicky 11,97 V, zhruba ±3 %; při zátěži zmenšeno o úbytek na pojistce), spíná základní deska CHESTER (běží spolu s výstupem 5 V), pojistka PTC |
| **Výstupní výkon při napájení na +VIN** | Zhruba 2 W pro oba výstupy dohromady při 70 °C, zmenšeno o odběr zařízení CHESTER ze +V, omezeno vstupní diodou a diodou OR na 1 A; samotný výstup 5 V zhruba 1,5 W, omezeno jeho pojistkou; odhad, ne zaručená hodnota |
| **Monitorování napětí** | 12bitový ADC na I²C (ADS1013) na desce, měří vstupní napětí za ochrannou diodou; rozsah do zhruba 38,9 V (nad jmenovitým vstupem 28 V), rozlišení 19 mV |
| **Rozhraní k hostu** | I²C, ovládací výstupy GP0–GP2 |
| **Rozhraní desky** | Půlené prokovené otvory (castellated) na dvou protilehlých hranách, deska je připájená k základní desce CHESTER |
| **Revize hardwaru** | v1 (v1-rc2) |

{/* Výstupní proudy: doplnit po měření na vzorcích v1-rc2. */}

## Klíčové součástky {#key-components}

| Součástka | Označení | Popis |
| :--- | :--- | :--- |
| **Měnič DC-DC** | TPS62933 | Snižující měnič, vstup 6–28 V DC, výstup 4,56 V |
| **Zvyšující měniče** | TLV61047 (2×) | Zvyšující měniče pro výstupy 5 V a 12 V |
| **Zátěžové spínače** | TPS22917 (2×) | Spínají napájení zvyšujících měničů 5 V a 12 V |
| **ADC pro měření napětí** | ADS1013 | 12bitový ADC na I²C; měří vstupní napětí za ochrannou diodou; adresu I²C nastavuje pájecí propojka S1 |
| **Spínač děliče** | DMP4065S, MMUN2234 | Tranzistor MOSFET s kanálem P a jeho budič, připojují vstupní dělič na dobu měření |
| **Schottkyho diody** | PMEG6010ELR (4×) | Ochrana vstupu, diodové OR výstupu snižujícího měniče, usměrňovací diody obou zvyšujících měničů |
| **Výstupní pojistky** | 0ZCG0050AF2C (2×) | Vratné pojistky PTC proti přetížení na výstupech 5 V a 12 V |

## Zapojení pinů {#pin-configuration}

Modul používá standardizované rozvržení konektoru kompatibilní se slotem pro rozšiřující moduly CHESTER.

:::note
Zobrazené zapojení pinů platí pro základní desku CHESTER-M CGLS.
:::

### Zapojení konektoru CHESTER-X17 {#chester-x17-connector-pinout}

![Zapojení svorkovnice CHESTER-X17: GND, +12V, GND, +5V, NC, NC, GND, +VIN na pinech 1-8](../../../../../chester/extension-modules/images/tb-chester-x17.webp)

| Pin | Signál | Typ | Popis |
| :---: | :--- | :--- | :--- |
| 1 | GND | Zem | Zem, zpětný vodič výstupu 12 V |
| 2 | +12V | Napájecí výstup | Spínaný výstup 12 V pro externí senzory |
| 3 | GND | Zem | Zem, zpětný vodič výstupu 5 V |
| 4 | +5V | Napájecí výstup | Spínaný výstup 5 V pro externí senzory |
| 5 | NC | | Nezapojeno |
| 6 | NC | | Nezapojeno |
| 7 | GND | Zem | Zem, zpětný vodič +VIN |
| 8 | +VIN | Napájecí vstup | Volitelný externí stejnosměrný vstup do snižujícího měniče na desce (6–28 V DC) |

:::info
Modul může běžet přímo ze základní desky CHESTER. Když je na **+VIN** (pin 8) připojené externí napájení **6–28 V DC**, napájí snižující měnič TPS62933 na desce základní desku CHESTER a přes ni i oba výstupy.
:::

:::caution
Všechny pájené propojky svorkovnice slotu, ve kterém je CHESTER-X17, musí být rozpojené. Každá propojka spojuje pozici svorkovnice se sítí základní nebo nosné desky (GND, VDD, linka 1-Wire DQ a na desce CHESTER-C4 také SCL, SDA nebo INT), zatímco modul na stejné pozici vede vlastní signál. Spojená propojka by:

- na základní desce CHESTER-M (viz [Pájené propojky svorkovnic](../hardware-description/chester-m.md#terminal-block-solder-bridges)):
  - na pozici 8 zkratovala +VIN modulu na GND;
  - na pozici 4 zkratovala +5V modulu na GND;
  - na pozici 2 zkratovala +12V modulu na GND nebo ho přivedla na linku 1-Wire (DQ);
  - na pozici 3, kde má modul GND, zkratovala VDD základní desky na GND;
- na nosné desce CHESTER-C4, která má na každé pozici obou slotů propojku na DQ, GND i VDD:
  - na pozicích 2, 4 a 8 zkratovala +12V, +5V nebo +VIN modulu na GND, nebo je přivedla na VDD či linku 1-Wire (DQ) zařízení CHESTER;
  - na pozicích 1, 3 a 7, kde má modul GND, zkratovala VDD nebo linku 1-Wire na GND;
  - ve slotu B navíc přivedla +5V modulu na SDA (propojka SDA na pozici 4) nebo spojila SCL s GND (propojka SCL na pozici 3).
:::

### Ovládací signály {#control-signals}

Základní deska CHESTER ovládá modul přes piny GP slotu modulu:

| Pin CHESTER-X | Funkce | Popis |
| :--- | :--- | :--- |
| GP0 | ADC_EN | Připojí vstupní dělič k ADC pro měření |
| GP1 | PWR_ON | Zapne výstup 5 V (zátěžový spínač a zvyšující měnič 5 V) |
| GP2 | EN_12V | Zapne výstup 12 V (zátěžový spínač zvyšujícího měniče 12 V); potřebuje PWR_ON |
| GP3 | NC | Nezapojeno |
| SDA, SCL | I²C | ADC ADS1013 |

Výstup 5 V zapnete signálem **PWR_ON**. Výstup 12 V zapnete signály **PWR_ON** a **EN_12V**: měnič 12 V se napájí z větve 5 V, proto je výstup 5 V zapnutý vždy, když je zapnutý výstup 12 V. Při vypínání nejdřív vypněte **EN_12V**. Po zapnutí napájení nebo po resetu, a kdykoli základní deska piny neřídí, jsou oba výstupy vypnuté a dělič odpojený: PWR_ON i EN_12V mají pull-down 820 kΩ a ADC_EN budí tranzistor s vestavěným rezistorem mezi bází a emitorem.

### Rozhraní k hostu (I²C) {#host-interface-ic}

ADC **ADS1013** na desce měří vstupní napětí za ochrannou diodou na vstupu AIN0, přes dělič **180 kΩ / 10 kΩ** (rezistory 0,1 %). ADS1013 má pevný rozsah 2,048 V, takže měření sahá až do zhruba **38,9 V** v krocích po 19 mV: pokryje celý vstupní rozsah 6–28 V DC a jde i nad jmenovité vstupní napětí 28 V. Naměřená hodnota je napětí na +VIN zmenšené o úbytek napětí na diodě v propustném směru, který podle zátěže a teploty činí několik set milivoltů. Nastavte **ADC_EN** (GP0), počkejte alespoň 1 ms, než se dělič ustálí, změřte a ADC_EN zase vypněte.

Adresu I²C převodníku nastavuje pájecí propojka **S1** na modulu. Z výroby je S1 spojená:

| Pájecí propojka S1 | Adresa I²C |
| :--- | :---: |
| Spojená (výchozí) | `0x4a` |
| Přeříznutá | `0x49` |

Adresa `0x4a` je volná na každé základní i nosné desce CHESTER, takže modul tak, jak je dodaný, funguje v obou slotech.

:::caution
Propojku S1 přeřízněte jen tehdy, když je ve druhém slotu modul, který také používá `0x4a`: CHESTER-X3 nastavený pro slot B, CHESTER-X16 se spojenou S2 nebo druhý CHESTER-X17. Na nosné desce CHESTER-C5 ani vedle modulu CHESTER-X4, CHESTER-X10, CHESTER-X12, CHESTER-X99 nebo jiného modulu na adrese `0x49` S1 nepřeřezávejte (viz [Adresní prostor I²C](../hardware-description/i2c-address-space.md)). Adresu `0x4a` obnovíte opětovným spojením S1 cínem. S přeříznutou S1 nastavte adresu `0x49` i ve firmwaru (viz [Použití s CHESTER SDK](#chester-sdk-usage)).
:::

## Připojení senzorů a napájení {#sensor-and-power-connection}

Senzor na 12 V připojte na **+12V** (pin 2) a **GND** (pin 1), senzor na 5 V na **+5V** (pin 4) a **GND** (pin 3). Volitelné stejnosměrné napájení připojte na **+VIN** (pin 8) a **GND** (pin 7).

Při stejnosměrném napájení na +VIN dodají oba výstupy dohromady při 70 °C zhruba 2 W, zmenšeno o to, co ze +V odebírá samo zařízení CHESTER. Omezují je dvě Schottkyho diody na 1 A (PMEG6010ELR), přes které jde tento výkon ze stejnosměrné linky: vstupní dioda a dioda OR do +V. Samotný výstup 5 V dále omezuje jeho pojistka, při 70 °C zhruba na 1,5 W. Hodnoty jsou odhady spočtené při maximální teplotě přechodu diod bez rezervy; nejsou to zaručené parametry a zpřesní je měření na vzorcích.

:::caution
Napětí na **+VIN** udržujte na 28 V nebo níž. Modul nemá stanovenou přepěťovou odolnost ani vlastní přepěťovou ochranu; na +VIN má jen sériovou diodu proti přepólování. Diody TVS 28 V na svorkách jsou na základní nebo nosné desce CHESTER (SMA6J28A na základní desce CHESTER-M) a neudávají přepěťovou odolnost modulu: omezují napětí až nad maximálním provozním vstupním napětím 30 V a absolutním maximem 32 V snižujícího měniče modulu.
:::

:::danger
Při stejnosměrném napájení na **+VIN** drží modul napájecí větev zařízení CHESTER (+V) na zhruba 4,0–4,4 V a žene proud do každé baterie, která je na +V připojená bez sériové diody. Baterii zařízení CHESTER připojujte jen přes její sériovou diodu, jak je to ve výchozím stavu. Na základní desce CHESTER-M nechte pájecí propojku **S5** (označenou NO DIODE, na starších deskách NO FUSE) rozpojenou a nepřipojujte bateriový pack na konektor **BATTERY** (JP6); na nosné desce CHESTER-C4 nechte rozpojenou pájecí propojku **S1** (označenou NO DIODE). Jinak se primární článek Li-SOCl₂ nabíjí v opačném směru, s rizikem přehřátí a požáru (viz [Správa napájení](../power-management.md)).
:::

Bez stejnosměrného napájení odebírají senzory proud z baterie zařízení CHESTER. Výstupy zapínejte jen na dobu měření a potom je zase vypněte.

## Kompatibilní konfigurace CHESTER {#compatible-chester-configurations}

Modul CHESTER-X17 lze použít s různými konfiguracemi základních desek CHESTER. Níže jsou příklady kompatibilních sestav:

<div class="container">
<div class="row">
<div class="col col--6">
<h3>CHESTER-M (CGLS)</h3>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![Základní deska CHESTER-M CGLS s baterií velikosti D, superkondenzátory a svorkovnicemi A/B](../../../../../chester/extension-modules/images/chester-x17-cgls.webp)

</div>

</div>
<div class="col col--6">
<h3>CHESTER-C4</h3>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![Nosná deska CHESTER-C4, modrá deska s dvojitým držákem baterií velikosti D a svorkovnicemi](../../../../../chester/extension-modules/images/chester-x17-c4.webp)

</div>

</div>
</div>
</div>

:::caution
Na nosnou desku CHESTER-C5 osazujte CHESTER-X17 jen do slotu B, nikdy do slotu A. Slot A desky CHESTER-C5 není volný: jeho svorkové vodiče A1–A8 jsou vlastní kanály 1-Wire desky (DS2482S-800+, IO0–IO7) a jeho linka GP0 zapíná měnič, který toto rozhraní 1-Wire napájí. Ve slotu A by modul přivedl na tyto vodiče +VIN, +12V, +5V a GND a rozhraní 1-Wire zničil nebo zkratoval, a signál ADC_EN modulu by spínal napájení 1-Wire. Pro desku CHESTER-C5 objednejte modul jako `CHESTER-X17:B` a nechte jeho propojku S1 spojenou: deska CHESTER-C5 sama používá adresu `0x49`.
:::

## Použití s CHESTER SDK {#chester-sdk-usage}

Ovladač modulu CHESTER-X17 pro CHESTER SDK se připravuje: prochází kontrolou v [pull requestu #15 v repozitáři chester-sdk](https://github.com/hardwario/chester-sdk/pull/15) a zatím není součástí žádného vydání CHESTER SDK. Tato část popisuje ovladač ve stavu z tohoto pull requestu; do vydání se podrobnosti ještě můžou změnit.

Modul CHESTER-X17 se používá přes shieldy `ctr_x17_a` a `ctr_x17_b`, jeden pro každý slot: modul objednaný jako `CHESTER-X17:A` (viz [Objednací kódy](../ordering-codes.md#chester-x17)) se používá se shieldem `ctr_x17_a`.

### Zapnutí modulu {#enabling-the-module}

Shield slotu přidejte do souboru `CMakeLists.txt` aplikace, před `find_package(Zephyr ...)`:

```cmake
set(SHIELD ctr_x17_a)
```

Shield zapne uzel modulu (`ctr_x17_a` nebo `ctr_x17_b`) s jeho ADS1013 na adrese `0x4a` a zapne ovladač (`CONFIG_CTR_X17`). Příkazy shellu `x17` k němu přibudou vždy, když má aplikace shell (`CONFIG_CTR_X17_SHELL` je se `CONFIG_SHELL` ve výchozím stavu zapnutý). Po startu jsou oba výstupy vypnuté a dělič odpojený, dokud je aplikace nezapne.

### Devicetree {#devicetree}

Uzel modulu používá binding `hardwario,ctr-x17`. GPIO každého slotu nastavuje devicetree desky; ostatní vlastnosti lze změnit v `app.overlay` aplikace:

| Vlastnost | Výchozí | Popis |
| :--- | :--- | :--- |
| `adc-en-gpios`, `pwr-on-gpios`, `en-12v-gpios` | GP0, GP1, GP2 slotu | ADC_EN, PWR_ON a EN_12V |
| `io-channels` | `<&ctr_x17_ads1013_4a 0>` | Kanál 0 ADS1013, který měří VIN |
| `output-12v-delay` | `10` | Čas (ms) mezi zapnutím výstupu 5 V a výstupu 12 V, když se 12 V zapíná při vypnutém výstupu 5 V |
| `adc-settle-time` | `2` | Čas (ms) mezi připojením děliče a měřením |
| `vin-line-threshold` | `1000` | VIN (mV), od kterého se linka počítá jako připojená; pod ním je stav `CTR_X17_VIN_STATE_NO_LINE` |
| `vin-valid-min` | `5000` | VIN (mV), od kterého je hodnota platné napětí linky; pod ním, až k `vin-line-threshold`, je stav `CTR_X17_VIN_STATE_UNRELIABLE` |
| `vin-valid-max` | `30000` | VIN (mV), nad kterým se vstup počítá jako přepětí |

Když je S1 přeříznutá na jediném modulu, nasměrujte `io-channels` jeho uzlu v `app.overlay` aplikace na ADS1013 na adrese `0x49`, například ve slotu A:

```dts
&ctr_x17_a { io-channels = <&ctr_x17_ads1013_49 0>; };
&ctr_x17_ads1013_49 { status = "okay"; };
&ctr_x17_ads1013_4a { status = "disabled"; };
```

Se dvěma moduly CHESTER-X17 zapněte oba shieldy, na modulu ve slotu B přeřízněte S1 a na `0x49` nasměrujte jen `ctr_x17_b`; slot A zůstane na `0x4a`. Když oba sloty míří na stejný ADS1013, sestavení skončí chybou:

```dts
&ctr_x17_b { io-channels = <&ctr_x17_ads1013_49 0>; };
&ctr_x17_ads1013_49 { status = "okay"; };
```

### API {#api}

API ovladače je v `chester/drivers/ctr_x17.h`. Zařízení získáte z označení uzlu slotu: `DEVICE_DT_GET(DT_NODELABEL(ctr_x17_a))`.

| Funkce | Popis |
| :--- | :--- |
| `ctr_x17_set_output(dev, output, is_on)` | Zapne nebo vypne `CTR_X17_OUTPUT_5V` nebo `CTR_X17_OUTPUT_12V`. Zapnutí 12 V zapne i 5 V (12 V následuje po `output-12v-delay`); vypnutí 5 V nejdřív vypne 12 V; vypnutí 12 V nechá 5 V tak, jak je. |
| `ctr_x17_get_output(dev, output, &is_on)` | Vrátí požadovaný stav výstupu. |
| `ctr_x17_get_vin_voltage(dev, &vin_voltage_mv, &state)` | Změří VIN, vstupní napětí za vstupní diodou D1, v milivoltech a určí jeho stav (`state` může být `NULL`): připojí dělič, počká `adc-settle-time`, přečte ADS1013 a dělič odpojí. První měření ADS1013 také nastaví; výstupy fungují i bez něj. |

Funkce vracejí `0` při úspěchu a `-EINVAL` pro neznámý výstup. `ctr_x17_get_vin_voltage` vrací `0` vždy, když měření proběhlo, bez ohledu na stav, a záporný chybový kód, když selhalo (`-ENODEV`, když ADS1013 není připravený, jiný kód, když neodpovídá, například na druhé adrese); další volání to zkusí znovu.

VIN je napětí na svorce +VIN zmenšené o úbytek na D1 (zhruba 0,3 až 0,7 V podle zátěže). Stav ho porovná s prahy uzlu:

| Stav | VIN (výchozí) | Význam |
| :--- | :--- | :--- |
| `CTR_X17_VIN_STATE_NO_LINE` | pod 1,0 V | Linka není připojená |
| `CTR_X17_VIN_STATE_UNRELIABLE` | 1,0 V až pod 5,0 V | Není to napětí linky: zbytkový náboj ještě chvíli po odpojení, napájení pod 6 V nebo ne zcela sepnutý spínač děliče |
| `CTR_X17_VIN_STATE_VALID` | 5,0 V až 30 V | Platné napětí linky |
| `CTR_X17_VIN_STATE_OVERVOLTAGE` | nad 30 V nebo na konci rozsahu | Přepětí: modul je mimo svůj rozsah |
| `CTR_X17_VIN_STATE_UNKNOWN` | - | Měření selhalo |

Konec rozsahu ADC na VIN je `CTR_X17_VIN_FULL_SCALE_MV` (zhruba 38,9 V); hodnota na konci rozsahu je oříznutá, takže je to dolní mez. Každé volání určí stav jen ze svého měření, bez hystereze: při periodickém měření reagujte až na dva stejné stavy po sobě.

```c
#include <chester/drivers/ctr_x17.h>

#include <zephyr/device.h>
#include <zephyr/devicetree.h>

#include <errno.h>
#include <stdbool.h>

static const struct device *dev = DEVICE_DT_GET(DT_NODELABEL(ctr_x17_a));

static int measure_with_12v_sensor(int *vin_voltage_mv, enum ctr_x17_vin_state *state)
{
	int ret;

	if (!device_is_ready(dev)) {
		return -ENODEV;
	}

	/* VIN behind the input diode and its line state */
	ret = ctr_x17_get_vin_voltage(dev, vin_voltage_mv, state);
	if (ret) {
		return ret;
	}

	/* 12 V on also switches the 5 V output on */
	ret = ctr_x17_set_output(dev, CTR_X17_OUTPUT_12V, true);
	if (ret) {
		return ret;
	}

	/* Read the sensor here */

	/* 5 V off switches the 12 V output off first */
	return ctr_x17_set_output(dev, CTR_X17_OUTPUT_5V, false);
}
```

### Příkazy shellu {#shell-commands}

| Příkaz | Popis |
| :--- | :--- |
| `x17 output <5v\|12v> <on\|off> [a\|b]` | Zapne nebo vypne výstup |
| `x17 status [a\|b]` | Zobrazí požadovaný stav výstupů |
| `x17 measure [a\|b]` | Změří VIN (vstupní napětí za vstupní diodou) |

Argument slotu je volitelný: bez něj příkaz použije modul ve slotu A, a když ve slotu A žádný není, modul ve slotu B. `x17 status` vypíše `output 5v: on|off` a `output 12v: on|off`, `x17 measure` vypíše `vin state: <state>` a potom u platné hodnoty nebo přepětí `vin voltage: <value> millivolts (behind the input diode)` (na konci rozsahu s `>=`), jinak `vin reading: <value> millivolts (not a line voltage)`.

### Ukázka {#sample}

Ukázka `chester_x17` používá modul ve slotu A. Ve smyčce změří VIN a zapíše jeho stav, potom s pětisekundovými odstupy zapne 5 V, zapne 12 V, vypne 12 V a vypne 5 V a každý krok zapíše do logu; příkazy shellu jsou přitom k dispozici.

## Schémata {#schematic-diagrams}

Kompletní schéma s hlavní stránkou, napájecím vstupem a měřením napětí a výstupy 5 V a 12 V je k dispozici v PDF:

- [Schéma hardwaru v1-rc2 (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x17-v1.pdf)
- [Interaktivní prohlížeč CHESTER-X17, hardware v1-rc2](pathname:///download/ibom/hwio-chester-x17-v1.html)

## Výkres modulu {#module-drawing}

<div style={{ maxWidth: '500px' }}>

![Výkres rozvržení desky CHESTER-X17 v1 se signály na hranách: +V, EN_12V, PWR_ON, ADC_EN, SDA, SCL, VDD, GND nahoře (GP3 vedle +V nezapojený); +VIN, GND, +5V, +12V na svorkovnici](../../../../../chester/extension-modules/images/pc-chester-x17.webp)

</div>
