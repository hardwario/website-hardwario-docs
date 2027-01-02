---
slug: nodes
title: Nodes and pairing
title_meta: "Nodes and pairing (TOWER Playground)"
description: How to pair a TOWER node over a cable or over the air, change its settings, send it commands, renew its key and remove it.
---

# Nodes and pairing

A **node** is a Core Module with its modules and batteries. The **gateway** is the Radio Dongle in the computer. Pairing makes them agree on an encryption key, which no other node shares. The page **Nodes** lists the gateway and its nodes, 16 at most.

<img className="app-screenshot" src="/img/tower-playground/nodes.webp" alt="The page Nodes with the gateway and five nodes, their values and signal" width="1200" height="918" />

## Pair over the cable

This is the way for a board that is connected to the computer, for example right after you installed its firmware:

1. Open **Devices** and click **Pair** on the card of the Core Module.
2. Give the node a name and confirm.

The key goes to the node through the cable, so nothing about it is sent by radio. The node also gets the radio band of the gateway.

## Pair over the air

A node that has its firmware needs no cable to join:

1. Open **Nodes** and click **Pair a node**. The gateway accepts a new node for two minutes.
2. Hold the button on the Core Module for **5 seconds**, until its LED blinks fast. It does not matter when you let go.
3. The LED stays on for 2 seconds: the node is paired. Give it a name.

<img className="app-screenshot" src="/img/tower-playground/pairing.webp" alt="The three steps of pairing over the air: hold the button, the LED blinks fast, the LED stays on" width="1200" height="803" loading="lazy" />

:::caution

Pair over the air in a place you trust. While the gateway waits, it accepts any node that asks. See [**Security**](security.md).

:::

A node that is in the list already has to be removed before it can be paired again. On a thermostat with the LCD Module, choose **Pair** in the menu on its screen.

## Radio band

TOWER uses 868 MHz in Europe and 915 MHz in the United States and Canada. To change it, open **Nodes**, then **Gateway**, and choose **Change the radio band**. Do it before you pair the first node: the gateway no longer hears the nodes paired on the other band, and each of them has to be paired again over the cable.

## The page of a node

Click a node to open its page.

<img className="app-screenshot" src="/img/tower-playground/node.webp" alt="The page of a climate monitor with its values and the chart of temperature" width="1200" height="1049" loading="lazy" />

| Tab | What is there |
|---|---|
| **Overview** | The current values, the controls, a chart, and what happened at the node. |
| **Settings** | How often the node measures and reports, how large a change is worth a report, how its button behaves, whether its LED shows what happens. The node keeps them in its memory. |
| **Commands** | The command line of the node, over the radio. `help` lists the commands. |
| **About** | The address, the firmware, the signal, a new key and the removal of the node. |

## How a node is

| Color | State | Meaning |
|---|---|---|
| Green | **Reporting** | The node reports as it should. |
| Yellow | **Late** | It missed two of its regular reports. |
| Red | **Silent** | It missed four of them. Its batteries are flat, or it is out of reach. |
| Gray | **Not heard yet** | It has not been heard since the gateway started. The values shown are the last known ones. |

## Why a change takes a while

A node on batteries sleeps and listens only for a moment after each of its reports. A change you make waits for the next report, 15 minutes at the longest. Press the button on the node and it reports at once and takes the change.

The firmware **Relay and light control** listens all the time and takes a change immediately. That is why it needs a permanent power supply.

## Thermostat program

In the mode **Program**, the thermostat follows a weekly program in its memory. Set it on the tab **Commands**:

```text
thermostat program
thermostat point workdays 6:30 21
```

The first command prints the program. The second one sets 21 °C from 6:30 on workdays. A temperature that you set by hand holds until the next point of the program.

## Renew the key or remove a node

On the tab **About**:

- **Renew the key**: the node and the gateway agree on a new key over the air. The gateway also does this by itself every 30 days.
- **Remove**: the gateway forgets the node and its key. To use the node again, pair it again.
