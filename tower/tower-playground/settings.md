---
slug: settings
title: Settings
title_meta: "Settings (TOWER Playground)"
description: The settings of TOWER Playground, with the language, the gateway, access to the MQTT broker, notifications, the history and the keyboard shortcuts.
---

# Settings

Most changes apply at once. Those of the gateway and the broker wait for **Save**: the gateway then starts again, which takes a few seconds.

| Setting | What it does |
|---|---|
| **Appearance**, **Language** | Light or dark; English, Czech, Slovak, German or Polish. At first both follow the system. |
| **Open at login** | Starts the app together with the computer. The gateway, the rules, the flows and the history work only while the app is open. |
| **Where it runs** | The gateway is the Radio Dongle in this computer, or it runs elsewhere (`tower gateway`) and the app connects to it. |
| **Who can connect to the broker** | Programs on this computer only, or the whole network with a login. See [**Connect other programs**](connect.md#from-another-computer). |
| **Port**, **Topics begin with** | Under **More**: the port of the MQTT broker, `1883` at first, and the first part of every topic, `tower` at first. |
| **Notifications** | What the app tells you about: a node that went silent, a gateway that stopped, a node that joined. Notifications from your rules always come. |
| **Keep the history for** | How long the values and events stay on the computer, 90 days at first. |
| **Messages kept** | How many MQTT messages the page Messages remembers. |
| **Flows**, **AI assistants** | Shows what else runs with the app and turns it on or off. |
| **Look for a newer version** | Asks GitHub once a day for a new release. Nothing is installed by itself. |

## Keyboard shortcuts

| Keys | What they do |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>1</kbd> to <kbd>9</kbd> (<kbd>⌘</kbd> on macOS) | Open the pages in the order of the menu |
| <kbd>Ctrl</kbd> + <kbd>,</kbd> (<kbd>⌘</kbd> on macOS) | Opens the settings |
| <kbd>F1</kbd> | Opens the manual at the page you are on |

In the editor of Flows, the keys belong to the editor.
