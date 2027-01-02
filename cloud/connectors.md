---
slug: connectors
title: Connectors
description: "A webhook connector sends every message you choose from HARDWARIO Cloud to your own HTTP endpoint, in the form you write."
---

# Connectors

A **Connector** sends the messages of your devices on as soon as they arrive. Connectors are the primary way to push data from HARDWARIO Cloud to your own system, database, or third-party service.

This page describes the **Webhook** connector, which calls your HTTP endpoint. To publish the messages to an MQTT broker or a NATS server instead, see [**Message broker connectors**](connectors/brokers.md).

## How connectors work

1. A device sends a message to the Cloud
2. The Cloud finds all connectors whose **flows** include the message and that share a **tag** with the device
3. For each matching connector, the Cloud runs the **transformation function**
4. The transformed payload is sent as an HTTP request to your endpoint

```mermaid
flowchart LR
  Device([Device]) -->|uplink| Cloud[(HARDWARIO Cloud)]
  Cloud -->|tag match| C1[Connector 1]
  Cloud -->|tag match| C2[Connector 2]
  C1 -->|HTTP POST| Backend[Your backend]
  C2 -->|HTTP POST| Viz["Grafana / Ubidots / …"]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
```

## Creating a connector

1. Open **Connectors** in the left sidebar, then click **+ NEW CONNECTOR**.

   ![The Connectors page with the "+ NEW CONNECTOR" button highlighted](images/connector-list.png)

2. Under **CHOOSE THE CONNECTOR TYPE**, click **WEBHOOK**.

   ![The four connector types: Webhook, MQTT, NATS JetStream and NATS](images/connector-types.png)

