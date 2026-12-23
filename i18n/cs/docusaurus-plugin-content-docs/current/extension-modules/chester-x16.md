---
slug: chester-x16
title: CHESTER-X16 (1-Wire slave)
description: "Rozšiřující modul, se kterým je CHESTER zařízením na sběrnici 1-Wire: můstek DS28E17 pro sběrnice 3,0–5,5 V, napájecí vstup 6–28 V DC a měření vstupního napětí."
keywords: [CHESTER-X16, 1-Wire slave, zařízení 1-Wire, DS28E17, můstek 1-Wire na I2C, převodník úrovní, BSS138BKS, step-down, TPS62933, ADS1013, měření vstupního napětí, ctr_x16, CHESTER SDK, CHESTER]
---
import Image from '@theme/IdealImage';

{/* Revize hardwaru v1 popsaná podle tagu v1-rc2 (2026-12-20, objednává se z něj prvních pět vzorků; HPS.261005.01-R2);
    PDF schématu a iBOM jsou z v1-rc2: před vydáním je znovu vygenerovat z finálního tagu v1. Render desky a výkres modulu
    jsou také z v1-rc2. Část Použití s CHESTER SDK popisuje ovladač ctr_x16 z PR #16 v chester-sdk s druhým kolem oprav, ke dni
    2026-12-21 nesloučený: po vydání doplnit vydání SDK, a odkaz na ukázku v main. Zbývá: fotografie skutečné desky místo 3D renderu (po vzorcích), obrázky v knihovně
    artwork. */}

# CHESTER-X16 {#chester-x16}

**CHESTER-X16** je rozšiřující modul pro platformu CHESTER, se kterým je CHESTER **podřízeným zařízením (slave)** na sběrnici **1-Wire** jiného systému: host 1-Wire najde CHESTER podle jeho ROM ID a čte a zapisuje jeho data. Modul také může zařízení CHESTER napájet z externí linky **6–28 V DC**.

<div className="device-photo" style={{"--dp-w": "286px"}}>

<Image img={require('../../../../../chester/extension-modules/images/chester-x16-top.webp')} alt="3D render červené desky CHESTER-X16 v1 s můstkem DS28E17, snižujícím měničem s tlumivkou, vstupními a výstupními kondenzátory a dvěma Schottkyho diodami"/>

</div>

## Přehled modulu {#module-overview}

CHESTER-X16 připojí CHESTER ke stávající instalaci 1-Wire jako další zařízení na sběrnici vedle běžných senzorů. Data, která CHESTER měří, pak přečte datalogger, řídicí jednotka, počítač s Linuxem nebo jiný CHESTER s masterem 1-Wire.

Na modulu je můstek 1-Wire na I²C **DS28E17** od Analog Devices. Host ho vidí jako zařízení 1-Wire s kódem rodiny `0x19` a jedinečným 64bitovým ROM ID. Můstek převádí každou transakci hostu na přenos po **vyhrazené sběrnici I²C** mezi můstkem a procesorem zařízení CHESTER, kde CHESTER odpovídá jako cíl I²C (target). Systémová sběrnice I²C zařízení CHESTER zůstává oddělená: můstek se k ostatním zařízením na ní nedostane.

Můstek připojuje ke sběrnici hostu převodník úrovní s tranzistorem MOSFET s kanálem N (**BSS138BKS**). Modul proto funguje na sběrnicích s pull-upem na **3,0–5,5 V**, což pokrývá mastery 1-Wire celé řady CHESTER, a sběrnice, která zůstane pod napětím, zařízení CHESTER nenapájí, když je vypnuté. Pull-up sběrnice zajišťuje host.

