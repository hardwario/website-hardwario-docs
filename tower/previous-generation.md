---
slug: previous-generation
title: Previous generation of TOWER
sidebar_label: Previous generation
description: "TOWER with the C SDK and HARDWARIO Playground: how to recognize it, how to move on, what to download, its MQTT topics and how to build its firmware."
---

# Previous generation of TOWER

TOWER has new firmware and a new app, [**TOWER Playground**](tower-playground/index.md). The modules are the same. This page is about what came before: firmware in the C language (the `twr-sdk`) and the app HARDWARIO Playground.

The previous generation is closed. Nothing new is added to it, and its many repositories are now one, [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy). If you start with TOWER now, you don't need this page: go to the [**quick start**](tower-playground/quick-start.md).

## Which generation do I have?

| | Previous | Present |
|---|---|---|
| App | HARDWARIO Playground | TOWER Playground |
| Firmware | Names such as `twr-radio-push-button`, older ones `bcf-radio-push-button` | Names such as **Push button** |
| MQTT topics | `node/push-button:0/…` | `tower/nodes/0x0000ab12/…` |
| Command line | `bcf`, `bcg`, `bch` | `tower` |
| Own firmware | C, `twr-sdk` | Rust, [`hardwario/tower`](https://github.com/hardwario/tower) |

The two generations do not understand each other over the radio. All boards of a network have to be of one generation.

## Moving to the present generation

The guide [**Moving from HARDWARIO Playground**](tower-playground/migration.md) leads you through it: which new firmware replaces which old one, how to pair the nodes, and what changes in your flows.

Stay with the previous generation if you need something that has no new firmware yet, such as the [**LoRa Module**](hardware-modules/about-lora-module.md), the [**GPS Module**](hardware-modules/about-gps-module.md) or the [**Encoder Module**](hardware-modules/about-encoder-module.md).

## Downloads

You can read everything online at [**hardwario/tower-legacy**](https://github.com/hardwario/tower-legacy):

- [`applications`](https://github.com/hardwario/tower-legacy/tree/main/applications): the source code of the applications
- [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries): the released firmware, ready to install
- [`sdk`](https://github.com/hardwario/tower-legacy/tree/main/sdk) and [`tools`](https://github.com/hardwario/tower-legacy/tree/main/tools): the SDK, HARDWARIO Playground and the command-line tools
- [`hardware`](https://github.com/hardwario/tower-legacy/tree/main/hardware): schematics of the modules and enclosures for a 3D printer
- [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation): the former documentation, with the SDK guide and all how-to pages

The [**release**](https://github.com/hardwario/tower-legacy/releases/latest) has the files to download:

| File | What is in it |
|---|---|
| `tower-legacy.zip` (350 MB) | All of the above in one file, each former repository with its whole history. |
| `hio-playground-v1.6.0-…` | HARDWARIO Playground 1.6.0 for Windows, macOS and Linux. |

:::caution

Use HARDWARIO Playground **1.6.0**. Versions 1.7.0 and 2.0.0 have a critical security vulnerability: while the app is running, anyone on your network can read and change the files of your computer. Read the [**security notice**](https://www.hardwario.com/security/#HWIO-SA-2027-01).

:::

## Keeping an existing network running

A network that works keeps working: the nodes, the Radio Dongle and the app need nothing from the internet. Only the download of firmware in the app and in `bcf` no longer works, so install firmware from a file.

### Installing firmware {#installing-firmware}

1. Download the firmware from the folder [`binaries`](https://github.com/hardwario/tower-legacy/tree/main/binaries), for example from `binaries/twr-radio-push-button/v1.6.0`. A file with `us915` in its name is for America (915 MHz), one without it for Europe (868 MHz).
2. Connect the board with a USB cable. If it is the Radio Dongle, click **Disconnect** on the **Devices** tab first.
3. In HARDWARIO Playground, open the **Firmware** tab, click the three dots on the right, choose the `.bin` file and install it.

On the command line, `bcf` does the same. [`uv`](https://docs.astral.sh/uv/) installs it:

```bash
uv tool install bcf
bcf devices
bcf flash --device /dev/ttyUSB0 firmware.bin
```

A Core Module R1.x needs `dfu-util`, the [**DFU mode**](hardware-modules/about-core-module.md#core-module-r1x) and the option `--dfu`:

```bash
bcf flash --dfu firmware.bin
```

### Pairing a node {#pairing-a-node}

1. Disconnect the node from its power: remove the batteries, the USB cable or the power adapter.
2. In HARDWARIO Playground, open the **Devices** tab, connect the Radio Dongle and click **Start pairing**.
3. Connect the power of the node. It appears in the list.
4. Repeat it with the other nodes, then end the pairing with the same button.

### Without the app, on a server {#on-a-server}

Three programs do the work of HARDWARIO Playground on a Raspberry Pi or another computer without a screen: the MQTT broker Mosquitto, the gateway service `bcg` and the tool `bch`.

```bash
sudo apt install mosquitto mosquitto-clients
uv tool install --python 3.11 bcg
uv tool install bch
bcg --device /dev/ttyUSB0
```

`bcg` 1.17.0 needs Python 3.11 or older. In another terminal, pair the nodes and watch the messages:

```bash
bch pairing --start
bch pairing --stop
bch node list
bch sub
```

`bcg -c config.yaml` reads its settings from a file:

```yaml
device: /dev/ttyUSB0
name: usb-dongle
mqtt:
  host: 127.0.0.1
  port: 1883
  username: user
  password: secret
```

## MQTT topics

- `{id}` is the alias of the node, such as `push-button:0`, or its ID of 12 hexadecimal digits.
- `{name}` is the name of the gateway, `usb-dongle` for the Radio Dongle.
- Every payload is JSON: a text is in quotes (`"#250000"`), an empty payload means `null`.

### What nodes report {#node-topics}

| Value | Topic |
|---|---|
| Firmware and its version | `node/{id}/info` |
| Voltage, Battery Module | `node/{id}/battery/standard/voltage` |
| Voltage, Mini Battery Module | `node/{id}/battery/mini/voltage` |
| Temperature, Core Module (°C) | `node/{id}/thermometer/0:1/temperature` |
| Temperature, Climate Module or tag (°C) | `node/{id}/thermometer/0:0/temperature` |
| Relative humidity (%) | `node/{id}/hygrometer/0:4/relative-humidity` |
| Illuminance (lx) | `node/{id}/lux-meter/0:0/illuminance` |
| Air pressure (Pa), altitude (m) | `node/{id}/barometer/0:0/pressure`, `…/altitude` |
| CO₂ (ppm) | `node/{id}/co2-meter/-/concentration` |
| Button: clicks, holds, length of a hold | `node/{id}/push-button/-/event-count`, `…/hold-count`, `…/hold-duration` |
| Buttons of the LCD Module | `node/{id}/push-button/lcd:left/event-count`, `…/lcd:right/event-count` |
| Motion | `node/{id}/pir/-/event-count` |

In `0:4`, the first number is the I²C bus and the second one stands for the revision of the sensor and its address.

### What you can set {#set-topics}

| What | Topic | Example |
|---|---|---|
| Relay, Power Module | `node/{id}/relay/-/state/set`, `…/get` | `true` |
| Relay, Relay Module | `node/{id}/relay/0:0/state/set`, `…/get` | `false` |
| Pulse, Relay Module (ms) | `node/{id}/relay/0:0/pulse/set` | `{"duration": 200, "direction": true}` |
| LED, Core Module | `node/{id}/led/-/state/set` | `true` |
| LED strip: brightness (%) | `node/{id}/led-strip/-/brightness/set` | `50` |
| LED strip: color, with white in brackets | `node/{id}/led-strip/-/color/set` | `"#250000"`, `"#250000(80)"` |
| LED strip: parts | `node/{id}/led-strip/-/compound/set` | `[20, "#ff0000", 20, "#00ff00"]` |
| LED strip: effect | `node/{id}/led-strip/-/effect/set` | `{"type": "rainbow", "wait": 50}` |
| LED strip: thermometer | `node/{id}/led-strip/-/thermometer/set` | `{"temperature": 22.5, "min": -20, "max": 50}` |
| LCD Module: text | `node/{id}/lcd/-/text/set` | `{"x": 5, "y": 10, "text": "HARDWARIO"}` |
| LCD Module: clear | `node/{id}/lcd/-/screen/clear` | |

The effects are `test`, `rainbow`, `rainbow-cycle`, `theater-chase-rainbow`, and with a `color` also `color-wipe`, `theater-chase`, `stroboscope`, `icicle` and `pulse-color`.

### The gateway {#gateway-topics}

| What | Topic and payload | Answer |
|---|---|---|
| About the gateway | `gateway/all/info/get` | `gateway/{name}/info` |
| Start pairing | `gateway/{name}/pairing-mode/start` | `gateway/{name}/attach` with the ID of every new node |
| Stop pairing | `gateway/{name}/pairing-mode/stop` | `gateway/{name}/pairing-mode` |
| List of nodes | `gateway/{name}/nodes/get` | `gateway/{name}/nodes` |
| Add a node | `gateway/{name}/nodes/add` `"{id}"` | `gateway/{name}/attach` |
| Remove a node | `gateway/{name}/nodes/remove` `"{id}"` | `gateway/{name}/detach` |
| Remove all nodes | `gateway/{name}/nodes/purge` | `gateway/{name}/nodes` |
| Rename a node | `gateway/{name}/alias/set` `{"id": "{id}", "alias": "kitchen"}` | `gateway/{name}/alias/set/ok` |

## Building the firmware

You need Git, CMake, Ninja and the GNU Arm Embedded Toolchain (`arm-none-eabi-gcc`).

```bash
git clone https://github.com/hardwario/tower-legacy.git
cd tower-legacy/applications/twr-radio-push-button
cmake -B obj/debug -G Ninja -DTYPE=debug -DCMAKE_TOOLCHAIN_FILE=sdk/toolchain/toolchain.cmake
ninja -C obj/debug
```

In each application, `sdk` is a link to the folder `sdk/twr-sdk`. On Windows, replace it by a copy of that folder.

The firmware is in `out/debug/firmware.bin`. An empty project to start from is `twr-skeleton`. The SDK guide and the how-to pages are in the folder [`documentation`](https://github.com/hardwario/tower-legacy/tree/main/documentation).
