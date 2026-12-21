---
title: Cloud API
description: "Jak používat REST API GLIDER Cloud s osobním přístupovým tokenem a jak přijímat události zařízení podepsanými webhooky."
title_meta: "Cloud API (GLIDER)"
---

# Cloud API {#cloud-api}

**GLIDER Cloud** nabízí REST API pro skripty a integrace a k tomu webhooky, které posílají události zařízení na váš server. V příkladech nahraďte `<your-glider-cloud>` adresou svého GLIDER Cloud.

## Reference API {#api-reference}

Úplná reference je ve Swaggeru na cestě `/api/docs` vašeho GLIDER Cloud. Uvádí každý endpoint, jeho parametry, odpovědi a kdo ho smí volat.

## Autentizace {#authentication}

Skript nebo integrace se přihlašuje **osobním přístupovým tokenem**. V GLIDER Cloud ho vytvoříte takto:

1. Otevřete **Profil** → **Tokeny**.
2. Klikněte na **Vytvořit token**, zadejte název a zvolte **Oprávnění**.
3. Token si zkopírujte. Začíná na `glp_` a zobrazí se jen jednou.

**Oprávnění** je rozsah (scope) tokenu, jeden z těchto:

- **`read`:** jen čtení, požadavky `GET`.
- **`write`:** navíc smí přidávat zařízení a vytvářet a upravovat skupiny a šablony nastavení.
- **`control`:** navíc smí posílat příkazy, odesílat nastavení do zařízení a spravovat webhooky, uživatele a členství ve skupinách.

Token nikdy nesmí víc, než dovoluje vaše role. Platí nižší z obou oprávnění, tedy vaší role a rozsahu tokenu.

Token posílejte v hlavičce `Authorization`. Tento požadavek vypíše vaše zařízení:

```bash
curl -H "Authorization: Bearer $GLIDER_TOKEN" https://<your-glider-cloud>/api/devices
```

## Chyby a omezení počtu požadavků {#errors-and-rate-limits}

Chybová odpověď 4xx je objekt JSON s čitelným textem v poli `error` a strojově čitelným kódem v poli `code`, například `auth.unauthorized` u odpovědi 401 nebo `auth.forbidden` u odpovědi 403. Ve svém kódu kontrolujte `code`, ne text.

Na příliš mnoho požadavků odpoví server stavem 429 s kódem `rate.limited`. Hlavička `Retry-After` říká, kolik sekund počkat, než to zkusíte znovu.

## Webhooky {#webhooks}

Webhook posílá události zařízení na váš server přes HTTPS. V GLIDER Cloud ho vytvoříte tak, že otevřete **Webhooky** a kliknete na **Přidat webhook**. Potřebujete roli administrátor nebo manažer. Po uložení webhooku ukáže GLIDER Cloud jeho **Podpisový klíč**, a to jen jednou; zkopírujte si ho.

- **Metody:** `POST` (výchozí), `PUT`, `PATCH` nebo `GET`.
- **Události:** `status`, `report`, `alert` a `command_result` (odpověď zařízení na příkaz). Testovací doručení posílá událost `test`.
- **Hlavičky:** `X-Webhook-Signature` s podpisem `sha256=…`, `X-Webhook-Event` s událostí a `X-Webhook-ID` s ID webhooku.

Metody `POST`, `PUT` a `PATCH` posílají jeden objekt JSON s poli v tomto pořadí:

```json
{"event":"alert","device_id":"…","device_name":"…","device_serial":"…",
 "payload":{…},"timestamp":"2026-09-30T12:00:00Z",
 "webhook_id":"…","event_id":"…","kind":"alert","version":3}
```

- **`timestamp`:** kdy byl tento pokus odeslán. Opakovaný pokus má nový čas.
- **`event_id`:** stejné pro všechny opakované pokusy jednoho doručení. Podle něj zahazujte duplicity.
- **Testovací doručení:** tři pole zařízení mají hodnotu `null` a pole `kind` chybí.

### Ověření podpisu {#verify-the-signature}

Podpis je HMAC-SHA256 surového těla požadavku ; klíčem je podpisový klíč. Počítejte ho z bajtů přesně tak, jak dorazily, ještě než JSON zpracujete:

```python
import hashlib
import hmac


def verify(secret: str, body: bytes, signature: str) -> bool:
    expected = "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)
```

Potom odmítněte požadavek, jehož `timestamp` je starší než pět minut, a zahoďte požadavek, jehož `event_id` jste už zpracovali.

### Webhooky GET {#get-webhooks}

Webhook s metodou `GET` neposílá tělo. Pole `event`, `device_id`, `event_id` a `timestamp` jsou v řetězci dotazu spolu s parametry, které už obsahuje URL webhooku. Testovací doručení pole `device_id` nemá. Podpis se počítá z tohoto řetězce:

```
"GET\n" + path + "\n" + query
```

`path` je cesta požadavku tak, jak byla odeslána, a `query` je řetězec dotazu bez znaku `?`. Podepisujte surový řetězec dotazu přesně tak, jak dorazil; nedekódujte ho ani znovu nekódujte.

## Události v reálném čase {#live-events}

WebSocket na cestě `/api/ws` slouží jen webové aplikaci GLIDER Cloud a osobní přístupový token nepřijímá. Pro integrace použijte webhooky.
