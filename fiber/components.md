---
slug: components
title: Components
description: "The components of the FIBER platform: the board's configuration, the FIBER agent, Mosquitto, Node-RED and ChirpStack, and how to turn each on or off."
title_meta: "Components (FIBER)"
---

# Components

The **FIBER platform** is the software that turns a Raspberry Pi OS into a FIBER. It is a set of
components: you tick them in FIBER Setup, and turn them on or off later with the `fiber` command. A
component that is on brings up what it requires.

| Component | What it is | Requires | Download, on disk |
|---|---|---|---|
| `base` | Basic system configuration: the board's boot lines, the 1-Wire master, the clock, the groups | | |
| `mosquitto` | Mosquitto, the MQTT broker | | 1 MB, 2 MB |
| `agent` | The FIBER agent: the board on MQTT, the front panel, the radio | `base`, `mosquitto` | |
| `node-red` | Node-RED, its dashboard, and a flow to start from | `mosquitto` | 115 MB, 490 MB |
| `chirpstack` | ChirpStack, a LoRaWAN network server, with the gateway for a RAK5146 card | `mosquitto` | 22 MB, 82 MB |

Every component is in the system FIBER Setup writes, so turning one on needs no download. The sizes
matter only on a Raspberry Pi OS where the platform was installed by hand.

## The board

**`base`** sets up what the board needs, and nothing else. After it alone the FIBER is usable with
plain Linux knowledge:

- the real-time clock as `/dev/rtc0`;
- the DS18B20 probes in the kernel's 1-Wire tree, one bus master for each port
  (`/sys/bus/w1/devices/w1_bus_master1` to `8`);
- the two microcontrollers' serial ports (`/dev/ttyAMA3` and `4`) and the display's SPI device
  (`/dev/spidev6.0`);
- Wi-Fi power saving turned off, so that the FIBER stays reachable over Wi-Fi.

It writes its lines into `/boot/firmware/config.txt` between `# BEGIN FIBER PLATFORM` and
`# END FIBER PLATFORM`.

**`agent`** is the FIBER agent, a service that owns the board: it powers the 1-Wire ports and reads
the probes, drives the port LEDs, the display, the buttons and the buzzer, writes the firmware of the
board's two microcontrollers when they need it, and runs the radio for TOWER nodes. It shows all of
it on MQTT ([MQTT API](/fiber/mqtt/)), on the front panel ([Front panel](/fiber/front-panel/)) and in
the `fiber` command ([The `fiber` command](/fiber/fiber-command/)). It needs no settings of its own.

## Mosquitto

The MQTT broker everything else talks through, Debian's Mosquitto.

- **On the FIBER itself:** port 1883, without a login, for the agent, Node-RED, ChirpStack and your
  programs.
- **From the network:** off by default. With *Also from the network* ticked in FIBER Setup (the
  setting `mqtt.lan`), port 1884 listens on every interface and asks for the login.
- **Encrypted, from the network:** off by default. With *Also from the network over TLS* ticked
  (the setting `mqtt.tls`), port 8883 listens on every interface, over TLS with a certificate the
  FIBER makes and renews, and asks for the same login; see [MQTT over TLS](/fiber/mqtt-tls/).

To change the password of ports 1884 and 8883 later:
`sudo mosquitto_passwd /etc/mosquitto/fiber-passwd <user>`, then `sudo systemctl restart mosquitto`.

## Node-RED

Node-RED with the FlowFuse dashboard, at `http://fiber-a1b2c3d4.local:1880`.

- **The login** is the one from FIBER Setup, for the editor, the dashboard and every *http in* node.
  It is set before Node-RED first starts and never again by the platform, so a password you change
  stays changed.
- **A flow to start from** is there on the first start: a broker node for the FIBER's Mosquitto,
  everything under `fiber/#` in the debug panel, and the thermometers in a table on the dashboard
  (`/dashboard/thermometers`). See [Thermometers](/fiber/thermometers/).
- **The user `nodered`** may use the serial ports, GPIO, I2C and SPI.

## ChirpStack

A LoRaWAN network server for gateways on your network, and the gateway itself for a **RAK5146 USB**
concentrator card in the mini-PCIe slot. The web interface is at `http://fiber-a1b2c3d4.local:8080`.

- **Its user is `admin`,** with the password from FIBER Setup. ChirpStack never starts with
  admin/admin.
- **Gateways on the network** reach it on UDP port 1700, through the ChirpStack Gateway Bridge.
- **The region** is EU868.
- **Device events** go to the FIBER's Mosquitto, as JSON.

See [LoRaWAN with ChirpStack](/fiber/lorawan/) for gateways and devices.

:::note

The mini-PCIe slot takes its power from the backup battery's rail: a card in it (the RAK5146, or an
LTE modem) has no power without the battery cell fitted. The platform does not set up an LTE
modem's mobile connection: do that as on any Raspberry Pi OS.

:::

## HARDWARIO Manager over Bluetooth

Coming in a release of the FIBER platform: HARDWARIO Manager on your phone finds a FIBER over
Bluetooth Low Energy, shows how far its setup is, and puts it on your Wi-Fi. It is the *Wi-Fi later
from my phone* choice in FIBER Setup. Everything else stays on MQTT and SSH.

## Turn components on and off

The choice is one file, `/etc/fiber/platform.yaml`:

```yaml
schema: 1
components:          # true: on, false: off (its data kept), absent: left alone
  base: true
  mosquitto: true
  agent: true
  node-red: true
settings:
  mqtt: { lan: false, tls: false }
  lorawan: { region: eu868 }
  hardware: { minipcie: none }       # none, lte or rak5146
```

Change it with the `fiber` command, or by hand, then apply it:

```sh
fiber platform list                  # every component: on, off, or left alone
sudo fiber platform enable chirpstack
sudo fiber platform apply            # installs, sets up and starts what is on
fiber platform status                # the last result of each component
```

- **`disable`** stops a component and turns it off; its settings and data stay. A component that
  another one needs is refused, with the other's name.
- **The settings** (`mqtt.lan`, `hardware.minipcie`) are changed in the file by hand. Values are
  `true` and `false`, not `yes` or `on`; an unknown key is named with its line.
- **`apply`** runs as a service, so it goes on when the SSH session drops; the display shows its
  progress. It ends with *restart needed* when the board's boot lines changed, and it can be run
  again at any time: a second run changes nothing.
- **Updates:** `sudo fiber platform update` installs the newest release beside the one you have and
  moves to it only when it worked; `sudo fiber platform rollback` goes back to the one before.
