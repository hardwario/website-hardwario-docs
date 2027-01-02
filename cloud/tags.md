---
slug: tags
title: Tags
description: "Tags are named labels with a color that you assign to both devices and connectors."
title_meta: "Tags (HARDWARIO Cloud)"
---

# Tags

Tags are **named labels with a color** that you assign to both devices and connectors. They are the glue that connects devices to connectors: a connector takes the messages of the devices that share at least one tag with it.

## Why tags?

Tags let you route messages flexibly without hardcoding device IDs anywhere:

- One device → multiple connectors (assign multiple tags)
- Many devices → one connector (assign the same tag to all of them)
- Separate environments: `production` tag vs `dev` tag, each connected to a different endpoint

## Creating a tag

1. Open **Tags** in the left sidebar and click **+&nbsp;NEW TAG**.

   ![The Tags page with the "+ NEW TAG" button highlighted](images/tags-list.webp)

2. Enter a name (following the [naming conventions](/cloud/#naming-conventions)), pick a **color** for visual identification in device and connector views, then click **CREATE**.

   <div className="screenshot-narrow">

   ![The "Create new tag" dialog with name, color picker, and live preview](images/tag-create.webp)

   </div>

## Assigning tags

Tags can be assigned in two places:

- **Device detail → Tags tab**: assign tags to a device
- **Connector settings**: select which tags the connector listens to

The messages of a device without tags reach only the connectors with **All devices in the space** checked (see [Connectors](connectors.md)).

## Access type

Tags have an `access_type` field:

| Value | Description |
|---|---|
| `write` | Full access. Tag can be used for both reading messages and sending downlinks |
| `read` | Read-only. Tag can receive messages but cannot be used for downlinks |

## Example setup

```
Tag: "temperature-sensors"

  Device: chester-floor-1  ──[temperature-sensors]──▶  Connector: my-backend
  Device: chester-floor-2  ──[temperature-sensors]──▶  Connector: my-backend
  Device: chester-floor-3  ──[temperature-sensors]──▶  Connector: my-backend
```

All three devices share the same tag, so all their messages are forwarded to `my-backend` via the connector.
