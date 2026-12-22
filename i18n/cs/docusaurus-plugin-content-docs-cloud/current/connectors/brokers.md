---
slug: brokers
title: Konektory pro brokery zpráv
description: "Přeposílejte zprávy zařízení z HARDWARIO Cloud do svého brokeru MQTT nebo serveru NATS a stejnou cestou posílejte downlinky zpět."
---

# Konektory pro brokery zpráv {#message-broker-connectors}

Váš systém už provozuje broker zpráv a data ze zařízení v něm chcete mít hned, jak dorazí. Přesně to dělá
konektor pro broker: HARDWARIO Cloud publikuje každou zprávu vybraných zařízení do vašeho brokeru **MQTT** nebo
serveru **NATS**. Umí také z brokeru převzít downlinky, příkazy a konfigurace a doručit je zařízením.

Tato stránka popisuje, co mají všechny tři konektory pro brokery společné. Samotné připojení je na stránce
každého typu:

| Typ | Kdy ho použít | Doručení |
|---|---|---|
| [**MQTT**](mqtt.md) | Váš systém čte z brokeru MQTT 5 | V pořadí, QoS 0 nebo 1, volitelně retained |
| [**NATS JetStream**](jetstream.md) | Váš systém čte ze serveru NATS s JetStreamem a nesmí ztratit žádnou zprávu | V pořadí, do streamu, který každou zprávu převezme a potvrdí |
| [**NATS**](nats.md) | Váš systém poslouchá na serveru NATS a zmeškaná zpráva nevadí | V pořadí; server nic neuchovává |

Chcete-li zprávy posílat na endpoint HTTP, použijte konektor [**Webhook**](../connectors.md).

## Jak to funguje {#how-it-works}

```mermaid
flowchart LR
  Device([CHESTER]) -->|LTE-M| Cloud[(HARDWARIO Cloud)]
  Cloud -->|MQTT / NATS| Broker[Your broker]
  Broker --> App[Your application]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
```

1. Zařízení odešle zprávu do cloudu.
2. Cloud vybere všechny konektory, jejichž **toky** (**FLOWS**) obsahují daný typ zprávy a jejichž **tagy**
   odpovídají zařízení.
3. Sestaví payload (vybraná pole nebo váš transformační skript) a topic.
4. Zprávu v pořadí publikuje do vašeho brokeru. Zprávu, kterou broker nepřevezme, si konektor podrží ve frontě
   a pošle ji znovu.

## Vytvoření konektoru {#create-a-connector}

1. V levém panelu otevřete **CONNECTORS** a klikněte na **+ NEW CONNECTOR**.
2. V části **CHOOSE THE CONNECTOR TYPE** klikněte na **MQTT**, **NATS JETSTREAM** nebo **NATS**.

   ![Čtyři typy konektorů: Webhook, MQTT, NATS JetStream a NATS](../../../../../cloud/images/connector-types.png)

3. Vyplňte záložku **SETTINGS**: části popsané níže jsou u všech tří typů stejné; **CONNECTION**,
   **TOPICS & PAYLOAD** a **SENDING TO THE BROKER** popisuje stránka každého typu.
4. Kliknutím na **TEST CONNECTION** ověřte server a přihlášení ještě před uložením.
5. Nechte zaškrtnuté **Enable after creation** a klikněte na **CREATE**.

## Název {#name}