3. Fill in the **SETTINGS** tab:

   | Field | Description |
   |---|---|
   | **NAME** | Identifier of this connector, for example `my-backend`. It follows the [naming conventions](/cloud/#naming-conventions) |
   | **FLOWS** | Which messages the connector delivers (see [Flows](#flows)) |
   | **TAGS** | The connector takes the messages of the devices that carry at least one of these [tags](tags.md) |
   | **All devices in the space** | The connector takes the messages of every device in the space. Its tags are kept but not used |
   | **RETRY DELAYS** | When a failed delivery is tried again (see [Retry policy](#retry-policy)) |

4. Open the **TRANSFORMATION** tab and put the address of your endpoint into the [transformation function](#the-transformation-function).

5. Click **CREATE**.

The connector then has four tabs: **OVERVIEW** (its queue, the share of failed deliveries and a heatmap), **ACTIVITY** (every delivery), **SETTINGS** and **TRANSFORMATION**.

## Flows

Each flow is one kind of message. A new connector has all of them checked. To receive only the measured data, leave just **Uplink data** checked.

| Flow | Sent when | `direction` | `type` |
|---|---|---|---|
| **Uplink data** | A device sends data | `up` | `data` |
| **Command response** | A device answers a command | `up` | `shell` |
| **Session** | A device opens a session | `up` | `session` |
| **Configuration report** | A device reports its configuration: after a configuration change, or when it starts with one the Cloud does not know | `up` | `config` |
| **Downlink data: Outcome** | A downlink ends: acknowledged by the device or cancelled | `down` | `data` |
| **Command: Outcome** | A command ends: acknowledged by the device or cancelled | `down` | `shell` |
| **Configuration: Outcome** | A configuration ends: acknowledged by the device or cancelled | `down` | `config` |

The last two columns are the values of `job.message.direction` and `job.message.type`, by which the transformation function tells the messages apart.

## The transformation function

Every connector runs a JavaScript function that receives a `job` object and returns the HTTP request to make. This lets you reshape the payload, add authentication headers, or filter messages.

Write the function on the **TRANSFORMATION** tab of the connector:

- **Select device** and **Select message type** pick a stored message. The **Input** pane shows it, the **Output** pane shows the request that would be sent, updated as you type. This preview runs in the browser.
- **Allow devices without connector tags** lists every device of the space, also those the connector does not take.
- **RUN ON THE SERVER** runs the function on the Cloud over the selected message, as the connector would, and shows the request. This result is the one that counts.

Neither of the two sends anything to your endpoint.

```js
function main(job) {
  let body = job.message.body;
  return {
    "method": "POST",
    "url": "https://your-endpoint.example.com/data",
    "header": {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_TOKEN"
    },
    "data": body
  };
}
```

Returning `null` cancels the callback, which is useful for conditional forwarding:

```js
function main(job) {
  let temp = job.message.body?.thermometer?.temperature;
  if (temp === undefined) return null; // skip messages without temperature
  return {
    "method": "POST",
    "url": "https://your-endpoint.example.com/temperature",
    "data": { value: temp, device: job.device.name }
  };
}
```

When the function is ready, click **SAVE**.

### The `job` object

The transformation function receives a `job` object with the following structure:

<details>
<summary><b>Show `job` object structure</b></summary>

```json
{
  "attempt": 1,
  "message": {
    "id": "018eebbe-678d-7c60-b4ef-d141f48378e8",
    "type": "data",
    "direction": "up",
    "created_at": "2024-04-17T11:08:27.917Z",
    "body": {
      "thermometer": { "temperature": 22.43 },
      "accelerometer": { "accel_x": 0.22, "accel_y": 9.8, "accel_z": 0.15, "orientation": 3 },
      "network": {
        "parameter": { "band": 20, "rsrp": -95, "rsrq": -6, "snr": 2 }
      }
    }
  },
  "device": {
    "id": "018a1535-fd39-7293-bd36-52df3e62e962",
    "space_id": "018a14f6-27e3-7293-b7d2-c39d7b0d7cd2",
    "serial_number": "2159020389",
    "name": "my-device",
    "label": { "location": "prague-floor-3" },
    "tags": [{ "id": "018a1a2b-5c1d-7f3e-9a44-6b0d2c7e81f5", "name": "temperature-sensors" }]
  },
  "connector": {
    "id": "018aef7c-c122-7893-a07c-70dbc6ebbddc"
  }
}
```

</details>

## Testing your connector

The quickest way to confirm a connector actually fires, and to see exactly what it sends, is to point it at a free, temporary receiver such as [**webhook.site**](https://webhook.site). No backend of your own required. (The preview above tests your function's *output*; this tests the real HTTP *delivery*.)

1. **Get a receiver URL.** Open [webhook.site](https://webhook.site) and copy the **"Your unique URL"** shown at the top (it looks like `https://webhook.site/<id>`).

   ![webhook.site showing "Your unique URL" ready to copy](images/connector-webhook-url.webp)

2. **Point the connector at it.** On the connector's **TRANSFORMATION** tab, set the `url` in the function to that address, then click **SAVE**:

   ```js
   function main(job) {
     let body = job.message.body;
     return {
       "method": "POST",
       "url": "https://webhook.site/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
       "header": { "Content-Type": "application/json" },
       "data": body
     };
   }
   ```

   Make sure the connector's **TAGS** and **FLOWS** match your device (e.g. the flow **Uplink data**).

3. **Trigger an uplink.** Wait for, or force, a message from a device in the space. A connector runs on real device uplinks.

4. **Check the result.** Go back to webhook.site: the request appears in the inbox on the left. Click it to inspect the **method**, **headers**, and **JSON body** the Cloud sent. Seeing it arrive confirms your connector works end to end. Nothing there? The connector's **ACTIVITY** tab lists every delivery with the HTTP status your endpoint returned.

   ![webhook.site showing a received POST request with its headers and JSON body](images/connector-webhook-received.webp)

:::tip
Edit the transformation function and trigger again to watch your changes land in real time. When you're happy, swap the webhook.site URL for your real endpoint.
:::

:::caution
webhook.site URLs are **public**, so use only test data while testing, and switch to your own endpoint for production traffic.
:::

**Other receivers** you can use the same way: [requestinspector.com](https://requestinspector.com/) (instant public endpoint), [ngrok.com](https://ngrok.com/) (tunnel to a server on your machine), [tailscale.com](https://tailscale.com/) (private network with a public funnel).

## Retry policy

If the HTTP request fails (non-2xx response or timeout), the Cloud retries automatically. The default delays between the attempts:

`10s → 30s → 1m → 10m → 30m → 1h → 3h → 6h → 12h`

You can change them under **RETRY DELAYS** on the connector's **SETTINGS** tab. Enter seconds or a value with a unit: `30s`, `5m`, `2h`, `1d`. A connector takes at most nine delays, and together they must not exceed seven days. Without any delay, a failed delivery is not repeated.
