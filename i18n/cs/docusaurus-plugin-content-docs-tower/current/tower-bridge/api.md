---
slug: api
title: API a MCP
title_meta: "API a MCP (TOWER Bridge)"
description: Místní HTTP server aplikace TOWER Bridge nabízí REST API, metriky pro Prometheus, server MCP pro AI asistenty a nástěnku v telefonu.
---

# API a MCP {#api-and-mcp}

TOWER Bridge umí spustit malý HTTP server, který předává hodnoty skriptům, Grafaně, AI asistentům a webovému prohlížeči v telefonu.

Server nabízí:

- **REST API** na `/api/v1/…` pro skripty a chytrou domácnost;
- **metriky pro Prometheus** na `/metrics` pro Prometheus a Grafanu;
- **server MCP** na `/mcp` (MCP je protokol, kterým hodnoty čtou AI asistenti);
- **nástěnku v telefonu** na `/d`.

## Zapnutí {#switch-it-on}

Server je ve výchozím stavu vypnutý. Otevřete **Nastavení → API a MCP** a zapněte **Zapnout API server**:

| Nastavení | Výchozí hodnota | Význam |
|---|---|---|
| **Port API serveru** | `8180` | Port serveru. |
| **Povolit přístup ze sítě** | vypnuto | Vypnuto: server naslouchá jen na `127.0.0.1` a programy na tomto počítači token nepotřebují. Zapnuto: naslouchá na všech rozhraních a každý požadavek musí nést přístupový token. |
| **HTTPS** | vypnuto | Se zapnutým přístupem ze sítě se ostatní počítače musí připojit přes HTTPS. Server si vytvoří certifikát podepsaný sám sebou a nastavení ukáže jeho otisk (SHA-256). |
| **Ohlašovat v síti** | zapnuto | Se zapnutým přístupem ze sítě najdou ostatní aplikace TOWER Bridge v síti tento server pod **Nalezeno v síti**. |
| **MCP server** | vypnuto | Nabízí nástroje pro AI asistenty na `/mcp`. |
| **Povolit změny** | vypnuto | Klienti mohou měnit limity upozornění, přepínat relé, zapisovat do NFC Tagu a blikat LED. Vypnuto: server jen čte. |
| **Přístupový token** | náhodný | Posílá se jako `Authorization: Bearer <token>`. |
| **Token jen pro čtení** | náhodný | Čte jen živé hodnoty, historii a upozornění. Je určený pro nástěnku v telefonu. |

Změny platí hned, bez restartu. **Nový** vedle tokenu ho nahradí a požadavky se starým tokenem jsou od té chvíle odmítnuté.

S přístupem ze sítě a vypnutým **HTTPS** jde provoz přes nešifrované HTTP: kdo vidí do sítě, vidí token i hodnoty. Zapněte **HTTPS**, nebo ho používejte v síti, které důvěřujete.

`tower-bridge-cli run` používá stejná nastavení: `tower-bridge-cli config set api.enabled true`, `api.mcp true` a `api.allow_control true`, viz [**Příkazová řádka**](command-line.md).

## REST API {#rest-api}

Hodnoty jsou v jednotkách SI: °C, %, lx, Pa a m, CO<sub>2</sub> a eCO<sub>2</sub> v ppm, TVOC v ppb. Časy jsou v milisekundách Unixového času. Každá hodnota nese `channel`, na kterém byla naměřena. Server se sám popisuje ve formátu OpenAPI na `/api/v1/openapi.json`.

