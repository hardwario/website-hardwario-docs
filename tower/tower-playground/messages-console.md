---
slug: messages-console
title: Messages and console
title_meta: "Messages and console (TOWER Playground)"
description: How to watch and send MQTT messages in TOWER Playground, and how to use the console of a board on USB to find out what it does.
---

# Messages and console

Two pages show what goes on inside the network. **Messages** shows the MQTT traffic, **Console** what one board on the USB cable says.

## Messages

Every value, event and setting travels as an MQTT message with a **topic**. The page shows the messages as they come.

<img className="app-screenshot" src="/img/tower-playground/messages.webp" alt="The page Messages with MQTT messages of several nodes and a filter" width="1200" height="721" />

- **Filter** takes words, the name of a node or an MQTT filter such as `nodes/+/state/#`.
- **Pin** keeps a topic with its last message at the top.
- **New message** publishes a message. A value sent to a topic with `set`, such as `tower/nodes/0x0000ab14/set/power-relay`, changes it at the node.
- **Radio noise** adds what the gateway measures on its channel. It is hidden at first, because it comes twice a second.
- **Export** saves the messages shown to a file.

## Console

The console works with a board connected by USB. The upper part shows the log of the board, the lower part is its command line. Use it when a board does not do what it should, or when you write your own firmware.

<img className="app-screenshot" src="/img/tower-playground/console.webp" alt="The console of a push button with its log and the answer to a command" width="1200" height="1016" loading="lazy" />

- `help` lists the commands. <kbd>Tab</kbd> completes a command and the up arrow returns the previous one.
- **Restart** restarts the board and shows its log from the first line.
- The gateway keeps working while its console is open.

Useful commands of a node:

| Command | What it says |
|---|---|
| `node status` | The address of the node, its gateway and whether the gateway answers. |
| `system status` | The firmware and its version. |
| `system settings print` | The settings and their values. |

A node out of reach of the cable has the same command line on its page, on the tab [**Commands**](nodes.md#the-page-of-a-node).
