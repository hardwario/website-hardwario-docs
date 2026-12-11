---
slug: module-controls
title: Ovládání modulů
title_meta: "Ovládání modulů (TOWER Bridge)"
description: Jak v aplikaci TOWER Bridge spínat Relay Module, číst CO₂ a VOC, sledovat polohu z GPS, zapsat NFC Tag a používat LCD Module a Sensor Module.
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

## LCD Module {#lcd-module}

TOWER Bridge používá RGB LED, obě tlačítka a čidlo světla modulu LCD Module. Displej přes Bridge Module použít nelze.

<img className="app-screenshot" src="/img/tower-bridge/cs/lcd.webp" alt="Karta LED s osmi tlačítky pro barvy a Vypnuto a s přepínačem Blikat" width="940" height="140" loading="lazy" />

**LED:** kliknutím na barvu na kartě **LED** LED rozsvítíte, tlačítkem **Vypnuto** ji zhasnete. Přepínač **Blikat** ji rozbliká jednou za sekundu. Dokud je aktivní upozornění, LED místo toho bliká červeně a karta to oznámí. Zvolená barva se vrátí, když skončí poslední upozornění. Vypnout to můžete volbou **Signalizovat alerty LED** v **Nastavení → LCD Module**. Při ukončení aplikace LED zhasne.

**Tlačítka:** každé tlačítko může dělat jednu věc při krátkém stisku a jinou, když ho podržíte sekundu nebo déle. Akce vyberete v **Nastavení → LCD Module** v nabídkách **Levé tlačítko, krátký stisk** a třech pod ní:

- **Relé: TRUE**, **Relé: FALSE**, **Relé: impulz TRUE** nebo **Relé: impulz FALSE** přepnou Relay Module. Fungují, i když je ovládání relé přes MQTT a API vypnuté.
- **Ztlumit signalizaci alertu LED** zastaví červené blikání, dokud upozornění neskončí nebo nezačne nové.
- **Značka v grafech** nakreslí v tom okamžiku tenkou svislou čáru ve všech grafech nástěnky.

Každý stisk se také publikuje přes [**MQTT**](mqtt.md). Ťuknutí kratší než 0,1 s může uniknout.

**Čidlo světla** měří osvětlení, ale jen přibližně. Vedle modulu Climate Module nebo tagu Lux Meter Tag je dalším senzorem kanálu. Samo dává osvětlení kanálu.

## Sensor Module {#sensor-module}

Karta **Vstupy a výstupy** se objeví, když je připojený Sensor Module.

<img className="app-screenshot" src="/img/tower-bridge/cs/io.webp" alt="Karta Vstupy a výstupy s přepínačem VDD, volbou pull-upu pro svorky A a B a přepínačem Vstup C, který ukazuje Vysoká" width="940" height="228" loading="lazy" />

- **VDD** zapíná a vypíná napájení na svorce VDD.
- **A** a **B** nastavují pull-up rezistor každé svorky: **Vypnuto**, 4,7 kΩ nebo 56 Ω.
- **Vstup C** čte pin P7 hlavičky modulu, jediný vstup, který Bridge Module propojuje. Karta pak ukazuje **Vysoká** nebo **Nízká**.

**Vstup C** zapněte, jen když pin něco řídí, například senzor s pull-upem. Nezapojený se náhodně mění. Na Linuxu ovladač jádra `hid_ft260` vstup C číst neumí. Odeberte ho příkazem `sudo modprobe -r hid_ft260` a Bridge Module znovu zapojte; platí to do restartu počítače.

Bridge Module svorky A a B nepropojuje, takže je nelze číst. K tomu je potřeba Core Module.
