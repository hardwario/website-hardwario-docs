---
slug: lorawan
title: LoRaWAN with ChirpStack
description: "ChirpStack on FIBER: take LoRaWAN gateways from your network on UDP port 1700 or fit a RAK5146 card, then register devices such as STICKER and CHESTER."
title_meta: "LoRaWAN with ChirpStack (FIBER)"
---

# LoRaWAN with ChirpStack

With the `chirpstack` component, the FIBER runs **ChirpStack**, a LoRaWAN network server, on the
FIBER itself: no separate server and no cloud. Your LoRaWAN devices, such as **STICKER** and
**CHESTER**, reach it through a gateway, and their data arrives on the FIBER's MQTT broker.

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

## Turn it on

Tick *ChirpStack* in FIBER Setup, or turn it on later:

```sh
sudo fiber platform enable chirpstack
sudo fiber platform apply
```

Then open `http://fiber-a1b2c3d4.local:8080` and log in as **`admin`**, with the password from
FIBER Setup. ChirpStack never starts with admin/admin. The region is **EU868**.

## A gateway on your network

Any gateway with the **Semtech UDP packet forwarder** works, for example HARDWARIO EMBER or another
MikroTik LoRaWAN gateway. ChirpStack takes its frames through the ChirpStack Gateway Bridge on the
FIBER.

1. **On the gateway,** set the packet forwarder's server to the FIBER's address (or
   `fiber-a1b2c3d4.local`), with port **1700** up and down. Note the gateway's **Gateway ID** (EUI).
2. **In ChirpStack,** under **Gateways**, click **Add gateway**: the Gateway ID, a name, and save.
   ChirpStack takes frames only from a gateway added to it.
3. The gateway's page then shows **Last seen at**, updated while its frames arrive.

:::warning

The UDP packet forwarder has no login: anyone on your network who knows a Gateway ID can send frames
under it. Keep the FIBER and its gateways on a network you trust.

:::

## A RAK5146 card in the FIBER

With a **RAK5146 USB** concentrator card in the mini-PCIe slot, the FIBER is the gateway too. Choose
the card in FIBER Setup (*Card in the mini-PCIe slot*), or set `hardware: { minipcie: rak5146 }` in
`/etc/fiber/platform.yaml` and run `sudo fiber platform apply`.

- The concentrator daemon starts by itself when the card appears on USB, also long after the FIBER
  started, and its frames go to ChirpStack over the local broker.
- Its Gateway ID is in its log: `journalctl -u fiber-concentratord`. Add it under **Gateways** as
  above.
- The card takes its power from the backup battery's rail: fit the battery cell.

## Register a device

1. Under **Device profiles**, click **Add device profile**: the region **EU868**, the LoRaWAN MAC
   version your device speaks (see its documentation), and **OTAA**. Add the device's payload codec
   here if it has one.
2. Under **Applications**, click **Add application** to group your devices.
3. In the application, click **Add device**: its **Device EUI**, the device profile, and a name.
   Then, on its **OTAA keys** tab, the **Application key**. The keys must match the ones in the
   device exactly, or the join fails without an error.
4. Power on the device and watch its **LoRaWAN frames** tab: a join request followed by a join
   accept appears within seconds when the gateway is in range. If nothing appears at all, look at the
   gateway's **Last seen at** first.

For HARDWARIO devices, see [STICKER in ChirpStack v4](/sticker/connectivity/chirpstack-otaa/) and
[CHESTER in ChirpStack v4](/chester/platform-connectivity/lorawan-chirpstack/): where to read their
keys, and their payload codecs.

## The data on MQTT

ChirpStack publishes every device event to the FIBER's Mosquitto, as JSON:

```
application/<application id>/device/<dev eui>/event/up
```

`event/join`, `event/status` and the others follow the same pattern. In Node-RED, an *mqtt in* node
on `application/+/device/+/event/up`, with the broker `localhost:1883`, gives you every uplink, with
the decoded payload in `msg.payload.object` when the device profile has a codec. From the network,
the same topics are on port 1884 when *MQTT from the network* is on ([MQTT API](/fiber/mqtt/)).
