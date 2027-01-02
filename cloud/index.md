---
slug: /
title: HARDWARIO Cloud
description: "HARDWARIO Cloud is a device management platform for CHESTER and other HARDWARIO IoT devices."
---

# HARDWARIO Cloud

[**HARDWARIO Cloud**](https://hardwario.cloud/) is a device management platform for CHESTER and other HARDWARIO IoT devices. It provides a web interface and REST API for managing devices, receiving messages, configuring devices remotely, and pushing firmware updates over the air.

## Key features

| Feature | Description |
|---|---|
| **Spaces** | Isolated workspaces. Each with its own devices, users, tags and connectors |
| **Devices** | Add and manage IoT devices, view real-time status and firmware info |
| **Messages** | Browse uplink/downlink messages with JSON viewer and basic dashboard |
| **Tags** | Label groups of devices and connect them to connectors |
| **Connectors** | Forward messages to your HTTP endpoint, MQTT broker or NATS server, with a JavaScript transformation |
| **Downlink** | Send config, data or shell commands to devices remotely |
| **Firmware** | Push firmware updates over the air (FOTA) |
| **API** | Full REST API access with API keys |

## How it works

```mermaid
flowchart LR
  CHESTER([CHESTER device]) -->|LTE / LoRaWAN| Cloud[(HARDWARIO Cloud)]
  Cloud -->|Connector| System[Your system]
  Cloud --> Web[Web interface]
  Cloud --> API[REST API]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
```

All devices belong to a **Space**. A space is the top-level container for everything: devices, users, tags, connectors and variables. You can have multiple spaces (e.g. one per customer or project).

See [**Spaces**](spaces.md) for more details.

## Automatic codecs

In HARDWARIO Cloud, device codecs (encoders and decoders) are bundled directly in the firmware and uploaded automatically when the device first connects. There is no need to configure codecs manually.

## Reliable delivery

HARDWARIO Cloud together with the **LTE v2** subsystem in CHESTER adds:
- Automatic packet fragmentation (supports payloads of many kilobytes)
- Receive acknowledgment with automatic retransmission
- Message authentication with a 64-bit code based on SHA-256

The wire protocol is described in [**Device Protocol (FLAP)**](device-protocol/index.md).

:::info

For information on how to use or upgrade CHESTER firmware to LTE v2, see [How To: LTE v2](/chester/firmware-sdk/how-to-lte-v2).

:::

## Naming conventions

Names for spaces, devices, tags and connectors follow the same rules:

- Only lowercase letters (`a–z`), digits (`0–9`), and hyphens (`-`)
- At least 3 characters long
- Cannot start with a digit
- Cannot start or end with a hyphen

Regex: `/^[a-z][a-z0-9-]+[a-z0-9]$/`
