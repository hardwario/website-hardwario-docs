---
slug: fiber-command
title: The fiber command
description: "The fiber command on FIBER: the board, the thermometers, the display, the radio and the firmware, the hardware check, and the platform's components."
title_meta: "The fiber command (FIBER)"
---

# The `fiber` command

The FIBER platform brings one program, `fiber`: the agent's service and the command line for the
board and for the platform. Log in to the FIBER and type `fiber` and a command; `fiber --help` and
`fiber <command> --help` list them all.

## The board

These talk to the agent through MQTT, so they need the `agent` component.

| Command | What it does |
|---|---|
| `fiber status` | The FIBER, the agent, the power, the ports and both microcontrollers, in short |
| `fiber power [--follow]` | PoE or battery, the input and the battery voltage |
| `fiber ports [on\|off\|cycle] [PORT...]` | The power of the 1-Wire ports: shown, switched, or off and on again |
| `fiber leds [auto \| COLOUR] [LED...]` | The LEDs: `off`, `green`, `red`, `amber` (`--blink ON_MS OFF_MS`), or back to `auto` |
| `fiber thermometers [watch]` | The DS18B20 probes and their temperatures |
| `fiber display [message TEXT \| clear \| backlight LEVEL]` | The display: a message over the pages, or the backlight |
| `fiber buzzer beep [beep\|double\|long\|alarm]` | Sounds the buzzer |
| `fiber buttons watch` | A line for each press of the buttons |
| `fiber radio [status\|config\|nodes\|pair\|remove\|rename\|watch]` | The radio and its TOWER nodes ([TOWER nodes](/fiber/tower-nodes/)) |
| `fiber firmware [status \| flash CHIP]` | The firmware of the two microcontrollers |

```
$ fiber status
FIBER       fiber-abcdef12, FIBER-R2 2.1, serial 10000000abcdef12
Agent       online, 1.2.0, schema 1
Power       PoE, input 12.07 V, battery 4.11 V
Ports       1 2 3 4 5 6 7 8 on
South       running 0.1.0, image 0x6f1c2a90 (the one carried)
North       running 0.1.0, image 0x1a2b3c4d (the one carried)
```

`--broker HOST` points these commands at another FIBER's broker, on port 1884 when that FIBER lets
MQTT in from the network; `--user` and the environment variable `FIBER_MQTT_PASSWORD` give its
login.

**The microcontrollers** (the *south bridge* for the LEDs, the ports' power and the voltages, the
*north bridge* for the radio) get their firmware from the agent: it carries the right image and
writes it by itself when a chip runs another one. `fiber firmware flash south` writes it again by
hand.

## The hardware

```
$ fiber doctor
ok    config.txt has the FIBER block
ok    /dev/ttyAMA3 (the north bridge's serial link)
ok    /dev/ttyAMA4 (the south bridge's serial link)
ok    /dev/spidev6.0 (the LCD)
ok    /dev/rtc0 (the clock)
ok    the DS2482 1-Wire master at 0x18 on I2C bus 10 has its driver
...
```

`fiber doctor` checks that the board's hardware is there as Linux should see it, and says what to do
where it is not: a line in `config.txt` that breaks the board, a missing device, a 1-Wire master
without its driver. It needs no agent and changes nothing.

## The platform

| Command | What it does |
|---|---|
| `fiber platform list` | Every component: on, off, or left alone, and what it requires |
| `fiber platform status` | The release, and the last result of each component |
| `sudo fiber platform enable COMPONENT...` | Turns components on in `/etc/fiber/platform.yaml`, with what they require |
| `sudo fiber platform disable COMPONENT...` | Turns components off; their data stays |
| `sudo fiber platform apply` | Brings the FIBER to what the file says: installs, sets up, starts, stops |
| `sudo fiber platform update [--to VERSION]` | Installs a newer release, and moves to it only when it worked |
| `sudo fiber platform rollback` | Goes back to the release before |
| `fiber version [--all]` | The version; with `--all`, also the TOWER revision the radio speaks |

```
$ fiber platform list
COMPONENT   STATE          REQUIRES         WHAT
base        on, for agent                   Basic system configuration
mosquitto   on, for agent                   Mosquitto
agent       on             base, mosquitto  FIBER agent
node-red    on             mosquitto        Node-RED
chirpstack  off            mosquitto        ChirpStack
```

An apply runs as a service and goes on when the SSH session drops; its log is
`/var/log/fiber/platform.log`. See [Components](/fiber/components/) for the file it reads.

## Exit statuses

| Status | Meaning |
|---|---|
| 0 | Done |
| 1 | Failed; the message says why and, where it can, what to do |
| 2 | The command was not understood |
| 3 | `fiber platform status` only: a component is not where the file wants it yet |
| 4 | The board's commands: the agent does not answer |
| 125 | The board's commands: the agent speaks another version of the MQTT interface |
| 10, 20 | `fiber platform apply` only: done but a restart is needed; partly done (it tries again by itself) |

A message about a mistake goes to the standard error and starts with `error:`.
