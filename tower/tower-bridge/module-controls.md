---
slug: module-controls
title: Module controls
title_meta: "Module controls (TOWER Bridge)"
description: How to switch the Relay Module, read CO₂ and VOC, follow the GPS position and write the NFC Tag in TOWER Bridge.
---

# Module controls

When a module that does more than measure is connected, the dashboard shows a card for it. Which modules work through the Bridge Module is listed in [**Supported modules and tags**](supported-modules.md).

## Relay Module

<img className="app-screenshot" src="/img/tower-bridge/relay.webp" alt="The Relay card with the state TRUE, the buttons Activate TRUE and Activate FALSE, the pulse buttons and the pulse duration" width="940" height="140" />

The relay is latching (it keeps its position without power). Its state is **TRUE**, with the green LED on the module lit, or **FALSE**, with the red LED lit. After a power cut the app cannot know the position, so the state is **Unknown** until you switch the relay once.

- **Activate TRUE** and **Activate FALSE** switch the relay.
- **Pulse TRUE** and **Pulse FALSE** switch it to that state for the **Pulse duration** and then back. The duration is 0.5 s–1 h, 2 s by default. The button fills while the pulse runs. Click it again to end the pulse early.

## CO<sub>2</sub>, eCO<sub>2</sub> and VOC

The CO<sub>2</sub> and VOC panels appear when a CO2 Module, a VOC-LP Tag or a VOC Tag is connected.

- **CO<sub>2</sub>** in ppm, from the CO2 Module. The first value comes about a minute after the start, while the module charges its capacitor. The sensor corrects its own baseline every 8 days, so let fresh air into the room now and then.
- **VOC** (total volatile organic compounds) in ppb. The VOC-LP Tag measures every 30 s and gives the first values after about five minutes of warm-up. The VOC Tag measures every second and gives the first value after about 15 s.
- **eCO<sub>2</sub>** in ppm, from the VOC Tag only. It is an estimate of CO<sub>2</sub> from the VOCs, not a measurement of CO<sub>2</sub>.

## GPS Module

<img className="app-screenshot" src="/img/tower-bridge/gps.webp" alt="The GPS card with the position fix, the number of satellites, the coordinates, the accuracy, the altitude and an offline map with the position" width="940" height="310" loading="lazy" />

The **GPS** card shows whether the receiver has a position fix and how many satellites it uses. With a fix it also shows the position, its accuracy, the altitude above sea level and the time from the satellites.

The map next to it works without the internet and shows the position as a red dot. For streets, **Show on map** opens the position on OpenStreetMap.

The first fix can take several minutes and needs a view of the sky. The green LED on the module lights up with a fix.

## NFC Tag

The NFC Tag holds a web address. A phone that touches the tag opens it, for example a page about the room or the device. The **NFC** card shows the address on the tag. Type a new one and press **Write**. Without `https://` at the start, the app adds it. Addresses up to 240 characters fit.

- An empty tag is formatted by the first write.
- **Write dashboard link** writes the link to the [**dashboard for phones**](api.md) on the tag. Phones on the same network then open the live values from the tag. The menu next to it chooses **All channels** or one I²C channel. The button works only when **Enable API server** and **Allow network access** are on in **Settings → API & MCP**.

Anyone who touches the tag can read the values while on the same network.
