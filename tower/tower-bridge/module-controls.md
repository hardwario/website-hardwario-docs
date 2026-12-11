---
slug: module-controls
title: Module controls
title_meta: "Module controls (TOWER Bridge)"
description: How to switch the Relay Module, read CO₂ and VOC, follow the GPS position, write the NFC Tag and use the LCD Module and Sensor Module in TOWER Bridge.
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

## LCD Module

TOWER Bridge uses the RGB LED, the two buttons and the light sensor of the LCD Module. The display cannot be used through the Bridge Module.

<img className="app-screenshot" src="/img/tower-bridge/lcd.webp" alt="The LED card with eight buttons for the colors and Off, and the Blink switch" width="940" height="140" loading="lazy" />

**The LED:** click a color on the **LED** card to light the LED, or **Off** to switch it off. **Blink** makes it blink once a second. While an alert is active, the LED blinks red instead and the card says so. The color you chose comes back when the last alert ends. To stop this, switch off **Signal alerts with the LED** in **Settings → LCD Module**. The LED goes off when the app quits.

**The buttons:** each button can do one thing on a short press and another when held for a second or longer. Choose the actions in **Settings → LCD Module**, in the menus **Left button, short press** and the three below it:

- **Relay: TRUE**, **Relay: FALSE**, **Relay: pulse TRUE** or **Relay: pulse FALSE** switch the Relay Module. They work even when relay control over MQTT and the API is off.
- **Silence the LED alert signal** stops the red blinking until the alert ends or a new one starts.
- **Mark in the charts** draws a thin vertical line at that moment in every chart of the dashboard.

Every press is also published over [**MQTT**](mqtt.md). A tap shorter than 0.1 s can be missed.

**The light sensor** measures illuminance, but only roughly. Next to a Climate Module or a Lux Meter Tag it is a further sensor of the channel. Alone, it gives the illuminance of the channel.

## Sensor Module

The **Inputs and outputs** card appears when a Sensor Module is connected.

<img className="app-screenshot" src="/img/tower-bridge/io.webp" alt="The Inputs and outputs card with the VDD switch, the pull-up choices for terminals A and B and the Input C switch showing High" width="940" height="228" loading="lazy" />

- **VDD** switches the supply on terminal VDD on and off.
- **A** and **B** set the pull-up resistor of each terminal: **Off**, 4.7 kΩ or 56 Ω.
- **Input C** reads pin P7 of the module header, the only input that the Bridge Module connects. The card then shows **High** or **Low**.

Switch **Input C** on only when something drives the pin, such as a sensor with a pull-up. Unconnected, it changes at random. On Linux, the kernel driver `hid_ft260` cannot read input C. Unload it with `sudo modprobe -r hid_ft260` and plug the Bridge Module in again; this lasts until the computer restarts.

The Bridge Module does not connect terminals A and B, so they cannot be read. That needs a Core Module.
