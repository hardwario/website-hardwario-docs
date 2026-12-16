---
slug: mqtt
title: MQTT API
description: "The MQTT API of FIBER: how to connect, the topics the FIBER agent publishes, the requests it takes, and examples in Python, Rust and Node-RED."
title_meta: "MQTT API (FIBER)"
---

# MQTT API

Everything the FIBER agent knows and does goes through the FIBER's MQTT broker: the board's state is
published there, and your programs ask for things with requests. Node-RED, a Python script, the
`fiber` command and your own programs all use the same topics.

## Connect

- **On the FIBER itself:** `localhost`, port 1883, without a login.
- **From your network:** port 1884, with the user name and password from FIBER Setup, when *MQTT
  from the network* is on (the setting `mqtt.lan`).
- **Encrypted, from your network:** port 8883 over TLS, with the same login, when *MQTT over TLS*
  is on (the setting `mqtt.tls`). A client trusts the FIBER's `/etc/fiber/mqtt-ca.crt` and connects
  by the FIBER's name; see [MQTT over TLS](/fiber/mqtt-tls/).

```sh
mosquitto_sub -h localhost -t 'fiber/#' -v                                        # on the FIBER
mosquitto_sub -h fiber-xxxxxxxx.local -p 1884 -u <user> -P '<password>' -t 'fiber/#' -v   # from elsewhere
```

## The rules

- **The prefix** is `fiber/`.
- **QoS 1 everywhere:** a message can arrive twice.
- **State is retained, events are not.** A new subscriber gets the latest state of everything at once.
- **Payloads** are JSON; `ts` is Unix time in seconds; voltages are in volts.
- **`fiber/status`** says whether the agent is online. It is retained, and the broker sets it to
  `offline` when the agent's connection drops, so a program sees a dead agent without timing anything.
- **New keys may appear** in a payload: ignore the ones you do not know. The number `schema` in
  `fiber/status` changes only when something you rely on changes.

## The topics

| Topic | What | Retained |
|---|---|---|
| `fiber/status` | The agent online or offline, its version, the board, its serial number and name | yes |
| `fiber/power` | PoE or battery, the input and the battery voltage | yes |
| `fiber/power/event` | The power source changed | no |
| `fiber/ports/1` ... `8` | Each 1-Wire port: its power, its LED, the probes on it | yes |
| `fiber/thermometers/<id>` | Each probe: its port and its temperature; empty when it is gone | yes |
| `fiber/buttons/event` | A press of the front panel's buttons | no |
| `fiber/display` | The backlight, and the message on the display | yes |
| `fiber/firmware/south`, `north` | The two microcontrollers and their firmware | yes |
| `fiber/radio/...` | The radio and its TOWER nodes ([TOWER nodes](/fiber/tower-nodes/)) | |
| `fiber/cmd` | Your requests (never retained) | no |
| `fiber/rsp/<id>` | The answers | no |

Examples of what they carry:

```json
fiber/status                         {"state":"online","schema":1,"version":"1.2.0","name":"fiber-abcdef12",...}
fiber/power                          {"source":"poe","input":12.07,"battery":4.11,"ts":1794952515}
fiber/ports/3                        {"power":true,"led":"auto","thermometers":["28-0000034a5b1c"],"ts":1794952515}
fiber/thermometers/28-0000034a5b1c   {"port":3,"temperature":21.44,"ts":1794952515}
fiber/buttons/event                  {"buttons":["enter"],"gesture":"click","ts":1794952515}
```

## Requests

Publish a request on `fiber/cmd`, with an `id` of your own, a new one every time; the answer comes on
`fiber/rsp/<id>`:

```json
fiber/cmd           {"id":"my-1","op":"display.message","params":{"text":"Hello","seconds":10}}
fiber/rsp/my-1      {"id":"my-1","ok":true}
```

An answer that did not work says why: `{"id":"my-2","ok":false,"error":"the buzzer is not there"}`.
Never retain a request: a retained one is cleared and not run.

| Request | Params | What it does |
|---|---|---|
| `display.message` | `text` (`\n` between lines), `seconds` (1 to 86400; until cleared when left out) | A message over the pages; `text: null` clears it |
| `display.backlight` | `level`, 0 to 100 | The backlight's brightness |
| `buzzer.beep` | `pattern`: `beep`, `double`, `long`, `alarm` | Sounds the buzzer |
| `ports.power` | `port` (1 to 8, or `"all"`), `power` (`true`, `false`, `"cycle"`), `seconds` for a cycle | Switches a port's power |
| `leds.set` | `led` (`"power"`, `"port1"` to `"port8"`), `colour` (`off`, `green`, `red`, `amber`), `blink` (`{"on":500,"off":500}`) | Sets an LED; it stays so until `leds.auto` |
| `leds.auto` | `led`, or `"all"` | Gives an LED back to the agent |
| `firmware.flash` | `chip`: `south` or `north` | Writes a microcontroller's firmware again |
| `radio.config` | `channel`, `keyed_join` | The radio's settings |
| `radio.pairing_open`, `radio.pairing_cancel` | `seconds` (10 to 600) | A pairing window for a TOWER node |
| `radio.node_remove`, `radio.node_rename` | `addr`, `name` | Takes a node off the FIBER, or names it |

A message on the display stays until its time is up, a request clears it, or somebody at the FIBER
presses a button.

## Examples

The FIBER platform's [examples](https://github.com/hardwario/fiber-platform/tree/main/examples) are
small programs to copy:

- **The command line** (`examples/shell/request.sh`): a request and its answer with `mosquitto_pub`
  and `mosquitto_sub`.
- **Python** (`examples/python/`), with Debian's `python3-paho-mqtt`: the thermometers as they
  change, and a request with its answer.
- **Rust** (`examples/rust/`): the thermometers, and an alarm above a limit.
- **Node-RED flows** (`examples/node-red/`): an alarm when a probe is too warm, a beep on a hold of
  *enter*, and what a TOWER node sends.

The full reference of every topic and request is in the FIBER platform's repository:
[docs/mqtt-api.md](https://github.com/hardwario/fiber-platform/blob/main/docs/mqtt-api.md).
