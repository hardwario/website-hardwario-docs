---
slug: connector-description
title: Popis konektorů
description: "Konektory zařízení GAUGER: svorkovnice pro redundantní napájení a čtyři digitální vstupy, Ethernet RJ-45, anténní konektor SMA, Mini USB-B a 10pinový JTAG."
---

# Popis konektorů {#connector-description}

Zařízení má dvě svorkovnice. Na první jsou dva redundantní páry napájecích pinů. Druhá slouží k připojení digitálních vstupů a má osm pinů, pro každý ze čtyř vstupů pin `DIx+` a pin `DIx-`.

Na desce je dále port RJ-45 pro Ethernet, konektor SMA pro bezdrátovou anténu, konektor Mini USB-B a na zadní straně DPS 10pinový konektor JTAG.

## Digitální vstupy {#digital-inputs}

Každý vstup tvoří samostatná dvojice `DIx+` a `DIx-`, galvanicky oddělená od zařízení i od ostatních vstupů. Pin `DIx-` tedy není společná zem. Vstupní obvod (TI ISO1211) omezuje proud vstupem asi na 2,2 mA, takže vstup nepotřebuje pull-up rezistor. Maximální vstupní napětí je 28 V DC.

| Zdroj signálu                         | `DIx+`                  | `DIx-`           |
| :------------------------------------ | :---------------------- | :--------------- |
| Snímač PNP                            | Výstup snímače          | 0 V snímače      |
| Snímač NPN                            | +24 V                   | Výstup snímače   |
| Bezpotenciálový (mechanický) kontakt  | +24 V přes kontakt      | 0 V              |
