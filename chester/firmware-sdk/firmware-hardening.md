---
slug: firmware-hardening
title: Firmware Hardening
description: "Harden CHESTER firmware with the CHESTER SDK secure boot snippets: your own signing key, downgrade prevention, a locked debug port and what production needs."
---

# Firmware Hardening

A hardened CHESTER boots only firmware signed with your key, refuses to go back to an older version, and keeps its debug port closed. The **CHESTER SDK** ships this as two build snippets, the same ones HARDWARIO uses for the secure boot builds of the [**catalog applications**](../catalog-applications/index.md#application-firmware).

## The Snippets

A [**snippet**](https://docs.zephyrproject.org/latest/build/snippets/using.html) is a set of build settings that you add to a build without editing the application. CHESTER uses sysbuild, which builds the **MCUboot** bootloader and your application as two separate images, and each image gets its own snippet:

| Snippet | Image | Options | Effect |
| :--- | :--- | :--- | :--- |
| `ctr-secure-boot-mcuboot` | MCUboot | `CONFIG_MCUBOOT_DOWNGRADE_PREVENTION`, `CONFIG_NRF_APPROTECT_LOCK`, `CONFIG_DISABLE_FLASH_PATCH`, `CONFIG_REBOOT` | Refuses older images, keeps the debug port locked, turns off the Flash Patch and Breakpoint unit |
| `ctr-secure-boot-app` | Application | `CONFIG_NRF_APPROTECT_LOCK`, `CONFIG_MCUBOOT_BOOTLOADER_NO_DOWNGRADE` | Keeps the debug port locked after MCUboot hands over, and reports downgrade prevention over mcumgr |

Build with both snippets and your signing key:

```
west build -- -Dmcuboot_SNIPPET=ctr-secure-boot-mcuboot \
              -D<app>_SNIPPET=ctr-secure-boot-app \
              -DSB_CONFIG_BOOT_SIGNATURE_KEY_FILE=\"/path/to/key.pem\"
```

- `<app>` is the sysbuild image name of your application, which is the name of its directory (for example `clime`). The `<image>_` prefix applies an option to one image only, see [**sysbuild variable namespacing**](https://docs.zephyrproject.org/latest/build/sysbuild/index.html#cmake-variable-namespacing).
- The escaped quotes around the key path are required: the value is a Kconfig string.
- The snippets apply to CHESTER boards only, and the MCUboot options are rejected in the application image, so always pass each snippet with its own prefix.

## What It Enables

### Images Signed with Your Key

MCUboot checks the signature of every image before it boots it or installs it as an update. Without a key of your own, the build signs with the MCUboot development key, which is public. `SB_CONFIG_BOOT_SIGNATURE_KEY_FILE` puts your key in both places at once: the public half goes into MCUboot, the private half signs the application. See [**Signing key files**](https://docs.zephyrproject.org/latest/build/signing/index.html#signing-key-files) in the Zephyr documentation.

### Downgrade Prevention

MCUboot refuses an update whose version is lower than the running one. It compares major, minor and revision and ignores the build number; the same version is accepted again. A refused image is erased from the update slot and the unit keeps running its current firmware. See [**Downgrade protection**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/app_dev/bootloaders_dfu/mcuboot_nsib/bootloader_downgrade_protection.html#software-based-downgrade-protection) in the nRF Connect SDK documentation.

### Locked Debug Port

AP-Protect blocks debugger access to the nRF52840 through the SWD port. It has two halves:

- **Hardware:** the `UICR.APPROTECT` register, written once when the unit is provisioned, for example with `nrfutil device protection-set All`. The snippets do not write it.
- **Firmware:** `CONFIG_NRF_APPROTECT_LOCK` locks the port again at every boot, in MCUboot and in the application. On some hardware build codes of the nRF52840 the lock depends on the register alone, so the provisioning step is always needed.

See [**Managing access port protection**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/security/ap_protect.html#nrf52-series) in the nRF Connect SDK documentation.

### Flash Patch and Breakpoint Unit Off

The Flash Patch and Breakpoint (FPB) unit of the Cortex-M4 can be used by malicious code to get around the secure boot checks. `CONFIG_DISABLE_FLASH_PATCH` turns it off: on its first start, MCUboot writes the `UICR.DEBUGCTRL` register and reboots once. The setting stays until a full erase, and it also disables breakpoints in code running from flash. See the option's description in the [**nRF Connect SDK source**](https://github.com/nrfconnect/sdk-nrf/blob/main/lib/flash_patch/Kconfig).

## Implications for Production

- **Guard the key.** Every future update must be signed with the same key. Without it, the units in the field can no longer be updated over the air; if it leaks, the signature check no longer protects anything. Keep it out of the repository and out of the build logs.
- **Every release needs a higher version.** MCUboot reads the version from the image header, which Zephyr fills from the application's [**`VERSION` file**](https://docs.zephyrproject.org/latest/build/version/index.html). The catalog applications write this file from the last Git tag. In your own project, keep it in step with the `FW_VERSION` described in [**Build and Deploy**](build-and-deploy.md). To roll back a faulty release, ship the previous code with a higher version.
- **A locked unit is closed to J-Link.** Programming, RTT logs and [**debugging**](debug.md) need an unlocked unit. Develop on unlocked units and lock only the units you ship.
- **Unlocking erases everything.** The only way back from a locked port is a full erase, for example [**`nrfutil device recover`**](https://docs.nordicsemi.com/bundle/nrfutil/page/nrfutil-device/nrfutil-device-recover.html). It erases the flash and the UICR as well, and the UICR holds the unit's serial number, claim token and Bluetooth passkey. Note them with `info show` before you erase a unit and write them back as described in [**Product Information Block**](../developer-tools/command-line-tools.md#product-information-block), then flash MCUboot and the application again.
- **Updates keep working.** Firmware updates over the air from [**HARDWARIO Cloud**](/cloud/firmware/) and over Bluetooth from [**HARDWARIO Manager**](../platform-connectivity/hardwario-manager.md#firmware-update) work as before, as long as the image is signed with your key and carries a higher version.

The nRF Connect SDK [**Security**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/security.html) chapter covers the wider topic.

## Catalog Application Units {#catalog-application-units}

The secure boot builds of the catalog applications, whose firmware bundle ends in `.sb`, are built with these two snippets and HARDWARIO's signing key. Catalog application units that run them leave the factory with the debug port locked, and they accept only firmware signed by HARDWARIO: the secure boot builds in the [**Application Firmware**](../catalog-applications/index.md#application-firmware) table.

CHESTER units ordered for your own firmware are not affected. Whether and how you harden them is up to you, with the snippets above and your own key.
