---
slug: mqtt
title: MQTT API
description: "MQTT API zařízení FIBER: jak se připojit, topicy, které agent FIBER zveřejňuje, požadavky, které přijímá, a příklady v Pythonu, Rustu a Node-RED."
title_meta: "MQTT API (FIBER)"
---

# MQTT API {#mqtt-api}

Všechno, co agent FIBER ví a dělá, jde přes broker MQTT na zařízení FIBER: stav desky se tam
zveřejňuje a vaše programy o věci žádají požadavky. Node-RED, skript v Pythonu, příkaz `fiber`
i vaše vlastní programy používají stejné topicy.

## Připojení {#connect}

- **Na samotném zařízení FIBER:** `localhost`, port 1883, bez přihlášení.
- **Z vaší sítě:** port 1884, s uživatelským jménem a heslem z aplikace FIBER Setup, když je zapnuté
  *MQTT ze sítě* (nastavení `mqtt.lan`).
- **Šifrovaně z vaší sítě:** port 8883 přes TLS, se stejným přihlášením, když je zapnuté *MQTT přes
  TLS* (nastavení `mqtt.tls`). Klient důvěřuje souboru `/etc/fiber/mqtt-ca.crt` ze zařízení FIBER
  a připojuje se přes jeho název; viz [MQTT přes TLS](/fiber/mqtt-tls/).

```sh
mosquitto_sub -h localhost -t 'fiber/#' -v                                        # on the FIBER
mosquitto_sub -h fiber-xxxxxxxx.local -p 1884 -u <user> -P '<password>' -t 'fiber/#' -v   # from elsewhere
```

## Pravidla {#the-rules}

- **Prefix** je `fiber/`.
- **QoS 1 všude:** zpráva může přijít dvakrát.
- **Stav je retained, události ne.** Nový odběratel dostane hned poslední stav všeho.
- **Payloady** jsou JSON; `ts` je unixový čas v sekundách; napětí jsou ve voltech.
- **`fiber/status`** říká, zda je agent online. Je retained a broker ho nastaví na `offline`, když
  spojení agenta spadne, takže program pozná nefunkčního agenta, aniž by cokoli časoval.
- **V payloadu se mohou objevit nové klíče:** ty, které neznáte, ignorujte. Číslo `schema`
  ve `fiber/status` se mění, jen když se změní něco, na co spoléháte.

## Topicy {#the-topics}

| Topic | Co | Retained |
|---|---|---|
| `fiber/status` | Agent online nebo offline, jeho verze, deska, její sériové číslo a název | ano |
| `fiber/power` | PoE nebo baterie, vstupní napětí a napětí baterie | ano |
| `fiber/power/event` | Zdroj napájení se změnil | ne |
| `fiber/ports/1` ... `8` | Každý port 1-Wire: jeho napájení, LED, sondy na něm | ano |
| `fiber/thermometers/<id>` | Každá sonda: její port a teplota; prázdný, když sonda zmizela | ano |
| `fiber/buttons/event` | Stisk tlačítek předního panelu | ne |
| `fiber/display` | Podsvícení a zpráva na displeji | ano |
| `fiber/firmware/south`, `north` | Oba mikrokontroléry a jejich firmware | ano |
| `fiber/radio/...` | Rádio a jeho uzly TOWER ([Uzly TOWER](/fiber/tower-nodes/)) | |
| `fiber/cmd` | Vaše požadavky (nikdy retained) | ne |
| `fiber/rsp/<id>` | Odpovědi | ne |

Příklady toho, co nesou:

```json
fiber/status                         {"state":"online","schema":1,"version":"1.2.0","name":"fiber-abcdef12",...}
fiber/power                          {"source":"poe","input":12.07,"battery":4.11,"ts":1794952515}
fiber/ports/3                        {"power":true,"led":"auto","thermometers":["28-0000034a5b1c"],"ts":1794952515}
fiber/thermometers/28-0000034a5b1c   {"port":3,"temperature":21.44,"ts":1794952515}
fiber/buttons/event                  {"buttons":["enter"],"gesture":"click","ts":1794952515}
```

## Požadavky {#requests}

Zveřejněte požadavek na `fiber/cmd` s vlastním `id`, pokaždé novým; odpověď přijde na
`fiber/rsp/<id>`:

```json
fiber/cmd           {"id":"my-1","op":"display.message","params":{"text":"Hello","seconds":10}}
fiber/rsp/my-1      {"id":"my-1","ok":true}
```

Odpověď na požadavek, který se nepovedl, řekne proč:
`{"id":"my-2","ok":false,"error":"the buzzer is not there"}`. Požadavek nikdy neposílejte jako
retained: retained požadavek se smaže a neprovede.

| Požadavek | Parametry | Co dělá |
|---|---|---|
| `display.message` | `text` (`\n` mezi řádky), `seconds` (1 až 86400; bez něj až do smazání) | Zpráva přes stránky; `text: null` ji smaže |
| `display.backlight` | `level`, 0 až 100 | Jas podsvícení |
| `buzzer.beep` | `pattern`: `beep`, `double`, `long`, `alarm` | Rozezní bzučák |
| `ports.power` | `port` (1 až 8, nebo `"all"`), `power` (`true`, `false`, `"cycle"`), `seconds` pro cyklus | Přepne napájení portu |
| `leds.set` | `led` (`"power"`, `"port1"` až `"port8"`), `colour` (`off`, `green`, `red`, `amber`), `blink` (`{"on":500,"off":500}`) | Nastaví LED; tak zůstane až do `leds.auto` |
| `leds.auto` | `led`, nebo `"all"` | Vrátí LED agentovi |
| `firmware.flash` | `chip`: `south` nebo `north` | Znovu zapíše firmware mikrokontroléru |
| `radio.config` | `channel`, `keyed_join` | Nastavení rádia |
| `radio.pairing_open`, `radio.pairing_cancel` | `seconds` (10 až 600) | Okno párování pro uzel TOWER |
| `radio.node_remove`, `radio.node_rename` | `addr`, `name` | Odebere uzel ze zařízení FIBER, nebo ho pojmenuje |

Zpráva na displeji zůstane, dokud nevyprší její čas, dokud ji nesmaže požadavek nebo dokud někdo
u zařízení FIBER nestiskne tlačítko.

## Příklady {#examples}

[Příklady](https://github.com/hardwario/fiber-platform/tree/main/examples) platformy FIBER jsou
malé programy ke zkopírování:

- **Příkazový řádek** (`examples/shell/request.sh`): požadavek a jeho odpověď s `mosquitto_pub`
  a `mosquitto_sub`.
- **Python** (`examples/python/`), s balíčkem `python3-paho-mqtt` z Debianu: teploměry při každé
  změně a požadavek s odpovědí.
- **Rust** (`examples/rust/`): teploměry a alarm nad limitem.
- **Flow pro Node-RED** (`examples/node-red/`): alarm, když je sonda příliš teplá, pípnutí při
  dlouhém stisku *enter* a co posílá uzel TOWER.

Úplný popis každého topicu a požadavku je v repozitáři platformy FIBER:
[docs/mqtt-api.md](https://github.com/hardwario/fiber-platform/blob/main/docs/mqtt-api.md).
