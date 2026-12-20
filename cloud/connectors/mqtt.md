---
slug: mqtt
title: MQTT connector
description: "Publish device messages from HARDWARIO Cloud to your MQTT 5 broker, and take downlinks from it."
---

# MQTT connector

Use an MQTT connector when your system reads its data from an **MQTT 5** broker. HARDWARIO Cloud publishes
the messages of your devices to the broker in order, and can take downlinks, commands and configurations
for the devices from it.

What all broker connectors share (flows, tags, payload, transformation, queue) is described in
[**Message broker connectors**](brokers.md). This page covers what is specific to MQTT.

## Before you begin

- A space in HARDWARIO Cloud with devices that send messages. See [**Getting started**](/cloud/first-steps).
- A tag on those devices, or the decision to forward every device of the space. See [**Tags**](/cloud/tags).
- An MQTT 5 broker that the Cloud can reach from the internet, its address and, if it needs one,
  a username and password or a client certificate.

## Create the connector

1. Open **CONNECTORS** in the left sidebar, click **+ NEW CONNECTOR** and choose **MQTT**.
2. Enter a **NAME**, pick the **FLOWS** and the devices (**TAGS** or **All devices in the space**).
   See [**Flows**](brokers.md#flows).
3. Fill in **CONNECTION** (below) and click **TEST CONNECTION**.
4. Check **TOPICS & PAYLOAD** and **SENDING TO THE BROKER** (below).
5. Click **CREATE**.

## Connection

| Field | Description |
|---|---|
| **SERVER** | `mqtt://` for a plain connection, `mqtts://` for TLS, for example `mqtts://broker.example.com:8883` |
| **CLIENT ID** | Client identifier on the broker. Variables `{connector_id}` and `{space_id}`. Empty means `hwio-{connector_id}`. |
| **KEEP ALIVE (SECONDS)** | MQTT keep-alive interval. Default `30`. |
| **LOGIN** | **None**, or **Username and password** |

<div className="screenshot-narrow">

![The Connection section of an MQTT connector with an mqtts:// server and the TLS fields](../images/connector-mqtt-connection.png)

</div>

:::caution
Two connections with the same client ID keep pushing each other off the broker. Give every connector,
and every other client of your broker, its own client ID.
:::

### TLS

With an `mqtts://` server, the form shows the TLS settings. The Cloud always verifies the server certificate:
against the CA you load, or against the system CAs when you load none.

| Field | Description |
|---|---|
| **CA CERTIFICATE** | The CA that signed your broker's certificate, when it is not a public one. **LOAD FROM FILE** |
| **SERVER NAME FOR TLS** | When the name in the server certificate differs from the address in **SERVER** |
| **CLIENT CERTIFICATE** and **CLIENT KEY** | For a broker that authenticates clients by certificate. **LOAD FROM FILE** |

### Test the connection

**TEST CONNECTION** connects with the connector's client ID followed by `-test`, so a test never takes over
the session of a running connector.

## Topics

Leave a topic empty to use the default. Variables are listed in [**Topics and subjects**](brokers.md#topics-and-subjects).

| Field | Used for | Default |
|---|---|---|
| **PUBLISH TOPIC** | Messages from the device | `hwio/{space_id}/{device_id}/up/{type}` |
| **OUTCOME TOPIC** | Outcomes of downlinks, commands and configurations (acknowledged or cancelled) | `hwio/{space_id}/{device_id}/state/{type}` |
| **SUBSCRIBE TOPIC** | Downlinks, commands and configurations your system sends to a device | `hwio/{space_id}/{device_id}/down/{type}` |
| **RESPONSE TOPIC** | Answers to requests, with **Answer requests** on | `hwio/{space_id}/{device_id}/resp/{type}` |

**SUBSCRIBE TOPIC** and **RESPONSE TOPIC** are used only when a **To device** flow is selected. See
[**Send to a device**](brokers.md#send-to-a-device).

## Sending to the broker

| Field | Description |
|---|---|
| **DEFAULT QOS** | **1**: the broker confirms each message (default). **0**: the broker does not confirm. |
| **Retain messages by default** | The broker keeps the last message of each topic for new subscribers. Off by default. |
| **MAXIMUM TIME IN THE QUEUE** | From `1h` to `30d`; an older message expires instead of being sent. Empty means `7d`. |

<div className="screenshot-narrow">

![The Sending to the broker section of an MQTT connector](../images/connector-mqtt-sending.png)

</div>

A transformation script can set `qos` and `retain` for each message; see
[**The transformation script**](brokers.md#the-transformation-script).

## Test the connector

Subscribe to the publish topic with any MQTT client and wait for a message from a device. With
[Mosquitto](https://mosquitto.org/)'s `mosquitto_sub`, for every device of the space:

```bash
mosquitto_sub -h broker.example.com -p 8883 --tls-use-os-certs \
  -u '<username>' -P '<password>' \
  -t 'hwio/<space_id>/+/up/data' -v
```

The `+` wildcard stands for any device.

To send a downlink to a device and wait for the answer, use `mosquitto_rr` (MQTT 5):

```bash
mosquitto_rr -h broker.example.com -p 8883 --tls-use-os-certs \
  -u '<username>' -P '<password>' \
  -V 5 -q 1 -t 'hwio/<space_id>/<device_id>/down/data' -e 'my-app/reply' -m '<payload>' \
  -D publish user-property Hwio-Request-Id req-1
```

Under **Examples**, the connector form shows these commands with the IDs of your space and a device already
filled in. It never shows a password, a token or the TLS files: replace the `<…>` placeholders yourself.
