---
slug: devices
title: Zařízení a firmware
title_meta: "Zařízení a firmware (TOWER Playground)"
description: Jak v aplikaci TOWER Playground nahrát a aktualizovat firmware pro Radio Dongle a Core Module a který firmware potřebuje které moduly.
---

# Zařízení a firmware {#devices-and-firmware}

Stránka **Zařízení** vypisuje desky TOWER připojené k počítači přes USB. Každá karta říká, co je deska zač a co potřebuje dál: firmware, aktualizaci nebo spárovat s bránou. Velké tlačítko je další krok. Ostatní možnosti jsou v nabídce pod tečkami.

<img className="app-screenshot" src="/img/tower-playground/cs/devices.webp" alt="Stránka Zařízení se dvěma moduly Radio Dongle a dvěma moduly Core Module, u každého jeho další krok" width="1200" height="1043" />

## Výběr firmwaru {#choose-the-firmware}

Čím deska je, rozhoduje firmware. Aplikace má jeden pro bránu a šest pro uzly:

| Firmware | Deska | Moduly, které používá | Co dělá |
|---|---|---|---|
| **Brána** | Radio Dongle | žádné | Spojuje uzly s počítačem. |
| **Tlačítko** | Core Module | žádné | Posílá krátké a dlouhé stisky tlačítka. |
| **Klimatický monitor** | Core Module | [Climate Module](../hardware-modules/about-climate-module.md), [CO2 Module](../hardware-modules/about-co2-module.md) nebo tagy se senzory, [LCD Module](../hardware-modules/about-lcd-module.md), pokud chcete hodnoty vidět | Měří teplotu, vlhkost, osvětlenost, tlak vzduchu, CO₂ a těkavé látky. |
| **Detektor pohybu a vibrací** | Core Module | [PIR Module](../hardware-modules/about-pir-module.md), nebo žádné | Ohlásí, že se někdo pohnul. Bez modulu PIR Module řekne, jak silně se chvěje stroj nebo dveře. |
| **Počítadlo a půdní čidlo** | Core Module | [Sensor Module](../hardware-modules/about-sensor-module.md) | Počítá impulzy měřidla a čte dveřní kontakt, detektor zaplavení, [Soil Sensor](../hardware-modules/about-soil-sensor.md) a teploměry DS18B20. |
| **Ovládání relé a světel** | Core Module | [Power Module](../hardware-modules/about-power-module.md) s LED páskem i bez něj, [Relay Module](../hardware-modules/about-relay-module.md) | Spíná relé a ovládá LED pásek. |
| **Termostat** | Core Module | [LCD Module](../hardware-modules/about-lcd-module.md) | Drží teplotu podle týdenního programu. |

Každý uzel navíc měří teplotu svého modulu Core Module a ohlásí, když s ním někdo pohne nebo ho otočí.

## Nahrání a změna firmwaru {#install-or-change-the-firmware}

1. Připojte desku kabelem USB.
2. Klikněte na **Vybrat firmware**, u modulu Radio Dongle na **Nahrát bránu**. Deska, která už firmware TOWER má, nabízí v nabídce **Změnit firmware**.
3. Vyberte firmware a klikněte na **Nahrát**. Nechte desku připojenou, dokud není hotovo; trvá to nejvýš minutu.
4. U modulu Core Module klikněte na **Spárovat** a přidejte ho do své sítě. Viz [**Uzly a párování**](nodes.md).

Při změně firmwaru si uzel nechá spárování i nastavení. Když aktualizujete bránu, na tu chvíli se zastaví a její uzly zůstanou spárované.

## Aktualizace firmwaru {#update-the-firmware}

Aplikace, brána a uzly mluví stejnou verzí protokolu na rádiu i na kabelu. Proto je firmware součástí aplikace. Po aktualizaci aplikace ukáže stránka **Zařízení** u každé připojené desky se starším firmwarem tlačítko **Aktualizovat**.

Desku, která hlásí firmware z jiné verze, aplikace nepřečte, dokud na ni nenahrajete firmware, který k aplikaci patří.

:::note

Firmware se nahrává jen po kabelu USB. Uzly se rádiem neaktualizují.

:::

## Vlastní firmware {#your-own-firmware}

**Vlastní soubor** pod seznamem firmwarů nahraje soubor `.bin`, který jste si sami sestavili. Firmware se píše v jazyce Rust s [**TOWER SDK**](https://github.com/hardwario/tower/blob/main/docs/firmware/sdk.md).

## Core Module r1 {#core-module-r1}

První verze modulu Core Module má dvě tlačítka, **BOOT** a **RESET**, a její konektor USB vede přímo do procesoru. Aplikace ji pozná a nabídne jen firmware, který se pro ni hodí:

- **Ovládání relé a světel** pro ni není.
- **Termostat** na ní pracuje bez modulu LCD Module.
- Kde tato dokumentace říká, abyste stiskli tlačítko, použijte **BOOT**.

Na nový firmware si desku aplikace připraví sama. Jen když na ní běží něco jiného než firmware TOWER, udělejte to ručně: držte **BOOT**, stiskněte a pusťte **RESET**, pak pusťte **BOOT**. Windows a Linux navíc potřebují [**ovladač nebo pravidlo z instalace**](installation.md#install-and-start).

## Když deska v seznamu není {#when-a-board-is-not-listed}

- Zkuste jiný kabel USB. Mnohé kabely jen nabíjejí.
- Na Linuxu musí být váš uživatel ve skupině `dialout`. Viz [**Instalace**](installation.md#install-and-start).
- Na Windows nainstalujte ovladač FTDI, pokud to systém neudělal sám.
- Zavřete programy, které mohou desku držet, například HARDWARIO Playground nebo sériový terminál.
