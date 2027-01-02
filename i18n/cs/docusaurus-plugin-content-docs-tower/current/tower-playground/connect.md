---
slug: connect
title: Propojení s dalšími programy
title_meta: "MQTT, Home Assistant a AI (TOWER Playground)"
description: Jak přes TOWER Playground použít uzly TOWER v Home Assistant, přes MQTT ve vlastních programech a s AI asistentem, jako je Claude.
---

# Propojení s dalšími programy {#connect-other-programs}

TOWER Playground má v sobě MQTT broker. Každá hodnota, událost a nastavení vašich uzlů tam má svůj topic, takže je může číst a ovládat každý program, který umí MQTT. Stránka **Propojení** ukazuje adresy a topicy připravené ke zkopírování.

## MQTT {#mqtt}

Programy na stejném počítači se připojí na `127.0.0.1`, port `1883`, bez přihlášení. Všechno, co přes broker prochází, uvidíte v terminálu, pokud máte nainstalované klienty Mosquitto:

```sh
mosquitto_sub -h 127.0.0.1 -t 'tower/#' -v
```

Uzel se pozná podle adresy, například `0x0000ab12`:

| Topic | Směr | Příklad zprávy |
|---|---|---|
| `tower/nodes/0x0000ab12/state/humidity` | od uzlu | `{"value": 48.2, "ts": 1700000000}` |
| `tower/nodes/0x0000ab12/event/button` | od uzlu | `{"value": "click", "count": 42, ...}` |
| `tower/nodes/0x0000ab12/set/power-relay` | pro uzel | `true` |

Zprávy do topiců se slovem `set` nesmějí mít příznak retain. Všechny topicy a zprávy popisuje [**MQTT API**](https://github.com/hardwario/tower/blob/main/docs/cli/mqtt-api.md).

## Z jiného počítače {#from-another-computer}

Zpočátku se připojí jen programy na stejném počítači. Broker otevřete do sítě v **Nastavení → Kdo se může připojit k brokeru**, kde zvolíte **Celá síť**. Pak nastavte:

- **přihlášení** a heslo, které bude potřebovat každý program;
- **certifikát**, aby byly zprávy i heslo šifrované. Bez něj musíte připojení bez šifrování výslovně povolit; udělejte to jen v síti, které věříte.

## Home Assistant {#home-assistant}

1. V Home Assistant otevřete **Nastavení → Zařízení a služby** a přidejte integraci **MQTT**.
2. Zadejte adresu a port ze stránky **Propojení**, a pokud ho broker má, i přihlášení.

Home Assistant najde všechny uzly sám, s jejich hodnotami i ovládáním, a také ty, které spárujete později. Když běží na jiném počítači, nejdřív otevřete broker do sítě.

## AI asistenti {#ai-assistants}

AI asistent, který podporuje Model Context Protocol (MCP), například Claude Code, si může vaši síť prohlédnout a pracovat s ní. Obě volby jsou na stránce **Propojení** a zpočátku jsou vypnuté:

| Volba | Co dovolí |
|---|---|
| **Povolit připojení asistentů z tohoto počítače** | Číst uzly, jejich hodnoty, historii a zprávy. |
| **Povolit jim změny** | Navíc spínat relé, vytvářet pravidla, měnit nastavení, párovat a odebírat uzly a nahrávat firmware. |

Stránka pak ukáže příkaz pro Claude Code a adresu s tokenem pro ostatní asistenty. Server přijímá požadavky jen z téhož počítače. Token je heslo: nikomu ho nedávejte, a pokud se dostal ven, vyměňte ho tlačítkem **Vytvořit nový**.

Pak se ptejte, například: „Který uzel bude brzy potřebovat pozornost?“ nebo „Když podržím tlačítko v kuchyni, přepni relé.“

## Brána na jiném počítači {#a-gateway-on-another-computer}

Brána nemusí běžet v aplikaci. Na počítači, který je stále zapnutý, třeba na Raspberry Pi, spusťte `tower gateway` z [**programu `tower` pro příkazovou řádku**](https://github.com/hardwario/tower/blob/main/docs/cli/cli.md). V aplikaci zvolte **Nastavení → Kde běží → Jinde** a zadejte adresu. Přehled, historie, pravidla i flow pak pracují s touto bránou.
