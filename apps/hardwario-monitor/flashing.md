---
slug: flashing
title: Flashing
description: "Flash CHESTER with HARDWARIO Monitor: application firmware from a file or the catalog, the guided LTE update, the LoRaWAN module, the PIB and recovery."
---

# Flashing

The **Flash** page (<kbd>Ctrl</kbd>+<kbd>2</kbd>) writes firmware into CHESTER over the J-Link and erases, recovers
and resets its MCUs. It works in three steps, then **Flash** (<kbd>Ctrl</kbd>+<kbd>Enter</kbd>) starts it. When the
button is disabled, the text next to it says why.

While a flash runs, the console of the tab is paused; it resumes by itself afterwards. **Guide me** on the page, or
**Help → Flash firmware (guided)…**, walks you through a flash of application firmware: probe, cable check, file and
confirmation.

<img className="app-screenshot" src="/img/hw-monitor/hw-monitor-flash-application-firmware.webp" alt="The Flash page with Application firmware chosen, the firmware in the device, the drop area for a .hex file, the catalog ID field and the Options step" width="800" height="500" loading="lazy" />

---

## 1. What do you want to flash?

| Choice | MCU | Firmware |
|---|---|---|
| **Application firmware** | the application MCU | a `.hex` file or a firmware ID from the catalog |
| **LTE firmware** | the LTE MCU and its modem | **HARDWARIO LTE firmware 1.7.0 (recommended)**, or your own `.hex` or `.zip` |
| **LoRaWAN module** | the Murata Type ABZ module (CHESTER with LoRaWAN) | **lora-modem for CHESTER 1.4.1 (recommended)**, or your own `.hex` or `.bin` |

Each choice keeps its own firmware while the tab is open.

---

## 2. Firmware

**Application firmware:**

- Drop a `.hex` file anywhere on the page, or click **Browse…** (<kbd>Ctrl</kbd>+<kbd>O</kbd>).
- Or type the 32-character **firmware ID** from the catalog and click **Download**. The page shows the name, version
  and upload date of the firmware. Find the IDs of catalog firmware in
  [Catalog applications](/chester/catalog-applications/catalog-applications#application-firmware).

Downloaded firmware is kept in a cache; **Recent** lists the last 10 files and IDs. The chosen firmware is shown as
one card with **Downloaded and checked** once the download is complete.

**LTE firmware:** the recommended HARDWARIO LTE firmware is downloaded from docs.hardwario.com and its checksum is
verified. Your own file can be an application `.hex`, a CHESTER LTE bundle `.zip` (modem firmware and LTE application)
or a Nordic modem firmware `.zip`. The modem firmware needs [nRF Util](./install.md#nordic-nrf-util).

---

## 3. Options

- **Halt the CPU after flashing**: the new firmware does not start until you reset the device (**Advanced** and
  **Expert** mode).
- **Allow writing UICR**: shown only when the image contains UICR records. See
  [Product Information Block](#product-information-block).

The step is shown only when it has an option to offer.

At the end the page says, for example, **Firmware flashed and verified in 12 s.**, with **Open console** and **Flash
again**. A cancelled or interrupted flash leaves the device without working firmware until you flash it again.

---

## LTE firmware update

The application firmware resets the LTE MCU when the modem does not answer, which would break a flash of the LTE MCU.
**Flash** with **LTE firmware** chosen therefore opens a guide for the whole procedure:

1. Connect the J-Link to the **APP** connector. The guide continues when the application MCU answers, then says what
   will happen. **Continue** starts it.

   <img src="/img/hw-monitor/chester-m-app-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the APP header on the left edge of the board, outlined in blue, and a zoomed view of the plug with the red wire at the bottom" width="800" height="449" loading="lazy" />

2. The guide saves a copy of the application firmware and erases the application (the UICR and the PIB stay).
3. Move the J-Link to the **LTE** connector.
4. The LTE MCU and its modem are updated. The modem takes 1–3 minutes.
5. Move the J-Link back to the **APP** connector.
6. The copy of the application is written back, or you choose other firmware.
7. The application runs again and the console reconnects.

The drawings of the cable steps mark the **APP**, **LTE** and **LRW** connectors and **pin 1**, where the red wire of
the flat cable goes. The saved copies are listed as backups named after the serial number and the date.

The LTE connector, the upper of the two headers on the right edge of the board:

<img src="/img/hw-monitor/chester-m-lte-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the LTE header, the upper of the two headers on the right edge, outlined in blue, and a zoomed view of the plug with the red wire at the top" width="800" height="439" loading="lazy" />

---

## LoRaWAN module

A CHESTER with LoRaWAN has the Murata Type ABZ module with its own programming connector, **LRW**. The application MCU
controls the power and the reset of the module, so **Flash** opens a guide like the LTE update: J-Link on **APP**, the
application MCU stops, J-Link on **LRW**, the module is written and verified, J-Link back on **APP**.

<img src="/img/hw-monitor/chester-m-lrw-port-jlink.webp" alt="A CHESTER mainboard with the J-Link ribbon cable plugged into the LRW header, the lower of the two headers on the right edge, outlined in blue, and a zoomed view of the plug with the red wire at the top" width="800" height="439" loading="lazy" />

The recommended firmware is [lora-modem for CHESTER](https://github.com/hardwario/lora-modem), downloaded from GitHub
on first use and checked. A factory module comes with Murata's original firmware and read-out protection; the guide
then asks **Unlock the LoRaWAN module?** first. Unlocking erases the module completely, and the original firmware
cannot be written back.

The LoRaWAN settings themselves (keys, region) are set with the `lrw config` commands in the
[console](./console.md).

---

## Product Information Block

The UICR is a small flash area with the configuration of the device. On CHESTER it holds the **Product Information
Block** (PIB): the serial number, the hardware variant and revision, the claim token and the BLE passkey.

- Flashing never writes the UICR unless you allow it (**Allow writing UICR**, or `--allow-uicr` with `hwio`), and it
  never changes the PIB.
- **Erase application** keeps the UICR and the PIB.
- **Erase everything** and **Recover** erase the PIB too. HARDWARIO Monitor cannot write it back, so they ask first.

---

## Maintenance

**Maintenance** at the bottom of the page (**Advanced** and **Expert** mode) holds:

| Action | Does | Asks first |
|---|---|---|
| **Reset** | Resets the MCU | no |
| **Reset and halt** | Resets the MCU and keeps the CPU halted | no |
| **Erase application** | Erases the firmware; keeps the UICR and the PIB | no |
| **Erase everything…** | Erases the flash, the UICR and the PIB (**Expert** mode) | yes |
| **Recover…** | Removes read-back protection by erasing the whole MCU, PIB included (**Expert** mode) | yes |

In the **Expert** mode a choice above the buttons also offers the LTE MCU and, on a CHESTER with LoRaWAN, the LoRaWAN
module. After a recover, flash the firmware again.

HARDWARIO Monitor also flashes STM32L0 chips over the J-Link, for example the CHESTER-Z module: choose **STM32 chip**
under **Device** on the **New device** tab. See the
[full documentation](https://github.com/hardwario/monitor/blob/main/docs/en/flashing.md#stm32-chips).

Next: [Remote support](./remote-support.md).
