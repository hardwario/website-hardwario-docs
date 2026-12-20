---
slug: nats
title: NATS connector
description: "Publish device messages from HARDWARIO Cloud to your NATS server, without JetStream."
---

# NATS connector

Use a NATS connector when your system listens on a **NATS** server and a missed message does not matter, for
example a live view. HARDWARIO Cloud publishes the messages of your devices to the server in order; the server
passes them on to whoever listens at that moment and keeps nothing.

:::tip
When every message must arrive, even while your application is down, use a
[**NATS JetStream**](jetstream.md) connector instead: the stream keeps each message until it is read.
:::

What all broker connectors share (flows, tags, payload, transformation, queue) is described in
[**Message broker connectors**](brokers.md). This page covers what is specific to NATS.

## Before you begin

- A space in HARDWARIO Cloud with devices that send messages. See [**Getting started**](/cloud/first-steps).
- A tag on those devices, or the decision to forward every device of the space. See [**Tags**](/cloud/tags).
- A NATS server that the Cloud can reach from the internet, its address and, if it needs one, a username and
  password or a token.

## Create the connector

1. Open **CONNECTORS** in the left sidebar, click **+ NEW CONNECTOR** and choose **NATS**.
2. Enter a **NAME**, pick the **FLOWS** and the devices (**TAGS** or **All devices in the space**).
   See [**Flows**](brokers.md#flows).
3. Fill in **CONNECTION** (below) and click **TEST CONNECTION**.
4. Check **TOPICS & PAYLOAD** (below).
5. Click **CREATE**.

## Connection

| Field | Description |
|---|---|
| **SERVER** | `nats://` or `tls://`, for example `nats://broker.example.com:4222` |
| **FALLBACK SERVERS** | Tried after the server, in this order, on each connect. At most 4, with TLS like the server. **ADD FALLBACK SERVER** |
| **LOGIN** | **None**, **Username and password**, or **Token** |

<div className="screenshot-narrow">

![The Connection section of a NATS connector with a fallback server and Token login](../images/connector-nats-connection.png)

</div>

A `nats://` server that requires TLS gets it with the system CAs. A custom CA or a client certificate needs a
`tls://` server. With a login and a server without TLS, the form warns that the login goes over the network
unencrypted.

## Subjects

NATS uses subjects instead of topics, with dots as separators. Leave a subject empty to use the default.
Variables are listed in [**Topics and subjects**](brokers.md#topics-and-subjects).

| Field | Used for | Default |
|---|---|---|
| **PUBLISH SUBJECT** | Messages from the device | `hwio.{space_id}.{device_id}.up.{type}` |
| **OUTCOME SUBJECT** | Outcomes of downlinks, commands and configurations (acknowledged or cancelled) | `hwio.{space_id}.{device_id}.state.{type}` |
| **SUBSCRIBE SUBJECT** | Downlinks, commands and configurations your system sends to a device | `hwio.{space_id}.{device_id}.down.{type}` |
| **RESPONSE SUBJECT** | Answers to requests, with **Answer requests** on | `hwio.{space_id}.{device_id}.resp.{type}` |

**SUBSCRIBE SUBJECT** and **RESPONSE SUBJECT** are used only when a **To device** flow is selected. See
[**Send to a device**](brokers.md#send-to-a-device).

## Sending to the server

A NATS connector publishes without JetStream: the server keeps nothing, and core NATS cannot tell whether the
message reached anyone. **MAXIMUM TIME IN THE QUEUE** works as described in [**The queue**](brokers.md#the-queue).

## Test the connector

Subscribe to the publish subject with the [NATS CLI](https://github.com/nats-io/natscli) and wait for a
message from a device. For every device of the space:

```bash
nats sub --server 'nats://broker.example.com:4222' --token '<token>' \
  'hwio.<space_id>.*.up.data'
```

The `*` wildcard stands for any device. Under **Examples**, the connector form shows the same command with the
IDs of your space and a device already filled in. It never shows a password, a token or the TLS files:
replace the `<…>` placeholders yourself.
