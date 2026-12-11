---
slug: wiring
title: Zapojení a kanály I²C
description: Jak Bridge Module dělí sběrnici I²C na kanál 0 a kanál 1, kam patří moduly a tagy a jak se vyhnout dvěma čipům na jedné adrese.
---

# Zapojení a kanály I²C {#wiring-and-ic-channels}

Tato stránka ukazuje, na kterém kanálu modulu Bridge Module skončí který modul a tag a jak je rozmístit, aby každý dával správné hodnoty.

## Dva kanály {#two-channels}

Bridge Module má přepínač I²C (čip TCA9543A), který dělí sběrnici I²C konektoru TOWER na dva kanály. Aplikace TOWER Bridge měří kanály jeden po druhém, takže stejný čip může být na obou kanálech zároveň: například Climate Module na jednom a Humidity Tag na druhém.

| Kanál | Sběrnice | Piny konektoru TOWER |
|---|---|---|
| Kanál 0 | I2C0 | 17 (SCL0) a 18 (SDA0) |
| Kanál 1 | I2C1 | 27 (P16, SCL1) a 28 (P17, SDA1) |

Piny popisuje stránka [**Pinout konektorů**](../hardware-modules/header-pinout.md).

## Kam patří který modul {#where-each-module-goes}

- **Moduly ve stohu**, například Climate Module, CO2 Module, Relay Module, LCD Module, GPS Module a Sensor Module, používají I2C0, takže jsou na kanálu 0.
- **Tagy na modulu Tag Module** jsou na kanálu své pozice. Schéma modulu Tag Module označuje pozice 1R až 3R a 1L až 3L. Pozice 1R až 3R jsou na kanálu 0, pozice 1L až 3L na kanálu 1.

Dobrá sestava má Climate Module ve stohu na kanálu 0 a tagy na pozicích 1L až 3L na kanálu 1. Tagy se pak nikdy nepotkají s čipy modulu Climate Module na jednom kanálu.

## Dva čipy na jedné adrese {#two-chips-at-one-address}

Každý čip I²C odpovídá na své adrese. Když jsou na jednom kanálu dva čipy se stejnou adresou, odpoví oba zároveň a hodnoty jsou chybné. Jeden z nich přesuňte na druhý kanál. Stává se to například u těchto dvojic:

- Lux Meter Tag nebo Barometer Tag vedle modulu Climate Module, který nese stejné čipy;
- Humidity Tag R2 vedle modulu Climate Module R1 nebo tagu Humidity Tag R3;
- Humidity Tag R4 vedle modulu Climate Module nebo tagu Lux Meter Tag;
- VOC Tag vedle tagu VOC-LP Tag.

Dva tagy stejného druhu také patří na různé kanály. Adresy všech čipů TOWER jsou v tabulce [**Adresní prostor I²C platformy TOWER**](../hardware-interfaces/i2c-bus.md#tower-ic-address-space).

## Kde je aplikace našla {#check-where-the-app-found-them}

- Karta **TOWER Bridge Module** na konci nástěnky vypisuje moduly nalezené na každém kanálu. Po přesunutí modulu nebo tagu stiskněte **Hledat znovu**.
- Najeďte na ikonu ⓘ panelu a uvidíte modul, kanál, adresu a čip, ze kterého hodnoty pocházejí.
- **Nastavení → Měření → Kanály I²C** určuje, kde aplikace hledá Climate Module a tagy. Volba **Automaticky** používá oba kanály.
