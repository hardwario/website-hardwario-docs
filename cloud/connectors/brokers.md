---
slug: brokers
title: Message broker connectors
description: "Forward device messages from HARDWARIO Cloud to your MQTT broker or NATS server, and send downlinks back the same way."
---

# Message broker connectors

Your system already runs a message broker and you want the data from your devices on it, as soon as it arrives.
A broker connector does that: HARDWARIO Cloud publishes every message of the devices you choose to your
**MQTT** broker or **NATS** server. It can also take downlinks, commands and configurations from the broker
and deliver them to the devices.

This page describes what the three broker connectors share. The connection itself is on the page of each type:

| Type | Use it when | Delivery |
|---|---|---|
| [**MQTT**](mqtt.md) | Your system reads from an MQTT 5 broker | In order, QoS 0 or 1, optionally retained |
| [**NATS JetStream**](jetstream.md) | Your system reads from a NATS server with JetStream and must not lose a message | In order, into a stream that takes and confirms each message |
| [**NATS**](nats.md) | Your system listens on a NATS server and a missed message does not matter | In order; the server keeps nothing |

To send messages to an HTTP endpoint instead, use a [**Webhook**](../connectors.md) connector.

## How it works

```mermaid
flowchart LR
  Device([CHESTER]) -->|LTE-M| Cloud[(HARDWARIO Cloud)]
  Cloud -->|MQTT / NATS| Broker[Your broker]
  Broker --> App[Your application]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
```

1. A device sends a message to the Cloud.
2. The Cloud picks every connector whose **flows** include the message type and whose **tags** match the device.
3. It builds the payload (selected fields or your transformation script) and the topic.
4. It publishes the message to your broker, in order. A message the broker does not take waits in the
   connector's queue and is sent again.

## Create a connector

1. Open **CONNECTORS** in the left sidebar and click **+ NEW CONNECTOR**.
2. Under **CHOOSE THE CONNECTOR TYPE**, click **MQTT**, **NATS JETSTREAM** or **NATS**.

   ![The four connector types: Webhook, MQTT, NATS JetStream and NATS](../images/connector-types.png)

3. Fill in the **SETTINGS** tab: the parts below are the same for all three types; **CONNECTION**,
   **TOPICS & PAYLOAD** and **SENDING TO THE BROKER** are described on the page of each type.
4. Click **TEST CONNECTION** to check the server and the login before you save.
5. Leave **Enable after creation** checked and click **CREATE**.

## Name

