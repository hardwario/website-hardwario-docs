---
slug: lorawan-tts
title: The Things Stack
description: "Zařízení STICKER v The Things Stack: načtení klíčů rádiového spojení přes NFC v aplikaci HARDWARIO Manager, volba OTAA nebo ABP a formátovače payloadu decoder.js."
title_meta: "The Things Stack (STICKER)"
---
import Image from '@theme/IdealImage';

# The Things Stack {#the-things-stack}

**The Things Stack (TTS)** je spravovaný síťový server LoRaWAN od společnosti The Things Industries, dostupný jako veřejná cloudová služba (TTS Cloud / Community Edition) nebo jako privátní podnikové nasazení.

:::info Předpoklady
1. Ujistěte se, že máte přístup k aktivní instanci **The Things Stack** a v dosahu funkční bránu LoRaWAN.
2. Než v TTS vytvoříte profily koncových zařízení, přečtěte přes NFC klíče zařízení v aplikaci [**HARDWARIO Manager**](/sticker/hardwario-manager/).
:::

---

## Klíče zařízení a jejich načtení přes NFC {#device-credentials--nfc-extraction}

Než zařízení STICKER zaregistrujete v The Things Stack, přečtěte přes NFC jeho výrobní klíče v aplikaci
[**HARDWARIO Manager**](/apps/hardwario-manager). Nepotřebujete kabel ani programátor,
stačí přiložit telefon k zařízení.

:::tip S aplikací začínáte?
Projděte si nejdřív [**rychlého průvodce aplikací HARDWARIO Manager**](/apps/hardwario-manager/first-steps):
instalaci aplikace, zapnutí NFC a udělení oprávnění, o která aplikace požádá.
STICKER se čte telefonem s **Androidem** nebo **iOS** a NFC.
:::

1. **Uložte zařízení, aby aplikace měla jeho secret key.** STICKER odpovídá jen
   šifrovaným kanálem, takže bez klíče aplikace nic nepřečte. Každé zařízení přidáte
   jen jednou (viz
   [**Uložená zařízení STICKER**](/apps/hardwario-manager/sticker/saved-stickers)) a od té
   doby aplikace klíč doplňuje sama.
2. **Otevřete STICKER → Rádio → Klíče rádiového spojení** a zvolte **Načíst klíče rádiového spojení**.
3. **Přiložte telefon.** Zadní stranou telefonu se dotkněte krabičky zařízení STICKER a
   vteřinu či dvě se nehýbejte. Anténa NFC bývá u **horní části zadní strany**
   telefonu; pokud se nic nestane, pomalu telefonem v tom místě pohybujte. S firmwarem
   v2.0.0 stačí jedno přiložení s telefonem v klidu, na Androidu i na iOS stejně.
   Celý postup přiložení a to, co během výměny ukazuje LED, popisuje [**STICKER přes NFC**](/apps/hardwario-manager/sticker).
4. **Zapište si klíče, které aplikace ukáže.** Které to budou, závisí na režimu
   aktivace: **DevEUI**, **JoinEUI (AppEUI)** a **AppKey** pro OTAA, nebo **DevEUI**,
   **DevAddr** a klíče relace pro ABP, viz
   [**Rádio**](/apps/hardwario-manager/sticker/radio).
5. **Zkontrolujte, že je rádio zapnuté.** V **STICKER → Rádio → Režim rádia** (nebo
   v sekci **Rádio** v konfiguraci) musí být **Režim rádia** nastavený na LoRaWAN, aby se
   zařízení po registraci začalo připojovat k síti; z výroby se totiž dodává s vypnutým rádiem. Viz
   [**Rádio**](/apps/hardwario-manager/sticker/radio) a
   [**Šablony**](/apps/hardwario-manager/sticker/templates), pokud chcete celé sérii
   zařízení nastavit totéž.

---

## Volba metody aktivace {#select-activation-method}

| Režim aktivace | Popis | Potřebné údaje |
|---|---|---|
| **[OTAA (bezdrátová aktivace)](./tts-otaa.md)** *(doporučeno)* | Dynamické vyjednání klíčů relace při připojení. Nejvyšší úroveň zabezpečení. | **DevEUI**, **JoinEUI (AppEUI)**, **AppKey** |
| **[ABP (aktivace personalizací)](./tts-abp.md)** | Předem přidělené statické klíče relace. Procedura Join se úplně vynechává. | **DevAddr**, **NwkSKey**, **AppSKey** |

---

## Formátovač payloadu a konfigurace downlinků {#payload-formatter--downlink-configuration}

Při registraci koncového zařízení STICKER v TTS:

- **Formátovač uplinku:** V **Payload Formatters → Uplink** přiřaďte oficiální dekodér payloadu STICKER (`decoder.tts.js`, viz tip níže). Ten dekóduje standardní data ze senzorů na fPort 2 a 11, systémové a alarmové zprávy na fPort 3 a log událostí na fPort 4.
- **Formátovač downlinku:** V **Payload Formatters → Downlink** přiřaďte tentýž soubor, aby se payloady v JSON pro správu na dálku kódovaly na **fPort 85** (viz [**Příkazy přes downlink**](downlink-commands.md)).
- **Odpovědi a ohlášení na fPort 85:** Kromě odpovědí na příkazy nese fPort 85 také **Info** a **settings-info**, které zařízení posílá samo po každém startu nebo připojení k síti a pak každých `interval-announce` hodin (výchozí 24 h). Odpověď, která se nevejde do jednoho rámce, přijde jako několik stránek se stejným `seq`; dekodér každou označí `pages: "i/N"` a kdo potřebuje celou odpověď, spojí stránky podle DevEUI, fPortu a `seq`.

:::caution Verze dekodéru
Používejte `decoder.js` ze stejného vydání firmwaru, jaké mají vaše zařízení. Firmware v2.0.0 změnil kódování alarmů a 1-Wire, ale bajt verze payloadu zůstal `0x01`, takže dekodér oba formáty podle samotného payloadu nerozliší. Flotila, která kombinuje zařízení s v1.4.x a v2.x, potřebuje dekodér, který formát volí podle verze firmwaru hlášené v **Info** zařízení. Dekodér z v2.1.0 (přejmenovaný z `ttn.js` na `decoder.js`) dekóduje i uplinky z v2.0.0 a přidává nové fPorty 4 (log událostí) a 11 (kompaktní telemetrie).
:::

:::tip Limit velikosti v The Things Stack
The Things Stack přijme formátovač v JavaScriptu nejvýš o velikosti zhruba 40 kB a `decoder.js` je větší. Od firmwaru v2.1.0 obsahuje každé [vydání na GitHubu](https://github.com/hardwario/sticker-firmware/releases) soubor **`decoder.tts.js`**, minifikované sestavení téhož dekodéru (uplink i downlink). Do The Things Stack vložte tento soubor; ChirpStack použije `decoder.js` tak, jak je.
:::

---

## Užitečné odkazy {#useful-links}

- [HARDWARIO Manager a STICKER](/sticker/hardwario-manager/)
- [Rychlý průvodce aplikací HARDWARIO Manager](/apps/hardwario-manager/first-steps)
- [Čtení klíčů rádiového spojení přes NFC](/apps/hardwario-manager/sticker/radio)
- [Koncová zařízení v TTS](/apps/the-things-stack/tts-configuration/tts-end-devices)
- [Dekodér payloadu STICKER (`decoder.js`, v2.1.0) na GitHubu](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js)
