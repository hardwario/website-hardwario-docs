---
slug: topics-reference
title: Přehled topiců
description: "Přehled topiců MQTT pro TOWER: topicy uzlů pro firmware, baterii, senzory, relé, LED, tlačítko, PIR, LED pásek a LCD a topicy brány pro párování a aliasy."
---
import Image from '@theme/IdealImage';

[Služba brány](../command-line-tools/gateway-service.md) (`bcg`) překládá zprávy rádiové sítě na tyto topicy MQTT:

- `{id}` je ID uzlu (12 šestnáctkových číslic, např. `836d19821664`). Má-li uzel [alias](#aliases), služba brány publikuje jeho topicy pod aliasem (např. `node/push-button:0/...`). Při publikování do uzlu funguje alias i ID.
- `{name}` je jméno brány: u zařízení Radio Dongle ve výchozím stavu `usb-dongle`, jinak `name` z [konfiguračního souboru](../command-line-tools/gateway-service.md#configuration-file).
- Každý payload je JSON: textová hodnota musí být v uvozovkách (`"#250000"`) a prázdný payload znamená `null`. Zprávu, jejíž payload není platný JSON, služba brány zahodí.
- Váš vlastní firmware může publikovat a přijímat vlastní topicy a obsluhovat topicy `set` uvedené níže: viz [**Jak na: vlastní topicy MQTT**](../firmware-sdk/how-to/custom-mqtt-topics.md).

## Topicy uzlů {#node-topics}

### Firmware {#firmware}

|  Vysvětlení  |    Topic MQTT    |                        Payload                         |
| :-----------: | :--------------: | :----------------------------------------------------: |
| Informace o firmwaru | `node/{id}/info` | `{"firmware": "motion-detector", "version": "v1.3.0"}` |

### Baterie {#battery}

|         Vysvětlení         |              Topic MQTT              | Payload |
| :-------------------------: | :----------------------------------: | :-----: |
|   Napětí modulu Battery Module    | `node/{id}/battery/standard/voltage` |  6.21   |
| Napětí modulu Mini Battery Module |   `node/{id}/battery/mini/voltage`   |  3.12   |

### Senzory {#sensors}

|            Vysvětlení            |                  Topic MQTT                  |
| :-------------------------------: | :------------------------------------------: |
| Osvětlenost (lx) |    `node/{id}/lux-meter/0:0/illuminance`     |
| Relativní vlhkost (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Tlak (Pa) |      `node/{id}/barometer/0:0/pressure`      |
| Nadmořská výška (m) |      `node/{id}/barometer/0:0/altitude`      |
| Teplota (Core Module, °C) |   `node/{id}/thermometer/0:1/temperature`    |
| Teplota (Climate Module, Tag, °C) |   `node/{id}/thermometer/0:0/temperature`    |
| Měřič CO2 (ppm) |    `node/{id}/co2-meter/-/concentration`     |

:::info

Hodnoty jako `0:0` nebo `0:2` ve výše uvedených topicích popisují, kterou sběrnici **I2C** senzor používá a jaká je jeho revize. První hodnota před `:` označuje sběrnici **I2C0** (výchozí) nebo **I2C1**.

Druhé číslo za `:` označuje **revizi senzoru** a jeho adresu I²C: 2 × (revize − 1), plus 1 pro alternativní adresu. Například `hygrometer/0:4` je Humidity Tag R3 a `thermometer/0:1` je TMP112 v Core Module, který používá alternativní adresu. Tato čísla jsou fixní a nikdy se nemění. Odpovídá to [**hodnotám ve firmware SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_radio_pub.h#L10-L52).

:::

### Relé {#relays}

:::info

Jediné povolené hodnoty payloadu jsou `true/false`. `duration` impulzu je v milisekundách, od 100 ms.

:::

|      Vysvětlení       |           Topic MQTT            |               Odpověď               |
| :--------------------: | :-----------------------------: | :----------------------------------: |
| Nastavení relé modulu Power Module |  `node/{id}/relay/-/state/set`  |      `node/{id}/relay/-/state`       |
| Čtení relé modulu Power Module |  `node/{id}/relay/-/state/get`  |      `node/{id}/relay/-/state`       |
| Nastavení relé modulu Relay Module | `node/{id}/relay/0:0/state/set` |     `node/{id}/relay/0:0/state`      |
| Čtení relé modulu Relay Module | `node/{id}/relay/0:0/state/get` |     `node/{id}/relay/0:0/state`      |
|   Impulz modulu Relay Module   | `node/{id}/relay/0:0/pulse/set` | `{"duration":200, "direction":true}` |


### LED {#led}

|      Vysvětlení       |         Topic MQTT          |
| :--------------------: | :-------------------------: |
| LED na modulu Core Module | `node/{id}/led/-/state/set` |

### Tlačítko {#button}

|     Vysvětlení      |               Topic MQTT                |
| :------------------: | :-------------------------------------: |
|     Stisk tlačítka     |  `node/{id}/push-button/-/event-count`  |
|     Podržení tlačítka      |  `node/{id}/push-button/-/hold-count`   |
| Doba podržení tlačítka | `node/{id}/push-button/-/hold-duration` |

### Detektor pohybu PIR {#pir-motion-detector}

|        Vysvětlení        |          Topic MQTT           |
| :-----------------------: | :---------------------------: |
| Detekce pohybu objektu | `node/{id}/pir/-/event-count` |

### LED pásek {#led-strip}

|                Vysvětlení                |        Topic MQTT / vysvětlení         | Příklad                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :---------------------------------------: | :-------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|           Nastavení jasu 0-100 %           | `node/{id}/led-strip/-/brightness/set`  | `50` |
| Nastavení barvy *#250000* nebo RGBW *#250000(80)* |    `node/{id}/led-strip/-/color/set`    | `"#250000"`, RGBW `"#250000(80)"` |
|      Nastavení kompozice (části LED pásku)      |  `node/{id}/led-strip/-/compound/set`   | `[20, "#ff0000", 20, "#00ff00"]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                Nastavení efektu                 |   `node/{id}/led-strip/-/effect/set`    | <ul><li>`{"type":"test"}`</li><li>`{"type":"rainbow", "wait":50}`</li><li>`{"type":"rainbow-cycle", "wait":50}`</li><li>`{"type":"theater-chase-rainbow", "wait":50}`</li><li>`{"type":"color-wipe", "wait":50, "color":"#800000"}`</li><li>`{"type":"theater-chase", "wait":50, "color":"#008000"}`</li><li>`{"type":"stroboscope", "wait":50, "color":"#0000ff"}`</li><li>`{"type":"icicle", "wait":50, "color":"#ff0000"}`</li><li>`{"type":"pulse-color", "wait":200, "color":"#ff0000"}`</li></ul> |
|            Efekt teploměru             | `node/{id}/led-strip/-/thermometer/set` | <ul><li>`{"temperature": 22.5, "min":-20, "max": 50}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "white-dots": 10}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "set-point": 30, "color":"#ff0000"}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "white-dots": 10, "set-point": 30, "color":"#ff0000"}`</li><li>`{"temperature": -20, "min":-20, "max": 50, "set-point": 30, "color":"#00ff00"}`</li></ul>                                                                  |

### LCD Module {#lcd-module}

| Vysvětlení  |                  Topic MQTT                  |                 Příklad                  |
| :----------: | :------------------------------------------: | :--------------------------------------: |
| Levé tlačítko  | `node/{id}/push-button/lcd:left/event-count` |                                          |
| Pravé tlačítko | `node/{id}/push-button/lcd:right/event-count` |                                          |
| Smazání obrazovky | `node/{id}/lcd/-/screen/clear`               |                                          |
|  Vypsání textu  | `node/{id}/lcd/-/text/set`                   | `{"x": 5, "y": 10, "text": "HARDWARIO"}` |


## Topicy brány {#gateway-topics}

:::tip

  Všechny tyto příkazy jsou zabudované v aplikaci HARDWARIO Playground, takže to všechno zvládnete i na [**záložce Devices**](../desktop-programming/radio-network-management.md).

:::

Na tyto topicy odpoví služba brány za všechny připojené brány:

| Vysvětlení |         Topic MQTT         |                                                     Odpověď                                                      |
| :---------: | :------------------------: | :--------------------------------------------------------------------------------------------------------------: |
|  Informace  | `gateway/all/info/get`     | `gateway/{name}/info` `{"id": "836d19839c3b", "firmware": "bcf-gateway-usb-dongle", "version": "v1.15.0"}`       |
|    Ping     | `gateway/ping`             | `gateway/pong` `"{name}"`                                                                                        |

### Párování {#pairing}

|  Vysvětlení   |              Topic MQTT               |                   Odpověď                   |
| :-----------: | :-----------------------------------: | :-----------------------------------------: |
|     Start     |  `gateway/{name}/pairing-mode/start`  |  `gateway/{name}/pairing-mode` `"start"`    |
|     Stop      |  `gateway/{name}/pairing-mode/stop`   |  `gateway/{name}/pairing-mode` `"stop"`     |
| Uzel spárován |                                       |  `gateway/{name}/attach` `"{id-node}"`      |
| Není volné místo |                                    | `gateway/{name}/attach-failure` `"{id-node}"` |

### Spárované uzly {#paired-nodes}

|   Vysvětlení   |          Topic MQTT          |                                                          Odpověď                                                          |
| :-------------: | :--------------------------: | :-----------------------------------------------------------------------------------------------------------------------: |
|      Výpis       |  `gateway/{name}/nodes/get`  | `gateway/{name}/nodes` `[{"id": "a7c8b05762dd", "alias": "generic-node:0", "firmware": "generic-node", "version": "v1.0.0"}]` |
| Smazání všech uzlů | `gateway/{name}/nodes/purge` |                                                 `gateway/{name}/nodes` `[]`                                               |

Položky `firmware` a `version` výpis obsahuje, jakmile uzel pošle své informace.

### Ruční přidání/odebrání {#manual-addremove}

| Vysvětlení |                 Topic MQTT                  |                                  Odpověď                                   |
| :---------: | :-----------------------------------------: | :------------------------------------------------------------------------: |
|   Přidání   |  `gateway/{name}/nodes/add` `"{id-node}"`   | `gateway/{name}/attach` `"{id-node}"` (`attach-failure`, není-li volné místo) |
|  Odebrání   | `gateway/{name}/nodes/remove` `"{id-node}"` |                   `gateway/{name}/detach` `"{id-node}"`                    |

### Aliasy {#aliases}

Služba brány dá každému novému uzlu alias složený z názvu firmwaru a čísla, např. `push-button:0`: úvodní `kit-` se vynechá a generické uzly dostanou `generic-node:N`. Aliasy se ukládají do paměti EEPROM brány. Nový uzel dostane nejnižší volné číslo, takže po odebrání uzlu může jeho číslo dostat jiný uzel; kde potřebujete stálý identifikátor, použijte ID uzlu.

|  Vysvětlení  |                                Topic MQTT                                 |                                   Odpověď                                   |
| :----------: | :-----------------------------------------------------------------------: | :-------------------------------------------------------------------------: |
|  Nastavení   | `gateway/{name}/alias/set` `{"id": "{id-node}", "alias": "new-name"}`     | `gateway/{name}/alias/set/ok` `{"id": "{id-node}", "alias": "new-name"}`    |
|   Odebrání   |              `gateway/{name}/alias/remove` `"{id-node}"`                  |                       `gateway/{name}/alias/remove/ok`                      |
| Odebrání aliasu |    `gateway/{name}/alias/set` `{"id": "{id-node}", "alias": null}`     |                       `gateway/{name}/alias/remove/ok`                      |

### Bezdrátové skenování {#scan-wireless}

| Vysvětlení |         Topic MQTT          |                                                Odpověď                                                 |
| :---------: | :-------------------------: | :----------------------------------------------------------------------------------------------------: |
|    Start    | `gateway/{name}/scan/start` | `gateway/{name}/scan` `"start"`, potom `gateway/{name}/found` `"{id-node}"` za každý zachycený nespárovaný uzel |
|    Stop     | `gateway/{name}/scan/stop`  |                                    `gateway/{name}/scan` `"stop"`                                      |

### Automatické párování {#automatic-pairing}

:::caution

Automatické párování je experimentální.

:::

| Vysvětlení |                Topic MQTT                |                                          Odpověď                                           |
| :---------: | :--------------------------------------: | :----------------------------------------------------------------------------------------: |
|    Start    | `gateway/{name}/automatic-pairing/start` | `gateway/{name}/automatic-pairing` `"start"`, potom `gateway/{name}/attach` `"{id-node}"` za každý spárovaný uzel |
|    Stop     | `gateway/{name}/automatic-pairing/stop`  |                        `gateway/{name}/automatic-pairing` `"stop"`                         |
