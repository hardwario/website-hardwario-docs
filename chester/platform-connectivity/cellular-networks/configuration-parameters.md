---
slug: configuration-parameters
title: Configuration parameters
description: "Reference of every CHESTER lte config parameter: antenna, network mode, band lock, PLMN, APN, authentication, credentials and server IP address."
---
import Image from '@theme/IdealImage';

# Configuration parameters

This chapter describes every `lte config` parameter, the values it accepts and when to change it. For ready-made settings per SIM card provider, see [**SIM Card Setup**](sim-card-setup.md).

All parameters are displayed with `lte config show` and stored with `config save`.

---

## `antenna` – antenna type
Defines the type of antenna connected to the device:

- `internal`: Use the built-in antenna.
- `external`: Use an externally connected antenna.

---

## `mode` – network mode selection
Specifies the preferred network connectivity modes and their priority:

- `lte-m,nb-iot`: Prefer **LTE-M**, fallback to NB-IoT.
- `nb-iot,lte-m`: Prefer **NB-IoT**, fallback to LTE-M.
- `lte-m`: Use **LTE-M only**.
- `nb-iot`: Use **NB-IoT only**.

> ⚠️ Ensure the selected mode is supported by your SIM card and the local network operator.

---

## `bands` – frequency band lock
Restricts the modem to a subset of the supported frequency bands:

- Leave empty (`""`) to let the modem **scan all supported bands**. This is the default and the recommended setting.
- Enter the band numbers separated by commas, without spaces (for example `"3,8,20"`), to lock the modem to those bands only.

Locking the bands shortens the initial network search, but the device will **not** register if the operator uses a band that is not in the list. Only set it once you have confirmed the bands used at the deployment site with your operator.

---

## `network` – PLMN selection
Forces registration to a specific operator, identified by its **PLMN ID** (MCC + MNC, for example `23003`):

- Leave empty (`""`) for **automatic** operator selection. This is the default.
- Enter a PLMN ID to force **manual** selection, which is typically needed for roaming SIM cards that would otherwise attach to an unsuitable partner network.

The PLMN IDs of the roaming partners used by the **HARDWARIO** Vodafone SIM cards are listed in the [**Vodafone SIM EU28+2**](vodafone-coverage.md) table.

---

## `apn` – network APN (access point name)
Defines the APN required to connect to the mobile network:

- The **APN** is provided by the **SIM card provider**.
- Leave empty for **auto-configuration**, if supported by the network and modem.

---

## `auth` – authentication method
Defines the method of APN authentication:

- `"none"`: No authentication.
- `"pap"`: Use PAP authentication (if supported).
- `"chap"`: Use CHAP authentication (if supported).

> If your SIM does not require authentication, use `"none"`.

---

## `username` – APN username
The username used for APN authentication.  
Leave empty (`""`) if authentication is not required.

---

## `password` – APN password
The password used for APN authentication.  
Leave empty (`""`) if authentication is not required.

---

## `addr` – server IP address {#addr--static-ip-address}
The IP address of the server that CHESTER sends its data to:

- `192.168.192.4`: HARDWARIO Cloud for the Vodafone SIM cards supplied by HARDWARIO. This is the default.
- `157.245.24.13`: HARDWARIO Cloud over the public internet, for SIM cards of other providers.

---

## `attach-policy` – attach retry policy
Sets how CHESTER repeats the attach to the network when it does not succeed. It tries in a cycle of attempts (5, 5 and 50 minutes) and then pauses:

- `aggressive`: no pause
- `periodic-2h` (default), `periodic-6h`, `periodic-12h`, `periodic-1d`: the cycle repeats every 2, 6 or 12 hours or once a day
- `progressive`: the pauses grow step by step from one hour to a week

---

## `modemtrace` – modem trace
Turns on the trace of the LTE modem for troubleshooting (default `false`). It raises the consumption, so turn it off after use; see [**Diagnostics**](diagnostics.md#modem-trace).

---

## Cloud legacy configuration {#legacy-cloud-v1-configuration}

For our [HARDWARIO Cloud Legacy](https://legacy.hardwario.cloud) firmwares (usually **CHESTER** catalogue firmware version 2.x.x) you need different values for these two config items:

- **IP** with Vodafone SIM card: `lte config addr 192.168.168.1`
- **IP** with non-Vodafone SIM card: `lte config addr 165.227.146.193`
- **APN**: `lte config apn hardwario.com`

Notice the APN has a `.com` suffix, and the IP leads to the Cloud Legacy UDP server.

Don't forget to **save configuration changes by typing `config save`.**
