---
slug: chester-wm-bus
title: CHESTER wM-Bus
description: "CHESTER wM-Bus: režim whitelist nebo pass-thru pro měřiče T1/C1, baterie nebo síť, skenování periodické až měsíční, dvě antény, cloudové dekódování."
---
import Image from '@theme/IdealImage';

# CHESTER wM-Bus {#chester-wm-bus}

<div className="device-photo" style={{"--dp-w": "305px"}}>

<Image img={require('../../../../../chester/catalog-applications/images/chester-wm-bus.webp')} width={376} height={376} alt="Brána CHESTER wM-Bus v bílé krabičce na stěnu se dvěma externími anténami" />

</div>
:::caution

Základy společné pro všechny katalogové aplikace CHESTER tu neopakujeme. Najdete je na těchto stránkách:

- [**První kroky**](/chester/first-steps): jak připojit zařízení ke cloudu.
- [**Společné funkce**](common-functionality.md): jak fungují LED, tlačítko a nastavení sítě.
- [**Konektivita platformy**](/chester/category/platform-connectivity/): jak pracovat s interaktivní konzolí.

:::


## Přehled aplikace {#application-overview}

**CHESTER wM-Bus** je brána **Wireless M-Bus**. **Podporuje všechny měřiče wM-Bus tříd T1 a C1 bez ohledu na výrobce** a přijaté telegramy přeposílá **bez dekódování**. Ve výchozím nastavení se na smysluplné jednotky dekódují až v koncové IoT aplikaci.

