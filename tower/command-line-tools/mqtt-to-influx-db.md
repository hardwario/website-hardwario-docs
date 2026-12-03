---
slug: mqtt-to-influx-db
title: MQTT storage
description: "Install mqtt2influxdb to store TOWER sensor data from MQTT in InfluxDB 3, or version 1.5.2 for InfluxDB 1.x; configure, test and run it as a service."
---
import Image from '@theme/IdealImage';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

For storing data from our sensors we like to use **InfluxDB, a time-series database**. As a bridge between **MQTT** and **InfluxDB**, we created a `mqtt2influxdb`. A tool that connects to **InfluxDB** and **MQTT broker** and by user-defined config subscribes to MQTT topics and stores data from messages.

:::info

The current `mqtt2influxdb` (2.x) stores the data in **InfluxDB 3**. For **InfluxDB 1.x**, install version 1.5.2, see [**InfluxDB 1.x**](#influxdb-1x).

:::

## Installation

### With uv (recommended)

[**uv**](https://docs.astral.sh/uv/) installs the tool into its own environment together with the Python it needs, so you don't have to deal with Python versions or virtual environments.

First install uv:

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
</Tabs>

Then install the tool:

```bash
uv tool install mqtt2influxdb
```

To upgrade to the latest version, run `uv tool upgrade mqtt2influxdb`. If your terminal does not find the `mqtt2influxdb` command after installation, run `uv tool update-shell` and open a new terminal.

### With pip

:::caution

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

You need [**Python and pip installed and in system PATH**](https://www.tutorialspoint.com/how-to-install-python-in-windows) on your device for you to be able to get **mqtt2influxdb**

</TabItem>
<TabItem value="linux" label="Linux">

You need [**Python**](https://www.python.org/downloads/) and [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-linux/) installed and in system **PATH** on your device for you to be able to get **mqtt2influxdb**

</TabItem>
<TabItem value="macOS" label="macOS">

You need [**Python**](https://www.python.org/downloads/) and [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-macos/) installed and in system **PATH** on your device for you to be able to get **mqtt2influxdb**

</TabItem>
</Tabs>

:::

```bash
pip install --upgrade mqtt2influxdb
```

## Configuration

Create the directory for the configuration file:

```
sudo mkdir /etc/hardwario
```

To create the configuration file, you can use any text editor, in this tutorial we will use `nano`:

```bash
sudo nano /etc/hardwario/mqtt2influxdb.yml
```

:::tip

In `nano`, you can save changes by pressing the key combination `Ctrl + O` and exit editor by pressing `Ctrl + X`.

:::

In the `influxdb` section, fill in the address of your InfluxDB 3, its API token, the organization and the bucket for the data. The `points` section says which MQTT topics go to which measurements.

<details>
<summary>
<b>
Configuration File Snippet
</b>
</summary>

  ```yaml
  mqtt:
    host: 127.0.0.1
    port: 1883

  influxdb:
    host: localhost
    port: 8181
    token: your-api-token
    org: your-organization
    bucket: node

  points:
    - measurement: temperature
      topic: node/+/thermometer/+/temperature
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: relative-humidity
      topic: node/+/hygrometer/+/relative-humidity
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: illuminance
      topic: node/+/lux-meter/0:0/illuminance
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: pressure
      topic: node/+/barometer/0:0/pressure
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: co2
      topic: node/+/co2-meter/-/concentration
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: voltage
      topic: node/+/battery/+/voltage
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: button
      topic: node/+/push-button/+/event-count
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: tvoc
      topic: node/+/voc-lp-sensor/0:0/tvoc
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: tvoc
      topic: node/+/voc-sensor/0:0/tvoc
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
  ```

</details>

:::note

In the section `tags`, you can use identifiers, e.g.: `tags: room: bedroom`

:::

To test if your configuration file works, run:

```
mqtt2influxdb -c /etc/hardwario/mqtt2influxdb.yml --test
```

It prints `Configuration file is valid.` when the configuration is correct.

## Running as a service

To run `mqtt2influxdb` in the background and after a reboot, you can use PM2. With `-d`, the tool waits and tries again when a connection fails instead of exiting:

```
pm2 start "$(which mqtt2influxdb)" --name "mqtt2influxdb" --interpreter none -- -c /etc/hardwario/mqtt2influxdb.yml -d
pm2 save
```

## InfluxDB 1.x

For InfluxDB 1.x, install version 1.5.2 (with pip: `pip install mqtt2influxdb==1.5.2`):

```bash
uv tool install mqtt2influxdb==1.5.2
```

Its configuration has the name of the database instead of the token, the organization and the bucket; the `mqtt` and `points` sections are the same:

```yaml
influxdb:
  host: 127.0.0.1
  port: 8086
  database: node
```
