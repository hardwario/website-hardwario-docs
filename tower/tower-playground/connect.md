---
slug: connect
title: Connect other programs
title_meta: "MQTT, Home Assistant and AI (TOWER Playground)"
description: How to use TOWER nodes in Home Assistant, over MQTT from your own programs, and with an AI assistant such as Claude through TOWER Playground.
---

# Connect other programs

TOWER Playground contains an MQTT broker. Every value, event and setting of your nodes has its own topic there, so any program that speaks MQTT can read and control them. The page **Connect** shows the addresses and topics ready to copy.

## MQTT

Programs on the same computer connect to `127.0.0.1`, port `1883`, without a login. To see everything that goes through the broker, run this in a terminal with the Mosquitto clients installed:

```sh
mosquitto_sub -h 127.0.0.1 -t 'tower/#' -v
```

A node is known by its address, such as `0x0000ab12`:

| Topic | Direction | Example of a message |
|---|---|---|
| `tower/nodes/0x0000ab12/state/humidity` | from the node | `{"value": 48.2, "ts": 1700000000}` |
| `tower/nodes/0x0000ab12/event/button` | from the node | `{"value": "click", "count": 42, ...}` |
| `tower/nodes/0x0000ab12/set/power-relay` | to the node | `true` |

Messages to the topics with `set` must not be retained. The [**MQTT API**](https://github.com/hardwario/tower/blob/main/docs/cli/mqtt-api.md) describes all topics and messages.

## From another computer

At first only programs on the same computer can connect. To open the broker to the network, go to **Settings → Who can connect to the broker** and choose **The network**. Then set:

- a **login** and a password, which every program will need;
- a **certificate**, so that the messages and the password are encrypted. Without one you have to allow the connection without encryption; do that only in a network you trust.

## Home Assistant

1. In Home Assistant, open **Settings → Devices & services** and add the integration **MQTT**.
2. Enter the address and the port shown on the page **Connect**, and the login if the broker has one.

Home Assistant finds all nodes by itself, with their values and controls, and also those you pair later. When it runs on another computer, open the broker to the network first.

## AI assistants

An AI assistant that supports the Model Context Protocol (MCP), such as Claude Code, can look at your network and work with it. Both options are on the page **Connect** and are off at first:

| Option | What it allows |
|---|---|
| **Let assistants on this computer connect** | Reading the nodes, their values, their history and the messages. |
| **Let them change things** | Also switching relays, making rules, changing settings, pairing and removing nodes and installing firmware. |

The page then shows the command for Claude Code, and the address and the token for other assistants. The server takes requests from the same computer only. The token is a password: do not share it, and replace it with **Make a new one** if it got out.

Then ask, for example: "Which node will need attention soon?" or "When I hold the button in the kitchen, switch the relay."

## A gateway on another computer

The gateway does not have to run in the app. On a computer that is always on, such as a Raspberry Pi, run `tower gateway` from the [**`tower` command line program**](https://github.com/hardwario/tower/blob/main/docs/cli/cli.md). In the app, choose **Settings → Where it runs → Elsewhere** and enter the address. The Dashboard, the history, the rules and the flows then work with that gateway.
