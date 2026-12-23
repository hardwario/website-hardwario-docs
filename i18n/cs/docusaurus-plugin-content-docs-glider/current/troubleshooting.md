---
slug: troubleshooting
title: Řešení problémů
description: Co ukazuje stavová LED zařízení GLIDER, časté potíže s připojením a jejich příčiny a co poslat podpoře.
---
import LedPattern from '@site/src/components/LedPattern';

# Řešení problémů {#troubleshooting}

Tato stránka vysvětluje, co ukazuje stavová LED, uvádí časté potíže s jejich obvyklou příčinou a říká, co poslat podpoře.

## Stavová LED {#status-led}

Žlutá barva stavové LED ukazuje mobilní síť, zelená spojení s GLIDER Cloud. Obě barvy mohou svítit zároveň.

| LED | Význam |
|---|---|
| <LedPattern pattern="yellow" /> **Žlutá bliká** | Modem hledá síť |
| <LedPattern pattern="yellow" /> **Žlutá svítí** | Zařízení je registrované v mobilní síti |
| **Žlutá nesvítí** | Zařízení není registrované: síť ho odmítla, selhala SIM nebo chybí pokrytí |
| <LedPattern pattern="green" /> **Zelená bliká** | Zařízení se připojuje ke GLIDER Cloud |
| <LedPattern pattern="green" /> **Zelená svítí** | Zařízení je připojené ke GLIDER Cloud |
| <LedPattern pattern="yellow green" /> **Žlutá a zelená se rychle střídají** | V zařízení běží výrobní firmware, ne aplikační |

## Časté potíže {#common-problems}

| Co vidíte | Obvyklá příčina | Co udělat |
|---|---|---|
| Žlutá nesvítí nebo pořád bliká | Chybí pokrytí LTE-M, APN je chybné, nebo má vaše vlastní SIM PIN či nepodporuje LTE-M | Zkontrolujte anténu a pokrytí v místě instalace. Nastavení APN nechte prázdné, pokud ho váš operátor nevyžaduje. Pokud jste SIM vyměnili, použijte SIM bez PINu, která podporuje LTE-M |
| Žlutá svítí, zelená pořád bliká | Zařízení se dostane do sítě, ale ne ke GLIDER Cloud, nebo nemá klíč | Ověřte, že SIM má povolená data. Pokud potíže trvají, kontaktujte podporu a uveďte IMEI |
| Žlutá i zelená svítí, ale zařízení není ve vašem seznamu **Zařízení** | Zařízení není přidané do vašeho prostoru | Přidejte ho pomocí ID zařízení a claim tokenu ze štítku, viz [**Rychlý průvodce**](first-steps.md#step-2-add-the-device) |
| GLIDER Cloud ukazuje zařízení jako offline | Zařízení přišlo o napájení nebo o spojení se sítí | Zkontrolujte napájení a LED, potom pokrytí a anténu |

## Co vám řekne GLIDER Cloud {#what-glider-cloud-tells-you}

- **Nastavení**, záložka **Informace:** **Verze firmwaru**, **IMEI LTE modemu**, **IMSI SIM karty**, **ICCID SIM karty**, **Pásmo LTE sítě** a **RSRP LTE sítě**, tedy síla signálu.
- **Protokoly:** zprávy zařízení s časem. Stavová zpráva také hodnotí signál: RSRP −80 dBm a více je Výborný, −90 dBm a více Dobrý, −100 dBm a více Průměrný a cokoli nižšího Slabý.

## Co poslat podpoře {#what-to-send-to-support}

- IMEI a ICCID
- **Verze firmwaru**
- čas, kdy potíže začaly
- co ukazuje LED
- co v té době ukazují **Protokoly**