Identifikátor konektoru, například `factory-mqtt`. Řídí se
[konvencemi pojmenování](/cloud/#naming-conventions) cloudu.

## Toky {#flows}

V části **FLOWS** vyberte, které zprávy konektor doručuje. Každý tok je jeden druh zprávy. Nový konektor má
zaškrtnuté všechny toky **From device** a všechna **Outcome**, žádné **Accept from the broker**.

<div className="screenshot-narrow">

![Pole Name a toky Flows nového konektoru MQTT](../../../../../cloud/images/connector-flows.png)

</div>

**From device**

| Tok | Odesílá se, když |
|---|---|
| **Uplink data** | Zařízení odešle data |
| **Command response** | Zařízení odpoví na příkaz |
| **Session** | Zařízení otevře relaci |
| **Configuration report** | Zařízení nahlásí svou konfiguraci: po změně konfigurace nebo když startuje s konfigurací, kterou cloud nezná |

**To device**

| Tok | Volba | Význam |
|---|---|---|
| **Downlink data** | **Accept from the broker** | Cloud přebírá downlinky, které váš systém publikuje do brokeru |
| | **Outcome** | Cloud oznámí, jak downlink skončil: potvrzen zařízením, nebo zrušen |
| **Command** | **Accept from the broker** | Cloud přebírá z brokeru příkazy pro zařízení |
| | **Outcome** | Cloud oznámí, jak příkaz skončil |
| **Configuration** | **Accept from the broker** | Cloud přebírá z brokeru konfigurace pro zařízení |
| | **Outcome** | Cloud oznámí, jak konfigurace skončila |

## Zařízení: tagy, nebo celý prostor {#devices-tags-or-the-whole-space}

- **TAGS**: konektor přebírá zprávy zařízení, která mají alespoň jeden z jeho [tagů](/cloud/tags).
- **All devices in the space**: konektor přebírá zprávy všech zařízení v prostoru. Jeho tagy zůstanou uložené,
  ale nepoužívají se.

## Topicy a subjecty {#topics-and-subjects}

Každý tok má vlastní topic (MQTT) nebo subject (NATS). Necháte-li pole prázdné, použije se výchozí hodnota
uvedená na stránce každého typu. Vlastní můžete sestavit z těchto proměnných:

| Proměnná | Hodnota |
|---|---|
| `{space_id}` | ID prostoru |
| `{device_id}` | ID zařízení v cloudu |
| `{serial_number}` | Sériové číslo zařízení HARDWARIO |
| `{external_id}` | Externí ID zařízení (zákaznické číslo) |
| `{direction}` | `up` ze zařízení, `down` do zařízení |
| `{type}` | Typ zprávy, například `data` |
| `{connector_id}` | ID konektoru |

V panelu **Examples** vyberte zařízení a tok: formulář ukáže přesný topic pro toto zařízení a příkazy, kterými
ho vyzkoušíte, pro jedno zařízení i pro všechna zařízení prostoru.

## Payload {#payload}

U každého toku **From device** a u výsledků (outcome) zvolte, co zpráva nese:

- **Selected fields**: zaškrtněte části, které se mají odeslat.

  | Skupina | Pole |
  |---|---|
  | **Message** | **Body** (dekódovaná data), **Raw and codec hash** |
  | **Device** | **ID**, **Serial number**, **External ID (customer number)**, posílají se vždy |
  | **Connector** | Konektor |

  Cloud pošle obálku (envelope): obálku, tok a zaškrtnuté části zprávy, zařízení a konektoru.
  U výsledků nabízí **Message** volbu **Whole message** nebo **Only ID and state**.

- **Transformation script**: zprávu sestaví funkce v JavaScriptu na záložce **TRANSFORMATION**.

![Publish topic, pole payloadu a panel Examples konektoru MQTT](../../../../../cloud/images/connector-mqtt-topics.webp)

## Transformační skript {#the-transformation-script}

U řádku v **TOPICS & PAYLOAD** zvolte **Transformation script** a otevřete záložku **TRANSFORMATION**.
Kliknutím na **INSERT AN EXAMPLE** začnete od výchozí funkce.

- **Select device** a **Select message type** vyberou uloženou zprávu: panel **Input** ji ukáže, panel **Output**
  to, co by konektor publikoval. Tento náhled běží v prohlížeči.
- **Allow devices without connector tags** nabídne všechna zařízení prostoru, i ta, která konektor nepřebírá.
- **RUN ON THE SERVER** spustí skript v cloudu nad vybranou zprávou tak, jako by to udělal konektor, a ukáže, co by
  odeslal. Nic se neodešle. Platí tento výsledek.

![Záložka Transformation se vstupní zprávou, výchozím skriptem a výstupem](../../../../../cloud/images/connector-transformation.webp)

Funkce dostane objekt `job` a vrátí topic a payload:

```js
/** @param {Job} job */
function main(job) {
  // Return null to send nothing for this message.
  return {
    // Left out: topic_state for a downlink outcome (direction "down"), else topic_pub.
    topic: job.message.direction === "down" ? job.connector.topic_state : job.connector.topic_pub,
    // Left out: the envelope (job without attempt, topic_pub and topic_state).
    // A string goes as text, anything else as JSON.
    payload: job.message.body,
  };
}
```

- Vrátí-li funkce `null`, pro tuto zprávu se nic neodešle.
- Bez `topic` použije konektor svůj topic pro daný tok.
- Bez `payload` pošle konektor obálku.
- Payload typu řetězec se pošle jako text, cokoli jiného jako JSON.
- Konektor MQTT bere navíc `qos` (`0` nebo `1`) a `retain` (`true` nebo `false`); když chybí, platí výchozí
  hodnoty konektoru.

:::info
Nový konektor dostane ID až při vytvoření. Do té doby náhled ukazuje `{connector_id}` a spuštění na serveru
použije prázdné ID.
:::

## Odeslání do zařízení {#send-to-a-device}

Když je u toku **To device** zaškrtnuté **Accept from the broker**, konektor se přihlásí k odběru
**SUBSCRIBE TOPIC** (MQTT) nebo **SUBSCRIBE SUBJECT** (NATS) a z každé zprávy, která tam přijde, udělá požadavek
pro zařízení: downlink, příkaz nebo konfiguraci. `{device_id}` a `{type}` v tomto topicu vyplňují vždy celou
úroveň a fungují jako zástupný znak.

- **Odpovědi.** Se zapnutým **Answer requests** cloud odpoví na každý požadavek na response topicu: přijat,
  duplicitní, nebo odmítnut. Požadavek, který uvádí vlastní adresu pro odpověď (MQTT 5 Response Topic, reply
  subject v NATS nebo hlavička `Hwio-Reply-To`), dostane odpověď tam. Adresa začínající `$` se odmítne.
- **Výsledek.** Se zaškrtnutým **Outcome** cloud navíc publikuje, jak požadavek na zařízení skončil: potvrzen,
  nebo zrušen.
- **ID požadavku.** Dejte požadavku hlavičku `Hwio-Request-Id` (v NATS i `Nats-Msg-Id`). Kopie se stejným ID do
  24 hodin dostane odpověď duplicate a druhý downlink nevznikne. ID delší než 128 znaků se odmítne a na opakování
  do 1 s může přijít odpověď `rate_limited`.

:::caution
Adresu pro odpověď si volí požadavek, proto brokerovému uživateli konektoru povolte publikovat jen na response
topic a na adresy pro odpovědi, které používáte, například `_INBOX.>`.
:::

V panelu **Examples** vyberte tok **To device** a uvidíte příkazy, kterými pošlete zařízení požadavek a přečtete
odpověď.

<!-- TODO Karel: format of the request payload for Downlink data, Command and Configuration. -->

## Fronta {#the-queue}

Zprávu, kterou broker nepřevezme, si konektor podrží ve frontě a pošle ji znovu. **MAXIMUM TIME IN THE QUEUE**
určuje jak dlouho: od `1h` do `30d`, například `7d`. Starší zpráva místo odeslání vyprší. Prázdné pole znamená
`7d`.
