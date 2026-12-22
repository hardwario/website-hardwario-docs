---
slug: troubleshooting
title: Řešení problémů
title_meta: "Řešení problémů (HARDWARIO Monitor)"
description: "Řešení častých problémů aplikace HARDWARIO Monitor: J-Link nenalezen, chybí konzole, nahrání selže, konektor LTE, párování Bluetooth a diagnostická zpráva."
---

# Řešení problémů {#troubleshooting}

Každá chyba v aplikaci HARDWARIO Monitor uvádí, co se stalo, pravděpodobnou příčinu (**Pravděpodobně:**) a co dělat
(**Co dělat:**). **Pomozte mi to vyřešit** v panelu chyby otevře k problému průvodce a **Nápověda → Řešit potíže
s připojením…** nabídne časté problémy. **Podrobnosti** ukážou kód chyby; všechny kódy vysvětluje
[kompletní přehled řešení potíží](https://github.com/hardwario/monitor/blob/main/docs/en/troubleshooting.md).

**Než požádáte o pomoc**, spusťte `hwio doctor` a vytvořte [diagnostickou zprávu](#diagnostic-report).

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-troubleshooting-topics.webp" alt="Průvodce řešením potíží s otázkou Jaký je problém a devíti tématy od Nenalezen žádný J-Link po Bluetooth" width="800" height="500" loading="lazy" />

---

## J-Link nenalezen {#no-j-link-found}

- Zkontrolujte kabel USB mezi J-Linkem a počítačem. Použijte kabel, který přenáší data, a J-Link zapojte přímo do
  počítače, ne přes rozbočovač.
- Příkaz `hwio jlink list` vypíše programátory.
- V Linuxu zkontrolujte pravidlo udev ([Instalace aplikace](./install.md#linux)).
- Pokud ve Windows `hwio doctor` ukáže **Driver missing**, spusťte instalátor J-Link Software znovu se zaškrtnutou
  volbou **Install USB Driver for J-Link**.
- Zavřete jiné programy, které J-Link používají: J-Link může najednou používat jen jeden program. Seznam programátorů
  takový programátor označí **Používá jiný program**.

## J-Link Software nenalezen nebo příliš starý {#j-link-software-not-found-or-too-old}

HARDWARIO Monitor potřebuje SEGGER J-Link Software 8.00 nebo novější. Pokud je nainstalovaný na neobvyklém místě,
nastavte ho v **Nastavení → J-Link → Knihovna**, nebo volbou `--jlink-library PATH` u `hwio`.

## Zařízení neodpovídá {#the-device-does-not-respond}

- CHESTER potřebuje vlastní napájení: baterie nebo napájecí vstup USB-C.
- Zkontrolujte plochý kabel a to, že je v konektoru MCU, se kterým chcete pracovat (**APP** nebo **LTE**).

## Chybí konzole {#no-console}

Konzole potřebuje firmware s konzolí RTT. Zařízení resetujte, nebo takový firmware nahrajte. Příčinou může být i velmi
nízká rychlost J-Linku: použijte **Automatická rychlost**. LTE MCU konzoli nemá.

Pokud aplikace napíše, že zařízení má v paměti ještě data RTT předchozího firmwaru, zařízení vypněte a zapněte (odpojte
baterii nebo napájení) a připojte se znovu.

## Nahrání selže nebo je MCU chráněný {#flashing-fails-or-the-mcu-is-protected}

- Zkontrolujte kabely a napájení a nahrajte firmware znovu.
- Pokud ověření opakovaně selhává, nastavte nižší rychlost J-Linku.
- Pokud má MCU ochranu proti čtení, obnovte ho (režim **Expertní**). Obnovení smaže celý MCU včetně bloku informací
  o produktu. Viz [Nahrání firmwaru](./flashing.md#maintenance).

## J-Link je na konektoru LTE {#the-j-link-is-on-the-lte-connector}

Karta pracuje s aplikačním MCU. Když J-Link odpovídá z LTE MCU, karta napíše, že je J-Link připojený k LTE MCU.
Přepojte kabel na konektor **APP** a klikněte na **Zkusit znovu**, nebo klikněte na **Aktualizovat firmware LTE…**
a spusťte [aktualizaci firmwaru LTE](./flashing.md#lte-firmware-update).

## Zařízení Bluetooth nenalezeno nebo párování selže {#bluetooth-device-not-found-or-pairing-fails}

- Zapněte Bluetooth, přibližte zařízení a odpojte ho od telefonů a jiných počítačů.
- V seznamu jsou jen zařízení, jejichž název obsahuje `CHESTER`; ostatní ukáže **Zobrazit všechna zařízení**.
- Zkontrolujte přístupový klíč a spárujte znovu. Pokud byl počítač se zařízením spárovaný dřív, odeberte ho v nastavení
  Bluetooth systému a připojte se znovu. Viz [Bluetooth](./bluetooth.md#when-pairing-fails).

## Vzdálená podpora se nepřipojí {#remote-support-does-not-connect}

HARDWARIO Monitor se připojuje k `terminal.hardwario.com` přes HTTPS (port 443). Firewall nebo proxy, které blokují
WebSockets, sdílení znemožní. Viz [Vzdálená podpora](./remote-support.md).

---

## Diagnostická zpráva {#diagnostic-report}

**Nápověda → Vytvořit diagnostickou zprávu…** v aplikaci nebo `hwio diag report` vytvoří pro podporu HARDWARIO soubor
zip s:

- přehledem: verze aplikace, operační systém, J-Link Software a nRF Util, připojené programátory, otevřené karty
  a výsledky `hwio doctor`;
- posledními logy aplikace;
- souborem nastavení a posledními záznamy o pádech, pokud nějaké jsou.

Vaše uživatelské jméno, domovská složka a název počítače se nahradí a hodnoty, které vypadají jako hesla, tokeny nebo
klíče, se zapíšou jako `<redacted>`. Logy mohou obsahovat výstup vašeho zařízení, proto zprávu před odesláním
prohlédněte. Zpráva se uloží ve vašem počítači a nikdy se nikam nenahrává: přiložte ji sami k žádosti o podporu nebo
k [issue](https://github.com/hardwario/monitor/issues).
