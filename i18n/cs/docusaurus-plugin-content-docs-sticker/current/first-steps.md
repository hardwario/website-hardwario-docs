---
slug: first-steps
title: Rychlý průvodce
description: "Rychlý start pro STICKER: zapnutí, zprovoznění přes NFC v aplikaci HARDWARIO Manager a připojení k ChirpStack, The Things Stack nebo jinému serveru LoRaWAN."
title_meta: "Rychlý průvodce (STICKER)"
---
import Image from '@theme/IdealImage';

# Rychlý průvodce zařízením STICKER {#sticker-quick-start-guide}

Tento průvodce popisuje, jak zařízení STICKER **zapnout, zprovoznit a aktivovat** a připojit ho ke zvolenému síťovému serveru LoRaWAN (ChirpStack, The Things Stack nebo vlastní backend).

---

## Než začnete {#before-you-start}

#### Co je STICKER {#what-sticker-is}

**STICKER** je otevřená IoT platforma založená na SoC STM32WL s integrovanou konektivitou LoRaWAN a softwarově volitelným proprietárním režimem **LoRa P2P**. Je to kompaktní senzorová platforma na baterie postavená na Zephyr RTOS, na které běží katalogové aplikace jako STICKER Clime, Input a Motion.

Technické podrobnosti najdete v [**popisu hardwaru**](/sticker/hardware-description/).

#### Co budete potřebovat {#you-will-need}
- **Zařízení STICKER** (varianta Clime / Input / Motion)
- **Dvě baterie AA** (alkalické nebo lithiové, 1,5 V)
- **Bránu LoRaWAN** v dosahu
- **Síťový server LoRaWAN** (ChirpStack / TTS / vlastní LNS)
- Telefon s **NFC** a nainstalovanou aplikací [**HARDWARIO Manager**](/sticker/hardwario-manager/)

