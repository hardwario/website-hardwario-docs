---
slug: changelog
title: Changelog
description: "Release notes for the CHESTER SDK and catalog application firmware since v3.0.0: NCS and Zephyr versions, changes per application and upgrade notes."
toc_min_heading_level: 2
toc_max_heading_level: 3
---

# Changelog

This page tracks all notable changes in CHESTER catalog application firmware since **v3.0.0** (migration from Cloud Legacy to the current HARDWARIO Cloud).

:::tip Latest Release

**SDK v4.1.0** (2026-12-08): [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.1.0) · [Compatibility notes](/chester/sdk-v4-1-compatibility-notes) · [Firmware Downloads](/chester/catalog-applications/catalog-applications/#application-firmware)

:::

:::info

This changelog covers **SDK version releases** and catalog application changes. For a date-based log of all platform changes including hardware revisions, see the [**CHESTER Platform Changelog**](/chester/changelog).

:::

---

## v4.1.0 (2026-12-08) {#v410}

**NCS:** 3.4.2 · **Zephyr:** 4.4.2 · [Full commit log](https://github.com/hardwario/chester-sdk/compare/v4.0.1...v4.1.0) · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.1.0)

This release adds the `ctr_power` subsystem, LTE network diagnostics and secure boot firmware builds, and makes the LTE and cloud connection more robust. Some changes affect the cloud data format and the published firmware variants; see the [v4.1.0 compatibility notes](/chester/sdk-v4-1-compatibility-notes).

### SDK / Common {#v410-sdk-common}

- Updated NCS to v3.4.2.
- Added the `ctr_power` subsystem: detects the external power source (CHESTER-Z, X4, X10) and reports system and backup voltages and line events. The separate `Z` firmware variants are no longer needed.
- Enabled link time optimization in all catalog applications, saving about 21–24 kB of flash each.
- Enabled the cloud message spool in all catalog applications except CHESTER wM-Bus.
- Doubled the SPI flash clock to 16 MHz.
- Added `-h` help for all shell commands and config parameters.
- Fixed the event report rate limit allowing one extra report per hour.
- Added security hardened (`-sb`) variants of all firmware to the release; see [Firmware hardening](/chester/firmware-sdk/firmware-hardening).
- Added CHESTER-X1 channels to devicetree.
- Added generic 1-Wire master support for machine probes.
- Added support for LoRaWAN downlinks (Class C) in `ctr_lrw`.
- Added a `$include` directive to the codec schemas.

### BLE Tags {#v410-ble-tags}

- Tag slots are now config items (`tag config slot-N`), configurable up to 32 (`CONFIG_CTR_BLE_TAG_SLOTS`).
- Added `tag list`, `tag discovery` and `tag apply` (applies changes without a reboot).

### LTE and Cloud {#v410-lte-cloud}

- Added `lte scan` and `lte ncellmeas` network diagnostics (in your own build, with `CONFIG_CTR_LTE_V2_SCAN=y`), and `lte history` with registration rejects and their causes.
- Improved connection reliability: failed transfers and cloud init steps are retried, and the modem recovers from network loss without a reset.
- RSRP and RSRQ are now calculated like Nordic's `modem_info` (RSRP is 1 dB lower).

### CHESTER Control {#v410-chester-control}

- Added a pluggable sensor layer with support for the Jablotron LD-81 flood detector.
- CHESTER-Z support is built in; the variants are now CHESTER Control and CHESTER Control 8Ch.
- Added LoRaWAN output control by downlink (set, toggle, pulse, status request).
- Added LoRaWAN status report, an alternative to regular report.
- Added LoRaWAN trigger events (fPort 3).
- Counter values now persist across reboots.

### CHESTER Current, Meteo, Range, Scale {#v410-chester-current-meteo-range-scale}

- CHESTER-Z support is built in; the `Z` variants were removed.

### CHESTER Motion {#v410-chester-motion}

- Added passage reporting: direction and time between the two sensors.

### CHESTER Push {#v410-chester-push}

- Merged CHESTER Push FM into CHESTER Push (`led-mode single`); LED colours and timeout are configurable and LEDs can be set by downlink.

### CHESTER Serial {#v410-chester-serial}

- New drivers: Seeed SenseCAP S1000 / S700 / S500, Cubic 6303, Piketronic RPP-U (new `uart` serial mode).
- Each device keeps its own data; large reports are split instead of failing.
- LoRaWAN payload v4 packs several devices into one uplink and sends energies as 32-bit Wh.

### CHESTER Clime {#v410-chester-clime}

- Fixed the radon sensor locking up the application after a read error.
- Added the external power line data to the LoRaWAN uplink.

### Update Guide {#v410-update-guide}

This release introduces various breaking changes, both to the SDK API and to the catalog applications. Please refer to the [v4.1.0 compatibility notes](/chester/sdk-v4-1-compatibility-notes) to see if you are affected.

---

## v4.0.1 (2026-09-07)

**NCS:** 3.4.1 · **Zephyr:** 4.4.2 · [Full commit log](https://github.com/hardwario/chester-sdk/compare/v4.0.0...v4.0.1) · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.0.1)

This version fixes a bug affecting the `ctr_adc` subsystem. The bug applies to any v4.0.0 firmware that reads CHESTER X0 analog inputs, namely CHESTER **Control** and **Meteo**. Updating to v4.0.1 fixes the issue; no configuration changes are required.

### SDK / common

- Fixed CHESTER-X0 analog input regression introduced in v4.0.0: an off-by-one in the channel mapping made every channel sample its neighbouring pin
- Reduced RAM usage by about 500 bytes
- Added opt-in debug subsystem `ctr_trace`

---

## v4.0.0 (2026-08-10)

**NCS:** 3.4.0 · **Zephyr:** 4.4.1 · [Full commit log](https://github.com/hardwario/chester-sdk/compare/v3.5.5...v4.0.0) · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v4.0.0)

This breaking release brings all the improvements and fixes from the latest versions of Zephyr and nRF Connect SDK as well as other minor improvements in the SDK itself.

### SDK / common

- Updated NCS to v3.4.
  - Switched from Partition Manager to **sysbuild + DTS partitions**.
  - Removed TinyCrypt in favor of PSA.
- Added `ctr_rtc_set_event_cb()` for sync notification.
- Restored `FW_VERSION` support for compatibility purposes.
- Deprecated `ctr_led` LED sequencer API.
- Optimized RAM usage, saving about 17 kB.
- Added `tag read all [timeout]` shell command

### Cloud subsystem {#chester-cloud}

- Added **message spool** (`CONFIG_CTR_CLOUD_SPOOL`), a store-and-forward queue backed by LittleFS, so messages survive uplink failures and reboots.

### CHESTER Control

- Lowered 1-Wire thermometer (10 -> 5) and soil-sensor (10 -> 3) capacity.

### CHESTER Serial

- New drivers: SolaX X3-Hybrid G3 inverter; Piketronic RPP-R radon probe.

### Update guide

This release is not backwards compatible and may require code changes to work. The [v4.0.0 migration guide](/chester/sdk-v4-migration-guide) is the complete procedure. It covers updating `west.yml` and the toolchain, converting the application to sysbuild, and all required source and Kconfig changes, and ends with a checklist.

We recommend starting from a working v3.5.5 workspace rather than jumping an older one straight to v4.0.0.

---

## v3.5.5 (2026-06-22)

*NCS **2.9.0** · Zephyr **3.7.99** · [GitHub Release](https://github.com/hardwario/chester-sdk/releases/tag/v3.5.5)*

### SDK / common
- LED blink changed to non-blocking, rate-limited approach: prevents blocking during blink sequences
- LoRaWAN payload for 8-channel X0 variant split into two messages to comply with 51-byte payload limit
- Added RTC sync status API: `ctr_rtc_is_synced()`, `ctr_rtc_get_ts_ms()`, `ctr_rtc_set_event_cb()`
- Switched to git tag-based versioning (VERSION files removed)
- Fixed power consumption regression on CHESTER board (vbatt removed)
- Added TMP112 shutdown and one-shot power modes
- Extended electricity meter drivers; CBOR encoding switched to native float32

### CHESTER Scale
- Added runtime detection of CHESTER-X3 in slot B: single firmware now covers both single-slot (A) and dual-slot (A+B) hardware; channels B1/B2 are skipped with an info log when the module is absent instead of emitting measurement errors

### CHESTER Control
- Reduced memory footprint: soil sensor and thermometer data now dynamically allocated

---

## v3.5.4 (2026-04-14)

### SDK / common
- Added runtime CHESTER-Z detection: single firmware works with or without Z module
- Added shell command for 1-Wire (W1) bus scanning
- Deploy script updated with CLI arguments and complete app list

### CHESTER Clime
- Runtime CHESTER-Z detection: removed separate Clime Z variant
- Fixed build failure for IAQ variant when both Z and X10 features are present

### CHESTER Control
- Added dual X0 module variant (CHESTER Control 8Ch Z) with CHESTER-Z support

---

## v3.5.3 (2026-03-10)

### SDK / common
- Added I2C, MCUboot, and GPIO shell commands to all applications
- Changed default LTE mode to `lte-m,nb-iot` (automatic NB-IoT fallback)
- Moved CHESTER Counter and CHESTER Signal to `_legacy` folder

### GNSS
- Added configurable M8 initialization priority via Kconfig

---

## v3.5.2 (2026-03-06)

### CHESTER Serial
- Added CHESTER Serial as a new catalog application
- Supports RS-485 (CHESTER-X2, multi-drop, up to 8 devices) and RS-232 (CHESTER-X12, point-to-point)

---

## v3.5.1 (2025-12-08)

### SDK / common
- Cloud metrics API added: exposes uplink/downlink counters, errors, and diagnostics
- Soft timeout support for cloud send/downlink operations
- Dangerous config commands filtered from cloud downloads
- Common aggregation data structure (`ctr_data_aggreg`) introduced across all apps
- Configurable LTE attach policy (aggressive, periodic, progressive)
- Improved LTE low-power handling for networks without PSM

### CHESTER Clime
- New variants: SPS30 (particulate matter), Radon, TC (thermocouple)
- Enabled DS18B20 (1-Wire) temperature sensors for all variants
- Removed legacy Clime 1W and Clime 1WH variants (merged into base)
- Merged Radon application into Clime as a variant
- Added soil sensor LoRaWAN encoding
- Added downlink watchdog

### CHESTER Control
- Added LoRaWAN support with encode/decode tests
- Added Z variant
- Added support for CHESTER X9
- Added soil sensor support
- Added delta value to counter aggregations
- Fixed missing mutex unlock

### CHESTER Current
- Added shell commands for channel calibration
- Improved LoRaWAN support
- Fixed calibration range, added downlink watchdog

### CHESTER Meteo
- Added CHESTER Meteo M variant (Modbus RTU: Lambrecht, Sensecap/OPM sensors)
- Added soil sensor support
- Added LoRaWAN support
- Improved pyranometer support

### CHESTER Scale
- Added LoRaWAN (LRW) support

### CHESTER Motion
- Added as a new catalog application: PIR-based motion detection

### CHESTER wM-Bus
- Added as a new catalog application
- Added enroll (teach) mode for device pairing
- Added scan all with cloud-decode config support
- Added shell send command

---

## v3.3.0 (2025-07-14)

### SDK / common
- Updated all catalog apps to v3.3.0
- BLE tag subsystem improvements: increased tag slots to 32, reduced RAM impact, improved enroll behavior
- Configuration subsystem: added factory reset, HEX config item, per-item parse callback
- Fixed mutex deadlocks in BLE tag aggregation across all applications
- LoRaWAN: fixed keys to use HEX config item, fixed datarate range

### CHESTER Clime
- Added project generator integration
- Added LoRa support for IAQ variant
- Fixed thermocouple #ifdef guards

### CHESTER Control
- Ported to HARDWARIO Cloud with project generator
- Added X4 line threshold values
- 6x button press enables X9 outputs

### CHESTER Current
- Ported to HARDWARIO Cloud with project generator
- Added ChirpStack decoder

### CHESTER Push
- Ported to HARDWARIO Cloud with project generator

### CHESTER Range
- Ported to HARDWARIO Cloud with BLE tag support

### CHESTER Scale
- Ported to HARDWARIO Cloud

### CHESTER demo
- Added network parameters and BLE support

---

## v3.0.0 (2024-07-17)

### SDK / common
- **Major release**: Migration from the Cloud Legacy protocol to the HARDWARIO Cloud protocol
- Introduced project generator (`west chester-update`) for variant management
- Added LTE v2 subsystem with state machine architecture
- Added GNSS support
- Added LED fading sequencer
- VERSION files introduced for all applications
- BLE tag subsystem: early scan stop, configurable scan duration

### CHESTER Clime
- First application ported to HARDWARIO Cloud
- Added 1-Wire in default variant

### CHESTER Meteo
- Ported to HARDWARIO Cloud
- Added pyranometer support (Meteo P variant)
