---
title: Developer mode and diagnostics
description: "How to read the GLIDER log over the USB-C service port, what GLIDER Cloud shows about a device and which shell commands a development image offers."
title_meta: "Developer mode and diagnostics (GLIDER)"
---

# Developer mode and diagnostics

What you can see on GLIDER depends on the firmware image. A production unit sends only a log over its service port, and you follow its state in **GLIDER Cloud**. A development image adds an interactive shell.

## Service port

The USB-C service port is galvanically isolated (ISO6721 isolator and FT231X USB-to-serial converter). Connect it to a computer with a USB-C cable and open the serial port in a terminal with these settings: **115200 baud, 8 data bits, no parity, 1 stop bit (8N1)**.

- **Linux:** `picocom -b 115200 /dev/ttyUSB0`
- **macOS:** `screen /dev/cu.usbserial-<id> 115200`
- **Windows:** PuTTY, connection type **Serial**, the COM port from Device Manager and speed 115200

## Production units

A production image has no shell. The service port only sends log messages of the warning and error levels.

GLIDER Cloud shows:

- **State:** each device on the **Devices** page is **Online**, **Sleeping**, **Offline** or **Not yet connected**.
- **Logs:** the **Logs** page lists the messages from the device and can filter them by type, for example **Status**, **Report**, **Alert** and **Command result**.

## Development images

A development image has a shell on the service port. All commands start with `glider`. Type `glider` alone, or a group such as `glider modem`, to list the commands; Tab completes them.

:::warning
The shell has no authentication. Anyone with access to the service port can change the server, the device key and the settings, and switch the outputs. That is why production images do not contain it.
:::

Most of the commands below only read the state of the device. The exceptions are `glider temp scan`, `glider fota check` and `glider reboot`.

| Command | What it shows |
|---|---|
| `glider version` | Firmware version |
| `glider hw` | Hardware: number of inputs, outputs and thermometers, limits and the 1-Wire thermometers found |
| `glider uptime` | Time since start in seconds |
| `glider time` | Current time in UTC and in local time |
| `glider modem info` | IMEI, IMSI, ICCID, modem firmware, IP address, band and RSRP |
| `glider modem status` | Whether the device is connected to the LTE network |
| `glider link status` | Connection to GLIDER Cloud: state, number of handshakes, power mode and messages waiting |
| `glider queue status` | Connection state and the number of messages and alarms waiting to be sent |
| `glider settings get` | Main settings such as `server_host`, `device_id`, `power_mode` and `report_interval` |
| `glider input status` | Last state of each input |
| `glider counter status` | State and total of each pulse counter |
| `glider temp scan` | Searches the 1-Wire bus again and lists the thermometers found. When the set has changed, the device reports it to GLIDER Cloud |
| `glider temp read` | Temperature of each thermometer with a valid reading, in °C |
| `glider power status` | Mains power, battery and the low battery threshold |
| `glider fota status` | Whether a firmware update check or download is running |
| `glider fota check` | Asks for a new firmware version at once (see [Firmware flashing](firmware-flashing.md)) |
| `glider reboot` | Saves the counters and the waiting alarms, tells GLIDER Cloud about the restart when connected, and restarts the device |
