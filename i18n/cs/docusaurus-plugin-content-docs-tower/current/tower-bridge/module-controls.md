---
slug: module-controls
title: Ovládání modulů
title_meta: "Ovládání modulů (TOWER Bridge)"
description: Jak v aplikaci TOWER Bridge spínat Relay Module, číst CO₂ a VOC, sledovat polohu z GPS a zapsat NFC Tag.
---

# Ovládání modulů {#module-controls}

Když je připojený modul, který umí víc než měřit, ukáže pro něj nástěnka kartu. Které moduly přes Bridge Module fungují, uvádí stránka [**Podporované moduly a tagy**](supported-modules.md).

## Relay Module {#relay-module}

<img className="app-screenshot" src="/img/tower-bridge/cs/relay.webp" alt="Karta Relé se stavem TRUE, tlačítky Aktivovat TRUE a Aktivovat FALSE, tlačítky impulzu a délkou impulzu" width="940" height="140" />

Relé je bistabilní (polohu si drží i bez napájení). Jeho stav je **TRUE**, kdy na modulu svítí zelená LED, nebo **FALSE**, kdy svítí červená LED. Po výpadku napájení aplikace polohu nezná, proto je stav **Neznámý**, dokud relé jednou nepřepnete.

- **Aktivovat TRUE** a **Aktivovat FALSE** relé přepnou.
- **Impulz TRUE** a **Impulz FALSE** ho přepnou do daného stavu na dobu **Délka impulzu** a pak zpět. Délka je 0,5 s–1 h, výchozí 2 s. Tlačítko se během impulzu vyplňuje. Dalším kliknutím impulz předčasně ukončíte.

## CO<sub>2</sub>, eCO<sub>2</sub> a VOC {#co2-eco2-and-voc}

Panely CO<sub>2</sub> a VOC se objeví, když je připojený CO2 Module, VOC-LP Tag nebo VOC Tag.

- **CO<sub>2</sub>** v ppm z modulu CO2 Module. První hodnota přijde asi minutu po spuštění, zatímco modul nabíjí kondenzátor. Senzor si každých 8 dní sám opraví základní linii, proto místnost občas vyvětrejte.
- **VOC** (těkavé organické látky celkem) v ppb. VOC-LP Tag měří každých 30 s a první hodnoty dá asi po pěti minutách zahřívání. VOC Tag měří každou sekundu a první hodnotu dá asi po 15 s.
- **eCO<sub>2</sub>** v ppm, jen z tagu VOC Tag. Je to odhad CO<sub>2</sub> z těkavých látek, ne měření CO<sub>2</sub>.

## GPS Module {#gps-module}

<img className="app-screenshot" src="/img/tower-bridge/cs/gps.webp" alt="Karta GPS s určenou polohou, počtem družic, souřadnicemi, přesností, nadmořskou výškou a offline mapou s polohou" width="940" height="310" loading="lazy" />

Karta **GPS** ukazuje, zda má přijímač určenou polohu a kolik družic používá. S určenou polohou ukazuje také souřadnice, jejich přesnost, nadmořskou výšku a čas z družic.

Mapa vedle funguje i bez internetu a ukazuje polohu jako červenou tečku. Ulice ukáže **Zobrazit na mapě**, které otevře polohu v OpenStreetMap.

První určení polohy může trvat několik minut a potřebuje výhled na oblohu. Se získanou polohou se na modulu rozsvítí zelená LED.

## NFC Tag {#nfc-tag}

NFC Tag uchovává webovou adresu. Telefon, který se tagu dotkne, ji otevře, například stránku o místnosti nebo zařízení. Karta **NFC** ukazuje adresu na tagu. Napište novou a stiskněte **Zapsat**. Bez `https://` na začátku ho aplikace doplní. Vejdou se adresy do 240 znaků.

- Prázdný tag se při prvním zápisu naformátuje.
- **Zapsat odkaz na nástěnku** zapíše na tag odkaz na [**nástěnku pro telefony**](api.md). Telefony ve stejné síti pak z tagu otevřou živé hodnoty. Nabídka vedle něj volí **Všechny kanály** nebo jeden kanál I²C. Tlačítko funguje, jen když jsou v **Nastavení → API a MCP** zapnuté **Zapnout API server** a **Povolit přístup ze sítě**.

Hodnoty uvidí každý, kdo se tagu dotkne a je ve stejné síti.
