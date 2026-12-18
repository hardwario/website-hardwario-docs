---
slug: connect
title: Připojení přes J-Link
description: "Připojení aplikace HARDWARIO Monitor k zařízení CHESTER přes SEGGER J-Link: výběr programátoru a cíle, volby připojení a režim aplikace."
---

# Připojení přes J-Link {#connect-over-j-link}

Přes J-Link získá HARDWARIO Monitor konzoli a log zařízení CHESTER a může nahrávat firmware. Shell bez programátoru
popisuje stránka [Bluetooth](./bluetooth.md).

---

## MCU a konektory {#mcus-and-connectors}

Karta zařízení vždy pracuje s **aplikačním MCU** přes
[konektor APP](/chester/developer-tools/segger-j-link#segger-j-link-to-app-port-connection). LTE MCU a modul LoRaWAN
mají vlastní konektory; průvodci na stránce [Nahrát FW](./flashing.md) vám řeknou, kdy přepojit kabel.

| MCU | Konektor | Co HARDWARIO Monitor dělá |
|---|---|---|
| Aplikační MCU (nRF52840) | **APP** | konzole a log, nahrání firmwaru, smazání, reset, obnovení |
| LTE MCU (nRF9160 nebo nRF9151) | **LTE** | aktualizace firmwaru LTE a firmwaru modemu s průvodcem; údržba v režimu **Expertní**; nemá konzoli |
| Modul LoRaWAN (Murata Type ABZ) | **LRW** | nahrání firmwaru modulu s průvodcem |

Plochý kabel J-Linku nasaďte na konektor tak, aby byl jeho červený vodič na pinu 1; deska pin 1 označuje malou tečkou
vedle konektoru. Obrázky ukazují každý konektor se zapojeným kabelem.

**APP** na levém okraji desky, pro konzoli a aplikační firmware:

<img src="/img/hw-monitor/chester-m-app-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru APP na levém okraji desky, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem dole" width="800" height="449" loading="lazy" />

**LTE**, horní ze dvou konektorů na pravém okraji, pro firmware LTE:

<img src="/img/hw-monitor/chester-m-lte-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru LTE, horního ze dvou konektorů na pravém okraji, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem nahoře" width="800" height="439" loading="lazy" />

**LRW**, dolní ze dvou konektorů na pravém okraji, pro modul LoRaWAN:

<img src="/img/hw-monitor/chester-m-lrw-port-jlink.webp" alt="Základní deska CHESTER s plochým kabelem J-Linku zapojeným do konektoru LRW, dolního ze dvou konektorů na pravém okraji, ohraničeným modře, a zvětšený pohled na zapojení s červeným vodičem nahoře" width="800" height="439" loading="lazy" />

---

## Připojení {#connect}

1. Připojte J-Link k počítači přes USB a ke [konektoru APP](#mcus-and-connectors) zařízení CHESTER. CHESTER napájejte z baterií nebo přes
   napájecí vstup USB-C.
2. Spusťte **HARDWARIO Monitor**. První karta, **Nové zařízení**, zobrazí **Vyberte zařízení k připojení**
   s programátory J-Link připojenými k počítači. Seznam se obnovuje každé dvě sekundy.
3. Vyberte programátor. Programátor otevřený na jiné kartě má označení **Používá se (karta N)**; jeho výběrem se na
   tu kartu přepnete.
4. V části **Zařízení** ponechte **CHESTER**.
5. Klikněte na **Připojit**.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-device-choice-jlink.webp" alt="Karta Nové zařízení s volbou J-Link v Připojit přes, jedním programátorem J-Link EDU Mini v seznamu, CHESTER v části Zařízení a tlačítkem Připojit" width="800" height="500" loading="lazy" />

Lišta zařízení nahoře na kartě ukazuje stav: **Připojování…**, **Připojeno · 3.30 V** (s napětím zařízení),
**Opětovné připojování…** nebo **Odpojeno** s důvodem. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> odpojí
a <kbd>F4</kbd> připojí znovu.

**Nevíte, jak připojit? Provést mě** pod seznamem programátorů otevře průvodce připojením. Pomůže vybrat programátor,
připojit kabel a napájení, zkontroluje spojení a pak kartu připojí.

Pokud se žádný programátor nenajde, stránka napíše **Nenalezen žádný programátor J-Link** a zda byl nalezen J-Link
Software. Viz [Řešení problémů](./troubleshooting.md#no-j-link-found).

---

## Volby připojení {#connection-options}

**⋯** (**Pokročilé**) v liště zařízení obsahuje volby programátoru. HARDWARIO Monitor si je pamatuje pro každý
programátor a použije je při dalším připojení.

| Volba | Výchozí | Význam |
|---|---|---|
| **Automatická rychlost** | zapnuto | Rychlost volí J-Link. Vypnuto: **Rychlost J-Link (kHz)**, 5 až 50 000 |
| **Automaticky znovu připojit** | zapnuto | Po přerušení spojení se připojí znovu |
| **Reset při připojení** | vypnuto | Při připojení zařízení resetuje |
| **Ukládat konzoli do souboru** | zapnuto | Zapisuje [soubor konzole](./console.md#console-files) |

Programátory bez vlastních voleb používají výchozí hodnoty z **Nastavení → J-Link**.

---

## Karty {#tabs}

Každé zařízení je karta; otevřených může být až osm. <kbd>Ctrl</kbd>+<kbd>T</kbd> nebo **+** otevře novou kartu
a <kbd>Ctrl</kbd>+<kbd>W</kbd> ji zavře. Pokud na kartě běží operace, zavření se nejdřív zeptá. Aplikace se vždy
spustí s jednou kartou **Nové zařízení**.

---

## Režimy {#modes}

**Režim** určuje, kolik toho ukáže Nastavení a stránka **Nahrát FW**. Průvodce nastavením se na něj zeptá při prvním
spuštění; změníte ho v **Nastavení → Obecné → Režim**.

| Režim | Co zobrazí |
|---|---|
| **Základní** | Obecná nastavení, nastavení konzole a soubory konzole, základní kroky stránky Nahrát FW |
| **Pokročilý** (předvolený) | Navíc návrhy příkazů a nastavení historie, knihovnu J-Link, rychlost a automatické připojení, nRF Util, AI asistenty, **Po nahrání zastavit procesor**, zálohy aplikace a sekci **Údržba** stránky Nahrát FW |
| **Expertní** | Navíc **Smazat vše…**, **Obnovit (recover)…** a údržbu LTE MCU, latenci RTT, reset při připojení a server podpory |

Režim nastavení jen skrývá: skryté nastavení si ponechá hodnotu a dál se používá.

Dále: [Konzole](./console.md).
