---
slug: nats
title: Konektor NATS
description: "Publikujte zprávy zařízení z HARDWARIO Cloud na svůj server NATS, bez JetStreamu."
---

# Konektor NATS {#nats-connector}

Konektor NATS použijte, když váš systém poslouchá na serveru **NATS** a zmeškaná zpráva nevadí, například
u živého náhledu. HARDWARIO Cloud publikuje zprávy vašich zařízení na server v pořadí; server je předá tomu, kdo
právě poslouchá, a nic neuchovává.

:::tip
Když musí dorazit každá zpráva, i když vaše aplikace zrovna neběží, použijte místo něj konektor
[**NATS JetStream**](jetstream.md): stream si každou zprávu podrží, dokud ji nepřečtete.
:::

Co mají všechny konektory pro brokery společné (toky, tagy, payload, transformace, fronta), popisuje stránka
[**Konektory pro brokery zpráv**](brokers.md). Tato stránka popisuje, co je specifické pro NATS.

## Než začnete {#before-you-begin}

- Prostor v HARDWARIO Cloud se zařízeními, která posílají zprávy. Viz [**První kroky**](/cloud/first-steps).
- Tag na těchto zařízeních, nebo rozhodnutí přeposílat všechna zařízení prostoru. Viz [**Tagy**](/cloud/tags).
- Server NATS dostupný pro cloud z internetu, jeho adresa a případně uživatelské jméno a heslo nebo token.

## Vytvoření konektoru {#create-the-connector}

1. V levém panelu otevřete **CONNECTORS**, klikněte na **+ NEW CONNECTOR** a zvolte **NATS**.
2. Zadejte **NAME**, vyberte **FLOWS** a zařízení (**TAGS** nebo **All devices in the space**).
   Viz [**Toky**](brokers.md#flows).
3. Vyplňte **CONNECTION** (níže) a klikněte na **TEST CONNECTION**.
4. Zkontrolujte **TOPICS & PAYLOAD** (níže).
5. Klikněte na **CREATE**.

## Připojení {#connection}

| Pole | Popis |
|---|---|
| **SERVER** | `nats://` nebo `tls://`, například `nats://broker.example.com:4222` |
| **FALLBACK SERVERS** | Zkoušejí se po hlavním serveru, v tomto pořadí, při každém připojení. Nejvýš 4, s TLS jako hlavní server. **ADD FALLBACK SERVER** |
| **LOGIN** | **None**, **Username and password**, nebo **Token** |

<div className="screenshot-narrow">

![Část Connection konektoru NATS se záložním serverem a přihlášením tokenem](../../../../../cloud/images/connector-nats-connection.png)

</div>

Server `nats://`, který TLS vyžaduje, ho dostane se systémovými certifikačními autoritami. Vlastní certifikační
autorita nebo klientský certifikát vyžadují server `tls://`. S přihlášením a serverem bez TLS formulář upozorní,
že přihlašovací údaje půjdou sítí nešifrovaně.

## Subjecty {#subjects}

NATS místo topiců používá subjecty, s tečkami jako oddělovači. Necháte-li subject prázdný, použije se výchozí.
Proměnné uvádí část [**Topicy a subjecty**](brokers.md#topics-and-subjects).

| Pole | Použití | Výchozí |
|---|---|---|
| **PUBLISH SUBJECT** | Zprávy ze zařízení | `hwio.{space_id}.{device_id}.up.{type}` |
| **OUTCOME SUBJECT** | Výsledky downlinků, příkazů a konfigurací (potvrzeno, nebo zrušeno) | `hwio.{space_id}.{device_id}.state.{type}` |
| **SUBSCRIBE SUBJECT** | Downlinky, příkazy a konfigurace, které váš systém posílá zařízení | `hwio.{space_id}.{device_id}.down.{type}` |
| **RESPONSE SUBJECT** | Odpovědi na požadavky, se zapnutým **Answer requests** | `hwio.{space_id}.{device_id}.resp.{type}` |

**SUBSCRIBE SUBJECT** a **RESPONSE SUBJECT** se použijí, jen když je vybraný tok **To device**. Viz
[**Odeslání do zařízení**](brokers.md#send-to-a-device).

## Odesílání na server {#sending-to-the-server}

Konektor NATS publikuje bez JetStreamu: server nic neuchovává a samotný NATS nepozná, jestli zpráva někomu
dorazila. **MAXIMUM TIME IN THE QUEUE** funguje tak, jak popisuje část [**Fronta**](brokers.md#the-queue).

## Test konektoru {#test-the-connector}

Přihlaste se nástrojem [NATS CLI](https://github.com/nats-io/natscli) k odběru publish subjectu a počkejte na
zprávu ze zařízení. Pro všechna zařízení prostoru:

```bash
nats sub --server 'nats://broker.example.com:4222' --token '<token>' \
  'hwio.<space_id>.*.up.data'
```

Zástupný znak `*` zastupuje libovolné zařízení. V panelu **Examples** ukazuje formulář konektoru tentýž příkaz
s už doplněnými ID vašeho prostoru a zařízení. Nikdy v něm neukáže heslo, token ani soubory TLS: zástupné texty
`<…>` nahraďte sami.
