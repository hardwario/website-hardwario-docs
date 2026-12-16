---
slug: thermometers
title: Thermometers
description: "DS18B20 temperature probes on the eight 1-Wire ports of FIBER: readings on the display, in the fiber command, on MQTT and in Node-RED."
title_meta: "Thermometers (FIBER)"
---

# Thermometers

The FIBER has eight 1-Wire ports for **DS18B20** temperature probes, several on one port if you like.
With the `agent` component, the FIBER powers the ports, reads every probe, lights each port's LED,
and shows the readings on MQTT, on the front panel and in Node-RED.

## Plug a probe in

Connect the probe to one of the ports (RJ12: data on pin 3, ground on pin 4, switched 3.3 V on
pin 5). The FIBER reads every probe every 10 s, so within about 10 s:

- the **front panel** shows it on its *Thermometers* page: the port, the end of the probe's id and its
  temperature (a single probe in big digits);
- **`fiber thermometers`** lists it:

```
$ fiber thermometers
Port 3      28-0000034a5b1c  21.44 °C
Port 3      28-0000034a77e0  21.50 °C
Port 5      28-00000b1c2d3e  no reading
```

`fiber thermometers watch` prints a line for every change, until Ctrl+C. *No reading* means the
probe is there but gave no temperature in the last three rounds: look at its wiring.

**The port's LED** is green while the port is powered and every probe on it gives readings, red while
one of them gives none, and off when the port's power is off.

**A probe moved to another port** shows there about 100 s after it was pulled out: Linux keeps a
probe on its old port until then. Meanwhile the old port's LED is red.

## In Node-RED

With the `node-red` component, open `http://fiber-a1b2c3d4.local:1880` and log in with the user name
and password from FIBER Setup. The flow there to start from has:

- a broker node for the FIBER's Mosquitto (`localhost:1883`);
- everything under `fiber/#` in the debug panel;
- a line for each reading of the thermometers;
- a table of them on the dashboard, at `http://fiber-a1b2c3d4.local:1880/dashboard/thermometers`.

Each probe has its own topic, `fiber/thermometers/<its id>`, with its port and its temperature:

```json
{"port":3,"temperature":21.44,"ts":1794952515}
```

An *mqtt in* node on `fiber/thermometers/+` with the output *a parsed JSON object* gives you
`msg.payload.temperature` and `msg.payload.port`; the probe's id is the end of `msg.topic`. The topic
is retained, so a new flow gets every reading at once. A reading is sent when it changed by 0.1 °C or
more, and at least once a minute. An empty message means the probe is gone: about 100 s after it was
unplugged, or when its port's power was switched off.

## An alarm, as an example

The flow `thermometer-alarm.json` in the FIBER platform's
[examples](https://github.com/hardwario/fiber-platform/tree/main/examples/node-red) puts a message on
the display and sounds the buzzer when a probe goes above 30 °C; a press of any button on the FIBER
takes the message away. Import it with *Import* in Node-RED's menu. It asks the FIBER for the message
and the alarm with two requests, the way any program can ([MQTT API](/fiber/mqtt/)):

```json
{"id":"my-1","op":"display.message","params":{"text":"Port 3: 31.5 °C\nabove 30 °C","seconds":600}}
{"id":"my-2","op":"buzzer.beep","params":{"pattern":"alarm"}}
```

## The ports

- **Power:** each port's 3.3 V can be switched: `fiber ports off 3`, `fiber ports on 3`, or
  `fiber ports cycle 3` (off and on again after 5 s), which also resets a probe that hangs.
- **The LEDs** show each port's state by themselves, as above. A program can take one over with the
  request `leds.set`, or `fiber leds red port3`, and give it back with `fiber leds auto`. When the
  board starts, the LEDs first run a short test: red, green and amber, port by port.
- **Without the agent,** the probes are in the kernel's 1-Wire tree, one bus master per port:
  `cat /sys/bus/w1/devices/28-*/temperature` gives thousandths of a degree.