Zařízení v nastavených intervalech naslouchá měřičům wM-Bus, přijaté surové pakety shromažďuje a odesílá přes síť **NB-IoT/LTE-M**. Odesílá buď jen měřiče ze svého seznamu adres (**režim whitelist**, garantováno až 128 měřičů), nebo každý měřič, který zachytí (**režim pass-thru**, bez seznamu k údržbě a bez limitu počtu měřičů), viz [Režimy provozu](#operating-modes).

Používá se v domech a bytech k měření spotřeby **tepla**, **plynu**, **elektřiny** a **vody** a k odečtu **dalších zařízení wM-Bus**.

Zařízení má **dvě antény**, mezi kterými může během příjmu přepínat, a skenovat tak s co nejlepším příjmem v **obou polarizacích**.

Zařízení může podle nastavení skenovat **periodicky**, **denně**, **týdně** nebo **měsíčně**.

Spotřeba zařízení je tak nízká, že při denním odečtu vydrží na baterie 7 a více let. Objednat lze i variantu s externím napájením.

Zařízení CHESTER wM-Bus přijímá jen surové hexadecimální telegramy wM-Bus a data měřičů neinterpretuje. Každý měřič wM-Bus kóduje data po svém a telegramy mohou být navíc zašifrované. HARDWARIO Cloud telegramy ve výchozím nastavení předává tak, jak přišly, a jejich dešifrování a dekódování na smysluplné jednotky je na zákazníkovi nebo integrátorovi. Volitelně může obojí udělat cloud, viz [Konfigurace dekódování v cloudu](#cloud-decode-configuration).

Toto zařízení podporuje novější stack **LTEv2** a aktuální **HARDWARIO Cloud**.

## Varianty aplikace {#application-variants}

Zařízení **CHESTER wM-Bus** lze objednat v jedné z těchto variant:

### CHESTER wM-Bus {#chester-wm-bus-1}

Napájení z primárních článků: jmenovité napětí 3,6 V, kapacita 26 000 mAh.

Hardware katalogové aplikace **CHESTER wM-Bus** tvoří tyto položky (objednací kódy):

* `CHESTER-M-CES`: Standardní základní deska bez superkondenzátorů

* `CHESTER-B1W`: Nosná deska B1 s rádiem wM-Bus.

Podrobnosti najdete na stránce [**Objednací kódy**](../ordering-codes.md).

### CHESTER wM-Bus DC {#chester-wm-bus-dc}

Externí napájení síťovým adaptérem (230 V AC).

Hardware katalogové aplikace **CHESTER wM-Bus DC** tvoří tyto položky (objednací kódy):

* `CHESTER-M-CS`: Standardní základní deska se superkondenzátory

* `CHESTER-B1W`: Nosná deska B1 s rádiem wM-Bus.

Podrobnosti najdete na stránce [**Objednací kódy**](../ordering-codes.md).

## Režimy provozu {#operating-modes}

CHESTER wM-Bus pracuje v jednom ze dvou režimů. Režim vyplývá ze seznamu adres: s nastavenými adresami běží brána v režimu **whitelist**, s prázdným seznamem v režimu **pass-thru**. Seznam adres i všechny parametry skenování lze měnit lokálně přes Bluetooth nebo na dálku přes cloud.

| | Režim whitelist | Režim pass-thru |
|---|---|---|
| Co se odesílá | Jen měřiče ze seznamu adres | Každý měřič, který brána zachytí |
| Počet měřičů | Garantováno až 128, při běžné délce rámců 256 | Bez limitu, jen podle toho, co brána přijme a odešle |
| Konec skenování | Jakmile dorazí všechny měřiče ze seznamu, nejpozději po `scan-timeout` | Vždy po celém `scan-timeout` (2× při `scan-ant dual`) |
| Typické použití | Fakturace, známá sada měřičů, provoz na baterie | Průzkum lokality, bytové domy, měřiče, které nechcete vypisovat jeden po druhém |

### Režim whitelist {#whitelist-mode}

Brána odesílá jen telegramy měřičů ze seznamu adres. Telegramy ostatních měřičů v dosahu (třeba sousedových) ignoruje.

- **Kapacita**: garantováno je až **128 adres**. Firmware přijme až **256 adres**; nad 128 to funguje, pokud měřiče posílají rámce běžné délky (viz [Jak probíhá skenování](#how-a-scan-works)).
- **Kratší skenování**: skenování skončí, jakmile dorazí telegram od každého měřiče ze seznamu, a data se hned odešlou. `scan-timeout` je jen horní mez pro případ, že je některý měřič mimo dosah nebo porouchaný. Kratší skenování šetří baterii.
- **Naplnění seznamu**: adresy přidejte po jedné příkazem `app config address add`, pošlete je dávkově přes cloud, nebo nechte bránu měřiče v dosahu naučit příkazem `wm enroll`. Viz [Konfigurace seznamu adres](#address-list-configuration).

### Režim pass-thru {#pass-thru-mode}

Bez nastavených adres brána odesílá **všechno, co zachytí**. Není potřeba udržovat žádný seznam: nové nebo vyměněné měřiče se v cloudu objeví samy a potřebné měřiče si vyberete ve své aplikaci.

- **Bez limitu počtu měřičů**: žádný seznam adres ani maximální počet měřičů. Omezuje jen to, co brána během skenování přijme a stihne odeslat přes LTE-M/NB-IoT (viz [NB-IoT, nebo LTE-M](#nb-iot-or-lte-m)).
- **Délka skenování**: brána nemůže vědět, že už zachytila všechny, takže každé skenování trvá vždy celý `scan-timeout`, se `scan-ant dual` 2× `scan-timeout`. Nastavte `scan-timeout` o něco delší, než je interval vysílání nejpomalejšího měřiče.
- **Zapnutí**: smažte seznam adres (`app config address erase` a `config save` přes Bluetooth, nebo `app config address count 0` přes cloud). Brána určí režim po restartu, který následuje po uložení konfigurace.

:::tip
Režim pass-thru je také nejrychlejší způsob, jak zjistit, které měřiče jsou na nové lokalitě v dosahu. Spusťte jedno skenování, v cloudu zkontrolujte přijaté adresy a RSSI a podle potřeby později přepněte na režim whitelist.
:::

### Jak probíhá skenování {#how-a-scan-works}

Tato pravidla platí v obou režimech:

- **Jeden telegram na měřič a skenování**: brána si od každé adresy ponechá jen první přijatý telegram a opakování ignoruje, i když měřič slyší na obou anténách. RSSI ve zprávě patří k tomuto prvnímu telegramu.
- **Paměť**: přijaté telegramy se do odeslání drží v RAM, v jednom skenování přibližně 46 kB (256 telegramů o průměrné délce 180 bajtů). Dlouhé telegramy toto místo zaplní rychleji, proto whitelist garantuje 128 adres.
- **Zprávy po 20 telegramech**: po skončení skenování se přijímač vypne a brána odešle telegramy ve zprávách po nejvýš **20 telegramech**, jednu po druhé. 100 měřičů dá 5 zpráv. Pole `cycle` počítá skenování, pole `part` čísluje zprávy jednoho skenování od 0.
- **Nic se neukládá na později**: po odeslání se paměť vymaže. Telegramy, které dorazí během odesílání, se nepřijmou.

### NB-IoT, nebo LTE-M {#nb-iot-or-lte-m}

Aplikace funguje v obou sítích, volba je nastavením celulárního modemu (`lte config mode`, viz [Konfigurační parametry](/chester/platform-connectivity/cellular-networks/configuration-parameters)).

- **LTE-M** má vyšší datovou rychlost a nižší latenci. Je **doporučenou volbou pro režim pass-thru** a pro seznamy s více než několika desítkami měřičů, kde jedno skenování vytvoří několik zpráv.
- **NB-IoT** má lepší pokrytí ve sklepech a hluboko uvnitř budov, odeslání mnoha zpráv ale trvá déle a spotřebuje víc energie. Hodí se pro menší seznamy, kdy se jedno skenování vejde do jedné nebo dvou zpráv.

Kde operátor nabízí obě sítě, použijte `lte-m,nb-iot`: přednostně LTE-M, záložně NB-IoT.

### Doporučená konfigurace {#recommended-configuration}

**Režim whitelist**, bateriová varianta, měřiče vysílají každé 2 minuty, jeden odečet denně:

```
app config scan-mode daily
app config scan-hour 12
app config scan-timeout 130
app config scan-ant dual
app config address count 2
app config address add 111111
app config address add 222222
```

Skenování obvykle skončí po prvním telegramu každého měřiče, `scan-timeout` s `dual` jen omezuje nejhorší případ na 260 sekund.

**Režim pass-thru**, varianta DC, měřiče vysílají každé 2 minuty, odečet každé 2 hodiny:

```
app config scan-mode interval
app config scan-interval 7200
app config scan-timeout 130
app config scan-ant single
app config address count 0
lte config mode "lte-m,nb-iot"
```

Každé skenování trvá celých 130 sekund. Se `scan-ant dual` by trvalo 260 sekund, což pomůže, když jsou měřiče namontované v různé orientaci. U bateriové varianty používejte režim pass-thru se skenováním `daily`, `weekly` nebo `monthly` a krátkým `scan-timeout`.

## Výchozí konfigurace {#default-configuration}

Výchozí konfigurace, jak ji vypíše příkaz `app config show`:

```
app config scan-timeout 130
app config scan-interval 600
app config scan-hour 12
app config scan-weekday 3
app config scan-day 15
app config scan-mode off
app config scan-ant single
app config poll-interval 28800
app config downlink-wdg-interval 172800
```

Pokud máte nastavené adresy wM-Bus (režim whitelist), uvidíte je v logu také, spolu s jejich počtem. Bez adres brána běží v [režimu pass-thru](#pass-thru-mode).

```
app config address count 1
app config address add 81763000
```

## Příkazy aplikace {#specific-commands}

:::info

Celou stromovou strukturu příkazů snadno prozkoumáte: začněte příkazem `help`.

:::

:::caution

Novou konfiguraci uplatníte příkazem `config save`, který uloží nové parametry a restartuje zařízení. To platí jen při konfiguraci přes Bluetooth nebo J-Link.
Když posíláte příkazy dávkově přes cloud, není to potřeba.

:::

### Konfigurace seznamu adres {#address-list-configuration}

`wm scan`

Provede skenování a vypíše všechna zařízení v dosahu (zobrazí jejich adresy a výrobce).

`wm enroll <timeout> <threshold>`

Zaregistruje (naučí) všechna zařízení v dosahu: smaže stávající seznam adres, naslouchá všem měřičům, každý zachycený měřič uloží do nového seznamu adres (až 256), odešle přijatá data a restartuje se v režimu whitelist.

- `timeout`: délka skenování v sekundách (5–86400). Když ho nezadáte, použije se `scan-timeout`.  
- `threshold` (RSSI): minimální síla signálu, od které se zařízení přijme (-128 až 0 dBm). Když ho nezadáte, žádný limit neplatí.  

Příklad: `wm enroll 300 -90` naslouchá 5 minut a uloží jen měřiče přijaté se signálem -90 dBm nebo silnějším, takže vynechá slabé měřiče sousedů.

`app config address`

Vypíše všechny uložené adresy zařízení. Pokud výpis spouštíte přes BLE a obsahuje hodně zařízení (desítky), doporučujeme potom zařízení restartovat.

`app config address add 123456`

Přidání celoročně vysílajícího senzoru s adresou 123456.

`app config address remove 123456`

Odebrání senzoru ze seznamu.

`app config address erase`

Odebrání všech senzorů ze seznamu.

`config save`

Po dokončení konfigurace vše potvrďte.

`send`

Odešle nasbíraná data do cloudu.  
Hodí se k ověření toku dat a ke kontrole, zda senzory správně vysílají.

:::tip
**Bez adres = režim pass-thru.** Pokud nejsou nastavené žádné adresy, brána odesílá data každého měřiče, který zachytí, viz [Režim pass-thru](#pass-thru-mode).
:::

### Konfigurace dekódování v cloudu {#cloud-decode-configuration}

`app config cloud-decode false/true`

- `false` (výchozí): HARDWARIO Cloud předá každý telegram tak, jak přišel, jako hexadecimální řetězec v poli `data`.  
- `true`: HARDWARIO Cloud dekóduje každý telegram do čitelných polí JSON.  
  Pokud je telegram zašifrovaný, cloud použije klíč měřiče ze sekce **Variables**, viz [dešifrovací klíče v HARDWARIO Cloud](#hardwario-cloud--decryption-keys).

Dekódování v cloudu závisí na typu měřiče. S hodnotou `true` vypadá položka seznamu `packets` jedním z těchto způsobů:

- **Dekódovaný telegram**: pole daného měřiče, například `id`, `media`, `total_m3` a `status`, a k nim `rssi`. Pole se u jednotlivých typů měřičů liší a surový telegram ve zprávě není.
- **Zašifrovaný telegram, ke kterému chybí klíč nebo je klíč chybný**: pole `error` a surový telegram v poli `data`.
- **Typ měřiče, který cloud nezná, nebo telegram dekódovaný jen zčásti**: pole `warning` a surový telegram v poli `data`.


### Konfigurace skenování {#scan-configuration}

Skenováním se rozumí doba, po kterou zařízení CHESTER zachytává pakety wM-Bus. Způsob skenování určuje parametr `scan-mode`.

`app config scan-mode <mode>`

- **off**: automatické skenování vypnuté; vhodné pro přepravu nebo pro hledání vhodného umístění s ručně spouštěným skenováním
- **interval**: skenování v intervalech daných parametrem `scan-interval`, jen pro ladění (ignoruje nastavené měsíce skenování)
- **daily**: skenování jednou denně, vždy v hodinu nastavenou parametrem `scan-hour`
- **weekly**: skenování jednou týdně, vždy v hodinu a den v týdnu nastavené parametry `scan-hour` a `scan-weekday`
- **monthly**: skenování jednou měsíčně, vždy v hodinu a den v měsíci nastavené parametry `scan-hour` a `scan-day`

`app config scan-timeout 480`

Spuštěné skenování trvá nejdéle `scan-timeout` (nastavitelné v rozsahu 1–86400 sekund), nebo dokud nedorazí pakety od všech zařízení ze seznamu adres. V [režimu pass-thru](#pass-thru-mode) žádný seznam není, takže skenování trvá vždy celý `scan-timeout`.

Jde o pojistný časovač: když se paket ze senzoru nepodaří přijmout nebo je senzor porouchaný, zabrání tomu, aby skenování běželo donekonečna. Pokud jsou parametrem `scan-ant` zapnuté obě antény, časový limit se zdvojnásobí.

`app config scan-interval 600`

Pevný interval skenování v sekundách (30–604800), pokud je `scan-mode` nastavený na **interval**.

`app config scan-hour 12`

Určuje hodinu, kdy má skenování začít. Hodiny zařízení CHESTER běží v UTC a zařízení nerozlišuje časová pásma ani letní čas. Pokud senzory wM-Bus samy přecházejí na letní a zimní čas, zvolte hodinu s dostatečnou rezervou.

`app config scan-weekday 2`

Určuje den v týdnu pro týdenní skenování: 0 = neděle, 1 = pondělí, ...

`app config scan-day 2`

Určuje den v měsíci (1–31) pro měsíční skenování. Pokud má skenování proběhnout každý měsíc, použijte 1–28: v den, který měsíc nemá, se neskenuje.

`app config scan-ant <mode>`

**single**: skenuje se jen v jednom cyklu jednou anténou; pokud dorazí data od všech zařízení, odešlou se okamžitě, jinak až po uplynutí `scan-timeout`

**dual**: skenuje se dvakrát, pokaždé jinou anténou. Pokud se v prvním cyklu s anténou 1 nepodaří zachytit všechna zařízení, spustí se druhé skenování s druhou anténou. Každé skenování trvá nejvýše scan-timeout sekund, takže přijímač wM-Bus je aktivní nejdéle 2× `scan-timeout`.

`config save`

Po dokončení konfigurace vše potvrďte.

## Příklady konfigurací {#example-configurations}

Při konfiguraci přes BLE je potřeba změny uplatnit příkazem `config save`, jinak se konfigurace nepoužije.

Při konfiguraci [downlinkovými příkazy Config z cloudu](/cloud/downlink/config) příkaz `config save` nepřidávejte, konfigurace se uplatní automaticky.

### Interval a pakety wM-Bus každé 2 minuty {#interval-and-wm-bus-packets-every-2-minutes}

Zařízení wM-Bus vysílají paket každé 2 minuty.
Chceme použít jen jednu anténu.
Chceme odesílat data do cloudu každé 2 hodiny.
Všechna zařízení jsou celoroční, vysílají (stejně) v létě i v zimě.

```
app config scan-mode interval
app config scan-interval 7200   (measurement every 2 hours = 7200 seconds)
app config scan-timeout 130     (sensors send every 2 minutes = 120 seconds + reserve)
app config scan-ant single      (only one antenna, we scan for 130 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Interval a pakety wM-Bus každé 2 minuty, dvě antény {#interval-and-wm-bus-packets-every-2-minutes-two-antennas}

Zařízení wM-Bus vysílají paket každé 2 minuty.
Pro lepší příjem chceme použít obě antény, každou natočenou jinak kvůli změně polarizace.
Chceme odesílat data do cloudu každé 2 hodiny.
Všechna zařízení jsou celoroční, vysílají (stejně) v létě i v zimě.

```
app config scan-mode interval
app config scan-interval 7200   (scanning every 2 hours = 7200 seconds)
app config scan-timeout 130     (sensors send every 2 minutes = 120 seconds + reserve)
app config scan-ant dual        (both antennas, we scan up to 130 seconds with one antenna and another up to 130 seconds with the second antenna, effectively scanning up to 260 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Interval a pakety wM-Bus každou hodinu {#interval-and-wm-bus-packets-sending-every-hour}

Zařízení wM-Bus vysílají paket jednou za hodinu.
Chceme použít jen jednu anténu.
Chceme odesílat data do cloudu každou hodinu.
Všechna zařízení jsou celoroční, vysílají (stejně) v létě i v zimě.

**Tato konfigurace není vhodná pro bateriovou variantu, protože zařízení skenuje nepřetržitě**

```
app config scan-mode interval
app config scan-interval 3620   (scanning every hour = 3600 seconds + 20 seconds reserve for sending)
app config scan-timeout 3600    (scanning up to 3600 seconds)
app config scan-ant single      (one antenna, we scan up to 3580 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Denní skenování {#daily-scanning}

Zařízení wM-Bus vysílají paket jednou za hodinu.
Chceme použít jen jednu anténu.
Chceme odesílat data do cloudu jednou denně.
Všechna zařízení jsou celoroční, vysílají (stejně) v létě i v zimě.

**Tato konfigurace není optimální pro bateriovou variantu**

```
app config scan-mode daily      (daily scanning)
app config scan-hour 12         (always at 12 o'clock UTC (for CET, conversion is needed))
app config scan-timeout 3600    (scanning up to 3600 seconds)
app config scan-ant single      (one antenna, we scan up to 3600 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

## Firmware {#firmware}

Nejnovější firmware najdete na stránce Katalogové aplikace v kapitole [Firmware aplikací](index.md#application-firmware).

## Ukázková zpráva JSON {#example-json-message}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="lte" label="LTE">
    
Tato ukázka **JSON** obsahuje surová data ze dvou senzorů wM-Bus (`cloud-decode` má hodnotu `false`)

Každá zpráva JSON pro cloud obsahuje až 20 paketů wM-Bus. Pokud se v jednom skenování přijme víc než 20 měřičů, surové pakety se rozdělí do více zpráv JSON se stejným `cycle` a rostoucím `part`. Pole `devices` je počet adres v seznamu, v režimu pass-thru počet různých měřičů zachycených v tomto skenování; `received` je počet paketů přijatých v tomto skenování.

<details>
<summary><b>Zobrazit ukázku JSON</b></summary>

```json
{
    "accelerometer": {
        "accel_x": 0.22,
        "accel_y": 0.07,
        "accel_z": 9.42,
        "orientation": 2
    },
    "battery": {
        "current_load": null,
        "voltage_load": null,
        "voltage_rest": null
    },
    "frame": {
        "protocol": 3,
        "sequence": 0,
        "timestamp": 1698660040
    },
    "network": {
        "parameter": {
            "band": 1184866148,
            "cid": 248833,
            "earfcn": -2121962691,
            "ecl": 536882852,
            "eest": 0,
            "plmn": 536882852,
            "rsrp": 384479,
            "rsrq": 508,
            "snr": 0
        }
    },
    "state": {
        "uptime": 47
    },
    "thermometer": {
        "temperature": 22.31
    },
    "wmbus": {
        "cycle": 1,
        "devices": 2,
        "packets": [
            {
                "data": "32446850003076816980a0919f2b06007007000061087c08000000000000000000000000010101020100000000000000000000",
                "rssi": -65
            },
            {
                "data": "32446850003076816980a0919f2b06007007000061087c08000000000000000000000000010101020100000000000000000000",
                "rssi": -72
            }
        ],
        "part": 0,
        "received": 2,
        "scan_time": 17
    }
}
```

</details>

  </TabItem>
  <TabItem value="lora" label="LoRaWAN">

<details>
<summary><b>Zobrazit ukázku JSON</b></summary>

```json
{
  "system": {
    "uptime": 15000,
    "voltage_rest": 3.6
  },
  "wmbus": {
    "status": 0,
    "packet_count": 125,
    "message": "0412345678..." 
  }
}
```

</details>

  </TabItem>
</Tabs>



## HARDWARIO Cloud: dešifrovací klíče {#hardwario-cloud--decryption-keys}

Mnoho měřičů wM-Bus vysílá **zašifrované telegramy**. Každý měřič má vlastní **dešifrovací klíč**, který získáte od jeho dodavatele.  

Ve výchozím nastavení předává cloud telegramy zašifrované a dešifruje je vaše aplikace. Pokud je má dešifrovat a dekódovat cloud, nastavte v zařízení [`cloud-decode`](#cloud-decode-configuration) na `true` a klíče měřičů uložte do cloudu.  

V této části ukážeme, **jak přidat jednotlivé dešifrovací klíče** do cloudu v sekci **Variables**.  

:::tip
Pokud si nejste jistí, **jak s cloudem začít**, postupujte podle návodu: [**HARDWARIO Cloud**](/cloud/)
:::

### Podrobný postup {#step-by-step-instructions}

1. V levém panelu vyberte **Variables**.  
2. Klikněte na tlačítko **+ NEW VARIABLE** v pravém horním rohu.  
3. Vyplňte tyto údaje:  
   - **Device** → vyberte své zařízení  
   - **Name of Variable** → zadejte adresu wM-Bus měřiče, všech 8 číslic včetně úvodních nul  
   - **Value of Variable** → zadejte dešifrovací klíč měřiče  
   - **Environment** → vyberte `wmbus`  
   - **Comment** → volitelný komentář  
4. Od příští zprávy by se data měla v cloudu zobrazovat **dešifrovaná**.  

:::info
Příchozí data z cloudu můžete také **dešifrovat ručně** v **online nástroji**: [https://wmbusmeters.org/](https://wmbusmeters.org/).  
:::

## Podporované senzory wM-Bus {#supported-wm-bus-sensors}

**CHESTER wM-Bus přijímá pakety z jakéhokoli měřiče wM-Bus, který vysílá v režimu T1 nebo C1, bez ohledu na výrobce.** Své měřiče tedy nemusíte ověřovat proti žádnému seznamu kompatibility.

Zařízení přijaté telegramy wM-Bus přeposílá do cloudu bez dekódování a **dekódování na smysluplné jednotky probíhá** ve výchozím nastavení **v koncové IoT aplikaci**. Volitelně může telegramy typů měřičů, které zná, dešifrovat a dekódovat cloud, viz [Konfigurace dekódování v cloudu](#cloud-decode-configuration).

Níže uvedené měřiče jsme sami otestovali a zdokumentovali, mimo jiné **vodoměry**, **měřiče tepla** a **indikátory topných nákladů** značek **BMeters** a **Zenner**. Seznam je výchozím bodem, ne omezením.

➡️ [Otestované senzory wM-Bus](/chester/supported-devices/wm-bus_sensors)

---

## Seznam změn {#changelog}

### v3.5.1: 2025-12-08 {#v351--2025-12-08}

- **Přidáno**: Režim enroll (učení) pro párování bezdrátových měřičů
- **Přidáno**: Režim scan-all s podporou konfigurace dekódování v cloudu
- **Přidáno**: Příkaz send v shellu pro ruční vložení paketu
- **Přidáno**: Pole výrobce v dekódovaných datech

### v3.5.0: 2025-12-03 {#v350--2025-12-03}

- **Opraveno**: Příjem dlouhých paketů wM-Bus (dříve se zkracovaly nebo zahazovaly)
- **Přidáno**: Podpora bateriové varianty (6× článek D) vedle stávající varianty s napájením DC
- **Změněno**: Přechod na protokol HARDWARIO Cloud (kódování CBOR, nové endpointy API); firmware pro Cloud Legacy nebyl pro tuto aplikaci dostupný

:::info

Kompletní přehled všech změn platformy najdete v [**Seznamu změn CHESTER**](/chester/changelog).

:::
