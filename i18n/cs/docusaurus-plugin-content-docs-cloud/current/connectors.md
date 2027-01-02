---
slug: connectors
title: Konektory
description: "Konektor Webhook posílá vybrané zprávy z HARDWARIO Cloud na váš endpoint HTTP v podobě, kterou si sami napíšete."
---

# Konektory {#connectors}

**Konektor** předává zprávy vašich zařízení dál, hned jak dorazí. Konektory jsou hlavní cestou, jak z HARDWARIO Cloud posílat data do vlastního systému, databáze nebo služby třetí strany.

Tato stránka popisuje konektor **Webhook**, který volá váš endpoint HTTP. Chcete-li zprávy publikovat do brokeru MQTT nebo na server NATS, viz [**Konektory pro brokery zpráv**](connectors/brokers.md).

## Jak konektory fungují {#how-connectors-work}

1. Zařízení odešle do cloudu zprávu
2. Cloud najde všechny konektory, jejichž **toky** (**FLOWS**) zprávu obsahují a které mají se zařízením společný **tag**
3. Pro každý odpovídající konektor cloud spustí **transformační funkci**
4. Transformovaný payload se odešle jako požadavek HTTP na váš endpoint

```mermaid
flowchart LR
  Device([Device]) -->|uplink| Cloud[(HARDWARIO Cloud)]
  Cloud -->|tag match| C1[Connector 1]
  Cloud -->|tag match| C2[Connector 2]
  C1 -->|HTTP POST| Backend[Your backend]
  C2 -->|HTTP POST| Viz["Grafana / Ubidots / …"]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
```

## Vytvoření konektoru {#creating-a-connector}

1. Otevřete **Connectors** v levém panelu a klikněte na **+ NEW CONNECTOR**.

   ![Stránka Connectors se zvýrazněným tlačítkem „+ NEW CONNECTOR“](../../../../cloud/images/connector-list.png)

2. V části **CHOOSE THE CONNECTOR TYPE** klikněte na **WEBHOOK**.

   ![Čtyři typy konektorů: Webhook, MQTT, NATS JetStream a NATS](../../../../cloud/images/connector-types.png)