Externí linka **6–28 V DC** na **+VIN** napájí snižující měnič **TPS62933** na desce. Jeho výstup 4,56 V napájí základní desku CHESTER (+V) přes Schottkyho diodu (diodové OR), takže dokud je linka připojená, běží základní deska z ní, jinak z vlastní baterie, pokud je baterie připojená přes vlastní sériovou diodu, což je výchozí zapojení. Stejnosměrný vstup chrání proti přepólování sériová Schottkyho dioda (**PMEG6010ELR**); vlastní přepěťovou ochranu modul nemá. Obojí popisuje část [Připojení sběrnice a napájení](#bus-and-power-connection).

12bitový převodník ADC **ADS1013** na desce, čtený po systémové sběrnici **I²C**, měří přes přesný dělič napětí na +VIN.

## Klíčové vlastnosti {#key-features}

* **Zařízení 1-Wire:** Můstek DS28E17 s kódem rodiny `0x19` a jedinečným 64bitovým ROM ID; standardní rychlost (15 kb/s) i overdrive (77 kb/s).
* **Sběrnice hostu 3,0–5,5 V:** Převodník úrovní s tranzistorem MOSFET; pull-up zajišťuje host a sběrnice pod napětím nikdy nenapájí CHESTER zpětně.
* **Vyhrazená sběrnice I²C:** Můstek komunikuje jen s procesorem zařízení CHESTER; systémová sběrnice I²C zůstává oddělená.
* **Spánek a probuzení:** CHESTER uspává a probouzí můstek linkami SLEEP a WAKEUP; pájecí propojka S1 přidává probuzení aktivitou na sběrnici.
* **Široký stejnosměrný vstup:** Volitelné externí napájení **6–28 V DC** na +VIN přes snižující měnič TPS62933 na desce, který napájí i základní desku CHESTER.
* **Ochrana proti přepólování:** Sériová Schottkyho dioda (PMEG6010ELR) na stejnosměrném vstupu.
* **Měření vstupního napětí:** 12bitový ADC na I²C (ADS1013), jehož adresu nastavuje pájecí propojka S2.

## Typické aplikace {#typical-applications}

* **CHESTER jako zařízení 1-Wire:** Řídicí jednotka nebo datalogger s masterem 1-Wire čte hodnoty, které CHESTER měří nebo přijímá.
* **Linuxové brány:** Subsystém 1-Wire v Linuxu (ovladač `w1_ds28e17`) zpřístupní každý modul jako adaptér I²C.
* **Propojení dvou zařízení CHESTER:** CHESTER s vlastním masterem 1-Wire čte jiný CHESTER přes ovladač DS28E17 v CHESTER SDK.
* **Instalace se stejnosměrným napájením:** Provoz zařízení CHESTER z linky 6–28 V DC se sledováním vstupního napětí.

## Technické parametry {#technical-specifications}

| Parametr | Hodnota |
| :--- | :--- |
| **Typ modulu** | Modul rozhraní 1-Wire v roli slave |
| **Můstek 1-Wire** | DS28E17, kód rodiny `0x19`, jedinečné 64bitové ROM ID |
| **Rychlost 1-Wire** | Standardní 15 kb/s, overdrive 77 kb/s |
| **Napětí sběrnice hostu** | 3,0–5,5 V, pull-up zajišťuje host |
| **Strana zařízení CHESTER** | Vyhrazená sběrnice I²C na GP0 (SCL) a GP1 (SDA), 100 kHz nastavuje host (můstek startuje na 400 kHz); CHESTER je cíl I²C |
| **Velikost přenosu** | 1–255 bajtů na příkaz |
| **Odběr můstku** | Typicky 2,6 mA v činnosti, typicky 0,3 µA ve spánku |
| **Napájecí vstup (+VIN)** | 6–28 V DC (volitelné externí napájení) |
| **Napájecí výstup (+V)** | Typicky zhruba 4,0–4,3 V, při malé zátěži až 4,5 V (výstup snižujícího měniče 4,56 V za Schottkyho diodou, diodové OR); napájí základní desku CHESTER, až 1 A |
| **Monitorování napětí** | 12bitový ADC na I²C (ADS1013) na desce, měří +VIN s rozlišením 16 mV |
| **Rozhraní k hostu** | Vyhrazená sběrnice I²C (GP0, GP1), linky SLEEP a WAKEUP (GP2, GP3), systémová sběrnice I²C pro ADC |
| **Rozhraní desky** | Půlené prokovené otvory (castellated) na dvou protilehlých hranách, deska je připájená k základní desce CHESTER |
| **Revize hardwaru** | v1 (v1-rc2) |

## Klíčové součástky {#key-components}

| Součástka | Označení | Popis |
| :--- | :--- | :--- |
| **Můstek 1-Wire** | DS28E17 | Můstek z 1-Wire (slave) na I²C (master) |
| **Převodník úrovní** | BSS138BKS | Dvojitý tranzistor MOSFET s kanálem N, 60 V; připojuje můstek ke sběrnici hostu |
| **Měnič DC-DC** | TPS62933 | Snižující měnič, vstup 6–28 V DC |
| **ADC pro měření napětí** | ADS1013 | 12bitový ADC na I²C; měří +VIN; adresu I²C nastavuje pájecí propojka S2 |
| **Schottkyho diody** | PMEG6010ELR (2×) | Ochrana stejnosměrného vstupu proti přepólování, diodové OR výstupu snižujícího měniče |

## Zapojení pinů {#pin-configuration}

Modul používá standardizované rozvržení konektoru kompatibilní se slotem pro rozšiřující moduly CHESTER.

:::note
Zobrazené zapojení pinů platí pro základní desku CHESTER-M CGLS.
:::

### Zapojení konektoru CHESTER-X16 {#chester-x16-connector-pinout}

![Zapojení svorkovnice CHESTER-X16: GND, DQ, NC, NC, NC, +V, GND, +VIN na pinech 1-8](../../../../../chester/extension-modules/images/tb-chester-x16.webp)

| Pin | Signál | Typ | Popis |
| :---: | :--- | :--- | :--- |
| 1 | GND | Zem | Zpětný vodič sběrnice 1-Wire |
| 2 | DQ | Datový vstup/výstup | Data 1-Wire, na sběrnici hostu (3,0–5,5 V) |
| 3 | NC | | Nezapojeno |
| 4 | NC | | Nezapojeno |
| 5 | NC | | Nezapojeno |
| 6 | +V | Napájecí výstup | Napájecí větev zařízení CHESTER: s připojeným +VIN výstup snižujícího měniče za diodovým OR, bez něj napětí baterie |
| 7 | GND | Zem | Zpětný vodič napájení |
| 8 | +VIN | Napájecí vstup | Volitelný externí stejnosměrný vstup do snižujícího měniče na desce (6–28 V DC) |

:::info
Modul může běžet přímo ze základní desky CHESTER. Když je na **+VIN** (pin 8) připojené externí napájení **6–28 V DC**, napájí snižující měnič TPS62933 na desce základní desku CHESTER.
:::

:::caution
Na pinu 6 je napájecí větev zařízení CHESTER bez pojistky: zkrat na pinu 6 zkratuje napájení zařízení CHESTER. Zátěž na pinu 6 odebírá z baterie zařízení CHESTER, když +VIN není připojené.
:::

:::caution
Všechny pájené propojky svorkovnice slotu, ve kterém je CHESTER-X16, musí být rozpojené. Každá propojka spojuje pozici svorkovnice se sítí základní nebo nosné desky (GND, VDD, linka 1-Wire DQ a na desce CHESTER-C4 také SCL, SDA nebo INT), zatímco modul má na pozicích 2, 6 a 8 vlastní signály a na pozicích 1 a 7 svou zem. Spojená propojka by:

- na základní desce CHESTER-M (viz [Pájené propojky svorkovnic](../hardware-description/chester-m.md#terminal-block-solder-bridges)):
  - na pozici 8 zkratovala +VIN modulu na GND;
  - na pozici 6 zkratovala napájecí větev zařízení CHESTER (+V) na GND nebo ji spojila s VDD základní desky;
  - na pozici 2 zkratovala sběrnici 1-Wire hostu (DQ) na GND nebo ji spojila s vlastní linkou 1-Wire (DQ) základní desky;
- na nosné desce CHESTER-C4, která má na každé pozici obou slotů propojku na DQ, GND i VDD:
  - na pozicích 2, 6 a 8 zkratovala sběrnici 1-Wire hostu (DQ), napájecí větev zařízení CHESTER (+V) nebo +VIN modulu na GND, nebo je přivedla na VDD či linku 1-Wire (DQ) zařízení CHESTER;
  - na pozicích 1 a 7, kde má modul GND, zkratovala VDD nebo linku 1-Wire na GND.
:::

### Ovládací signály {#control-signals}

Základní deska CHESTER ovládá modul přes piny GP slotu modulu:

| Pin CHESTER-X | Funkce | Popis |
| :--- | :--- | :--- |
| GP0 | 1W_SCL | SCL vyhrazené sběrnice I²C mezi můstkem a zařízením CHESTER (pull-up 10 kΩ) |
| GP1 | 1W_SDA | SDA vyhrazené sběrnice I²C (pull-up 10 kΩ) |
| GP2 | SLEEP | Sestupná hrana uspí můstek (pull-up 330 kΩ) |
| GP3 | WAKEUP | Náběžná hrana probudí můstek, typicky za 300 µs (pull-down 330 kΩ) |
| SDA, SCL | I²C | ADC ADS1013 |

### Požadavky na host 1-Wire {#1-wire-host-requirements}

Host komunikuje se zařízením CHESTER **příkazy můstku DS28E17**, nikoli jako se senzorem 1-Wire. Hosty, které čtou jen pevně dané rodiny senzorů, například teploměry DS18B20, podporované nejsou.

* **Příkazy:** Write Data With Stop (`4Bh`), Read Data With Stop (`87h`), Write, Read Data With Stop (`2Dh`) a další příkazy DS28E17; každý příkaz s přenosem po I²C končí kontrolním součtem CRC16. Host počká, než přenos po I²C skončí, buď prodlevou, nebo čtením jednotlivých bitů.
* **Rychlost I²C:** Můstek po každém zapnutí napájení startuje na 400 kHz, tedy i po každém výpadku napájení zařízení CHESTER. Po každém zapnutí nastavte 100 kHz zápisem `00h` příkazem Write Configuration (`D2h`); 900 kHz nikdy nenastavujte.
* **Resety:** Reset, na který neodpovědělo žádné zařízení, zopakujte: když můstek spal, první reset ho může jen probudit.
* **Adresování:** Na sběrnici s více zařízeními Match ROM s ROM ID modulu; Skip ROM jen tehdy, když je modul na sběrnici jediným zařízením.
* **Hosty:** Linux s ovladačem jádra `w1_ds28e17`, CHESTER s ovladačem DS28E17 z CHESTER SDK nebo jakýkoli host, jehož zásobník 1-Wire příkazy DS28E17 implementuje.

S připojeným +VIN je můstek stále v činnosti. Ve spánku můstek sběrnici 1-Wire nevnímá, dokud ho neprobudí náběžná hrana na WAKEUP. Pájecí propojka **S1** spojí WAKEUP s pinem 1-Wire můstku, takže se spojenou S1 ho probudí už resetovací impulz hostu a na baterii může můstek mezi relacemi spát. Z výroby je S1 rozpojená: můstek pak může probudit jen CHESTER, proto je na baterii můstek také stále v činnosti a odebírá typicky 2,6 mA, zhruba 62 mAh za den (viz [Použití s CHESTER SDK](#chester-sdk-usage)). R9, pull-down 330 kΩ na WAKEUP, je osazený na každém modulu, takže se spojenou S1 odebírá z VDD asi 10 µA, dokud je sběrnice v klidu. Linka DQ držená na GND (zkratem nebo vypnutým hostem, který ji drží v nízké úrovni) odebírá z VDD po celou tu dobu 1,4–1,5 mA přes pull-up 2,2 kΩ na straně můstku za převodníkem úrovní; firmware tento odběr vypnout nemůže.

### Rozhraní k hostu (I²C) {#host-interface-ic}

ADC **ADS1013** na desce měří +VIN na vstupu AIN0 přes dělič **330 kΩ / 22 kΩ** (rezistory 0,1 %) s rozlišením 16 mV.

Adresu I²C převodníku nastavuje pájecí propojka **S2** na modulu. Z výroby je S2 spojená:

| Pájecí propojka S2 | Adresa I²C |
| :--- | :---: |
| Spojená (výchozí) | `0x4a` |
| Přeříznutá | `0x49` |

Adresa `0x4a` je volná na každé základní i nosné desce CHESTER, takže modul tak, jak je dodaný, nepotřebuje v žádném ze slotů měnit adresu. Na nosné desce CHESTER-C5 patří modul jen do slotu B (viz [Kompatibilní konfigurace CHESTER](#compatible-chester-configurations)).

:::caution
Propojku S2 přeřízněte jen tehdy, když je ve druhém slotu modul, který také používá `0x4a`, například CHESTER-X3 nastavený pro slot B nebo CHESTER-X17 se spojenou S1 (jak je dodaný). Vedle modulu CHESTER-X17 přeřízněte propojku jen na jednom z obou modulů. Na nosné desce CHESTER-C5 ani vedle modulu CHESTER-X4, CHESTER-X10, CHESTER-X12, CHESTER-X99 nebo jiného modulu na adrese `0x49` S2 nepřeřezávejte (viz [Adresní prostor I²C](../hardware-description/i2c-address-space.md)). CHESTER-C5 sám používá `0x49`, proto na něm CHESTER-X16 nemůže být spolu s modulem CHESTER-X17, modulem CHESTER-X3 nastaveným pro slot B ani jiným modulem na adrese `0x4a`. Adresu `0x4a` obnovíte opětovným spojením S2 cínem. S přeříznutou S2 nastavte adresu `0x49` i ve firmwaru (viz [Použití s CHESTER SDK](#chester-sdk-usage)).
:::

## Připojení sběrnice a napájení {#bus-and-power-connection}

Sběrnici 1-Wire hostu připojte na **DQ** (pin 2) a **GND** (pin 1). Volitelné stejnosměrné napájení připojte na **+VIN** (pin 8) a **GND** (pin 7).

:::caution
Napětí na **+VIN** udržujte na 28 V nebo níž. Modul nemá stanovenou přepěťovou odolnost ani vlastní přepěťovou ochranu; na +VIN má jen sériovou diodu proti přepólování. Diody TVS 28 V na svorkách jsou na základní nebo nosné desce CHESTER (SMA6J28A na základní desce CHESTER-M) a neudávají přepěťovou odolnost modulu: omezují napětí až nad maximálním provozním vstupním napětím 30 V a absolutním maximem 32 V snižujícího měniče modulu.
:::

:::danger
Při stejnosměrném napájení na **+VIN** drží modul napájecí větev zařízení CHESTER (+V) na zhruba 4,0–4,4 V a žene proud do každé baterie, která je na +V připojená bez sériové diody. Baterii zařízení CHESTER připojujte jen přes její sériovou diodu, jak je to ve výchozím stavu. Na základní desce CHESTER-M nechte pájecí propojku **S5** (označenou NO DIODE, na starších deskách NO FUSE) rozpojenou a nepřipojujte bateriový pack na konektor **BATTERY** (JP6); na nosné desce CHESTER-C4 nechte rozpojenou pájecí propojku **S1** (označenou NO DIODE). Jinak se primární článek Li-SOCl₂ nabíjí v opačném směru, s rizikem přehřátí a požáru (viz [Správa napájení](../power-management.md)).
:::

## Kompatibilní konfigurace CHESTER {#compatible-chester-configurations}

Modul CHESTER-X16 lze použít s různými konfiguracemi základních desek CHESTER. Na zařízení CHESTER lze osadit jen jeden modul CHESTER-X16 (viz [Objednací kódy](../ordering-codes.md#chester-x16)). Níže jsou příklady kompatibilních sestav:

:::caution
Na nosnou desku CHESTER-C5 osazujte CHESTER-X16 jen do slotu B, nikdy do slotu A. Slot A desky CHESTER-C5 není volný: jeho svorkové vodiče A1–A8 jsou vlastní kanály 1-Wire desky (DS2482S-800+, IO0–IO7) a jeho linka GP0 zapíná měnič, který toto rozhraní 1-Wire napájí. Ve slotu A by modul přivedl na tyto vodiče +VIN (6–28 V DC), +V, sběrnici 1-Wire hostu (DQ) a GND a rozhraní 1-Wire zničil nebo zkratoval, a linka 1W_SCL modulu by spínala napájení 1-Wire. Pro desku CHESTER-C5 objednejte modul jako `CHESTER-X16:B` a nechte jeho propojku S2 spojenou: deska CHESTER-C5 sama používá adresu `0x49`.
:::

<div class="container">
<div class="row">
<div class="col col--6">
<h3>CHESTER-M (CGLS)</h3>

<div className="device-photo" style={{"--dp-w": "298px"}}>

![Základní deska CHESTER-M CGLS s baterií velikosti D, superkondenzátory a svorkovnicemi A/B](../../../../../chester/extension-modules/images/chester-x16-cgls.webp)

</div>

</div>
<div class="col col--6">
<h3>CHESTER-C4</h3>

<div className="device-photo" style={{"--dp-w": "347px"}}>

![Nosná deska CHESTER-C4, modrá deska s dvojitým držákem baterií velikosti D a svorkovnicemi](../../../../../chester/extension-modules/images/chester-x16-c4.webp)

</div>

</div>
</div>
</div>

## Použití s CHESTER SDK {#chester-sdk-usage}

Ovladač modulu CHESTER-X16 pro CHESTER SDK se připravuje: prochází kontrolou v [pull requestu #16 v repozitáři chester-sdk](https://github.com/hardwario/chester-sdk/pull/16) a zatím není součástí žádného vydání CHESTER SDK. Tato část popisuje ovladač ve stavu z tohoto pull requestu; do vydání se podrobnosti ještě můžou změnit.

Modul se zapíná shieldem svého slotu, `ctr_x16_a` pro slot A nebo `ctr_x16_b` pro slot B, nastaveným v souboru `CMakeLists.txt` aplikace před `find_package(Zephyr ...)`, například `set(SHIELD ctr_x16_a)`. Modul objednaný jako `CHESTER-X16:A` (viz [Objednací kódy](../ordering-codes.md#chester-x16)) se používá se shieldem `ctr_x16_a`; na nosné desce CHESTER-C5, kde je modul ve slotu B, použijte `ctr_x16_b`. Když jsou zapnuté oba shieldy, sestavení skončí chybou. Shield také zapne ovladač (`CONFIG_CTR_X16`) a, pokud má aplikace shell, příkazy shellu `x16`.

Na vyhrazené sběrnici odpovídá CHESTER jako cíl I²C na adrese `0x12` mapou registrů o velikosti 256 bajtů v pořadí little-endian:

| Adresa | Blok | Obsah |
| :--- | :--- | :--- |
| `0x00` | Identita | Verze mapy registrů, sériové číslo zařízení CHESTER, verze firmwaru, doba od spuštění |
| `0x20` | Stav | Zdroj napájení (+VIN nebo baterie), příznaky můstku, napětí baterie, napětí +VIN, chybové příznaky, stáří bloku |
| `0x40` | Měření | Pořadové číslo, stáří, délka a až 55 bajtů dat aplikace |
| `0x80` | Příkazy | Časový limit uspání můstku (u16, v ms: `0` nechá můstek v činnosti, jinak 250–65535), žádost o měření (u8) |

Host čte příkazem Write, Read Data With Stop (`2Dh`): zapíše adresu registru a potom od ní přečte až 255 bajtů. Zapisuje jen do bloku příkazů, a to příkazem Write Data With Stop (`4Bh`): adresu registru a za ní data. Uspořádání dat měření určuje aplikace po dohodě s hostem; aplikace je zapisuje funkcí `ctr_x16_set_measurements()` a na žádost hostu o měření odpovídá v callbacku nastaveném funkcí `ctr_x16_set_meas_request_cb()` (API je v `chester/drivers/ctr_x16.h`). Host dodržuje [požadavky na host 1-Wire](#1-wire-host-requirements): reset, na který neodpovědělo žádné zařízení, zopakuje, po každém zapnutí napájení můstku nastaví 100 kHz a 900 kHz nikdy nenastaví.

S připojeným +VIN nechává ovladač můstek stále v činnosti. Propojku S1 rozpozná sám na GP3: na baterii se spojenou S1 můstek uspí, jakmile od poslední transakce uplyne časový limit uspání (výchozí 1 s), a probudí ho další reset hostu; s rozpojenou S1 nechává můstek v činnosti, a když ho host uspí příkazem Enable Sleep Mode (`1Eh`), ve výchozím nastavení ho do 10 s znovu probudí. Se spojenou S1 je GP3 součástí sběrnice 1-Wire hostu, proto piny GP slotu modulu nesmí používat žádný jiný kód (například kanály `ctr_gpio` tohoto slotu nebo shell GPIO).

Ovladač čte ADS1013 na adrese, kterou mu dává devicetree, z výroby `0x4a`, a jinou adresu nezkouší. S přeříznutou S2 nasměrujte uzel modulu v `app.overlay` aplikace na ADS1013 na adrese `0x49`, například ve slotu A:

```dts
&ctr_x16_a { io-channels = <&ctr_x16_ads1013_49 0>; };
&ctr_x16_ads1013_49 { status = "okay"; };
&ctr_x16_ads1013_4a { status = "disabled"; };
```

Když adresu ADS1013 používá jiné zapnuté zařízení na systémové sběrnici I²C, sestavení skončí chybou. Kontrola vidí jen moduly, které popisuje CHESTER SDK, takže pro ostatní dál platí pravidlo pro S2 výše.

Pro oživení slouží příkazy shellu `x16`: zobrazí stav modulu a můstku (`x16 status`), změří +VIN (`x16 measure`), probudí nebo uspí můstek (`x16 wake`, `x16 sleep`), vypíše mapu registrů tak, jak ji čte host (`x16 map`), a zapíše zkušební data měření (`x16 publish <hex>`). Ukázka `chester_x16` používá modul ve slotu A: každých 30 s a vždy, když host požádá o měření, zapíše jako data měření napětí +VIN a dobu od spuštění.

## Schémata {#schematic-diagrams}

Kompletní schéma s hlavní stránkou, napájecím vstupem a měřením napětí a můstkem 1-Wire je k dispozici v PDF:

- [Schéma hardwaru v1-rc2 (PDF)](pathname:///chester/extension-modules/schematics/hwio-chester-x16-v1.pdf)
- [Interaktivní prohlížeč CHESTER-X16, hardware v1-rc2](pathname:///download/ibom/hwio-chester-x16-v1.html)

## Výkres modulu {#module-drawing}

<div style={{ maxWidth: '500px' }}>

![Výkres rozvržení desky CHESTER-X16 v1 se signály na hranách: +V, WAKEUP, SLEEP, 1W_SDA, 1W_SCL, SDA, SCL, VDD, GND nahoře; +VIN, GND, +V, DQ, GND na svorkovnici](../../../../../chester/extension-modules/images/pc-chester-x16.webp)

</div>
