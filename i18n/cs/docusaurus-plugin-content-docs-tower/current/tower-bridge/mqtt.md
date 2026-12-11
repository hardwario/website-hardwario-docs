---
slug: mqtt
title: MQTT
title_meta: "MQTT (TOWER Bridge)"
description: Aplikace TOWER Bridge posílá každou hodnotu do vašeho brokeru MQTT a na příkazy přes MQTT spíná Relay Module, například pro Home Assistant.
---

# MQTT {#mqtt}

TOWER Bridge publikuje každou naměřenou hodnotu do brokeru MQTT, odkud ji převezme Home Assistant, Node-RED nebo váš vlastní skript.

## Zapnutí {#switch-it-on}

MQTT je ve výchozím stavu vypnuté. Aplikace je klient: připojí se k vašemu brokeru, například Mosquitto nebo doplňku Mosquitto broker v Home Assistant, sama broker neprovozuje.

Otevřete **Nastavení → MQTT**, zapněte **Zapnout MQTT** a vyplňte broker:

| Nastavení | Výchozí hodnota | Význam |
|---|---|---|
| **Adresa brokeru** | prázdné | Název nebo IP adresa brokeru, například `homeassistant.local`. |
| **Port** | `1883` | S TLS používají brokery obvykle `8883`. |
| **TLS** | vypnuto | Šifrované spojení ověřené certifikáty systému. |
| **Uživatelské jméno**, **Heslo** | prázdné | Jen pokud broker vyžaduje přihlášení. |
| **ID klienta** | `tower-bridge-` a 8 šestnáctkových číslic | Podle něj broker rozliší aplikaci od jiných klientů. Aplikace ho zvolí jednou. |
| **Předpona témat** | `tower` | První úroveň každého topicu. Může mít víc úrovní, například `home/office/tower`. |
| **Povolit ovládání relé** | vypnuto | Přijímat příkazy pro Relay Module, viz [Ovládání relé](#relay-control). |

Změny platí hned, bez restartu. Stav pod **Zapnout MQTT** říká, zda je aplikace připojená, a pokud ne, proč. Když broker vypadne, aplikace se k němu sama znovu připojí a znovu publikuje všechny aktuální hodnoty.

`tower-bridge-cli run` používá stejná nastavení. Nastavíte je příkazy `tower-bridge-cli config set mqtt.enabled true` a `tower-bridge-cli config set mqtt.host <broker>`, když služba neběží, viz [**Příkazová řádka**](command-line.md).

## Topicy {#topics}

Každá hodnota je prosté číslo publikované jako retained zpráva (broker si pamatuje poslední hodnotu a každému novému odběrateli ji hned předá). Poslední úroveň topicu je kanál I²C modulu Bridge Module, na kterém čidlo je, tedy `0` nebo `1`.

| Topic | Příklad | Jednotka |
|---|---|---|
| `tower/temperature/0` | `23.46` | °C bez ohledu na jednotku zobrazenou v aplikaci |
| `tower/humidity/0` | `45.2` | % |
| `tower/illuminance/0` | `320.5` | lx |
| `tower/pressure/0` | `98765.25` | Pa |
| `tower/altitude/0` | `312.4` | m |
| `tower/co2/0` | `612` | ppm, z modulu CO2 Module |
| `tower/voc/0` | `74` | ppb TVOC, z tagu VOC-LP Tag nebo VOC Tag |
| `tower/eco2/0` | `450` | ppm eCO<sub>2</sub> (CO<sub>2</sub> odhadnuté z VOC), z tagu VOC Tag |
| `tower/status` | `online` | `offline`, když aplikace skončí |

Climate Module na kanálu 0 publikuje `tower/temperature/0`, Humidity Tag na kanálu 1 publikuje `tower/temperature/1`. Topicy pojmenovávají měřenou veličinu, ne modul, takže když tag na stejném kanálu nahradí Climate Module, topicy zůstanou stejné.

Když jsou na jednom kanálu dvě čidla stejné veličiny, například Humidity Tag vedle modulu Climate Module, první si nechá topic kanálu a další publikuje o úroveň níž, na `tower/temperature/0/1`.

`tower/status` je zároveň poslední vůle aplikace: broker ho nastaví na `offline`, když aplikace zmizí bez rozloučení. Home Assistant ho může použít jako topic dostupnosti.

Další moduly mají vlastní topicy:

- Relay Module publikuje svůj stav na `tower/relay/0` jako `true`, `false`, nebo `null`, dokud ho poprvé nepřepnete (relé si polohu drží i bez napájení a nedá se zpětně přečíst);
- GPS Module publikuje `tower/gps/0/latitude`, `longitude`, `altitude` a `satellites`;
- LCD Module publikuje každý stisk svých tlačítek na `tower/button/0/left` a `tower/button/0/right` jako `click` nebo `hold`, bez příznaku retain.

Po odebrání modulu aplikace jeho retained topicy smaže, i když byl modul odebrán, zatímco aplikace neběžela.

Úplný seznam topiců a jejich obsahu je v souboru [**docs/mqtt.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/mqtt.md) v repozitáři.

## Ovládání relé {#relay-control}

Se zapnutým **Povolit ovládání relé** přijímá Relay Module příkazy na topicích pod svým vlastním:

| Topic | Obsah | Účinek |
|---|---|---|
| `tower/relay/0/set` | `true` nebo `false` | Přepne relé. |
| `tower/relay/0/pulse` | prázdný | Přepne do opačného stavu na dobu impulzu z nastavení (výchozí 2 s) a pak zpět. |
| `tower/relay/0/pulse` | `1500` | Totéž na 1500 ms. |

Impulz trvá 0,5 s až 1 h. Příkazy pro kanál bez relé se ignorují. Ignorují se i příkazy poslané s příznakem retain, takže příkaz uložený v brokeru se nikdy nespustí později.

## Příklady {#examples}

Sledování všeho, co aplikace publikuje, a sepnutí relé na 2 sekundy pomocí klientů Mosquitto pro příkazovou řádku:

```sh
mosquitto_sub -h homeassistant.local -t 'tower/#' -v
mosquitto_pub -h homeassistant.local -t tower/relay/0/pulse -m 2000
```

`tower/temperature/+` odebírá všechny teploty, `tower/+/1` vše z kanálu 1. V Node-RED dostane všechny hodnoty uzel **mqtt in** přihlášený k `tower/#`.
