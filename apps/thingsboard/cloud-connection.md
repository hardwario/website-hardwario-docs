---
slug: cloud-connection
title: Connect devices
description: "Bring HARDWARIO Cloud devices into ThingsBoard automatically: add one tagged connector with your device group ID, and every tagged device appears by itself."
title_meta: "Connect devices from HARDWARIO Cloud (ThingsBoard)"
---
import Image from '@theme/IdealImage';
import ThingsBoardConnector from '@site/src/components/ThingsBoardConnector';

# Connect devices {#connect-from-hardwario-cloud}

There are two ways to get your devices from HARDWARIO Cloud into ThingsBoard:

- **[Automatic connection](#automatic-connection)** (recommended, this page): you add one connector, and every tagged device creates itself in your device group.
- **[Manual connection](/apps/thingsboard/manual-connection)**: when you need a custom data format or your own names in ThingsBoard.

**Video:** this guide as a short video, episode 02 of our [ThingsBoard video tutorials](/apps/videos-apps/thingsboard-tutorials).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "1.5rem" }}>
  <iframe
    src="https://www.youtube.com/embed/iYnN5v6onLY?rel=0"
    title="ThingsBoard Tutorials 02: Connect your devices"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
  ></iframe>
</div>

---

## Automatic connection {#automatic-connection}

Your devices **appear in your ThingsBoard account by themselves**, in the device group you choose. You add one connector and tag the devices you want to send. There is nothing else to set up in ThingsBoard.

```mermaid
flowchart LR
  Device([Device]) -->|uplink| Cloud[(HARDWARIO Cloud)]
  Cloud -->|connector + your group ID| TB[(ThingsBoard)]
  TB -->|first message| New[Device created<br/>in your group]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
  class TB hero;
```

You need a ThingsBoard account. If you do not have one yet, contact us at [ask@hardwario.com](mailto:ask@hardwario.com).

### Step 1: Find your device group

The device group tells ThingsBoard where your devices belong.

1. Sign in to [ThingsBoard](https://app.hardwario.cloud), open **Devices** (**Entities → Devices** for tenant administrators) and switch to the **Groups** tab.
2. Click the group you want the devices in to open it. Choose **All** if you do not use groups, or [create a new group](/apps/thingsboard/devices#device-groups) first.
3. Click the **pencil icon** (Entity group details) next to the group name (1), then **Copy entity group Id** (2).

   ![Warehouse device group with the Entity group details icon (1) and the Copy entity group Id button (2) highlighted](images/thingsboard-copy-group-id.webp)

:::tip Keep your devices sorted
The group ID decides where your devices are created. Create a group for each building, site or project, and add one connector per group. Give each connector its own group ID and its own tag (e.g. `thingsboard-warehouse`, `thingsboard-office`). Every device then lands in the right group by itself.
:::

### Step 2: Get your connector code

Paste the copied ID below. The code fills itself in.

<ThingsBoardConnector />

### Step 3: Add the connector

[Create a connector](/cloud/connectors#creating-a-connector) of the type **Webhook** with these settings, click **Create** and paste the code from Step 2 on its **Transformation** tab (see [the transformation function](/cloud/connectors#the-transformation-function)):

| Setting | Value |
|---|---|
| **Name** | `thingsboard` |
| **Flows** | **Uplink data**, **Session** and **Configuration report** |
| **Tags** | a new tag `thingsboard` (see [Creating a Tag](/cloud/tags#creating-a-tag)) |

### Step 4: Tag your devices

Add the `thingsboard` tag to each device you want in ThingsBoard, see [Assigning tags](/cloud/tags#assigning-tags), or tag many devices at once with [Bulk Actions](/cloud/bulk-actions#tags).

### What happens in ThingsBoard {#what-happens-in-thingsboard}

With the **next message** of each tagged device, the device appears in your device group:

| In ThingsBoard | Value |
|---|---|
| **Device name** | `chester-<serial number>`, e.g. `chester-2159012345` |
| **Label** | the serial number |
| **Attributes** | device name from HARDWARIO Cloud, product, firmware version, IMEI, ICCID, device configuration, serial numbers of BLE tags |
| **Telemetry** | all measurements with their original timestamps, rounded to two decimals; BLE tags as `ble_tags.0.…`, `ble_tags.1.…` |

Every next message only adds new data. A device reports at its own interval, so it can take up to one interval before it appears.

- **Renaming a device** in HARDWARIO Cloud only updates its name attribute. The device keeps its name, label and history.
- **New devices later:** just tag them with `thingsboard`.
- **A different group:** put the new group's ID into the connector. Devices move there with their next message.
- **Stopping the data:** remove the `thingsboard` tag. The device and its history stay in ThingsBoard.
- **Deleting a device in ThingsBoard** does not stop the data. While the device is tagged, its next message adds it again, so remove the tag first.
- **Devices you already have in ThingsBoard:** do not tag them, they would appear a second time. Use the [manual connection](/apps/thingsboard/manual-connection) for them.

### Troubleshooting

| Problem | What to do |
|---|---|
| A device does not appear | Check that it has the `thingsboard` tag and has sent a message since you tagged it. |
| Devices do not appear in my group | Check the group ID in the connector against your group. After you fix it, devices move there with their next message. |

Anything else: [ask@hardwario.com](mailto:ask@hardwario.com).

### Next steps

- Give your devices readable labels and sort them into groups: [Managing devices](/apps/thingsboard/devices).
- Show the data: [Your first dashboard](/apps/thingsboard/creating-dashboard).

---

## Manual connection {#manual-connection}

The manual connection now has its own guide: **[Manual connection](/apps/thingsboard/manual-connection)**.

:::info ThingsBoard documentation
More details in the official ThingsBoard documentation: [HTTP device API](https://thingsboard.io/docs/pe/reference/http-api/getting-connected/).
:::
