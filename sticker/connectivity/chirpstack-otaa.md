---
slug: chirpstack-otaa
title: ChirpStack v4 – OTAA
description: "Register STICKER in ChirpStack v4 with OTAA: the DevEUI, JoinEUI and AppKey, a device profile and application, the payload decoder and uplink checks."
---
import Image from '@theme/IdealImage';

# ChirpStack v4 – OTAA

This page explains how to register **HARDWARIO STICKER** as a LoRaWAN end device in **ChirpStack v4** using **OTAA (Over-The-Air Activation)**, including the recommended device-profile settings and how to add a payload decoder.

Useful HARDWARIO docs:
- ChirpStack v4 Installation  
  https://docs.hardwario.com/apps/chirpstack/chirpstack-installation
- ChirpStack v4: End Devices  
  https://docs.hardwario.com/apps/chirpstack/chirpstack-configuration/chirpstack-end-devices
- ChirpStack v4: Data Decoding (STICKER codec example)  
  https://docs.hardwario.com/apps/chirpstack/chirpstack-configuration/chirpstack-decoding
- STICKER Decoder: https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js

:::info
Before registering your STICKER, make sure **ChirpStack v4 is installed and running**.

Installation instructions:  
https://docs.hardwario.com/apps/chirpstack/chirpstack-installation
:::

---

## Prerequisites

- A working LoRaWAN gateway connected to ChirpStack v4 and configured for your region / frequency plan.
- A ChirpStack v4 tenant with the gateway visible and online.
- Your STICKER powered and within gateway coverage.

---

## 1) Collect the required LoRaWAN identifiers & keys

Use the [**HARDWARIO Manager**](/apps/hardwario-manager/sticker/device-info) to get the required identifiers and keys for your STICKER.

You will need:

- **DevEUI**
- **AppEUI / JoinEUI**
- **AppKey**

---

## 2) Create a device profile for STICKER (recommended)

In ChirpStack v4:  
**Tenant → Device Profiles → Add Device Profile**
![Chirpstack create device profile](images/chripstack-add-profile.webp)

Next, configure the following parameters:
- Name: **STICKER-OTAA** (or your chosen identifier for the device)
- MAC Version: **LoRaWAN 1.0.4**
- Region: **EU868** (or **US915**, **AU915** or **AS923** outside the EU; the firmware's AS923 is the AS923-1 channel plan)
- Expected uplink interval: **X** (according to your STICKER firmware configuration)
![Chirpstack profile general](images/chripstack-profile-general-otaa.webp)

Go to the **Join (OTAA / ABP)** tab and verify that **Device supports OTAA** is toggled on.
![Chirpstack profile OTAA](images/chirpstack-profile-join.png)

As the final step, add a codec to the device profile. Switch to the Codec tab, select JavaScript functions in the Payload codec dropdown, and paste the codec linked below into the input field:
- https://github.com/hardwario/sticker-firmware/blob/v2.1.0/app/decoder/decoder.js
![Chirpstack create device codec](images/chirpstack-profile-codec.webp)

Save the device profile by clicking **Submit**.

:::tip Generating downlink commands
_Downlink command encoding is part of **STICKER firmware v1.4.0** and later (not in v1.3.x). Firmware **v2.0.0** changed the alarm rule format and added commands such as `get_settings` and `get_radio_state`, so use the codec from the release your devices run._

This codec also **encodes downlink commands** (via its `encodeDownlink` function), so no extra setup is needed. To send a command to the device, for example to force a report, change a setting, or set an alarm rule, enqueue it on the device's **Queue** tab as a JSON object on fPort **85** and ChirpStack runs the codec to produce the byte payload. Use the [**Downlink Commands Generator**](downlink-commands-generator.mdx) to build a command and get its JSON and hex.
:::

---

## 3) Create an application in ChirpStack



In ChirpStack, go to **Applications → Add Application** and fill in the fields:
- Name: **STICKER** (or any name of your choice)
![Chirpstack add Application](images/chirpstack-add-appliaction.webp)

Save by clicking **Submit**.

---

## 4) Register the STICKER end device

In your application:  
**Application → End Devices → Add End Device**


Fill:
- **Name** (human-readable)
- **Device EUI (DevEUI)**
- **Device Profile** → select the STICKER profile you created
![Chirpstack add end device](images/chirpstack-add-device-config-otaa.webp)


Save by clicking **Submit**.

New window will pop up. In **Application key** fill the App Key of your device.
![Chirpstack add App key](images/chirpstack-add-otaa-keys.webp)

---

## 5) Verify uplinks

- Go to **Applications → (your application) → Events**
- Check **Up** events
- You should see:
  - raw payload bytes
  - decoded JSON fields (if the codec is correct)


