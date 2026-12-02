---
slug: initial-configuration
title: Initial configuration
description: "Connect to a new GAUGER over Ethernet at 192.168.255.1 or its Wi-Fi access point at 192.168.254.1, with every configuration option, JSON key and default."
---

# Initial configuration

After first powering up the device, connect to the device.

Connecting through Ethernet is done by plugging in the cable and configuring your computer to be on the `192.168.255.0/24` network (using the address `192.168.255.1` is not allowed). Then you can navigate to the `192.168.255.1` address in your web browser to access the Web UI.

Connecting through Wi-Fi is done by connecting to the device’s Access Point. The SSID is in the following format: `hardwario-gauger-IDIDIDIDIDID`. The default password is `12345678`. After connecting to the Wi-Fi network, you will automatically be assigned an IP address. Then you can access the device at `192.168.254.1`.

## Configuration options

| Name                     | JSON Key                      | Type    | Default value | Description                               |
| :----------------------- | :---------------------------- | :------ | :------------ | :---------------------------------------- |
| Device name              | `device_name`                 | String  |               | Hostname of the device                    |
| Password                 | `password`                    | String  |               | Password for the Web UI                   |
| Web server status        | `enable_server`               | Bool    | true          | If false, HTTP server is disabled         |
| Ethernet status          | `eth.enabled`                 | Bool    | true          | If false, Ethernet is disabled            |
| Ethernet DHCP client     | `eth.net.dhcp`                | Bool    | false         | If true, DHCP client is enabled           |
| Ethernet IP address      | `eth.net.ip`                  | IP      | 192.168.255.1 | IP address of the Ethernet interface      |
| Ethernet Netmask         | `eth.net.netmask`             | IP      | 255.255.255.0 | Mask of the Ethernet interface            |
| Wi-Fi Mode                | `wifi.enabled`                | Bool    | true          | If true, Wi-Fi is enabled                  |
| Wi-Fi Mode                | `wifi.station`                | Bool    | false         | If true, Wi-Fi is in station mode, else AP |
| Wi-Fi DHCP server status  | `wifi.net.dhcp`               | Bool    | true          | If true, Wi-Fi DHCP is enabled             |
| Wi-Fi IP address          | `wifi.net.ip`                 | IP      | 192.168.254.1 | IP address of the Wi-Fi interface          |
| Wi-Fi Netmask             | `wifi.net.netmask`            | IP      | 255.255.255.0 | Mask of the Wi-Fi interface                |
| Input #N Active filter   | `inputs[n].active_duration`   | Integer | 20            | Active filter duration in ms              |
| Input #N Inactive filter | `inputs[n].inactive_duration` | Integer | 20            | Inactive filter duration in ms            |
| Modbus Port              | `modbus.port`                 | Integer | 502           | Port of the Modbus server                 |
| Modbus Status            | `modbus.enabled`              | Bool    | true          | If true, Modbus is enabled                |

## Input filters

`inputs[n].active_duration` and `inputs[n].inactive_duration` are in milliseconds. An input must stay active (or inactive) for at least this time before the activation (or deactivation) is counted. Shorter pulses are ignored as bounce.

The default is 20 ms. The allowed range is 5 to 86,400,000 ms (24 hours). The value 0 is not accepted, so the filter cannot be switched off.
