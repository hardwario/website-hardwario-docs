---
slug: thermometers
title: Teploměry
description: "Teplotní sondy DS18B20 na osmi portech 1-Wire zařízení FIBER: měření na displeji, v příkazu fiber, na MQTT a v Node-RED."
title_meta: "Teploměry (FIBER)"
---

# Teploměry {#thermometers}

FIBER má osm portů 1-Wire pro teplotní sondy **DS18B20**, klidně i několik sond na jednom portu.
Se součástí `agent` FIBER porty napájí, čte každou sondu, rozsvěcuje LED každého portu a měření
ukazuje na MQTT, na předním panelu a v Node-RED.

## Zapojení sondy {#plug-a-probe-in}

Připojte sondu do jednoho z portů (RJ12: data na pinu 3, zem na pinu 4, spínané 3,3 V na pinu 5).
FIBER čte každou sondu každých 10 s, takže asi do 10 s:

- ji **přední panel** ukáže na stránce *Thermometers*: port, konec ID sondy a její teplotu (jedinou
  sondu velkými číslicemi);
- ji **`fiber thermometers`** vypíše:

```
$ fiber thermometers
Port 3      28-0000034a5b1c  21.44 °C
Port 3      28-0000034a77e0  21.50 °C
Port 5      28-00000b1c2d3e  no reading
```

`fiber thermometers watch` vypíše řádek při každé změně, dokud nestisknete Ctrl+C. *No reading*
znamená, že sonda je připojená, ale v posledních třech kolech nedala žádnou teplotu: zkontrolujte
její zapojení.

**LED portu** svítí zeleně, když je port napájený a každá sonda na něm dává hodnoty, červeně, když
některá z nich žádné nedává, a nesvítí, když je napájení portu vypnuté.

**Sonda přesunutá na jiný port** se tam ukáže asi 100 s poté, co byla vytažena: Linux ji do té doby
drží na jejím starém portu. Mezitím svítí LED starého portu červeně.

## V Node-RED {#in-node-red}

Se součástí `node-red` otevřete `http://fiber-a1b2c3d4.local:1880` a přihlaste se uživatelským
jménem a heslem z aplikace FIBER Setup. Flow pro začátek, který tam najdete, obsahuje:

- uzel brokeru pro Mosquitto na zařízení FIBER (`localhost:1883`);
- všechno pod `fiber/#` v panelu ladění;
- řádek pro každé měření teploměrů;
- jejich tabulku na dashboardu, na `http://fiber-a1b2c3d4.local:1880/dashboard/thermometers`.

Každá sonda má vlastní topic, `fiber/thermometers/<its id>`, se svým portem a teplotou:

```json
{"port":3,"temperature":21.44,"ts":1794952515}
```

Uzel *mqtt in* na `fiber/thermometers/+` s výstupem *a parsed JSON object* vám dá
`msg.payload.temperature` a `msg.payload.port`; ID sondy je konec `msg.topic`. Topic je retained,
takže nový flow dostane všechna měření hned. Měření se odešle, když se změnilo o 0,1 °C nebo víc,
a nejméně jednou za minutu. Prázdná zpráva znamená, že sonda zmizela: asi 100 s poté, co byla
odpojena, nebo když se napájení jejího portu vypnulo.

## Alarm jako příklad {#an-alarm-as-an-example}

Flow `thermometer-alarm.json` v
[příkladech](https://github.com/hardwario/fiber-platform/tree/main/examples/node-red) platformy FIBER
zobrazí zprávu na displeji a rozezní bzučák, když teplota sondy překročí 30 °C; stisk kteréhokoli
tlačítka na zařízení FIBER zprávu odstraní. Importujte ho položkou *Import* v nabídce Node-RED.
O zprávu a alarm žádá FIBER dvěma požadavky, stejně jako to může udělat kterýkoli program
([MQTT API](/fiber/mqtt/)):

```json
{"id":"my-1","op":"display.message","params":{"text":"Port 3: 31.5 °C\nabove 30 °C","seconds":600}}
{"id":"my-2","op":"buzzer.beep","params":{"pattern":"alarm"}}
```

## Porty {#the-ports}

- **Napájení:** 3,3 V každého portu lze spínat: `fiber ports off 3`, `fiber ports on 3` nebo
  `fiber ports cycle 3` (vypnout a po 5 s znovu zapnout), což zároveň resetuje sondu, která se
  zasekla.
- **LED** ukazují stav každého portu samy, jak je popsáno výše. Program může kteroukoli z nich
  převzít požadavkem `leds.set` nebo příkazem `fiber leds red port3` a vrátit ji příkazem
  `fiber leds auto`. Při startu desky LED nejdřív projdou krátkým testem: červená, zelená
  a jantarová, port po portu.
- **Bez agenta** jsou sondy ve stromu 1-Wire jádra, jeden bus master na port:
  `cat /sys/bus/w1/devices/28-*/temperature` dává tisíciny stupně.