Identifier of the connector, for example `factory-mqtt`. It follows the Cloud
[naming conventions](/cloud/#naming-conventions).

## Flows

Pick which messages the connector delivers. Each flow is one kind of message. A new connector has every
**From device** flow and every **Outcome** checked, and no **Accept from the broker**.

<div className="screenshot-narrow">

![The Name field and the Flows of a new MQTT connector](../images/connector-flows.png)

</div>

**From device**

| Flow | Sent when |
|---|---|
| **Uplink data** | A device sends data |
| **Command response** | A device answers a command |
| **Session** | A device opens a session |
| **Configuration report** | A device reports its configuration: after a configuration change, or when it starts with one the Cloud does not know |

**To device**

| Flow | Option | Meaning |
|---|---|---|
| **Downlink data** | **Accept from the broker** | The Cloud takes downlinks that your system publishes to the broker |
| | **Outcome** | The Cloud reports when the downlink ends: acknowledged by the device or cancelled |
| **Command** | **Accept from the broker** | The Cloud takes commands for a device from the broker |
| | **Outcome** | The Cloud reports when the command ends |
| **Configuration** | **Accept from the broker** | The Cloud takes configurations for a device from the broker |
| | **Outcome** | The Cloud reports when the configuration ends |

## Devices: tags or the whole space

- **TAGS**: the connector takes the messages of the devices that carry at least one of its
  [tags](/cloud/tags).
- **All devices in the space**: the connector takes the messages of every device in the space. Its tags are kept
  but not used.

## Topics and subjects

Each flow has its own topic (MQTT) or subject (NATS). Leave a field empty to use the default shown on the
page of each type. You can build your own from these variables:

| Variable | Value |
|---|---|
| `{space_id}` | ID of the space |
| `{device_id}` | ID of the device in the Cloud |
| `{serial_number}` | HARDWARIO serial number of the device |
| `{external_id}` | External ID of the device (customer number) |
| `{direction}` | `up` from the device, `down` to the device |
| `{type}` | Message type, for example `data` |
| `{connector_id}` | ID of the connector |

Under **Examples**, pick a device and a flow: the form shows the exact topic for that device and the commands
to try it, for one device and for every device of the space.

## Payload

For each **From device** flow and for the outcomes, choose what the message carries:

- **Selected fields**: tick the parts to send.

  | Group | Fields |
  |---|---|
  | **Message** | **Body** (the decoded data), **Raw and codec hash** |
  | **Device** | **ID**, **Serial number**, **External ID (customer number)**, always sent |
  | **Connector** | The connector |

  The Cloud sends an envelope: the envelope, the flow and the message, device and connector parts you ticked.
  For outcomes, **Message** offers **Whole message** or **Only ID and state**.

- **Transformation script**: a JavaScript function on the **TRANSFORMATION** tab builds the message.

![Publish topic, payload fields and the Examples panel of an MQTT connector](../images/connector-mqtt-topics.webp)

## The transformation script

Choose **Transformation script** for a row in **TOPICS & PAYLOAD**, then open the **TRANSFORMATION** tab.
Click **INSERT AN EXAMPLE** to start from the default function.

- **Select device** and **Select message type** pick a stored message: the **Input** pane shows it, the
  **Output** pane what the connector would publish. This preview runs in the browser.
- **Allow devices without connector tags** lists every device of the space, also those the connector does
  not take.
- **RUN ON THE SERVER** runs the script on the Cloud over the selected message, as the connector would, and
  shows what it would send. Nothing is sent. This result is the one that counts.

![The Transformation tab with the input message, the default script and the output](../images/connector-transformation.webp)

The function receives a `job` object and returns the topic and the payload:

```js
/** @param {Job} job */
function main(job) {
  // Return null to send nothing for this message.
  return {
    // Left out: topic_state for a downlink outcome (direction "down"), else topic_pub.
    topic: job.message.direction === "down" ? job.connector.topic_state : job.connector.topic_pub,
    // Left out: the envelope (job without attempt, topic_pub and topic_state).
    // A string goes as text, anything else as JSON.
    payload: job.message.body,
  };
}
```

- Return `null` to send nothing for this message.
- Leave out `topic` and the connector uses its topic for the flow.
- Leave out `payload` and the connector sends the envelope.
- A string payload goes as text, anything else as JSON.
- An MQTT connector also takes `qos` (`0` or `1`) and `retain` (`true` or `false`); left out, the connector's
  defaults apply.

:::info
A new connector gets its ID when you create it. Until then, the preview shows `{connector_id}` and the run on
the server uses an empty ID.
:::

## Send to a device

With **Accept from the broker** checked for a **To device** flow, the connector subscribes to the
**SUBSCRIBE TOPIC** (MQTT) or **SUBSCRIBE SUBJECT** (NATS) and turns each message there into a request for the
device: a downlink, a command or a configuration. In that topic, `{device_id}` and `{type}` each fill one whole
level and act as a wildcard.

- **Answers.** With **Answer requests** on, the Cloud answers every request on the response topic: accepted,
  duplicate or rejected. A request that names its own reply address (MQTT 5 Response Topic, NATS reply subject
  or the `Hwio-Reply-To` header) gets its answer there. An address that starts with `$` is refused.
- **Outcome.** With **Outcome** checked, the Cloud also publishes when the request ends on the device:
  acknowledged or cancelled.
- **Request ID.** Give a request a `Hwio-Request-Id` header (on NATS also `Nats-Msg-Id`). A copy with the same ID
  within 24 hours is answered as duplicate and makes no second downlink. An ID longer than 128 characters is
  refused, and a retry within 1 s may be answered `rate_limited`.

:::caution
A request chooses its own reply address, so limit what the broker user of the connector may publish to: the
response topic and the reply addresses you use, for example `_INBOX.>`.
:::

Under **Examples**, pick a **To device** flow to see the commands that send a request to a device and read the
answer.

<!-- TODO Karel: format of the request payload for Downlink data, Command and Configuration. -->

## The queue

A message the broker does not take waits in the connector's queue and is sent again. **MAXIMUM TIME IN THE
QUEUE** says how long: from `1h` to `30d`, for example `7d`. An older message expires instead of being sent.
Empty means `7d`.
