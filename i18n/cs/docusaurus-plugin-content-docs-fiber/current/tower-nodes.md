---
slug: tower-nodes
title: Uzly TOWER
description: "FIBER jako rádiová brána pro uzly HARDWARIO TOWER: spárujte uzel bezdrátově, čtěte, co posílá na MQTT, a posílejte mu nastavení."
title_meta: "Uzly TOWER (FIBER)"
---

# Uzly TOWER {#tower-nodes}

Rádio 868 MHz dělá ze zařízení FIBER bránu pro rádiové uzly **HARDWARIO TOWER**: až 16 modulů Core
Module s rádiovými aplikacemi TOWER (tlačítko, klimatický uzel, termostat, relé). FIBER je páruje
bezdrátově, zveřejňuje na MQTT, co posílají, a předává jim vaše nastavení. Vyžaduje to součást
`agent`.

:::info STICKER

Podpora senzorů **STICKER** v režimu LoRa P2P, které mluví stejným rádiovým protokolem TOWER přes
LoRa, přijde v jednom z vydání platformy FIBER. Do té doby STICKER hlásí do zařízení FIBER přes
LoRaWAN, přes ChirpStack: viz [LoRaWAN s ChirpStack](/fiber/lorawan/).

:::

- **Rádio:** EU868, kanál 0 (868,1 MHz), pokud ho nezměníte; 868,3 a 868,5 MHz jsou kanály 1 a 2.
- **Které uzly:** uzly TOWER sestavené z revize TOWER, kterou uvádí vydání vašeho zařízení FIBER.
  Rádio TOWER se mezi dvěma revizemi může změnit, takže uzel a FIBER musí odpovídat.
  `fiber version --all` revizi vypíše (`cb3b25c` pro vydání do 1.2.0). Sestavte a nahrajte uzel
  z této revize [hardwario/tower](https://github.com/hardwario/tower), například jeho aplikaci
  `radio_button`.

## Spárování uzlu {#pair-a-node}

1. **Na zařízení FIBER** otevřete okno párování: položkou *Pair a node* v nabídce předního panelu,
   nebo

   ```
   $ fiber radio pair
   Pairing for 60 s: put the node into pairing mode.
   ```

2. **Na uzlu** spusťte párování, dokud je okno otevřené: gestem po zapnutí, které znají aplikace
   TOWER (stiskněte tlačítko do 3 s od bliknutí při startu, držte ho, dokud LED po 10 s nezhasne,
   a do 5 s ho pusťte), nebo příkazem `node pair` v jeho konzoli USB (`tower exec "node pair"`).
3. **Porovnejte kódy.** FIBER ukáže šestimístný kód velkými číslicemi a `fiber radio pair` ho
   vypíše:

   ```
   Paired 0xdf438142. Compare this code with the node's: 296641
   ```

   Uzel zapíše do logu stejný kód (`net: pairing: SAS 296641`). Stejný kód na obou stranách
   znamená, že se mezi ně nikdo nevložil.

O několik sekund později se uzel sám popíše a dostane název podle svého druhu, `button:0` pro první
tlačítko:

```
$ fiber radio nodes
0xdf438142  button:0          button    -68 dBm  07:59:34
0xc58d0464  button:1          button    -69 dBm  09:30:13
```

Chcete-li uzel spárovat znovu (s jiným zařízením FIBER nebo po obnovení továrního nastavení),
nejdřív ho odeberte: `fiber radio remove button:0`. Vlastní název mu dáte příkazem
`fiber radio rename button:0 door`.

## Co uzly posílají {#what-the-nodes-send}

Všechno, co uzel hlásí, je pod `fiber/radio/nodes/<address>/`:

| Topic | Co | Retained |
|---|---|---|
| `fiber/radio/nodes/<address>` | Uzel: jeho název, druh, síla signálu, kdy byl naposledy slyšet | ano |
| `.../state/<property>` | Hodnota, kterou hlásí: `state/temperature/system`, `state/led`, jeho nastavení | ano |
| `.../event/<property>` | Událost: `event/button` | ne |

```json
fiber/radio/nodes/0xdf438142/state/temperature/system  {"value":23.5,"ts":1795163328}
fiber/radio/nodes/0xdf438142/event/button              {"value":"click","count":5,"counter":53314,"ts":1795161688}
```

- **`count`** je počet té události, který si uzel vede od svého startu: skok znamená, že se události
  ztratily, pokles, že se uzel restartoval.
- **`counter`** roste s každým rámcem uzlu: použijte ho k zahození zprávy, která přišla dvakrát.
- **Vlastnosti** každého druhu (`button`, `climate`, ...) jsou ty z TOWER, s jejich názvy, typy
  a rozsahy, stejně jako ve vlastní bráně TOWER.

`fiber radio watch` vypíše řádek pro každou hodnotu a událost, dokud nestisknete Ctrl+C:

```
$ fiber radio watch
14:02:11  climate:0  temperature/system  21.5
14:02:40  button:0  button  click (42)
```

## Nastavení a ovládání {#settings-and-controls}

Novou hodnotu zveřejněte na `fiber/radio/nodes/<address>/set/<property>`, **nikdy jako retained**:

```sh
mosquitto_pub -h localhost -t fiber/radio/nodes/0xdf438142/set/led -m false
```

Hodnota je prostá (`false`, `600`, `21.5`, `auto`) nebo JSON. FIBER ji zkontroluje podle druhu uzlu
a podrží ji pro uzel; uzel, který spí, si ji vezme hned po svém příštím hlášení nebo události a pak
novou hodnotu ohlásí na `state/<property>`. Toto hlášení je potvrzením.

## V Node-RED {#in-node-red}

Flow `tower-nodes.json` v
[příkladech](https://github.com/hardwario/fiber-platform/tree/main/examples/node-red) platformy FIBER
ukazuje, jak na to: krátký stisk tlačítka uzlu zobrazí na displeji název uzlu a zazní dvojité
pípnutí, teploměr každého uzlu se ukazuje v panelu ladění pod jeho názvem a uzel inject vypne LED
uzlu.

## Kanál {#the-channel}

Všechny uzly používají kanál zařízení FIBER: dozvědí se ho při párování. Kanál zvolte dřív, než uzly
spárujete:

```sh
fiber radio config --channel 1
```

`fiber radio` ukáže stav rádia, kanál, počet uzlů a co rádio od svého startu zachytilo:

```
$ fiber radio
Radio       tower-fsk, eu868, channel 0, gateway 0x2a7f03c1
TOWER       cb3b25c, radio schema 0x5f3e
Nodes       2 of 16
Pairing     idle
Frames      21 taken in, 1 repeated, 42 not for us, in 9 min
```
