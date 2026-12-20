---
slug: mqtt
title: Konektor MQTT
description: "Publikujte zprávy zařízení z HARDWARIO Cloud do svého brokeru MQTT 5 a přebírejte z něj downlinky."
---

# Konektor MQTT {#mqtt-connector}

Konektor MQTT použijte, když váš systém čte data z brokeru **MQTT 5**. HARDWARIO Cloud do brokeru v pořadí
publikuje zprávy vašich zařízení a umí z něj přebírat downlinky, příkazy a konfigurace pro zařízení.

Co mají všechny konektory pro brokery společné (toky, tagy, payload, transformace, fronta), popisuje stránka
[**Konektory pro brokery zpráv**](brokers.md). Tato stránka popisuje, co je specifické pro MQTT.

## Než začnete {#before-you-begin}

- Prostor v HARDWARIO Cloud se zařízeními, která posílají zprávy. Viz [**První kroky**](/cloud/first-steps).
- Tag na těchto zařízeních, nebo rozhodnutí přeposílat všechna zařízení prostoru. Viz [**Tagy**](/cloud/tags).
- Broker MQTT 5 dostupný pro cloud z internetu, jeho adresa a případně uživatelské jméno a heslo nebo
  klientský certifikát.

## Vytvoření konektoru {#create-the-connector}

1. V levém panelu otevřete **CONNECTORS**, klikněte na **+ NEW CONNECTOR** a zvolte **MQTT**.
2. Zadejte **NAME**, vyberte **FLOWS** a zařízení (**TAGS** nebo **All devices in the space**).
   Viz [**Toky**](brokers.md#flows).
3. Vyplňte **CONNECTION** (níže) a klikněte na **TEST CONNECTION**.
4. Zkontrolujte **TOPICS & PAYLOAD** a **SENDING TO THE BROKER** (níže).
5. Klikněte na **CREATE**.

## Připojení {#connection}

| Pole | Popis |
|---|---|
| **SERVER** | `mqtt://` pro nešifrované spojení, `mqtts://` pro TLS, například `mqtts://broker.example.com:8883` |
| **CLIENT ID** | Identifikátor klienta v brokeru. Proměnné `{connector_id}` a `{space_id}`. Prázdné pole znamená `hwio-{connector_id}`. |
| **KEEP ALIVE (SECONDS)** | Interval keep-alive protokolu MQTT. Výchozí `30`. |
| **LOGIN** | **None**, nebo **Username and password** |

<div className="screenshot-narrow">

![Část Connection konektoru MQTT se serverem mqtts:// a poli pro TLS](../../../../../cloud/images/connector-mqtt-connection.png)

</div>

:::caution
Dvě spojení se stejným client ID se z brokeru navzájem vyhazují. Dejte každému konektoru i každému dalšímu
klientovi brokeru vlastní client ID.
:::

### TLS {#tls}

Se serverem `mqtts://` ukáže formulář nastavení TLS. Cloud certifikát serveru ověřuje vždy: proti nahrané
certifikační autoritě, a když žádnou nenahrajete, proti systémovým.

| Pole | Popis |
|---|---|
| **CA CERTIFICATE** | Certifikační autorita, která podepsala certifikát vašeho brokeru, pokud není veřejná. **LOAD FROM FILE** |
| **SERVER NAME FOR TLS** | Když se jméno v certifikátu serveru liší od adresy v poli **SERVER** |
| **CLIENT CERTIFICATE** a **CLIENT KEY** | Pro broker, který klienty ověřuje certifikátem. **LOAD FROM FILE** |

### Test připojení {#test-the-connection}

**TEST CONNECTION** se připojí s client ID konektoru doplněným o `-test`, takže test nikdy nepřevezme relaci
běžícího konektoru.

## Topicy {#topics}

Necháte-li topic prázdný, použije se výchozí. Proměnné uvádí část [**Topicy a subjecty**](brokers.md#topics-and-subjects).

| Pole | Použití | Výchozí |
|---|---|---|
| **PUBLISH TOPIC** | Zprávy ze zařízení | `hwio/{space_id}/{device_id}/up/{type}` |
| **OUTCOME TOPIC** | Výsledky downlinků, příkazů a konfigurací (potvrzeno, nebo zrušeno) | `hwio/{space_id}/{device_id}/state/{type}` |
| **SUBSCRIBE TOPIC** | Downlinky, příkazy a konfigurace, které váš systém posílá zařízení | `hwio/{space_id}/{device_id}/down/{type}` |
| **RESPONSE TOPIC** | Odpovědi na požadavky, se zapnutým **Answer requests** | `hwio/{space_id}/{device_id}/resp/{type}` |

**SUBSCRIBE TOPIC** a **RESPONSE TOPIC** se použijí, jen když je vybraný tok **To device**. Viz
[**Odeslání do zařízení**](brokers.md#send-to-a-device).

## Odesílání do brokeru {#sending-to-the-broker}

| Pole | Popis |
|---|---|
| **DEFAULT QOS** | **1**: broker každou zprávu potvrdí (výchozí). **0**: broker nepotvrzuje. |
| **Retain messages by default** | Broker si poslední zprávu každého topicu podrží pro nové odběratele. Ve výchozím stavu vypnuto. |
| **MAXIMUM TIME IN THE QUEUE** | Od `1h` do `30d`; starší zpráva místo odeslání vyprší. Prázdné pole znamená `7d`. |

<div className="screenshot-narrow">

![Část Sending to the broker konektoru MQTT](../../../../../cloud/images/connector-mqtt-sending.png)

</div>

Transformační skript může `qos` a `retain` nastavit pro každou zprávu zvlášť; viz
[**Transformační skript**](brokers.md#the-transformation-script).

## Test konektoru {#test-the-connector}

Přihlaste se libovolným klientem MQTT k odběru publish topicu a počkejte na zprávu ze zařízení. Nástrojem
`mosquitto_sub` z balíku [Mosquitto](https://mosquitto.org/) pro všechna zařízení prostoru:

```bash
mosquitto_sub -h broker.example.com -p 8883 --tls-use-os-certs \
  -u '<username>' -P '<password>' \
  -t 'hwio/<space_id>/+/up/data' -v
```

Zástupný znak `+` zastupuje libovolné zařízení.

Downlink do zařízení s čekáním na odpověď pošlete nástrojem `mosquitto_rr` (MQTT 5):

```bash
mosquitto_rr -h broker.example.com -p 8883 --tls-use-os-certs \
  -u '<username>' -P '<password>' \
  -V 5 -q 1 -t 'hwio/<space_id>/<device_id>/down/data' -e 'my-app/reply' -m '<payload>' \
  -D publish user-property Hwio-Request-Id req-1
```

V panelu **Examples** ukazuje formulář konektoru tytéž příkazy s už doplněnými ID vašeho prostoru a zařízení.
Nikdy v nich neukáže heslo, token ani soubory TLS: zástupné texty `<…>` nahraďte sami.
