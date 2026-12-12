---
slug: firmware
title: Firmware
description: "You can update the CHESTER firmware remotely from the Cloud, over the air, with no physical access to the device."
---

# Firmware updates

You can update the CHESTER firmware remotely from the Cloud, over the air, with no
physical access to the device. Such updates are also called **FOTA** (Firmware
Over-The-Air).

## 1. Get the firmware identifier

Most updates use a **ready-made catalog firmware**, so you don't have to build
anything yourself. Open the CHESTER
[**Catalog Applications → Application Firmware**](/chester/catalog-applications/catalog-applications#application-firmware)
table, find your application and variant, and copy its **Identifier** (a value like
`424ab48d4d9a4b3880bd18faefe4ce0c`).

:::info Build your own firmware
You can build and upload your **own** firmware with the HARDWARIO CLI and use its
Identifier the same way, see
[**Build and Deploy**](/chester/firmware-sdk/build-and-deploy) in the CHESTER docs.
:::

## 2. Schedule the download on the device

Open the device's detail, switch to the **Firmware** tab, and click
**+ DOWNLOAD FIRMWARE**.

![The device's Firmware tab with the + DOWNLOAD FIRMWARE button](images/fota-firmware-tab.webp)

Paste the firmware **Identifier** and click **ADD**.

![The DOWNLOAD FIRMWARE dialog with the firmware identifier field](images/fota-download-dialog.png)

## 3. The device updates itself

The next time the CHESTER boots, sends data, or polls the Cloud, it starts
downloading the new firmware. The download runs **in the background for around 30
minutes**, so the device keeps measuring and sending data normally.

The **Firmware** list shows each scheduled download with its **state** (Scheduled,
Downloading, Swapping, Succeeded, Cancelled):

![The firmware list showing each download and its state](images/fota-list.webp)

Open an entry to follow the whole update step by step on its timeline:

![A firmware update timeline: Scheduled, Downloading, Swapping, Succeeded](images/fota-timeline.webp)

## What happens on the device

Once the new firmware is downloaded, it is swapped between the external SPI flash
and the internal MCU flash. This takes up to two minutes, during which the status
LED blinks green/yellow/red. The CHESTER then reconnects to the HARDWARIO Cloud with
the new firmware, which is validated as _healthy_ and confirmed to the Cloud as a
successful update.

:::info Automatic rollback
The new firmware is confirmed when it first opens a session with the HARDWARIO Cloud.
Until then, every restart makes the MCUboot bootloader swap back to the previous
version, which then reconnects to the Cloud. A new firmware that runs but cannot reach
the Cloud is therefore reverted at the next restart of the device.
:::
