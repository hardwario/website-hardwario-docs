---
title: Authentication
description: "Authenticate HARDWARIO Cloud API requests with the X-API-KEY header: create a key for your space, choose its permissions and keep it secret."
---

# Authentication

Every request authenticates with an **API key** sent in the `X-API-KEY` header.
API keys are **scoped to a Space**. Its **permissions** say what a key may do, and with **tags** you can limit it to specific devices.

**Create a key in the Cloud:**

1. Open your Space, go to **API Keys** in the left sidebar, and click **+ NEW KEY**.

   ![The API Keys page with the "+ NEW KEY" button](images/api-keys-list.png)

2. Give the key a **Name**, tick its [**Permissions**](#permissions) and, optionally, pick the **Tags** that scope which devices it can access, then click **CREATE**. A key without any permission has no access.

3. Copy the key from the **API Key Created** dialog and store it securely, because **it is shown only once**. If you lose it, rotate the key.

   ![The "API Key Created" dialog with the key, which is shown only once](images/api-key-created.png)

Then send it with every call:

```bash
curl -H 'X-API-KEY: <api-key>' \
  'https://api.hardwario.cloud/v2/spaces'
```

:::caution
Keep API keys secret and never commit them to a repository. Give a key only the
permissions and devices it needs, and delete or rotate a key immediately if it leaks
(`.../spaces/{space_id}/keys` also manages keys programmatically).
:::

## Permissions

The permissions of a key form two branches:

- **space**: the key works with the whole space.
- **tag**: the key works only with the devices that carry one of its **Tags**. Give such a key at least one tag, otherwise it does not reach any device.

| Permission | What the key may do | space | tag |
|---|---|---|---|
| **message** → **read** | Read messages | ✓ | ✓ |
| **device** → **read**, **update** | Read and change devices | ✓ | ✓ |
| **device** → **create**, **delete** | Add and delete devices | ✓ | |
| **device** → **config**, **shell**, **downlink**, **firmware** | Send a configuration, commands, data or a firmware update (**create**) and cancel it (**delete**) | ✓ | ✓ |
| **tag**, **connector**, **user** | Read, create, change and delete tags, connectors and members of the space | ✓ | |

To read the data of all devices, tick **space** → **device** → **read** and **space** → **message** → **read**. When the same permission is ticked in both branches, the one for the whole space applies.
