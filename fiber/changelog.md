---
slug: changelog
title: FIBER changelog
toc_min_heading_level: 2
toc_max_heading_level: 3
description: "Releases of FIBER Setup and the FIBER platform: what each one brought, with links to their release pages on GitHub."
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# FIBER changelog

FIBER's software comes in two parts, each with its own releases on GitHub:
[**FIBER Setup**](https://github.com/hardwario/fiber-setup/releases), the app that writes a FIBER, and
the [**FIBER platform**](https://github.com/hardwario/fiber-platform/releases), the software that runs on
it. Each FIBER Setup writes the release of the FIBER platform it was tested with; a FIBER already set up
updates its platform with `sudo fiber platform update`.

<Tabs groupId="changelog-category">
<TabItem value="setup" label="FIBER Setup" default>

### 1.4.1 (2026-12-15)

- Writes the FIBER platform 1.2.1, still on Raspberry Pi OS Lite of 2026-12-05.

### 1.4.0 (2026-12-14)

- **MQTT over TLS as a choice:** under Mosquitto in the settings, *Also from the network over TLS*
  opens port 8883 with the same login as port 1884 and a certificate the FIBER makes and renews by
  itself. The last step shows the `mqtts://` link by name; on the command line it is `--mqtt-tls`.
  See [MQTT over TLS](/fiber/mqtt-tls/).
- Writes the FIBER platform 1.2.0, still on Raspberry Pi OS Lite of 2026-12-05.

### 1.3.3 (2026-12-13)

- Writes the FIBER platform 1.1.3, on Raspberry Pi OS Lite of 2026-12-05.
- Each FIBER with its own settings: when the settings change between two writes, the last steps show
  each FIBER with the settings it was written with.
- Every service on the last step by address and by name, with the user name it asks for.
- Cancel during a write or a download says *Stopped* instead of an error.
- Writes with usbboot's release 20261202-080006; libraries updated, among them Tauri 2.13.

### 1.3.2 (2026-12-06)

- Writes the FIBER platform 1.1.0: ChirpStack also takes LoRaWAN gateways from your network, on UDP
  port 1700. The last step shows that address with the others.
- The links on the last step open in your browser.

### 1.3.1 (2026-12-06)

- **The FIBER platform on the first start:** writes the FIBER platform 1.0.2 in its ready-made image.
  You tick its components in the settings, and the FIBER turns them on by itself at its first start,
  without the internet.
- Follows the first start step by step, then hands you the command to log in and a link to each
  component.
- The login password has at least 8 characters, pre-filled with `hardwario`.
- `fiber-setup-cli`, the command line, is released next to the app.
- The root partition already fills the FIBER's memory as it is written, so a FIBER reset early in its
  first start still starts.

{/* separator */}
</TabItem>

<TabItem value="platform" label="FIBER platform">

### 1.2.1 (2026-12-15)

- A [RAK5146 card](/fiber/lorawan/#a-rak5146-card-in-the-fiber) that is in the slot already is taken
  when ChirpStack is turned on, and the MQTT forwarder starts only once the concentrator daemon
  answers, also when the FIBER starts, instead of failing.

### 1.2.0 (2026-12-13)

- **MQTT over TLS as a setting,** `mqtt.tls`: port 8883 over TLS with the login, a certificate the
  FIBER makes for its name and renews by itself, and works beside port 1884 or alone. See
  [MQTT over TLS](/fiber/mqtt-tls/).

### 1.1.3 (2026-12-12)

- The battery's voltage reads right while the FIBER runs on its battery, and the PoE input shows about
  12.1 V.

### 1.1.2 (2026-12-07)

- Security update of a library of the `fiber` program (`serde_json` 1.0.157).

### 1.1.1 (2026-12-06)

- The ready-made image on Raspberry Pi OS Lite of 2026-12-05, with the security fixes since 2026-10-06.

### 1.1.0 (2026-12-06)

- ChirpStack takes LoRaWAN gateways from your network: the ChirpStack Gateway Bridge on UDP port 1700,
  for the Semtech UDP packet forwarder.

### 1.0.2 (2026-12-06)

- Wi-Fi power saving is turned off, so that the FIBER stays reachable over Wi-Fi.
- Security update of a cryptography library in the agent and the radio's firmware.

### 1.0.1 (2026-11-23)

- The ready-made image makes its SSH host keys and grows its root file system at the first start.

### 1.0.0 (2026-11-22)

- The first release: the components (basic system configuration, Mosquitto, the FIBER agent, Node-RED,
  ChirpStack), the `fiber` command, the agent with the thermometers, the front panel and the radio for
  TOWER nodes, the firmware of both microcontrollers, and a ready-made image for FIBER Setup.

{/* separator */}
</TabItem>

<TabItem value="hw" label="Hardware">

:::info

No hardware revisions have been logged yet.

:::

{/* separator */}
</TabItem>
</Tabs>
