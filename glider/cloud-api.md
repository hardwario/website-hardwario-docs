---
title: Cloud API
description: "How to use the GLIDER Cloud REST API with a personal access token, and how to receive device events with signed webhooks."
title_meta: "Cloud API (GLIDER)"
---

# Cloud API

**GLIDER Cloud** offers a REST API for scripts and integrations, and webhooks that send device events to your server. In the examples, replace `<your-glider-cloud>` with the address of your GLIDER Cloud.

## API reference

The full reference is in Swagger at `/api/docs` on your GLIDER Cloud. It lists every endpoint, its parameters, its responses and who may call it.

## Authentication

A script or integration signs in with a **personal access token**. To create one in GLIDER Cloud:

1. Open **Profile** → **Tokens**.
2. Click **Create token**, enter a name and choose the **Access**.
3. Copy the token. It starts with `glp_` and is shown only once.

**Access** is the token scope, one of:

- **`read`:** view only, `GET` requests.
- **`write`:** also adds devices and creates and edits groups and settings templates.
- **`control`:** also sends commands, pushes settings to devices and manages webhooks, users and group membership.

A token never does more than your role allows. The effective privilege is the lower of your role and the token scope.

Send the token in the `Authorization` header. This request lists your devices:

```bash
curl -H "Authorization: Bearer $GLIDER_TOKEN" https://<your-glider-cloud>/api/devices
```

## Errors and rate limits

A 4xx error answer is a JSON object with a readable `error` text and a machine-readable `code`, for example `auth.unauthorized` for a 401 or `auth.forbidden` for a 403. Have your code check `code`, not the text.

Too many requests get the status 429 with the code `rate.limited`. The `Retry-After` header says how many seconds to wait before you try again.

## Webhooks

A webhook sends device events to your HTTPS server. To create one in GLIDER Cloud, open **Webhooks** and click **Add webhook**. You need the Admin or Manager role. After you save the webhook, GLIDER Cloud shows its **Signing secret** once; copy it.

- **Methods:** `POST` (default), `PUT`, `PATCH` or `GET`.
- **Events:** `status`, `report`, `alert` and `command_result` (the device answer to a command). A test delivery sends the event `test`.
- **Headers:** `X-Webhook-Signature` with the signature `sha256=…`, `X-Webhook-Event` with the event and `X-Webhook-ID` with the webhook ID.

`POST`, `PUT` and `PATCH` send one JSON object in this field order:

```json
{"event":"alert","device_id":"…","device_name":"…","device_serial":"…",
 "payload":{…},"timestamp":"2026-09-30T12:00:00Z",
 "webhook_id":"…","event_id":"…","kind":"alert","version":3}
```

- **`timestamp`:** when this attempt was sent. A retry carries a new time.
- **`event_id`:** the same for all retries of one delivery. Use it to drop duplicates.
- **Test delivery:** the three device fields are `null` and `kind` is missing.

### Verify the signature

The signature is an HMAC-SHA256 of the raw request body, keyed by the signing secret. Compute it over the bytes exactly as they arrived, before you parse the JSON:

```python
import hashlib
import hmac


def verify(secret: str, body: bytes, signature: str) -> bool:
    expected = "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)
```

Then reject a request whose `timestamp` is older than five minutes, and drop a request whose `event_id` you have already processed.

### GET webhooks

A `GET` webhook sends no body. The fields `event`, `device_id`, `event_id` and `timestamp` go in the query string, together with the parameters already in the webhook URL. A test delivery has no `device_id`. The signature covers this string:

```
"GET\n" + path + "\n" + query
```

`path` is the request path as sent and `query` is the query string without the `?`. Sign the raw query string exactly as received; do not decode and encode it again.

## Live events

The WebSocket at `/api/ws` serves the GLIDER Cloud web application only and does not accept a personal access token. For integrations, use webhooks.
