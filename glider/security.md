---
slug: security
title: Security
description: How GLIDER protects its connection to GLIDER Cloud, where the device key is kept and what to keep secret.
---

# Security

This page explains how GLIDER secures its connection to GLIDER Cloud, where its key is kept and what you should keep secret.

## Encrypted connection

- **DTLS 1.2:** every message between the device and GLIDER Cloud is encrypted and authenticated with DTLS 1.2 (TLS for UDP). There is no unencrypted mode.
- **Own key for each device:** each device has its own 16-byte key, shared only with GLIDER Cloud. A key leaked from one device does not open any other.
- **Identity:** the device identifies itself by the IMEI of its modem.

## Where the key is kept

- **On the device:** the key is written into the modem during production and stays in the modem's protected storage, not in the memory of the application.
- **In GLIDER Cloud:** the server stores device keys encrypted.

## Claim token

The QR label of the device carries its IMEI and the claim token, the code that adds the device to your space in GLIDER Cloud. The label does not carry the key.

:::caution Keep the claim token private
Anyone who has the claim token can claim the device. Do not publish photos of the label.
:::

## Firmware

- **No shell in production firmware:** the production image has no shell on the USB-C service port. The port only sends a log.
- **Automatic rollback:** when a new firmware does not run properly, the device returns to the previous one, see [**Firmware update**](firmware-update.md).
