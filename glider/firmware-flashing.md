---
title: Firmware flashing
description: "How GLIDER updates its firmware over the air through nRF Cloud powered by Memfault, and how to flash a HEX file from HARDWARIO over J-Link."
title_meta: "Firmware flashing (GLIDER)"
---

# Firmware flashing

GLIDER normally updates its firmware over the air. Flashing over J-Link is meant for development and service work.

## Over the air (FOTA)

Firmware updates over the air (FOTA) go through **nRF Cloud powered by Memfault**, not through the connection to GLIDER Cloud. HARDWARIO deploys new firmware releases; you do not need to do anything.

1. About every 60 min, the device asks nRF Cloud powered by Memfault whether a new version is available. In the `low_power` mode it asks once a day, after it wakes up.
2. When a new version is available, the device downloads the image over HTTPS into a spare slot in its flash memory.
3. The device restarts and the MCUboot bootloader switches to the new image.
4. The new firmware confirms itself once it has run for 10 min and is connected to GLIDER Cloud. If it crashes or restarts before that, MCUboot returns to the previous version.
5. The new version appears in the device status. In GLIDER Cloud you find it on the page **Settings**, tab **Information**, as **Firmware version**.

## Over J-Link

You need:

- A **SEGGER J-Link** debug probe
- [**J-Link Software**](https://www.segger.com/downloads/jlink/) from SEGGER
- [**nRF Command Line Tools**](https://www.nordicsemi.com/Products/Development-tools/nrf-command-line-tools/download) from Nordic Semiconductor, which include `nrfjprog`. Nordic has archived this package in favor of nRF Util, but it is still available for download.
- The firmware as a HEX file from HARDWARIO

Connect the J-Link to GLIDER and flash the HEX file:

```bash
nrfjprog -f NRF91 --program <file>.hex --sectorerase --verify --reset
```

:::caution
Never use a chip erase. It deletes the stored settings, including the server address (`server_host`), and the device stays offline until it is provisioned again. The device key stays in the modem.
:::
