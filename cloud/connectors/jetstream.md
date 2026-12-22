---
slug: jetstream
title: NATS JetStream connector
description: "Publish device messages from HARDWARIO Cloud into a NATS JetStream stream, which takes and confirms each one."
---

# NATS JetStream connector

Use a NATS JetStream connector when your system reads from a **NATS** server with **JetStream** and must not
lose a message. HARDWARIO Cloud publishes the messages of your devices in order into a stream, which takes and
confirms each one. Your application reads them when it is ready, also after a restart.

What all broker connectors share (flows, tags, payload, transformation, queue) is described in
[**Message broker connectors**](brokers.md). This page covers what is specific to JetStream.

## Before you begin

- A space in HARDWARIO Cloud with devices that send messages. See [**Getting started**](/cloud/first-steps).
- A tag on those devices, or the decision to forward every device of the space. See [**Tags**](/cloud/tags).
- A NATS server with JetStream that the Cloud can reach from the internet, its address and, if it needs one,
  a username and password or a token.
- A stream on that server whose subjects cover the publish subject below, for example `hwio.>`.
  You create the streams on your server; the connector does not create them.

## Create the connector

1. Open **CONNECTORS** in the left sidebar, click **+ NEW CONNECTOR** and choose **NATS JETSTREAM**.
2. Enter a **NAME**, pick the **FLOWS** and the devices (**TAGS** or **All devices in the space**).
   See [**Flows**](brokers.md#flows).
3. Fill in **CONNECTION** (below) and click **TEST CONNECTION**.
4. Check **TOPICS & PAYLOAD** and **SENDING TO THE BROKER** (below).
5. Click **CREATE**.

## Connection

| Field | Description |
|---|---|
| **SERVER** | `nats://` or `tls://`, for example `nats://broker.example.com:4222` |
| **FALLBACK SERVERS** | Tried after the server, in this order, on each connect. At most 4, with TLS like the server. **ADD FALLBACK SERVER** |
| **LOGIN** | **None**, **Username and password**, or **Token** |

The connection works as for the [**NATS connector**](nats.md#connection). A `nats://` server that requires TLS
gets it with the system CAs; a custom CA or a client certificate needs a `tls://` server.

## Subjects and streams

Leave a field empty to use the default. Variables are listed in
[**Topics and subjects**](brokers.md#topics-and-subjects).

| Field | Used for | Default |
|---|---|---|
| **PUBLISH SUBJECT** | Messages from the device | `hwio.{space_id}.{device_id}.up.{type}` |
| **OUTCOME SUBJECT** | Outcomes of downlinks, commands and configurations (acknowledged or cancelled) | `hwio.{space_id}.{device_id}.state.{type}` |
| **DOWNLINKS STREAM** | Stream the connector takes downlink requests from. Required with a **To device** flow. | `HWIO_DOWNLINKS` |
| **SUBSCRIBE SUBJECT** | Downlinks, commands and configurations your system sends to a device | `hwio.{space_id}.{device_id}.down.{type}` |
| **RESPONSE SUBJECT** | Answers to requests, with **Answer requests** on | `hwio.{space_id}.{device_id}.resp.{type}` |

**DOWNLINKS STREAM**, **SUBSCRIBE SUBJECT** and **RESPONSE SUBJECT** are used only when a **To device** flow
is selected. See [**Send to a device**](brokers.md#send-to-a-device).

<div className="screenshot-narrow">

![The To device fields and the Sending to the broker section of a NATS JetStream connector](../images/connector-jetstream-downlinks.webp)

</div>

## Set up the downlinks stream

The downlinks stream holds the requests for your devices while the Cloud is not connected. You create it on
your server; the Cloud creates and deletes only its own consumer on it, named `hwio-<connector_id>`. The form
shows the same steps under **How to set up the stream**.

1. Create the stream. Its subjects must cover the **SUBSCRIBE SUBJECT**. Use retention by limits with a
   maximum age, not a work queue:

   ```bash
   nats stream add 'HWIO_DOWNLINKS' --subjects 'hwio.<space_id>.*.down.*' --retention limits --max-age 24h
   ```

2. Let the broker user of the connector publish, in addition to what sending needs, to:

   ```text
   $JS.API.STREAM.INFO.HWIO_DOWNLINKS
   $JS.API.CONSUMER.CREATE.HWIO_DOWNLINKS.hwio-{connector_id}.>
   $JS.API.CONSUMER.INFO.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.API.CONSUMER.DELETE.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.API.CONSUMER.MSG.NEXT.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.ACK.HWIO_DOWNLINKS.hwio-{connector_id}.>
   hwio.<space_id>.*.resp.*
   ```

   Add the reply subjects your requests name in `Hwio-Reply-To`, for example `_INBOX.>`, and nothing more.
   The user subscribes to `_INBOX.>`, as for sending.

How the Cloud handles the requests:

- A request is acknowledged only after the Cloud has stored it, so it is not lost when the Cloud restarts.
  A request stored but not yet acknowledged is recognised and not run twice.
- Requests are taken one at a time, about 20 to 60 per second per connector.
- Without receiving for 24 hours (a pause, an outage), the consumer expires. Turning the connector off or removing
  the **To device** flows deletes it. Changing the **SUBSCRIBE SUBJECT** drops the waiting requests.
- The stream drops a repeated `Nats-Msg-Id` within its duplicate window (2 minutes by default), so such a copy
  gets no answer.

## Sending to the stream

| Field | Description |
|---|---|
| **EXPECTED STREAM** | Optional. Only this stream may take a message; a message taken by any other stream is a configuration error. |
| **MAXIMUM TIME IN THE QUEUE** | From `1h` to `30d`; an older message expires instead of being sent. Empty means `7d`. |

Set **EXPECTED STREAM** when several streams on the server could match the subject: a wrong stream then shows
up as an error instead of quietly taking your data.

## Test the connector

Subscribe to the publish subject with the [NATS CLI](https://github.com/nats-io/natscli) and wait for a
message from a device. For every device of the space:

```bash
nats sub --server 'nats://broker.example.com:4222' --token '<token>' \
  'hwio.<space_id>.*.up.data'
```

To see what the stream has stored, read it with `nats stream view <stream>`.
Under **Examples**, the connector form shows the subscribe command with the IDs of your space and a device
already filled in. It never shows a password, a token or the TLS files: replace the `<…>` placeholders yourself.
