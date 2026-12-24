---
slug: lorawan
title: LoRaWAN s ChirpStack
description: "ChirpStack na zařízení FIBER: brány LoRaWAN z vaší sítě na portu UDP 1700 nebo karta RAK5146 a pak registrace zařízení jako STICKER a CHESTER."
title_meta: "LoRaWAN s ChirpStack (FIBER)"
---

# LoRaWAN s ChirpStack {#lorawan-with-chirpstack}

Se součástí `chirpstack` běží **ChirpStack**, síťový server LoRaWAN, přímo na zařízení FIBER: žádný
samostatný server a žádný cloud. Vaše zařízení LoRaWAN, jako **STICKER** a **CHESTER**, se k němu
dostanou přes bránu a jejich data přicházejí do brokeru MQTT na zařízení FIBER.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 22, "wrappingWidth": 120}}}%%
flowchart LR
  D[LoRaWAN devices] -->|LoRa| GW[Gateway on your network]
  D -->|LoRa| K
  GW -->|UDP 1700| C
  subgraph FIBER
    K[RAK5146 card] --> C[ChirpStack]
    C --> M[Mosquitto]
  end
  M --> N[Node-RED and your programs]
```

## Zapnutí {#turn-it-on}

Zaškrtněte *ChirpStack* v aplikaci FIBER Setup, nebo ho zapněte později:

```sh
sudo fiber platform enable chirpstack
sudo fiber platform apply
```

Pak otevřete `http://fiber-a1b2c3d4.local:8080` a přihlaste se jako **`admin`** s heslem z aplikace
FIBER Setup. ChirpStack nikdy nestartuje s admin/admin. Region je **EU868**.

## Brána ve vaší síti {#a-gateway-on-your-network}

Funguje jakákoli brána se **Semtech UDP packet forwarder**, například HARDWARIO EMBER nebo jiná
brána LoRaWAN od MikroTik. ChirpStack přijímá její rámce přes ChirpStack Gateway Bridge na zařízení
FIBER.

1. **Na bráně** nastavte jako server packet forwarderu adresu zařízení FIBER (nebo
   `fiber-a1b2c3d4.local`), s portem **1700** pro oba směry. Poznamenejte si **Gateway ID** brány
   (EUI).
2. **V ChirpStack** v části **Gateways** klikněte na **Add gateway**: zadejte Gateway ID a název
   a uložte. ChirpStack přijímá rámce jen od brány, která je v něm přidaná.
3. Stránka brány pak ukazuje **Last seen at**, které se aktualizuje, dokud přicházejí její rámce.

:::warning

UDP packet forwarder nemá přihlášení: kdokoli ve vaší síti, kdo zná Gateway ID, pod ním může
posílat rámce. FIBER a jeho brány provozujte v síti, které důvěřujete.

:::

## Karta RAK5146 v zařízení FIBER {#a-rak5146-card-in-the-fiber}

S kartou koncentrátoru **RAK5146 USB** ve slotu mini-PCIe je bránou i samotný FIBER. Vyberte kartu
v aplikaci FIBER Setup (*Karta ve slotu mini-PCIe*), nebo nastavte `hardware: { minipcie: rak5146 }`
v `/etc/fiber/platform.yaml` a spusťte `sudo fiber platform apply`.

- Démon koncentrátoru se spustí sám, když se karta objeví na USB, i dlouho po startu zařízení FIBER,
  a jeho rámce jdou do ChirpStack přes místní broker.
- Gateway ID karty je v logu démona: `journalctl -u fiber-concentratord`. Přidejte ho v části
  **Gateways** jako výše.
- Karta bere napájení z větve záložní baterie: vložte článek baterie.

## Registrace zařízení {#register-a-device}

1. V části **Device profiles** klikněte na **Add device profile**: region **EU868**, verze LoRaWAN
   MAC, kterou vaše zařízení používá (viz jeho dokumentace), a **OTAA**. Pokud má zařízení kodek
   payloadu, přidejte ho tady.
2. V části **Applications** klikněte na **Add application**, abyste svá zařízení seskupili.
3. V aplikaci klikněte na **Add device**: **Device EUI** zařízení, profil zařízení a název. Pak na
   jeho záložce **OTAA keys** zadejte **Application key**. Klíče musí přesně odpovídat těm
   v zařízení, jinak připojení (join) selže bez chybového hlášení.
4. Zapněte zařízení a sledujte jeho záložku **LoRaWAN frames**: když je brána v dosahu, během
   několika sekund se objeví join request a po něm join accept. Pokud se neobjeví vůbec nic,
   podívejte se nejdřív na **Last seen at** brány.

Pro zařízení HARDWARIO viz [STICKER v ChirpStack v4](/sticker/connectivity/chirpstack-otaa/)
a [CHESTER v ChirpStack v4](/chester/platform-connectivity/lorawan-chirpstack/): kde najdete jejich
klíče a jejich kodeky payloadu.

## Data na MQTT {#the-data-on-mqtt}

ChirpStack zveřejňuje každou událost zařízení do Mosquitto na zařízení FIBER, ve formátu JSON:

```
application/<application id>/device/<dev eui>/event/up
```

`event/join`, `event/status` a ostatní mají stejný vzor. V Node-RED vám uzel *mqtt in* na
`application/+/device/+/event/up` s brokerem `localhost:1883` dá každý uplink, s dekódovaným
payloadem v `msg.payload.object`, když má profil zařízení kodek. Ze sítě jsou stejné topicy na portu
1884, když je zapnuté *MQTT ze sítě* ([MQTT API](/fiber/mqtt/)).
