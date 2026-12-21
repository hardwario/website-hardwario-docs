---
title: Firmware and protocol
description: "What the GLIDER firmware is built on and how the device talks to GLIDER Cloud over CoAP and DTLS with JSON-RPC 2.0 messages."
title_meta: "Firmware and protocol (GLIDER)"
---

# Firmware and protocol

This page gives an overview of the GLIDER firmware and of the protocol between the device and **GLIDER Cloud**. HARDWARIO builds and releases the firmware; you do not need to build it to use the device.

## Platform

- **System on chip:** Nordic **nRF9151** with an Arm Cortex-M33. Its modem supports LTE-M and NB-IoT; the firmware connects over LTE-M only.
- **SDK:** nRF Connect SDK v3.4.0 with the Zephyr RTOS.
- **Security:** the application runs as a non-secure image next to TF-M (Trusted Firmware-M).
- **Bootloader:** MCUboot starts a new image on trial and returns to the previous version when the new one fails.

## Connection to GLIDER Cloud

GLIDER connects directly to GLIDER Cloud, with no gateway and no message broker in between.

- **Transport:** CoAP over DTLS 1.2 with the cipher suite `TLS_PSK_WITH_AES_128_CCM_8` and Connection ID, on UDP port 5684.
- **Key:** each device has its own 16-byte pre-shared key. It is stored in the modem key store, never in the application flash.
- **Identity:** the device identifies itself with its IMEI.
- **Message queue:** while the connection is down, up to 14 messages and 4 alarms wait in a queue and the device sends them once it reconnects.

The device runs in one of two power modes, `low_latency` and `low_power`. GLIDER Cloud shows them as **Low latency** and **Low power** in the **Power mode** setting; its third value, **Automatic**, picks one of the two. In `low_latency` the connection stays open and commands from the cloud apply at once; in `low_power` the device sleeps and wakes up at a set interval.

## Messages

Messages use JSON-RPC 2.0. The heartbeat is the exception: it is an empty request.

| Direction | Message | Purpose |
|---|---|---|
| Device → cloud | `device_status` | Device state: after a start, at the start of every connection and when the power mode or its interval changes |
| Device → cloud | `device_report` | Periodic data |
| Device → cloud | `device_alert` | Alarms from inputs, thermometers, power, the APN settings and scripts |
| Device → cloud | Command answer | Result of a command from the cloud |
| Cloud → device | `set_output` | Switch an output |
| Cloud → device | `set_counter` | Set a pulse counter |
| Cloud → device | `update_settings` | Tells the device that the settings changed; the device then downloads them |

The firmware also has messages for user scripts: `script_uplink`, `script_message` and `update_script`.

## Firmware updates

The device downloads new firmware versions over the air by itself. See [Firmware flashing](firmware-flashing.md).