| Metoda a cesta | Co dělá |
|---|---|
| `GET /api/v1/status` | Aplikace, Bridge Module a moduly na jednotlivých kanálech |
| `GET /api/v1/readings/latest` | Poslední hodnota každého kanálu |
| `GET /api/v1/readings?hours=24` | Zprůměrovaná historie jako v grafech |
| `GET /api/v1/readings.csv?from=…&to=…` | Všechny jednotlivé hodnoty v CSV, jak je aplikace exportuje |
| `GET /api/v1/events` | Nové hodnoty, změny modulů a upozornění, jak nastanou ([Server-Sent Events](https://html.spec.whatwg.org/multipage/server-sent-events.html)) |
| `PUT /api/v1/relay` | Přepne Relay Module (vyžaduje **Povolit změny**) |

Přečtení posledních hodnot na tomto počítači a přepnutí relé:

```sh
curl http://127.0.0.1:8180/api/v1/readings/latest
curl -X PUT http://127.0.0.1:8180/api/v1/relay -H "Content-Type: application/json" -d '{"state": false}'
```

Z jiného počítače se zapnutým přístupem ze sítě přidejte token:

```sh
curl -H "Authorization: Bearer <token>" http://192.168.1.20:8180/api/v1/readings/latest
```

API také nastavuje limity upozornění, čte GPS Module a zapisuje do NFC Tagu. Všechny koncové body s jejich poli jsou v souboru [**docs/api.md**](https://github.com/hardwario/tower-bridge/blob/main/docs/api.md) v repozitáři.

## Metriky pro Prometheus {#prometheus-metrics}

`/metrics` vrací poslední hodnoty v textovém formátu Prometheus. Každá hodnota nese štítek `channel`, například `tower_bridge_temperature_celsius{device="ft260",channel="1"} 12.44`. Konfigurace sběru pro Prometheus na stejném počítači:

```yaml
scrape_configs:
  - job_name: tower-bridge
    static_configs:
      - targets: ["127.0.0.1:8180"]
```

## Server MCP {#mcp-server}

Zapněte **Zapnout API server** a **MCP server**. AI asistent pak čte aktuální hodnoty, historii, limity upozornění a moduly na jednotlivých kanálech. Se zapnutým **Povolit změny** může také měnit limity upozornění, přepínat relé a bliknout LED na modulu Bridge Module. Token jen pro čtení k `/mcp` přístup nedává.

Klienti, kteří se připojují přes HTTP, například Claude Code, Cursor nebo VS Code, používají adresu `http://127.0.0.1:8180/mcp`. V Claude Code:

```sh
claude mcp add --transport http tower-bridge http://127.0.0.1:8180/mcp
```

Klienti, kteří server spouštějí jako místní program, například Claude Desktop, spouštějí TOWER Bridge s parametrem `--mcp-stdio`. **Nastavení → API a MCP** ukazuje přesnou konfiguraci pro tento počítač. Na počítači bez aplikace dělá totéž `tower-bridge-cli mcp`.

## Nástěnka v telefonu {#dashboard-for-phones}

Telefon ve stejné síti ukáže živé hodnoty, grafy a aktivní upozornění ve webovém prohlížeči, bez instalace aplikace. Stránka jen čte.

1. V **Nastavení → API a MCP** zapněte **Zapnout API server** a **Povolit přístup ze sítě**.
2. V telefonu otevřete `http://<adresa tohoto počítače>:8180/d#t=<token>`, kde za `#t=` je **Token jen pro čtení** z nastavení. Se zapnutým **HTTPS** adresa začíná `https://`.

S `?ch=0` nebo `?ch=1` za `/d` ukáže stránka jen moduly na daném kanálu I²C. Otevřená může být nejvýše v šesti telefonech najednou. Stránka se řídí jazykem telefonu a jeho světlým nebo tmavým režimem.

Odkaz může nést NFC Tag, takže telefon otevře nástěnku, když se tagu dotkne. Aplikace ho zapíše tlačítkem **Zapsat odkaz na nástěnku**, viz [**Ovládání modulů**](module-controls.md#nfc-tag). Telefony otevírají adresu zapsanou na tagu, proto dejte tomuto počítači pevnou adresu nebo mu ji rezervujte v nastavení DHCP v routeru. Názvy končící na `.local` v Androidu spolehlivě nefungují.

Kdo uvidí odkaz nebo se dotkne tagu, může hodnoty číst, dokud je ve stejné síti. **Nový** vedle tokenu jen pro čtení ukončí všechny odkazy se starým tokenem; odkaz pak na tag zapište znovu.
