---
slug: jetstream
title: Konektor NATS JetStream
description: "Publikujte zprávy zařízení z HARDWARIO Cloud do streamu NATS JetStream, který každou převezme a potvrdí."
---

# Konektor NATS JetStream {#nats-jetstream-connector}

Konektor NATS JetStream použijte, když váš systém čte ze serveru **NATS** s **JetStreamem** a nesmí ztratit
žádnou zprávu. HARDWARIO Cloud publikuje zprávy vašich zařízení v pořadí do streamu, který každou převezme
a potvrdí. Vaše aplikace si je přečte, až bude připravená, i po restartu.

Co mají všechny konektory pro brokery společné (toky, tagy, payload, transformace, fronta), popisuje stránka
[**Konektory pro brokery zpráv**](brokers.md). Tato stránka popisuje, co je specifické pro JetStream.

## Než začnete {#before-you-begin}

- Prostor v HARDWARIO Cloud se zařízeními, která posílají zprávy. Viz [**První kroky**](/cloud/first-steps).
- Tag na těchto zařízeních, nebo rozhodnutí přeposílat všechna zařízení prostoru. Viz [**Tagy**](/cloud/tags).
- Server NATS s JetStreamem dostupný pro cloud z internetu, jeho adresa a případně uživatelské jméno a heslo
  nebo token.
- Stream na tomto serveru, jehož subjecty pokrývají publish subject níže, například `hwio.>`.
  Streamy vytváříte na svém serveru vy; konektor je nezakládá.

## Vytvoření konektoru {#create-the-connector}

