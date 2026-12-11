---
slug: mqtt
title: MQTT
title_meta: "MQTT (TOWER Bridge)"
description: TOWER Bridge publishes every reading to your MQTT broker and switches the Relay Module on MQTT commands, for Home Assistant or Node-RED.
---

# MQTT

TOWER Bridge publishes every reading to an MQTT broker, where Home Assistant, Node-RED or your own script can pick it up.

## Switch it on

MQTT is off by default. The app is a client: it connects to your broker, for example Mosquitto or the Mosquitto broker add-on in Home Assistant, and does not run a broker itself.

Open **Settings → MQTT**, turn on **Enable MQTT** and fill in the broker:

| Setting | Default | Meaning |
|---|---|---|
| **Broker address** | empty | Host name or IP address of the broker, for example `homeassistant.local`. |
| **Port** | `1883` | Brokers usually use `8883` with TLS. |
| **TLS** | off | Encrypted connection, checked against the system's certificates. |
| **Username**, **Password** | empty | Only if the broker asks for a login. |
| **Client ID** | `tower-bridge-` and 8 hex digits | How the broker tells the app apart from other clients. The app chooses it once. |
| **Topic prefix** | `tower` | The first level of every topic. It may have several levels, for example `home/office/tower`. |
| **Allow relay control** | off | Accept commands for the Relay Module, see [Relay control](#relay-control). |

Changes apply at once, without a restart. The status under **Enable MQTT** says whether the app is connected, and why not. When the broker goes away, the app connects again by itself and publishes all current values again.

`tower-bridge-cli run` uses the same settings. Set them with `tower-bridge-cli config set mqtt.enabled true` and `tower-bridge-cli config set mqtt.host <broker>` while the service is stopped, see [**Command line**](command-line.md).

## Topics

Every reading is a plain number, published as a retained message (the broker keeps the last value and hands it to every new subscriber at once). The last level of the topic is the I²C channel of the Bridge Module that the sensor is on, `0` or `1`.

| Topic | Example | Unit |
|---|---|---|
| `tower/temperature/0` | `23.46` | °C, whatever unit the app shows |
| `tower/humidity/0` | `45.2` | % |
| `tower/illuminance/0` | `320.5` | lx |
| `tower/pressure/0` | `98765.25` | Pa |
| `tower/altitude/0` | `312.4` | m |
| `tower/co2/0` | `612` | ppm, from the CO2 Module |
| `tower/voc/0` | `74` | ppb TVOC, from the VOC-LP Tag or the VOC Tag |
| `tower/eco2/0` | `450` | ppm eCO<sub>2</sub> (CO<sub>2</sub> estimated from the VOCs), from the VOC Tag |
| `tower/status` | `online` | `offline` when the app stops |

A Climate Module on channel 0 publishes `tower/temperature/0`, a Humidity Tag on channel 1 publishes `tower/temperature/1`. The topics name what is measured, not the module, so a tag replaced by a Climate Module on the same channel keeps its topics.

When a channel carries two sensors of the same quantity, for example a Humidity Tag next to a Climate Module, the first keeps the channel's topic and the next one publishes one level lower, on `tower/temperature/0/1`.

`tower/status` is also the last will of the app: the broker sets it to `offline` when the app disappears without saying goodbye. Home Assistant can use it as the availability topic.

Other modules have topics of their own:

- the Relay Module publishes its state on `tower/relay/0` as `true`, `false` or `null` until it is first switched (the relay keeps its position without power and cannot be read back);
- the GPS Module publishes `tower/gps/0/latitude`, `longitude`, `altitude` and `satellites`;
- the LCD Module publishes each press of its buttons on `tower/button/0/left` and `tower/button/0/right` as `click` or `hold`, without the retain flag.

When a module is removed, the app clears its retained topics, also when the module was removed while the app was not running.

The full list of topics and payloads is in [**docs/mqtt.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/mqtt.md) in the repository.

## Relay control

With **Allow relay control** on, the Relay Module accepts commands on topics below its own:

| Topic | Payload | Effect |
|---|---|---|
| `tower/relay/0/set` | `true` or `false` | Switches the relay. |
| `tower/relay/0/pulse` | empty | Switches to the other state for the pulse length from the settings (2 s by default), then back. |
| `tower/relay/0/pulse` | `1500` | The same for 1500 ms. |

A pulse lasts 0.5 s to 1 h. Commands for a channel without a relay are ignored. Commands sent with the retain flag are ignored too, so a command stored on the broker never fires later.

## Examples

Follow everything the app publishes, and switch the relay for 2 seconds, with the Mosquitto command-line clients:

```sh
mosquitto_sub -h homeassistant.local -t 'tower/#' -v
mosquitto_pub -h homeassistant.local -t tower/relay/0/pulse -m 2000
```

`tower/temperature/+` subscribes to every temperature, `tower/+/1` to everything on channel 1. In Node-RED, an **mqtt in** node subscribed to `tower/#` gets all readings.
