---
slug: api
title: API and MCP
title_meta: "API and MCP (TOWER Bridge)"
description: The local HTTP server of TOWER Bridge offers a REST API, Prometheus metrics, an MCP server for AI assistants and a dashboard for phones.
---

# API and MCP

TOWER Bridge can run a small HTTP server that hands the readings to scripts, Grafana, AI assistants and the web browser of a phone.

The server offers:

- a **REST API** at `/api/v1/…` for scripts and home automation;
- **Prometheus metrics** at `/metrics` for Prometheus and Grafana;
- an **MCP server** at `/mcp` (MCP is a protocol that lets AI assistants read the sensors);
- a **dashboard for phones** at `/d`.

## Switch it on

The server is off by default. Open **Settings → API & MCP** and turn on **Enable API server**:

| Setting | Default | Meaning |
|---|---|---|
| **API server port** | `8180` | The port of the server. |
| **Allow network access** | off | Off: the server listens only on `127.0.0.1` and programs on this computer need no token. On: it listens on all interfaces and every request must carry the access token. |
| **HTTPS** | off | With network access on, other computers must connect over HTTPS. The server creates a self-signed certificate and the settings show its fingerprint (SHA-256). |
| **Announce on the network** | on | With network access on, other TOWER Bridge apps on the network find this server under **Found on the network**. |
| **MCP server** | off | Serves the tools for AI assistants at `/mcp`. |
| **Allow changes** | off | Lets clients change alert limits, switch the relay, write the NFC Tag and blink the LED. Off, the server only reads. |
| **Access token** | random | Sent as `Authorization: Bearer <token>`. |
| **Read-only token** | random | Reads only the live values, the history and the alerts. Meant for the dashboard for phones. |

Changes apply at once, without a restart. **New** next to a token replaces it, and requests with the old one are refused from then on.

With network access on and **HTTPS** off, the traffic is plain HTTP: anyone who can watch the network sees the token and the readings. Turn **HTTPS** on, or use it on a network you trust.

`tower-bridge-cli run` uses the same settings: `tower-bridge-cli config set api.enabled true`, `api.mcp true` and `api.allow_control true`, see [**Command line**](command-line.md).

## REST API

Values are in SI units: °C, %, lx, Pa and m, CO<sub>2</sub> and eCO<sub>2</sub> in ppm, TVOC in ppb. Times are Unix milliseconds. Every reading carries the `channel` it was measured on. The server describes itself in OpenAPI at `/api/v1/openapi.json`.

| Method and path | Does |
|---|---|
| `GET /api/v1/status` | The app, the Bridge Module and the modules on each channel |
| `GET /api/v1/readings/latest` | The latest reading of each channel |
| `GET /api/v1/readings?hours=24` | The averaged history, as in the charts |
| `GET /api/v1/readings.csv?from=…&to=…` | Every single reading as CSV, as the app exports it |
| `GET /api/v1/events` | New readings, module changes and alerts as they happen ([Server-Sent Events](https://html.spec.whatwg.org/multipage/server-sent-events.html)) |
| `PUT /api/v1/relay` | Switches the Relay Module (needs **Allow changes**) |

Read the latest values on this computer, and switch the relay:

```sh
curl http://127.0.0.1:8180/api/v1/readings/latest
curl -X PUT http://127.0.0.1:8180/api/v1/relay -H "Content-Type: application/json" -d '{"state": false}'
```

From another computer, with network access on, add the token:

```sh
curl -H "Authorization: Bearer <token>" http://192.168.1.20:8180/api/v1/readings/latest
```

The API also sets the alert limits, reads the GPS Module and writes the NFC Tag. All endpoints with their fields are in [**docs/api.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/api.md) in the repository.

## Prometheus metrics

`/metrics` gives the latest readings in the Prometheus text format. Every value carries a `channel` label, for example `tower_bridge_temperature_celsius{device="ft260",channel="1"} 12.44`. A scrape configuration for a Prometheus on the same computer:

```yaml
scrape_configs:
  - job_name: tower-bridge
    static_configs:
      - targets: ["127.0.0.1:8180"]
```

## MCP server

Turn on **Enable API server** and **MCP server**. An AI assistant then reads the current values, the history, the alert limits and the modules on each channel. With **Allow changes** on, it can also change alert limits, switch the relay and blink the LED on the Bridge Module. The read-only token does not give access to `/mcp`.

Clients that connect over HTTP, such as Claude Code, Cursor or VS Code, use the address `http://127.0.0.1:8180/mcp`. In Claude Code:

```sh
claude mcp add --transport http tower-bridge http://127.0.0.1:8180/mcp
```

Clients that start the server as a local program, such as Claude Desktop, run TOWER Bridge with `--mcp-stdio`. **Settings → API & MCP** shows the exact configuration for this computer. On a computer without the desktop app, `tower-bridge-cli mcp` does the same.

## Dashboard for phones

A phone on the same network shows the live values, charts and active alerts in its web browser, with no app to install. The page only reads.

1. In **Settings → API & MCP**, turn on **Enable API server** and **Allow network access**.
2. On the phone, open `http://<address of this computer>:8180/d#t=<token>`, with the **Read-only token** from the settings after `#t=`. With **HTTPS** on, the address starts with `https://`.

With `?ch=0` or `?ch=1` after `/d`, the page shows only the modules on that I²C channel. Up to six phones can have the page open at once. The page follows the phone's language and its light or dark mode.

An NFC Tag can carry the link, so a phone opens the dashboard when it touches the tag. The app writes it with **Write dashboard link**, see [**Module controls**](module-controls.md#nfc-tag). Phones open the address written on the tag, so give this computer a fixed address, or reserve its address in the DHCP settings of the router. Names ending in `.local` do not work reliably on Android.

Anyone who sees the link or touches the tag can read the values while on the same network. **New** next to the read-only token ends every link with the old token; write the link to the tag again afterwards.
