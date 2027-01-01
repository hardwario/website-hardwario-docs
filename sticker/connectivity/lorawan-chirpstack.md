---
slug: lorawan-chirpstack
title: ChirpStack v4
description: "Connect STICKER to ChirpStack v4: read its radio link keys over NFC in HARDWARIO Manager, choose OTAA or ABP and set up the device profile and decoder.js codec."
title_meta: "ChirpStack v4 (STICKER)"
---
import Image from '@theme/IdealImage';

# ChirpStack v4

**ChirpStack v4** is an open-source LoRaWAN Network Server for self-hosted, private network deployments.

:::info Prerequisites
1. Ensure **ChirpStack v4** is installed and operational. See the [ChirpStack Installation Guide](/apps/chirpstack/chirpstack-installation).
2. Use [**HARDWARIO Manager**](/sticker/hardwario-manager/) to extract your device credentials via NFC before creating end-device profiles in ChirpStack.
:::

---

## Device credentials & NFC extraction

Before registering a STICKER unit in ChirpStack v4, read its factory keys over NFC with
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
| **[OTAA (Over-The-Air Activation)](./chirpstack-otaa.md)** *(Recommended)* | Dynamic session key negotiation on Join. Ensures highest security. | **DevEUI**, **JoinEUI (AppEUI)**, **AppKey** |
| **[ABP (Activation by Personalization)](./chirpstack-abp.md)** | Pre-assigned static session keys. Bypasses the Join procedure. | **DevAddr**, **NwkSKey**, **AppSKey** |

---

## Device profile & payload codec setup

When configuring your STICKER **Device Profile** in ChirpStack v4:

- **Codec Driver:** Select **JavaScript** codec and paste the official STICKER decoder script (`decoder.js`).
- **Bidirectional Capabilities:** The codec automatically parses telemetry uplinks on fPort 2, alarm alerts on fPort 3, and formats remote JSON downlinks on **fPort 85** (see [**Downlink Commands**](downlink-commands.md)).
- **Answers and announces on fPort 85:** Besides command answers, fPort 85 carries the **Info** and the **settings-info** that the device sends by itself after every boot or join and then every `interval-announce` hours (default 24 h). An answer that does not fit one frame is sent as several pages with the same `seq`; the decoder marks each one with `pages: "i/N"`, and a consumer that needs the whole answer merges the pages by DevEUI, fPort and `seq`.

:::caution Decoder version
Use the `decoder.js` from the same firmware release as your devices. Firmware v2.0.0 changed the alarm and 1-Wire encodings while the payload version byte stays `0x01`, so a decoder cannot tell the two formats apart by the payload alone. A fleet that mixes v1.4.x and v2.x devices needs a decoder that picks the format by the firmware version reported in the device **Info**. The v2.1.0 decoder (renamed from `ttn.js` to `decoder.js`) also decodes v2.0.0 uplinks and adds the new fPort 4 (event log) and fPort 11 (compact telemetry).
:::

---

## Useful links

- [HARDWARIO Manager and STICKER](/sticker/hardwario-manager/)
- [HARDWARIO Manager Quick Start Guide](/apps/hardwario-manager/first-steps)
- [Read the radio link keys over NFC](/apps/hardwario-manager/sticker/radio)
- [ChirpStack v4 Installation Guide](/apps/chirpstack/chirpstack-installation)
- [ChirpStack End Devices Documentation](/apps/chirpstack/chirpstack-configuration/chirpstack-end-devices)
- [ChirpStack Payload Decoders Guide](/apps/chirpstack/chirpstack-configuration/chirpstack-decoding)
- [STICKER Payload Decoder (`decoder.js`, v2.1.0) on GitHub](https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js)