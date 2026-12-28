---
slug: secure-boot
title: Secure boot firmware
description: "How to tell whether a CHESTER unit runs secure boot firmware, which firmware build to download for it and what to avoid when you update it."
---
import Image from '@theme/IdealImage';

# Secure boot firmware

Some **CHESTER** units leave the factory with **secure boot** firmware. Such a unit starts only firmware signed by **HARDWARIO**, refuses an update to an older version, and has its programming port locked, so nobody can read or replace the firmware with a programmer. Otherwise the application works exactly like the standard build.

## Which firmware does my unit run?

Look at the **firmware bundle** of the unit. If it ends in `.sb`, the unit runs secure boot firmware.

In [**HARDWARIO Cloud**](/cloud/devices/#device-detail), open the device and find the **App FW bundle** field on the **Details** tab:

<div style={{ maxWidth: '444px' }}>
<Image img={require('./images/cloud-fw-bundle-sb.webp')} alt="Device detail in HARDWARIO Cloud: the App FW bundle field reads com.hardwario.chester.app.control.sb, with the .sb ending highlighted" />
</div>

The `info show` command in the device shell prints the same value on the `firmware bundle` line.

Then download the matching build from the [**Application firmware**](index.md#application-firmware) table:

| Firmware bundle | Build to download |
| :--- | :--- |
| Ends in `.sb` (for example `com.hardwario.chester.app.control.sb`) | **Secure boot** |
| No `.sb` ending (for example `com.hardwario.chester.app.control`) | **Standard** |

## Working with secure boot units

**Do:**

- Update the firmware as usual, over the air from [**HARDWARIO Cloud**](/cloud/firmware/) or over Bluetooth with [**HARDWARIO Manager**](../platform-connectivity/hardwario-manager.md#firmware-update).
- Always take the **Secure boot** column of the firmware table for these units.
- Use the latest version from the table.

**Don't:**

- Don't send a **Standard** build or your own firmware. The unit refuses it and keeps its current firmware.
- Don't install an older version than the one the unit runs. It is refused the same way.
- Don't connect a J-Link programmer or try to unlock the unit. The port stays locked, and unlocking erases the whole unit, including its serial number, claim token and Bluetooth passkey.

:::tip

If an update finishes but the unit still reports its old version, the firmware was refused. Check that you sent the **Secure boot** build and a version newer than the one the unit runs.

:::

## Need help?

Contact us through [**HARDWARIO Support**](https://www.hardwario.com/support/).

If you develop your own firmware with the **CHESTER SDK** and want to harden it the same way, see [**Firmware Hardening**](../firmware-sdk/firmware-hardening.md).