3. Vyplňte záložku **SETTINGS**:

   | Pole | Popis |
   |---|---|
   | **NAME** | Identifikátor tohoto konektoru, například `my-backend`. Řídí se [konvencemi pojmenování](/cloud/#naming-conventions) |
   | **FLOWS** | Které zprávy konektor doručuje (viz [Toky](#flows)) |
   | **TAGS** | Konektor přebírá zprávy zařízení, která mají alespoň jeden z těchto [tagů](tags.md) |
   | **All devices in the space** | Konektor přebírá zprávy všech zařízení v prostoru. Jeho tagy zůstanou uložené, ale nepoužívají se |
   | **RETRY DELAYS** | Kdy se neúspěšné doručení zopakuje (viz [Opakování doručení](#retry-policy)) |

4. Otevřete záložku **TRANSFORMATION** a do [transformační funkce](#the-transformation-function) zapište adresu svého endpointu.

5. Klikněte na **CREATE**.

Konektor pak má čtyři záložky: **OVERVIEW** (fronta, podíl neúspěšných doručení a heatmapa), **ACTIVITY** (všechna doručení), **SETTINGS** a **TRANSFORMATION**.

## Toky {#flows}

Každý tok je jeden druh zprávy. Nový konektor má zaškrtnuté všechny. Chcete-li dostávat jen naměřená data, nechte zaškrtnutý pouze tok **Uplink data**.

| Tok | Odesílá se, když | `direction` | `type` |
|---|---|---|---|
| **Uplink data** | Zařízení odešle data | `up` | `data` |
| **Command response** | Zařízení odpoví na příkaz | `up` | `shell` |
| **Session** | Zařízení otevře relaci | `up` | `session` |
| **Configuration report** | Zařízení nahlásí svou konfiguraci: po změně konfigurace nebo když startuje s konfigurací, kterou cloud nezná | `up` | `config` |
| **Downlink data: Outcome** | Downlink skončí: zařízení ho potvrdí, nebo je zrušen | `down` | `data` |
| **Command: Outcome** | Příkaz skončí: zařízení ho potvrdí, nebo je zrušen | `down` | `shell` |
| **Configuration: Outcome** | Konfigurace skončí: zařízení ji potvrdí, nebo je zrušena | `down` | `config` |

Poslední dva sloupce jsou hodnoty `job.message.direction` a `job.message.type`, podle kterých transformační funkce zprávy rozliší.

## Transformační funkce {#the-transformation-function}

Každý konektor spouští funkci v JavaScriptu, která dostane objekt `job` a vrátí požadavek HTTP, který se má odeslat. Funkcí můžete payload přeskládat, přidat autentizační hlavičky nebo zprávy filtrovat.

Funkci napište na záložce **TRANSFORMATION** konektoru:

- **Select device** a **Select message type** vyberou uloženou zprávu. Panel **Input** ji ukáže, panel **Output** zobrazuje požadavek, který by se odeslal, a během psaní se průběžně mění. Tento náhled běží v prohlížeči.
- **Allow devices without connector tags** nabídne všechna zařízení prostoru, i ta, která konektor nepřebírá.
- **RUN ON THE SERVER** spustí funkci v cloudu nad vybranou zprávou tak, jak by to udělal konektor, a ukáže požadavek. Rozhodující je tento výsledek.

Ani jedno z toho na váš endpoint nic neodešle.

```js
function main(job) {
  let body = job.message.body;
  return {
    "method": "POST",
    "url": "https://your-endpoint.example.com/data",
    "header": {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_TOKEN"
    },
    "data": body
  };
}
```

Když funkce vrátí `null`, callback se zruší. To se hodí pro podmíněné přeposílání:

```js
function main(job) {
  let temp = job.message.body?.thermometer?.temperature;
  if (temp === undefined) return null; // skip messages without temperature
  return {
    "method": "POST",
    "url": "https://your-endpoint.example.com/temperature",
    "data": { value: temp, device: job.device.name }
  };
}
```

Až je funkce hotová, klikněte na **SAVE**.

### Objekt `job` {#the-job-object}

Transformační funkce dostane objekt `job` s touto strukturou:

<details>
<summary><b>Zobrazit strukturu objektu `job`</b></summary>

```json
{
  "attempt": 1,
  "message": {
    "id": "018eebbe-678d-7c60-b4ef-d141f48378e8",
    "type": "data",
    "direction": "up",
    "created_at": "2024-04-17T11:08:27.917Z",
    "body": {
      "thermometer": { "temperature": 22.43 },
      "accelerometer": { "accel_x": 0.22, "accel_y": 9.8, "accel_z": 0.15, "orientation": 3 },
      "network": {
        "parameter": { "band": 20, "rsrp": -95, "rsrq": -6, "snr": 2 }
      }
    }
  },
  "device": {
    "id": "018a1535-fd39-7293-bd36-52df3e62e962",
    "space_id": "018a14f6-27e3-7293-b7d2-c39d7b0d7cd2",
    "serial_number": "2159020389",
    "name": "my-device",
    "label": { "location": "prague-floor-3" },
    "tags": [{ "id": "018a1a2b-5c1d-7f3e-9a44-6b0d2c7e81f5", "name": "temperature-sensors" }]
  },
  "connector": {
    "id": "018aef7c-c122-7893-a07c-70dbc6ebbddc"
  }
}
```

</details>

## Testování konektoru {#testing-your-connector}

Nejrychleji ověříte, že se konektor opravdu spouští, a uvidíte přesně, co posílá, když ho nasměrujete na bezplatného dočasného příjemce, například [**webhook.site**](https://webhook.site). Vlastní backend nepotřebujete. (Náhled výše testuje *výstup* funkce, tento postup skutečné *doručení* přes HTTP.)

1. **Získejte URL příjemce.** Otevřete [webhook.site](https://webhook.site) a zkopírujte **„Your unique URL“** zobrazenou nahoře (vypadá jako `https://webhook.site/<id>`).

   ![webhook.site zobrazující „Your unique URL“ připravenou ke zkopírování](../../../../cloud/images/connector-webhook-url.webp)

2. **Nasměrujte na ni konektor.** Na záložce **TRANSFORMATION** konektoru nastavte ve funkci `url` na tuto adresu a klikněte na **SAVE**:

   ```js
   function main(job) {
     let body = job.message.body;
     return {
       "method": "POST",
       "url": "https://webhook.site/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
       "header": { "Content-Type": "application/json" },
       "data": body
     };
   }
   ```

   Zkontrolujte, že **TAGS** a **FLOWS** konektoru odpovídají zařízení (např. tok **Uplink data**).

3. **Vyvolejte uplink.** Počkejte na zprávu ze zařízení v prostoru, nebo ji vynuťte. Konektor reaguje na skutečné uplinky ze zařízení.

4. **Zkontrolujte výsledek.** Vraťte se na webhook.site: požadavek se objeví ve schránce vlevo. Kliknutím na něj zobrazíte **metodu**, **hlavičky** a **tělo JSON**, které cloud odeslal. Když požadavek dorazí, máte potvrzeno, že konektor funguje od začátku do konce. Nic nepřišlo? Záložka **ACTIVITY** konektoru vypisuje všechna doručení i se stavem HTTP, který váš endpoint vrátil.

   ![webhook.site s přijatým požadavkem POST, jeho hlavičkami a tělem JSON](../../../../cloud/images/connector-webhook-received.webp)

:::tip
Upravte transformační funkci, znovu vyvolejte zprávu a v reálném čase uvidíte, jak se změny projeví. Až budete spokojení, nahraďte URL webhook.site svým skutečným endpointem.
:::

:::caution
URL na webhook.site jsou **veřejné**, proto během testování používejte pouze testovací data a pro provozní přenosy přepněte na vlastní endpoint.
:::

**Další služby**, které můžete použít stejně: [requestinspector.com](https://requestinspector.com/) (okamžitý veřejný endpoint), [ngrok.com](https://ngrok.com/) (tunel na server na vašem počítači), [tailscale.com](https://tailscale.com/) (privátní síť s veřejným funnelem).

## Opakování doručení {#retry-policy}

Pokud požadavek HTTP selže (odpověď jiná než 2xx nebo vypršení časového limitu), cloud ho automaticky zopakuje. Výchozí prodlevy mezi pokusy:

`10s → 30s → 1m → 10m → 30m → 1h → 3h → 6h → 12h`

Změníte je v části **RETRY DELAYS** na záložce **SETTINGS** konektoru. Zadejte sekundy nebo hodnotu s jednotkou: `30s`, `5m`, `2h`, `1d`. Konektor má nejvýše devět prodlev a dohromady nesmí přesáhnout sedm dní. Bez prodlev se neúspěšné doručení neopakuje.