#### Užitečné odkazy {#useful-links}
- Průvodce mobilní aplikací pro NFC: [**HARDWARIO Manager**](/sticker/hardwario-manager/)
- Dekodér STICKER pro firmware v2.1.0: [decoder.js na GitHubu](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js) (pro The Things Stack použijte minifikovaný `decoder.tts.js` z [vydání](https://github.com/hardwario/sticker-firmware/releases)). Nahrazuje `ttn.js` a dál dekóduje i uplinky z v2.0.0. Formát payloadu ve v2.x se liší od v1.4.x, takže pokud máte v síti zařízení s oběma verzemi, musíte dekodér volit podle verze firmwaru, kterou zařízení hlásí v Device Info, ne podle payloadu
- Přehled produktových listů HARDWARIO: [hardwario.com/resources/datasheets](https://www.hardwario.com/resources/datasheets)

---

## Krok 1: Určete variantu zařízení STICKER {#step-1-identify-your-sticker-variant}

Zařízení STICKER se dodává s nahranou jednou z katalogových aplikací:

- **STICKER Clime**: Měření teploty, vlhkosti, osvětlenosti a barometrického tlaku.  
  [Dokumentace →](/sticker/catalog-applications/sticker-clime/)
- **STICKER Input**: Externí senzory (1-Wire, Machine Probe) a dva externí vstupy, každý nastavitelný jako digitální, analogový 0–24 V nebo impulzní S0 (`cap-gpio-mode`, `cap-gpio-input-a` / `cap-gpio-input-b`).  
  [Dokumentace →](/sticker/catalog-applications/sticker-input/)
- **STICKER Motion**: Detekce pohybu PIR s extrémně nízkou spotřebou a sledování zrychlení ve třech osách.  
  [Dokumentace →](/sticker/catalog-applications/sticker-motion/)

---

## Krok 2: Zapnutí a výchozí stav z výroby (v1.4.0+) {#step-2-power-up--understand-factory-defaults-v140}

1. **Otevřete krabičku** a vložte dvě baterie AA podle značek polarity.
2. Sledujte **startovní sekvenci LED**: červená (0,5 s) → žlutá (0,5 s) → zelená (1,5 s).

:::info Výchozí stav z výroby: rádio vypnuté
Od firmwaru **v1.4.0** se zařízení STICKER dodává s vypnutým rádiem (`radio-mode` vypnutý), aby se baterie nevybíjela během přepravy. Zařízení se po vložení baterií **nepokusí** připojit k síti LoRaWAN. Nevysílá, dokud ho v kroku 3 neaktivujete přes NFC.
:::

3. **Signalizace stavovou LED:** Po startu LED bliká **1× žlutě každé 3 sekundy**: zařízení běží normálně, ale rádio je vypnuté.

---

## Krok 3: Konfigurace a aktivace přes NFC {#step-3-configure--activate-via-nfc}

Zařízení STICKER se konfiguruje **přiložením telefonu**, bez kabelu, bez
programátoru a bez softwaru na počítači. Jedno přiložení stačí na celé čtení
nebo zápis: držte telefon v klidu, dokud výměna dat neskončí.

:::warning NFC funguje jen na zapnutém zařízení
Od firmwaru **v2.0.0** procházejí všechny příkazy NFC schránkou (mailboxem) čipu
NFC, která funguje jen za běhu zařízení. **Nejdřív vložte baterie.** Zařízení
bez baterií nebo s vybitou baterií se v telefonu ukáže jako prázdný tag.
:::

:::tip S aplikací začínáte?
Začněte [**rychlým průvodcem aplikace HARDWARIO Manager**](/apps/hardwario-manager/first-steps), který popisuje instalaci aplikace, zapnutí NFC a první přiložení. Raději video? Podívejte se na pětiminutový [**videonávod HARDWARIO Manager pro STICKER**](/apps/videos-apps/hardwario-manager-sticker) (anglicky).
:::

1. **Nainstalujte aplikaci** a zapněte **NFC**. STICKER se konfiguruje z telefonu s Androidem i z iPhonu, na obou stejně.
2. **Přidejte zařízení** do seznamu **Uložená zařízení STICKER**, aby aplikace znala jeho **secret key**. STICKER totiž na požadavky na konfiguraci a klíče odpovídá jen šifrovaným kanálem.
3. **Přečtěte klíče.** Otevřete **STICKER → Rádio → Klíče rádiového spojení**, zvolte **Načíst klíče rádiového spojení** a přiložte telefon k zařízení. Zapište si **DevEUI**, **JoinEUI (AppEUI)** a **AppKey** pro OTAA, nebo **DevAddr** a klíče relace pro ABP.
4. **Zapište konfiguraci.** Otevřete **STICKER → Konfigurace → Načíst** a přiložte telefon k zařízení. V sekci **Rádio** nejdřív přepněte **Režim rádia** na LoRaWAN: dokud je rádio vypnuté, pole pro region, aktivaci a klíče aplikace nezobrazí. Potom nastavte region, režim aktivace a klíče, zvolte **Uložit do zařízení** a telefon přiložte znovu.

### Kde je který krok popsaný {#where-each-step-is-documented}

| Co děláte | Návod |
|---|---|
| Instalace aplikace a zapnutí NFC | [**Instalace aplikace**](/apps/hardwario-manager/install) |
| Správné držení telefonu (jedno přiložení, telefon v klidu) | [**STICKER přes NFC**](/apps/hardwario-manager/sticker) |
| Přidání zařízení a jeho secret key | [**Uložená zařízení STICKER**](/apps/hardwario-manager/sticker/saved-stickers) |
| Čtení informací o zařízení | [**Informace o zařízení**](/apps/hardwario-manager/sticker/device-info) |
| Zapnutí rádia a čtení klíčů rádiového spojení | [**Rádio**](/apps/hardwario-manager/sticker/radio) |
| Čtení, úprava a zápis konfigurace | [**Konfigurace**](/apps/hardwario-manager/sticker/configuration) |
| Stejné nastavení pro celou sérii zařízení | [**Šablony**](/apps/hardwario-manager/sticker/templates) |

### Co vám LED řekne po přiložení {#what-the-led-tells-you-after-the-tap}

| LED | Význam | Co dělat |
|---|---|---|
| **Zelená a žlutá na 2 sekundy** | Přiložení skončilo a jeho poslední výměna dat se povedla | Nic. Pokud zápis vyžaduje restart, následuje startovní sekvence |
| **Červená na 2 sekundy** | **Poslední výměna dat selhala.** Požadavek byl odmítnut ještě před provedením (špatný **secret key** nebo token, zopakovaný nebo poškozený rámec; v tom případě se nic nezapíše), nebo se odpověď nedostala do telefonu. Příkaz, na který zařízení odpoví chybou, například kvůli hodnotě mimo rozsah, skončí zeleně a žlutě; chybu ukáže aplikace | Zkontrolujte, že je zařízení v seznamu [**Uložená zařízení STICKER**](/apps/hardwario-manager/sticker/saved-stickers) uložené se správným secret key, a přiložte telefon znovu |
| Heartbeat se změní z **1× žluté** na **žlutou + červenou** | Rádio je zapnuté a zařízení se připojuje | Počkejte. Připojení může trvat i několik pokusů |
| Heartbeat se ustálí na **1× zelené** | Připojeno. Zařízení odešle payload **Device Info** a po něm uplink **settings-info** se svým hlavním nastavením (oba na fPort 85) | Nic. Zařízení je v provozu |

---

## Krok 4: Registrace na síťovém serveru LoRaWAN {#step-4-register-on-your-lorawan-network-server}

### ChirpStack v4 {#chirpstack-v4}
1. Zaregistrujte zařízení pomocí DevEUI, JoinEUI a AppKey získaných z aplikace [**HARDWARIO Manager**](/sticker/hardwario-manager/).
2. Přiřaďte dekodér payloadu STICKER.
3. Postupujte podle úplného návodu: [integrace se síťovým serverem ChirpStack](/sticker/connectivity/lorawan-chirpstack/).

### The Things Stack (TTS / TTN) {#the-things-stack-tts--ttn}
1. Přidejte nové koncové zařízení pomocí klíčů OTAA nebo ABP získaných z aplikace [**HARDWARIO Manager**](/sticker/hardwario-manager/).
2. Naimportujte dekodér payloadu.
3. Postupujte podle úplného návodu: [integrace s The Things Stack](/sticker/connectivity/lorawan-tts/).

---

## Krok 5: Kontrola po uvedení do provozu {#step-5-post-commissioning-verification}

Po registraci a připojení:

- **Zkontrolujte uplinky:** Ověřte, že do dashboardu síťového serveru dorazil úvodní uplink **Device Info** (verze firmwaru, stav baterie, příčina resetu), po něm uplink **settings-info** a také pravidelné pakety s daty ze senzorů. Dvojici Device Info a settings-info zařízení posílá znovu každých `interval-announce` hodin (výchozí hodnota 24 h), takže síť má vždy aktuální kopii jeho konfigurace.
- **Zkontrolujte stav LED:** Jedno zelené bliknutí každé 3 sekundy potvrzuje, že je zařízení připojené, kontroly spojení procházejí a není aktivní žádný alarm.
- **Upravte intervaly:** Intervaly vzorkování a odesílání dolaďte přes NFC v aplikaci [**HARDWARIO Manager**](/sticker/hardwario-manager/) nebo příkazy přes downlink LoRaWAN (fPort 85).

:::info Zapojení vstupů STICKER Input
Pokud používáte **STICKER Input**, projděte si před připojením externích sond pokyny ke svorkovnici a přepínačům DIP: [průvodce zapojením STICKER Input](sticker-input-wiring/index.md).
:::

---

## Kontrolní seznam při potížích {#troubleshooting-checklist}

LED je jediná zpětná vazba, kterou STICKER na místě poskytuje, a proto podle ní
nejrychleji poznáte, co zařízení dělá. Tabulky níže uvádějí všechny vzory ve
**firmwaru v2.0.0**. Většina bliknutí je kvůli úspoře baterie záměrně velmi krátká
(5–10 ms), čekejte tedy spíš krátký záblesk než zřetelné bliknutí. Úplný přehled
včetně časování najdete v části [**Signalizace LED**](/sticker/hardware-description/#led-indication).

### Stavový heartbeat: jeden vzor každé 3 sekundy {#status-heartbeat--one-pattern-every-3-seconds}

Vždy se ukáže jen jeden vzor. Firmware tyto stavy kontroluje v uvedeném pořadí a
**platí první shoda**, takže závažnější stav překryje méně závažný.

| Vzor LED | Co znamená | Co dělat |
|---|---|---|
| **Červená a žlutá střídavě, dvakrát** | **Uloženou konfiguraci nešlo načíst**. Identita i zprovoznění jsou pryč a zařízení běží na výchozích hodnotách z výroby | Zapište celou konfiguraci znovu přes NFC v aplikaci [**HARDWARIO Manager**](/apps/hardwario-manager/sticker/configuration); pokud se stav opakuje, zařízení potřebuje servis |
| **1× žlutá, pak 1× červená** přibližně 200 ms poté | **Připojuje se nebo znovu připojuje** a od sítě nedostává odpověď | Zkontrolujte blízkost brány, frekvenční plán / region a shodu DevEUI, JoinEUI a AppKey se síťovým serverem |
| **2× žlutá**, přibližně 200 ms od sebe | **Zhoršené spojení**. Kontroly spojení selhávají, ale relace stále trvá | Zkontrolujte pokrytí bránou a umístění antény; jakmile se spojení obnoví, zařízení se zotaví samo |
| **1× žlutá** | **Rádio vypnuté**: `radio-mode off` (výchozí stav z výroby), `radio-mode p2p` na zařízení bez klíčů pro P2P (nenastavený AppKey nebo DevEUI), nebo region LoRaWAN, který tento obraz firmwaru nepodporuje | Zapište konfiguraci LoRaWAN nebo P2P se zapnutým rádiem (krok 3) |
| **1× červená** | **Je aktivní alarm** | Aktivní alarmy přečtete na obrazovce [**Informace o zařízení**](/apps/hardwario-manager/sticker/device-info), pak projděte [**pravidla alarmů**](developer-access/alarm-rules.md) |
| **1× zelená** | Normální provoz, připojeno a v pořádku | Nic. To je cílový stav |
| **Zelená, pak žlutá** | Totéž, ale v zařízení běží sestavení firmwaru **debug** | U vývojových kusů je to v pořádku; pro nasazení nahrajte sestavení release |
| **Vůbec nic** | Buď je kus s firmwarem debug v **hlubokém spánku** (všechny kanály zhasnuté; je to očekávané, nejde o závadu), nebo zařízení nemá napájení, nebo se při zapnutí **samo vypnulo**, protože napětí baterie bylo pod 1,8 V | Pokud nespí, zkontrolujte polaritu baterií a vyměňte je |

### Během přiložení NFC {#during-an-nfc-tap}

Když je telefon přiložený k zařízení, LED krok za krokem ukazuje průběh výměny
dat.

| LED | Co znamená | Co dělat |
|---|---|---|
| **Zelená, svítí** (nejvýš 5 s) | Telefon je v poli NFC, relace ještě nezačala | Nehýbejte telefonem |
| **Zelená, bliká** (přibližně 90 ms) | Probíhá relace: telefon a zařízení si vyměňují příkazy | Nehýbejte telefonem |
| **Zelená a žlutá, 2 s** | Relace skončila, poslední výměna dat se povedla | Nic |
| **Červená, 2 s** | Relace skončila, poslední výměna dat **selhala**: požadavek byl odmítnut ještě před provedením (špatný secret key nebo vendor token, zopakovaný nebo poškozený rámec; v tom případě se nic nezapíše), nebo se odpověď nedostala do telefonu | Zkontrolujte, že je zařízení uložené se správným secret key, viz [**Uložená zařízení STICKER**](/apps/hardwario-manager/sticker/saved-stickers), a přiložte telefon znovu |
| **Zhasnuto** | Výměna dat skončila | Nic |

Červený výsledek je dobré znát: bez něj by neúspěšná výměna dat vypadala pro
toho, kdo drží telefon, stejně jako úspěšná. Příkaz, po kterém se zařízení
restartuje (uložení, reset, restart), nejdřív ukáže svůj výsledek a teprve pak
následuje startovní sekvence. Příkaz, na který zařízení odpoví chybou (například
kvůli hodnotě mimo rozsah), skončí zeleně a žlutě; chybu ukáže aplikace.

### Start, vstupy a kalibrace {#boot-inputs-and-calibration}

| Kdy | Vzor LED | Co znamená |
|---|---|---|
| Zapnutí | **Červená 0,5 s → žlutá 0,5 s → zelená 1,5 s** (celkem přibližně 3 s) | Normální start; zároveň ukazuje, že fungují všechny tři kanály. Zařízení během sekvence dál startuje, takže ho nezdržuje. Pokud sekvenci uvidíte nečekaně, zařízení se restartovalo |
| Zapnutí s baterií pod 1,8 V | **Startovní sekvence, pak 5 s červené blikání každých 200 ms, 1 s trvale červená, pak zhasne** | Baterie je vybitá. Zařízení se samo vypne a zůstane vypnuté, dokud baterie nevyměníte nebo zařízení neresetujete signálem NRST |
| Vstup se aktivuje | **Zelená, pak oranžová**. Každá 50 ms | Sepnul vstup zařízení STICKER Input nebo Hallův spínač |
| Vstup se vrátí do klidu | **Oranžová, pak zelená**. Každá 50 ms | Tentýž vstup zase rozepnul |
| Žádná signalizace vstupů | *(zhasnuto)* | Tato pomůcka pro uvádění do provozu se **hodinu po zapnutí sama vypne**; pokud ji při testování potřebujete znovu, odpojte zařízení od napájení a znovu ho připojte |
| Vstup do kalibrace | **Pět rychlých oranžových bliknutí** | Spouští se režim kalibrace |
| Probíhající kalibrace | **1× oranžová každou sekundu** | Ve výchozím nastavení běží 120 minut, pak se zařízení samo restartuje |

### Potíže, které LED neukáže {#problems-the-led-does-not-show}

| Příznak | Co zkontrolovat |
|---|---|
| **Na síťovém serveru nepřicházejí uplinky**, ale heartbeat je 1× zelená | Zařízení je připojené a běží. Zkontrolujte, že uplink dorazí až do aplikace a že je v síťovém serveru ([ChirpStack](connectivity/lorawan-chirpstack.md) nebo [The Things Stack](connectivity/lorawan-tts.md)) přiřazený dekodér payloadu |
| **Uplinky přicházejí, ale dekódují se jako surové bajty** | Chybí kodek `decoder.js`, nebo je přiřazený pro špatný směr, viz návod k nastavení příslušného síťového serveru |
| **Telefon zařízení nikdy nepřečte** | Ověřte, že je zařízení napájené: bez baterií nebo s vybitou baterií se ukáže jako prázdný tag. Pak pomalu pohybujte telefonem okolo jeho antény NFC (obvykle v horní části zadní strany telefonu) a ověřte, že je NFC zapnuté, viz [**Instalace aplikace**](/apps/hardwario-manager/install) |
| **Uplinky jsou příliš časté nebo příliš řídké** | Upravte intervaly vzorkování a odesílání přes NFC, nebo [**příkazem přes downlink**](connectivity/downlink-commands.md) na fPort 85 |
