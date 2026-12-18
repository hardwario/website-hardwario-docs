---
slug: tower-nodes
title: TOWER nodes
description: "FIBER as a radio gateway for HARDWARIO TOWER nodes: pair a node over the air, read what it sends on MQTT and send it settings."
title_meta: "TOWER nodes (FIBER)"
---

# TOWER nodes

The FIBER's 868 MHz radio makes it a gateway for **HARDWARIO TOWER** radio nodes: up to 16 Core
Modules running TOWER's radio applications (a button, a climate node, a thermostat, a relay). It
pairs them over the air, publishes what they send on MQTT, and passes your settings to them. This
needs the `agent` component.

:::info STICKER

Support for **STICKER** sensors in LoRa P2P mode, which speak the same TOWER radio protocol over
LoRa, is coming in a release of the FIBER platform. Until then, a STICKER reports to the FIBER over
LoRaWAN, through ChirpStack: see [LoRaWAN with ChirpStack](/fiber/lorawan/).

:::

- **The radio:** EU868, channel 0 (868.1 MHz) unless you change it; 868.3 and 868.5 MHz are channels
  1 and 2.
- **Which nodes:** TOWER nodes built from the TOWER revision your FIBER's release names. TOWER's radio
  may change between two revisions, so a node and the FIBER must match. `fiber version --all` names
  the revision (`cb3b25c` for releases up to 1.2.0). Build and flash the node from that revision of
  [hardwario/tower](https://github.com/hardwario/tower), for example its `radio_button`
  application.

## Pair a node

1. **On the FIBER,** open a pairing window: *Pair a node* in the front panel's menu, or

   ```
   $ fiber radio pair
   Pairing for 60 s: put the node into pairing mode.
   ```

2. **On the node,** start pairing within the window: the power-up gesture of TOWER's applications
   (press the button within 3 s of the start-up flash, hold it until the LED goes off at 10 s, let go
   within 5 s), or `node pair` on its USB console (`tower exec "node pair"`).
3. **Compare the codes.** The FIBER shows a six-digit code in big digits, and `fiber radio pair`
   prints it:

   ```
   Paired 0xdf438142. Compare this code with the node's: 296641
   ```

   The node logs the same code (`net: pairing: SAS 296641`). The same code on both means nobody
   stood between them.

A few seconds later the node describes itself and gets a name of its kind, `button:0` for the first
button:

```
$ fiber radio nodes
0xdf438142  button:0          button    -68 dBm  07:59:34
0xc58d0464  button:1          button    -69 dBm  09:30:13
```

To pair a node again (to another FIBER, or after a factory reset), remove it first:
`fiber radio remove button:0`. Give a node a name of its own with
`fiber radio rename button:0 door`.

## What the nodes send

Everything a node reports is under `fiber/radio/nodes/<address>/`:

| Topic | What | Retained |
|---|---|---|
| `fiber/radio/nodes/<address>` | The node: its name, its kind, its signal strength, when it was heard | yes |
| `.../state/<property>` | A value it reports: `state/temperature/system`, `state/led`, its settings | yes |
| `.../event/<property>` | An event: `event/button` | no |

```json
fiber/radio/nodes/0xdf438142/state/temperature/system  {"value":23.5,"ts":1795163328}
fiber/radio/nodes/0xdf438142/event/button              {"value":"click","count":5,"counter":53314,"ts":1795161688}
```

- **`count`** is the node's own count of that event since it started: a jump means events were lost,
  a drop that the node restarted.
- **`counter`** grows with every frame of the node: use it to drop a message that came twice.
- **The properties** of each kind (`button`, `climate`, ...) are TOWER's, with their names, types and
  ranges, as in TOWER's own gateway.

`fiber radio watch` prints a line for each value and event, until Ctrl+C:

```
$ fiber radio watch
14:02:11  climate:0  temperature/system  21.5
14:02:40  button:0  button  click (42)
```

## Settings and controls

Publish the new value to `fiber/radio/nodes/<address>/set/<property>`, **never retained**:

```sh
mosquitto_pub -h localhost -t fiber/radio/nodes/0xdf438142/set/led -m false
```

The value is plain (`false`, `600`, `21.5`, `auto`) or JSON. The FIBER checks it against the node's
kind and keeps it for the node; a node that sleeps takes it right after its next report or event, and
then reports the new value on `state/<property>`. That report is the confirmation.

## In Node-RED

The flow `tower-nodes.json` in the FIBER platform's
[examples](https://github.com/hardwario/fiber-platform/tree/main/examples/node-red) shows how: a click
of a node's button puts its name on the display and sounds a double beep, each node's thermometer
shows in the debug panel by its name, and an inject node switches a node's LED off.

## The channel

All nodes use the FIBER's channel: they learn it when they pair. Choose the channel before you pair
the nodes:

```sh
fiber radio config --channel 1
```

`fiber radio` shows the radio's state, the channel, the number of nodes, and what the radio heard
since it started:

```
$ fiber radio
Radio       tower-fsk, eu868, channel 0, gateway 0x2a7f03c1
TOWER       cb3b25c, radio schema 0x5f3e
Nodes       2 of 16
Pairing     idle
Frames      21 taken in, 1 repeated, 42 not for us, in 9 min
```
