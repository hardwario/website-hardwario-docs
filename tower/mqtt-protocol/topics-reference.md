---
slug: topics-reference
title: Topics reference
description: "TOWER MQTT topics: node topics for firmware, battery, sensors, relays, LED, button, PIR, LED strip and LCD, and gateway topics for pairing and aliases."
---
import Image from '@theme/IdealImage';

The [gateway service](../command-line-tools/gateway-service.md) (`bcg`) translates the messages of the radio network to these MQTT topics:

- `{id}` is the node ID (12 hexadecimal digits, e.g. `836d19821664`). When the node has an [alias](#aliases), the gateway service publishes its topics under the alias instead (e.g. `node/push-button:0/...`). When you publish to a node, both the alias and the ID work.
- `{name}` is the gateway name: `usb-dongle` for the Radio Dongle by default, or the `name` from the [configuration file](../command-line-tools/gateway-service.md#configuration-file).
- Every payload is JSON: a text value must be in quotes (`"#250000"`) and an empty payload means `null`. The gateway service drops a message whose payload is not valid JSON.
- Your own firmware can publish and receive its own topics and handle the `set` topics below: see [**How to: Custom MQTT topics**](../firmware-sdk/how-to/custom-mqtt-topics.md).

## Node topics

### Firmware

|  Explanation  |    MQTT Topic    |                        Payload                         |
| :-----------: | :--------------: | :----------------------------------------------------: |
| Firmware info | `node/{id}/info` | `{"firmware": "motion-detector", "version": "v1.3.0"}` |

### Battery

|         Explanation         |              MQTT Topic              | Payload |
| :-------------------------: | :----------------------------------: | :-----: |
|   Battery Module Voltage    | `node/{id}/battery/standard/voltage` |  6.21   |
| Mini Battery Module Voltage |   `node/{id}/battery/mini/voltage`   |  3.12   |

### Sensors

|            Explanation            |                  MQTT Topic                  |
| :-------------------------------: | :------------------------------------------: |
| Illuminance (lx) |    `node/{id}/lux-meter/0:0/illuminance`     |
| Relative Humidity (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Pressure (Pa) |      `node/{id}/barometer/0:0/pressure`      |
| Altitude (m) |      `node/{id}/barometer/0:0/altitude`      |
| Temperature (Core Module, °C) |   `node/{id}/thermometer/0:1/temperature`    |
| Temperature (Climate Module, Tag, °C) |   `node/{id}/thermometer/0:0/temperature`    |
| CO2 Meter (ppm) |    `node/{id}/co2-meter/-/concentration`     |

:::info

Values like `0:0` or `0:2` in the topics above describe which **I2C** bus the sensor is using and which revision the sensor is. The first value before `:` describes **I2C0** (default) or **I2C1** bus.

The second number after `:` describes the **revision of the sensor** and its I²C address: 2 × (revision − 1), plus 1 for the alternate address. For example, `hygrometer/0:4` is Humidity Tag R3 and `thermometer/0:1` is the TMP112 of the Core Module, which uses the alternate address. These numbers are fixed and never change. This corresponds with [**firmware SDK values**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_radio_pub.h#L10-L52).

:::

### Relays

:::info

Only allowed values for payload are `true/false`. The `duration` of a pulse is in milliseconds, 100 ms or longer.

:::

|      Explanation       |           MQTT Topic            |               Response               |
| :--------------------: | :-----------------------------: | :----------------------------------: |
| Power Module Relay Set |  `node/{id}/relay/-/state/set`  |      `node/{id}/relay/-/state`       |
| Power Module Relay Get |  `node/{id}/relay/-/state/get`  |      `node/{id}/relay/-/state`       |
| Relay Module Relay Set | `node/{id}/relay/0:0/state/set` |     `node/{id}/relay/0:0/state`      |
| Relay Module Relay Get | `node/{id}/relay/0:0/state/get` |     `node/{id}/relay/0:0/state`      |
|   Relay Module Pulse   | `node/{id}/relay/0:0/pulse/set` | `{"duration":200, "direction":true}` |


### LED

|      Explanation       |         MQTT Topic          |
| :--------------------: | :-------------------------: |
| LED on the Core Module | `node/{id}/led/-/state/set` |

### Button

|     Explanation      |               MQTT Topic                |
| :------------------: | :-------------------------------------: |
|     Button Press     |  `node/{id}/push-button/-/event-count`  |
|     Button Hold      |  `node/{id}/push-button/-/hold-count`   |
| Button Hold Duration | `node/{id}/push-button/-/hold-duration` |

### PIR motion detector

|        Explanation        |          MQTT Topic           |
| :-----------------------: | :---------------------------: |
| Object Movement Detection | `node/{id}/pir/-/event-count` |

### LED Strip

|                Explanation                |        MQTT Topic / explanation         | Example                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :---------------------------------------: | :-------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|           Set brightness 0-100 %           | `node/{id}/led-strip/-/brightness/set`  | `50` |
| Set color *#250000* or RGBW *#250000(80)* |    `node/{id}/led-strip/-/color/set`    | `"#250000"`, RGBW `"#250000(80)"` |
|      Set compound(part of LED Strip)      |  `node/{id}/led-strip/-/compound/set`   | `[20, "#ff0000", 20, "#00ff00"]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                Set effect                 |   `node/{id}/led-strip/-/effect/set`    | <ul><li>`{"type":"test"}`</li><li>`{"type":"rainbow", "wait":50}`</li><li>`{"type":"rainbow-cycle", "wait":50}`</li><li>`{"type":"theater-chase-rainbow", "wait":50}`</li><li>`{"type":"color-wipe", "wait":50, "color":"#800000"}`</li><li>`{"type":"theater-chase", "wait":50, "color":"#008000"}`</li><li>`{"type":"stroboscope", "wait":50, "color":"#0000ff"}`</li><li>`{"type":"icicle", "wait":50, "color":"#ff0000"}`</li><li>`{"type":"pulse-color", "wait":200, "color":"#ff0000"}`</li></ul> |
|            Thermometer effect             | `node/{id}/led-strip/-/thermometer/set` | <ul><li>`{"temperature": 22.5, "min":-20, "max": 50}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "white-dots": 10}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "set-point": 30, "color":"#ff0000"}`</li><li>`{"temperature": 22.5, "min":-20, "max": 50, "white-dots": 10, "set-point": 30, "color":"#ff0000"}`</li><li>`{"temperature": -20, "min":-20, "max": 50, "set-point": 30, "color":"#00ff00"}`</li></ul>                                                                  |

### LCD Module

| Explanation  |                  MQTT Topic                  |                 Example                  |
| :----------: | :------------------------------------------: | :--------------------------------------: |
| Left Button  | `node/{id}/push-button/lcd:left/event-count` |                                          |
| Right Button | `node/{id}/push-button/lcd:right/event-count` |                                          |
| Clear Screen | `node/{id}/lcd/-/screen/clear`               |                                          |
|  Write Text  | `node/{id}/lcd/-/text/set`                   | `{"x": 5, "y": 10, "text": "HARDWARIO"}` |


## Gateway topics

:::tip

  All these commands are built into the HARDWARIO Playground and you can do all this in the [**Devices Tab**](../desktop-programming/radio-network-management.md).

:::

The gateway service answers these topics for all connected gateways:

| Explanation |         MQTT Topic         |                                                     Response                                                     |
| :---------: | :------------------------: | :--------------------------------------------------------------------------------------------------------------: |
|    Info     | `gateway/all/info/get`     | `gateway/{name}/info` `{"id": "836d19839c3b", "firmware": "bcf-gateway-usb-dongle", "version": "v1.15.0"}`       |
|    Ping     | `gateway/ping`             | `gateway/pong` `"{name}"`                                                                                        |

### Pairing

| Explanation  |              MQTT Topic               |                  Response                   |
| :----------: | :-----------------------------------: | :-----------------------------------------: |
|    Start     |  `gateway/{name}/pairing-mode/start`  |  `gateway/{name}/pairing-mode` `"start"`    |
|     Stop     |  `gateway/{name}/pairing-mode/stop`   |  `gateway/{name}/pairing-mode` `"stop"`     |
| Node paired  |                                       |  `gateway/{name}/attach` `"{id-node}"`      |
| No free slot |                                       | `gateway/{name}/attach-failure` `"{id-node}"` |

### Paired Nodes

|   Explanation   |          MQTT Topic          |                                                         Response                                                          |
| :-------------: | :--------------------------: | :-----------------------------------------------------------------------------------------------------------------------: |
|      List       |  `gateway/{name}/nodes/get`  | `gateway/{name}/nodes` `[{"id": "a7c8b05762dd", "alias": "generic-node:0", "firmware": "generic-node", "version": "v1.0.0"}]` |
| Purge All Nodes | `gateway/{name}/nodes/purge` |                                                 `gateway/{name}/nodes` `[]`                                               |

The list contains `firmware` and `version` of a node once the node has sent its info.

### Manual add/remove

| Explanation |                 MQTT Topic                  |                                 Response                                  |
| :---------: | :-----------------------------------------: | :-----------------------------------------------------------------------: |
|     Add     |  `gateway/{name}/nodes/add` `"{id-node}"`   | `gateway/{name}/attach` `"{id-node}"` (`attach-failure` when no slot is free) |
|   Remove    | `gateway/{name}/nodes/remove` `"{id-node}"` |                  `gateway/{name}/detach` `"{id-node}"`                    |

### Aliases

The gateway service gives every new node an alias made of its firmware name and a number, e.g. `push-button:0`: a leading `kit-` is dropped and generic nodes get `generic-node:N`. The aliases are stored in the EEPROM of the gateway. A new node gets the lowest free number, so a number can come back to another node after its node is removed; where you need a stable identifier, use the node ID.

| Explanation  |                                MQTT Topic                                 |                                  Response                                   |
| :----------: | :-----------------------------------------------------------------------: | :-------------------------------------------------------------------------: |
|     Set      | `gateway/{name}/alias/set` `{"id": "{id-node}", "alias": "new-name"}`     | `gateway/{name}/alias/set/ok` `{"id": "{id-node}", "alias": "new-name"}`    |
|    Remove    |              `gateway/{name}/alias/remove` `"{id-node}"`                  |                       `gateway/{name}/alias/remove/ok`                      |
| Remove Alias |      `gateway/{name}/alias/set` `{"id": "{id-node}", "alias": null}`      |                       `gateway/{name}/alias/remove/ok`                      |

### Scan Wireless

| Explanation |         MQTT Topic          |                                              Response                                               |
| :---------: | :-------------------------: | :-------------------------------------------------------------------------------------------------: |
|    Start    | `gateway/{name}/scan/start` | `gateway/{name}/scan` `"start"`, then `gateway/{name}/found` `"{id-node}"` for every unpaired node heard |
|    Stop     | `gateway/{name}/scan/stop`  |                                   `gateway/{name}/scan` `"stop"`                                    |

### Automatic pairing

:::caution

Automatic pairing is experimental.

:::

| Explanation |                MQTT Topic                |                                        Response                                        |
| :---------: | :--------------------------------------: | :------------------------------------------------------------------------------------: |
|    Start    | `gateway/{name}/automatic-pairing/start` | `gateway/{name}/automatic-pairing` `"start"`, then `gateway/{name}/attach` `"{id-node}"` for every paired node |
|    Stop     | `gateway/{name}/automatic-pairing/stop`  |                       `gateway/{name}/automatic-pairing` `"stop"`                      |
