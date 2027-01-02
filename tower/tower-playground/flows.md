---
slug: flows
title: Flows (Node-RED)
title_meta: "Flows with Node-RED (TOWER Playground)"
description: Node-RED comes with TOWER Playground. How to turn it on, read values from TOWER nodes, send them commands and draw your own dashboard.
---

# Flows (Node-RED)

[**Node-RED**](https://nodered.org) is an editor in which you connect blocks into flows: what a node reports comes in on the left, and something happens on the right. It is part of TOWER Playground, with nothing to install and nothing to set up.

Node-RED calls its blocks *nodes* too. On this page, a **node** is a TOWER board and a **block** is what you connect in the editor.

## Turn it on

1. Open **Flows** and click **Turn on Flows**. The first time takes up to a minute and about 250 MB of disk space.
2. The editor opens with the flow *First steps*. Press the button on a node: the event appears in the **Debug** panel on the right. **Dashboard**, above the editor, shows the last temperature.
3. Change something and click **Deploy**. Only what is deployed runs.

Your flows then run whenever the app is open, whichever page you are on. **Open in browser** opens the same editor in a larger window.

On macOS, Flows need version 13.5 or newer.

## Read values and send commands

Two blocks do everything, **mqtt in** and **mqtt out**. Choose the server **TOWER Playground** in them; it is set up already.

| To | Block | Topic | Message |
|---|---|---|---|
| Read what the nodes measure | **mqtt in** | `tower/nodes/+/state/#` | `{"value": 21.5, "ts": 1700000000}` |
| React to a button or motion | **mqtt in** | `tower/nodes/+/event/+` | `{"value": "click", "count": 42, ...}` |
| Switch or set something | **mqtt out** | `tower/nodes/0x0000cd34/set/power-relay` | `true` |

- `+` stands for any node. **Connect → Topics of a node** in the app copies the exact topics of each node.
- The measured number is in `msg.payload.value`. A **change** block that sets `msg.payload` to `msg.payload.value` gives the number alone.
- Leave **Retain** empty in an **mqtt out** block that sets something. The gateway refuses such a request.

## Examples

Open the menu of the editor and choose **Import → Examples → tower-playground**:

| Example | What it does |
|---|---|
| *Temperature chart* | Draws the temperature of every node as a line in one chart. |
| *Button switches a relay* | The button of any node switches all relays. A switch on the dashboard does the same. |
| *Motion calls a web address* | Motion calls an address on the web. Another program on this computer can also start the flow through an address of its own. |

Click **Deploy** after the import.

## Your own dashboard

A flow can draw its own page with charts, gauges, buttons and switches. Use the blocks of **Dashboard 2.0**, which are in the editor already, and open the page with **Dashboard** at the top.

## More blocks

**Manage palette → Install** in the menu of the editor adds blocks made by others. An added block is a program that runs on your computer with your rights, so install only what you know.

## When a flow does not work

- The log at the top of the page shows what Node-RED and the blocks say.
- **Restart Node-RED** starts it again. What you have not deployed stays in the editor.
- If a flow ends Node-RED twice, the app shows the flows without running them. Repair the faulty one and click **Deploy**.

To bring flows from the previous app, see [**Moving from HARDWARIO Playground**](migration.md#3-move-your-flows).
