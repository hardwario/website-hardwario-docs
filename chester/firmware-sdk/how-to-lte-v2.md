---
slug: how-to-lte-v2
title: "How to: LTE v2"
description: "Upgrade CHESTER firmware to LTE v2 and HARDWARIO Cloud: LTE modem v1.7.0, ctr_cloud instead of ctr_lte, hierarchical CBOR codecs, APN, IP address and port."
---
import Image from '@theme/IdealImage';

# How to: LTE v2

This article will demonstrate how to upgrade existing CHESTER firmware to the LTE v2 and [HARDWARIO Cloud](/cloud/).

LTE v2 is using a newer UDP protocol that supports downlink messages and automatically handles fragmentation, confirmation and authentication of the packets with a message authentication code based on SHA-256. The protocol is described in [**Device Protocol (FLAP)**](/cloud/device-protocol/).

Downlink messages or configuration messages can be sent by API or in the HARDWARIO Cloud user interface.

Configuration messages `app config ...` can be sent to any device using LTE v2. There is no need to add anything to your application, the `ctr_cloud` subsystem takes care of all.

Currently all the catalog applications in CHESTER SDK `applications/*` folder are already migrated to HARDWARIO Cloud and you can take an inspiration.

## CHESTER LTE v2 firmware examples

### Demo

Simple example where you need just a CHESTER-M mainboard and you can uplink data and downlink commands to change LED or change configuration.

After you [flash LTE modem](#flash-lte-modem-firmware) to `v1.7.0` or higher, you can flash APP/BLE MCU with CHESTER Demo with [HARDWARIO CLI](../developer-tools/command-line-tools.md) by typing:

`hardwario chester app flash 24a007023e674cc593fbfc12a32a142d`

https://github.com/hardwario/chester-sdk/tree/main/applications/demo

### CHESTER Control

This is an improved [CHESTER Input](../catalog-applications/legacy/chester-input.md) application.

After you [flash LTE modem](#flash-lte-modem-firmware) to `v1.7.0` or higher, you can flash APP/BLE MCU with CHESTER Control with [HARDWARIO CLI](../developer-tools/command-line-tools.md) by typing:

`hardwario chester app flash 28f44091be2d4f6e9e1ccf76304d920d`

Then turn the LTE radio on in the console with `app config mode lte` and `config save`.

https://github.com/hardwario/chester-sdk/tree/main/applications/control

- Added reconfigurable inputs: you can reconfigure any of the 4 inputs to measure voltage, current, count pulses or react to logic level change.
- Adds a control option with [CHESTER-X4](../extension-modules/chester-x4.md) in slot B for switching 4 outputs that are powered from the external DC power supply.

How to send configuration and messages to the device with `curl` is described in [**Sending downlinks**](/cloud/api/downlinks).

CHESTER Control defines its configuration options in `project.yaml`. The [Project Generator](how-to-project-generator.md) writes the settings, the shell commands, and their help from it.

### Other catalogue apps

Currently all the catalog applications in CHESTER SDK `applications/*` folder are already migrated to HARDWARIO Cloud and you can take an inspiration. Or use pre-built [**firmware**](/chester/catalog-applications/catalog-applications/#application-firmware)

## Changes for LTE v2

### Flash LTE modem firmware

You need to update the LTE modem to the `v1.7.0` or higher. This firmware is not backward compatible with `v1.3.0` that is only for older LTE v1.

Follow the [LTE Modem over J-Link](../firmware-flashing/lte-modem-over-j-link.md) article and [download firmware v1.7.0](pathname:///download/hio-chester-lte-v1.7.0.zip).

### Project configuration
In file `prj.conf` add `CONFIG_CTR_CLOUD=y`.

In file `CMakeLists.txt` change shield from `ctr_lte` to `ctr_lte_v2`.

### Decoders and encoders

:::info

Please use [Demo](#demo) and [CHESTER Control](#chester-control) projects as an example of how new codec files look.

:::

In the `codec` folder update `cbor-decoder.yaml`, and optionally create `cbor-encoder.yaml`

Encoder and decoder `.yaml` files now have these changes:
- Added a header.
- It is fully hierarchical now. You have to define the complete tree that will then become JSON.
- [Modifiers](how-to-cbor.md#modificators) like `div`, `fpp`, `key`, `tso`… now have `$` prefix.

YAML files are generated to the C `.h` file by using command `west gen-codec` run from your application folder (where you run `west build`).

Instead of ~~`msg_key.h`~~, now the YAML is generated to the `src/app_codec.h` file.

Update your `app_cbor.c` to the new hierarchical definitions. Each level is divided by double underscores, for example, `CODEC_KEY_E_NETWORK__PARAMETER__EEST`.
Also don't forget to include a new header file `#include "app_codec.h"`.

### Initialization

With LTE v2 we've added another layer `ctr_cloud` that you use instead of ~~`ctr_lte`~~.

In the file `app_init.c` add `#include <chester/ctr_cloud.h>` and use `ctr_cloud_init()` instead of ~~`ctr_lte_start()`~~.

Optionally you can:

- Call `ctr_cloud_set_callback()` to set callback for the downlink messages
- Set polling interval by `ctr_cloud_set_poll_interval()` which defines how often CHESTER automatically asks Cloud for queued downlink messages.
- Use `ctr_cloud_wait_initialized(K_FOREVER)` that will stop the main task until the cloud connection is established and all codecs and configuration is sent.

### Send data

Instead of ~~`ctr_lte_send()`~~ now call `ctr_cloud_send()`. Include new `#include <chester/ctr_cloud.h>`

In the Demo project, we also removed `app_send.c` file, because it only created a new worker without really needing one. Sending is now in `app_work.c`.

Function `ctr_cloud_send()` now is blocking, so the return code tells you whether the data was sent successfully or not. No callback is needed now, which also added another asynchronous complexity.

### IP and port

For Vodafone SIM cards, use APN `hardwario` and IP `192.168.192.4`. Don't use the previous ~~`hardwario.com`~~ APN name.

For the other carriers, the data goes through the public internet, you have to set the server's public IP `157.245.24.13`.

In both cases, CHESTER sends the data to the UDP port `5003`. The port is set when the firmware is built (`CONFIG_CTR_LTE_V2_PORT`), there is no `lte config` option for it.
