---
slug: /sdk-v4-1-compatibility-notes
title: SDK v4.1.0 Compatibility Notes
description: "Breaking changes in CHESTER SDK v4.1.0: removed firmware variants, new cloud payload keys, LoRaWAN decoder updates and changed SDK APIs."
---

# CHESTER SDK v4.1.0 compatibility notes

CHESTER SDK **v4.1.0** changes the cloud data format, the published firmware variants and some SDK APIs. This page lists every change that may need action when you update, and what to do about it. For the full list of changes, see the [v4.1.0 release notes](/chester/catalog-applications/changelog#v410).

## Catalog applications {#catalog-applications}

- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: the firmware variants CHESTER Control Z, Control 8Ch Z, Current Z, Meteo Z, Range Z and Scale Z are no longer built (the base firmware covers CHESTER-Z, and Control 8Ch Z is now `com.hardwario.chester.app.control.8ch`). See [ctr_power](#ctr_power).
- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: the cloud CBOR payload moves `system.voltage_rest/voltage_load/current_load` to `power.system.*` and replaces the `backup` group with `power.external` (source, line state, line/backup voltage, events). See [ctr_power](#ctr_power).
- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: the app parameters `backup-report-connected` and `backup-report-disconnected` are removed in favour of `power config report-connected` / `report-disconnected`, and stored values are not migrated (both fall back to `true`). See [ctr_power](#ctr_power).
- **[CHESTER Push](https://github.com/hardwario/chester-sdk/commit/4f6bbc934)**: the CHESTER Push FM firmware (`com.hardwario.chester.app.push.fm`) is removed, and its behavior is merged into the CHESTER Push firmware (`com.hardwario.chester.app.push`).
  - Update Push FM devices to the CHESTER Push firmware (`com.hardwario.chester.app.push`) and set `app config led-mode single` for the former FM behaviour.
- **[CHESTER Serial](https://github.com/hardwario/chester-sdk/commit/a24859eeb)**: the CHESTER Serial LoRaWAN uplink can carry several devices and needs the new decoder (`cs-decoder.js`).
  - Update the decoder; decoded keys: `device` → `devices[]`, `device_index` → `device_count`.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/f2c87c4aa)**: the CHESTER Control LoRaWAN decoder omits unmeasured values instead of returning `null`, an uplink may lack some groups when full, and channels 5–8 (`inputs_b`) can arrive in a separate uplink.
  - Update the decoder; keys that are now omitted instead of `null`: `voltage_rest`, `voltage_load`, `current_load`, `orientation`, `therm_temperature`, `hygro_temperature`, `hygro_humidity`, `inputs_*[].voltage`, `inputs_*[].current`.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/3ac909427)**: a CHESTER Control in LoRaWAN Class C with CHESTER-X4 switches to Class A when the 24 V supply is lost (no downlinks on battery) and back to Class C when it returns.
  - Update the decoder (`cs-decoder.js`) to decode the new status uplink on fPort 4 and to encode the output commands.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/b639345b0)**: the CHESTER Control sends trigger events and counter series on LoRaWAN fPort 3, and `trigger-report-active` / `trigger-report-inactive` now default to `true`.
  - Update the decoder (`cs-decoder.js`) to decode fPort 3.
- **[CHESTER Control](https://github.com/hardwario/chester-sdk/commit/2440888e4)**: the CHESTER Control LoRaWAN header bit 3 now marks the external power block (`backup`) instead of hygro, and needs the new decoder (`cs-decoder.js`).
- **[CHESTER Serial](https://github.com/hardwario/chester-sdk/commit/2440888e4)**: the CHESTER Serial LoRaWAN uplink (payload v4) sends energies as U32 Wh instead of Float16 and needs the new decoder (`cs-decoder.js`).

## SDK API {#sdk-api}

- **[ctr_power](https://github.com/hardwario/chester-sdk/commit/638f3c636)**: `ctr_z_set_handler()`, `ctr_x4_set_handler()` and `ctr_x10_set_handler()` now add a handler (at most three) instead of replacing the previous one.
- **[ctr_ble_tag](https://github.com/hardwario/chester-sdk/commit/cd9b1ed70)**: `CONFIG_CTR_BLE_TAG` no longer selects `CONFIG_CTR_BUF`, and the `CTR_BLE_TAG_DISCOVER_TIMEOUT_SEC_*` macros were renamed to `CTR_BLE_TAG_SCAN_TIMEOUT_SEC_*` / `CTR_BLE_TAG_DISCOVERY_TIMEOUT_SEC_DEFAULT`.
- **[ctr_ble_tag](https://github.com/hardwario/chester-sdk/commit/cd9b1ed70)**: `CONFIG_CTR_BLE_TAG_32_SLOTS` is deprecated in favour of `CONFIG_CTR_BLE_TAG_SLOTS` (still honoured for now).
  - Replace `CONFIG_CTR_BLE_TAG_32_SLOTS=y` with `CONFIG_CTR_BLE_TAG_SLOTS=32` (default 8, range 1–32).
- **ctr_lte_v2** ([1d15e607c](https://github.com/hardwario/chester-sdk/commit/1d15e607c), [25d09dc71](https://github.com/hardwario/chester-sdk/commit/25d09dc71), [b9041ecba](https://github.com/hardwario/chester-sdk/commit/b9041ecba)): `ctr_lte_v2_send_recv()` no longer returns `-EFAULT`, `-ECONNRESET` or `-ENETDOWN` but `-ETIMEDOUT`, `-EBUSY`, `-ENOTCONN` and `-EINVAL`, and its timeout is now a deadline for the whole exchange.

## ctr_power {#ctr_power}

The new `ctr_power` subsystem detects the external power source at runtime (CHESTER-Z, CHESTER-X4 A/B or CHESTER-X10) and handles it the same way in every application, replacing the separate Z firmware variants.

- **Z variants**: devices on a Z variant can be updated to the corresponding base firmware, which now detects CHESTER-Z on its own.
- **Source selection**: with `power config source auto` (the default), CHESTER-Z wins when present; otherwise exactly one of CHESTER-X4 A, X4 B or X10 must be in the build, else no source is used.
  - For a setup with more than one of these modules, check the selected source with `power show` and, if it is wrong, set it with `power config source <ctr-z|ctr-x4-a|ctr-x4-b|ctr-x10|none>`.
- **Configuration**: `app config backup-report-connected` → `power config report-connected`, `app config backup-report-disconnected` → `power config report-disconnected`; old values are not migrated (both default to `true`).
- **CBOR keys**, all applications: `system.voltage_rest` → `power.system.voltage_rest`, `system.voltage_load` → `power.system.voltage_load`, `system.current_load` → `power.system.current_load`.
- **CBOR keys**, former Z variants only: `backup.line_voltage` → `power.external.line_voltage`, `backup.batt_voltage` → `power.external.backup_voltage`, `backup.state` → `power.external.line`, `backup.events[].type` → `power.external.events[].line`; new `power.external.source`, and `line` can also be `unknown`.