1. V levém panelu otevřete **CONNECTORS**, klikněte na **+ NEW CONNECTOR** a zvolte **NATS JETSTREAM**.
2. Zadejte **NAME**, vyberte **FLOWS** a zařízení (**TAGS** nebo **All devices in the space**).
   Viz [**Toky**](brokers.md#flows).
3. Vyplňte **CONNECTION** (níže) a klikněte na **TEST CONNECTION**.
4. Zkontrolujte **TOPICS & PAYLOAD** a **SENDING TO THE BROKER** (níže).
5. Klikněte na **CREATE**.

## Připojení {#connection}

| Pole | Popis |
|---|---|
| **SERVER** | `nats://` nebo `tls://`, například `nats://broker.example.com:4222` |
| **FALLBACK SERVERS** | Zkoušejí se po hlavním serveru, v tomto pořadí, při každém připojení. Nejvýš 4, s TLS jako hlavní server. **ADD FALLBACK SERVER** |
| **LOGIN** | **None**, **Username and password**, nebo **Token** |

Připojení funguje stejně jako u [**konektoru NATS**](nats.md#connection). Server `nats://`, který TLS vyžaduje,
ho dostane se systémovými certifikačními autoritami; vlastní certifikační autorita nebo klientský certifikát
vyžadují server `tls://`.

## Subjecty a streamy {#subjects-and-streams}

Necháte-li pole prázdné, použije se výchozí hodnota. Proměnné uvádí část
[**Topicy a subjecty**](brokers.md#topics-and-subjects).

| Pole | Použití | Výchozí |
|---|---|---|
| **PUBLISH SUBJECT** | Zprávy ze zařízení | `hwio.{space_id}.{device_id}.up.{type}` |
| **OUTCOME SUBJECT** | Výsledky downlinků, příkazů a konfigurací (potvrzeno, nebo zrušeno) | `hwio.{space_id}.{device_id}.state.{type}` |
| **DOWNLINKS STREAM** | Stream, ze kterého konektor přebírá požadavky na downlink. Povinný s tokem **To device**. | `HWIO_DOWNLINKS` |
| **SUBSCRIBE SUBJECT** | Downlinky, příkazy a konfigurace, které váš systém posílá zařízení | `hwio.{space_id}.{device_id}.down.{type}` |
| **RESPONSE SUBJECT** | Odpovědi na požadavky, se zapnutým **Answer requests** | `hwio.{space_id}.{device_id}.resp.{type}` |

**DOWNLINKS STREAM**, **SUBSCRIBE SUBJECT** a **RESPONSE SUBJECT** se použijí, jen když je vybraný tok
**To device**. Viz [**Odeslání do zařízení**](brokers.md#send-to-a-device).

<div className="screenshot-narrow">

![Pole To device a část Sending to the broker konektoru NATS JetStream](../../../../../cloud/images/connector-jetstream-downlinks.webp)

</div>

## Nastavení streamu pro downlinky {#set-up-the-downlinks-stream}

Stream pro downlinky drží požadavky pro vaše zařízení, dokud cloud není připojený. Vytváříte ho na svém serveru
vy; cloud na něm zakládá a maže jen vlastního consumera s názvem `hwio-<connector_id>`. Stejný postup ukazuje
formulář v části **How to set up the stream**.

1. Vytvořte stream. Jeho subjecty musí pokrývat **SUBSCRIBE SUBJECT**. Použijte retenci podle limitů
   s maximálním stářím, ne work queue:

   ```bash
   nats stream add 'HWIO_DOWNLINKS' --subjects 'hwio.<space_id>.*.down.*' --retention limits --max-age 24h
   ```

2. Brokerovému uživateli konektoru povolte kromě toho, co potřebuje odesílání, publikovat na:

   ```text
   $JS.API.STREAM.INFO.HWIO_DOWNLINKS
   $JS.API.CONSUMER.CREATE.HWIO_DOWNLINKS.hwio-{connector_id}.>
   $JS.API.CONSUMER.INFO.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.API.CONSUMER.DELETE.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.API.CONSUMER.MSG.NEXT.HWIO_DOWNLINKS.hwio-{connector_id}
   $JS.ACK.HWIO_DOWNLINKS.hwio-{connector_id}.>
   hwio.<space_id>.*.resp.*
   ```

   Přidejte subjecty pro odpovědi, které vaše požadavky uvádějí v `Hwio-Reply-To`, například `_INBOX.>`,
   a nic dalšího. Odběr uživatel potřebuje na `_INBOX.>`, stejně jako pro odesílání.

Jak cloud s požadavky zachází:

- Požadavek se potvrdí, až když ho cloud uloží, takže se při restartu cloudu neztratí. Uložený, ale ještě
  nepotvrzený požadavek cloud pozná a nespustí ho dvakrát.
- Požadavky se berou po jednom, přibližně 20 až 60 za sekundu na konektor.
- Když consumer 24 hodin nic nepřijme (pauza, výpadek), vyprší. Vypnutí konektoru nebo odebrání toků
  **To device** ho smaže. Změna **SUBSCRIBE SUBJECT** zahodí čekající požadavky.
- Stream zahodí opakované `Nats-Msg-Id` ve svém okně pro duplicity (ve výchozím stavu 2 minuty), takže taková
  kopie nedostane odpověď.

## Odesílání do streamu {#sending-to-the-stream}

| Pole | Popis |
|---|---|
| **EXPECTED STREAM** | Volitelné. Zprávu smí převzít jen tento stream; převzetí jiným streamem je chyba konfigurace. |
| **MAXIMUM TIME IN THE QUEUE** | Od `1h` do `30d`; starší zpráva místo odeslání vyprší. Prázdné pole znamená `7d`. |

**EXPECTED STREAM** nastavte, když subjectu může na serveru odpovídat víc streamů: chybný stream se pak projeví
jako chyba a nebude potichu brát vaše data.

## Test konektoru {#test-the-connector}

Přihlaste se nástrojem [NATS CLI](https://github.com/nats-io/natscli) k odběru publish subjectu a počkejte na
zprávu ze zařízení. Pro všechna zařízení prostoru:

```bash
nats sub --server 'nats://broker.example.com:4222' --token '<token>' \
  'hwio.<space_id>.*.up.data'
```

Co stream uložil, zobrazíte příkazem `nats stream view <stream>`.
V panelu **Examples** ukazuje formulář konektoru příkaz pro odběr s už doplněnými ID vašeho prostoru
a zařízení. Nikdy v něm neukáže heslo, token ani soubory TLS: zástupné texty `<…>` nahraďte sami.
