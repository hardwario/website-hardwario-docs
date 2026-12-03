---
slug: how-to-lora-module
title: "How to: LoRa Module"
description: "Send TOWER messages over LoRa with the LoRa Module: how a gateway and a backend such as The Things Network pass them to your server, plus a GitHub example."
---
import Image from '@theme/IdealImage';

The [**LoRa Module**](../../hardware-modules/about-lora-module.md) provides a simple way how to connect your kit to the LoRa network. You can use commercial, community or your own LoRa gateway to receive messages from your device.

The most used community LoRa backends are [**The Things Network**](https://www.thethingsnetwork.org) and [**LorIoT**](https://www.loriot.io).

## References
- [**LoRa SDK Module**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_cmwx1zzabz.h)
- [**GitHub Repository Example**](https://github.com/hardwario/twr-lora-push-button/blob/main/src/application.c)

## How does it work?
- The message is sent from the device
- LoRa gateway receives the message which is processed by the backend
- Backend resends the message to your server

## Decoding the payload

The network server passes the data of the node on, usually encoded in base64. Every `twr-lora-*` firmware has a decoder of its data in its repository, for example `decode.py` in [**twr-lora-push-button**](https://github.com/hardwario/twr-lora-push-button).
