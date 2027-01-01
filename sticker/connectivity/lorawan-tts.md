---
slug: lorawan-tts
title: The Things Stack
description: "Connect STICKER to The Things Stack: read its radio link keys over NFC in HARDWARIO Manager, choose OTAA or ABP and assign the decoder.js payload formatters."
title_meta: "The Things Stack (STICKER)"
---
import Image from '@theme/IdealImage';

# The Things Stack

**The Things Stack (TTS)** is a managed LoRaWAN Network Server provided by The Things Industries, available as a public cloud service (TTS Cloud / Community Edition) or as a private enterprise deployment.

:::info Prerequisites
1. Ensure access to an active **The Things Stack** instance with an operational LoRaWAN gateway within range.
2. Use [**HARDWARIO Manager**](/sticker/hardwario-manager/) to extract your device credentials via NFC before creating end-device profiles in TTS.
:::

---

## Device credentials & NFC extraction

Before registering a STICKER unit in The Things Stack, read its factory keys over NFC with
[**HARDWARIO Manager**](/apps/hardwario-manager). There is no cable and no
programmer. You hold the phone against the device.

:::tip First time with the app?
Work through the [**HARDWARIO Manager Quick Start Guide**](/apps/hardwario-manager/first-steps)
first: installing the app, switching NFC on, and granting the permissions it asks
for. STICKER is read from an **Android** or **iOS** phone with NFC.
:::

1. **Save the device so the app has its secret key.** STICKER only answers over
   an encrypted channel, so the app cannot read anything without it. You add each
   device once (see
   [**Saved STICKER devices**](/apps/hardwario-manager/sticker/saved-stickers)), and from
   then on the app fills the key in automatically.
2. **Open STICKER → Radio → Radio link keys** and choose **Read radio link keys**.
3. **Tap the device.** Touch the back of the phone to the STICKER enclosure and
   keep still for a second or two. The NFC antenna is usually near the **top
   back** of the phone; if nothing happens, move the phone slowly around that
   area. With firmware v2.0.0 the read takes one tap with the phone held still,
   on Android and iOS alike. See
   [**STICKER over NFC**](/apps/hardwario-manager/sticker) for the full tap
   procedure and what the LED shows during the exchange.
4. **Record the keys the app shows.** Which ones appear depends on the activation
   mode: **DevEUI**, **JoinEUI (AppEUI)** and **AppKey** for OTAA, or **DevEUI**,
   **DevAddr** and the session keys for ABP, see
   [**Radio**](/apps/hardwario-manager/sticker/radio).
5. **Check the radio is switched on.** In **STICKER → Radio → Radio mode** (or the
   **Radio** section of the configuration), **Radio mode** must be set to LoRaWAN,
   because devices ship radio-silent, so the unit starts a Join once it is registered. See
   [**Radio**](/apps/hardwario-manager/sticker/radio), and
   [**Templates**](/apps/hardwario-manager/sticker/templates) for giving a whole
   batch the same settings.

---

## Select activation method

| Activation mode | Description | Required credentials |
|---|---|---|
| **[OTAA (Over-The-Air Activation)](./tts-otaa.md)** *(Recommended)* | Dynamic session key negotiation on Join. Ensures maximum security. | **DevEUI**, **JoinEUI (AppEUI)**, **AppKey** |
| **[ABP (Activation by Personalization)](./tts-abp.md)** | Pre-assigned static session keys. Skips the Join procedure entirely. | **DevAddr**, **NwkSKey**, **AppSKey** |

---

## Payload formatter & downlink configuration

When registering your STICKER end device in TTS:

- **Uplink Formatter:** Assign the official STICKER payload decoder script (`decoder.tts.js`, see the tip below) under **Payload Formatters → Uplink**. This decodes standard sensor data on fPort 2 and 11, system/alarm alerts on fPort 3 and the event log on fPort 4.
- **Downlink Formatter:** Assign the same file under **Payload Formatters → Downlink** to enable JSON payload encoding for remote management on **fPort 85** (see [**Downlink Commands**](downlink-commands.md)).
- **Answers and announces on fPort 85:** Besides command answers, fPort 85 carries the **Info** and the **settings-info** that the device sends by itself after every boot or join and then every `interval-announce` hours (default 24 h). An answer that does not fit one frame is sent as several pages with the same `seq`; the decoder marks each one with `pages: "i/N"`, and a consumer that needs the whole answer merges the pages by DevEUI, fPort and `seq`.

:::caution Decoder version
Use the `decoder.js` from the same firmware release as your devices. Firmware v2.0.0 changed the alarm and 1-Wire encodings while the payload version byte stays `0x01`, so a decoder cannot tell the two formats apart by the payload alone. A fleet that mixes v1.4.x and v2.x devices needs a decoder that picks the format by the firmware version reported in the device **Info**. The v2.1.0 decoder (renamed from `ttn.js` to `decoder.js`) also decodes v2.0.0 uplinks and adds the new fPort 4 (event log) and fPort 11 (compact telemetry).
:::

:::tip The Things Stack size limit
The Things Stack accepts a JavaScript formatter of about 40 kB at most, and `decoder.js` is larger. From firmware v2.1.0 every [GitHub release](https://github.com/hardwario/sticker-firmware/releases) carries **`decoder.tts.js`**, a minified build of the same decoder (uplink and downlink). Paste that file into The Things Stack; ChirpStack takes `decoder.js` as it is.
:::

---

## Useful links

- [HARDWARIO Manager and STICKER](/sticker/hardwario-manager/)
- [HARDWARIO Manager Quick Start Guide](/apps/hardwario-manager/first-steps)
- [Read the radio link keys over NFC](/apps/hardwario-manager/sticker/radio)
- [TTS End Devices Documentation](/apps/the-things-stack/tts-configuration/tts-end-devices)
- [STICKER Payload Decoder (`decoder.js`, v2.1.0) on GitHub](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js)