---
slug: how-to-custom-mqtt-topics
title: "Jak na: vlastní topicy MQTT"
description: "Publikování vlastních hodnot z firmwaru TOWER a příjem vlastních příkazů MQTT, obsluha vestavěných topiců set a limity rádia."
---
import Image from '@theme/IdealImage';

Uzel komunikuje po rádiu s bránou (Radio Dongle se [**službou brány**](../../command-line-tools/gateway-service.md)), která zprávy převádí na topicy MQTT pod `node/{id}/...`, kde `{id}` je ID nebo alias uzlu. Kromě [**vestavěných topiců**](../../mqtt-protocol/topics-reference.md) může váš firmware publikovat a přijímat i vlastní topicy.

## Odkazy {#references}
- [**Modul SDK pro rádio**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_radio.h)
- [**Funkce pro publikování přes rádio**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_radio_pub.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-modbus-relay/blob/main/src/application.c)

## Publikování hodnot {#publishing-values}

Každá z těchto funkcí publikuje hodnotu jako `node/{id}/<subtopic>`:

| Funkce                                        | Payload v MQTT              |
| :-------------------------------------------- | :-------------------------- |
| `twr_radio_pub_bool(subtopic, &value)`        | `true` nebo `false`         |
| `twr_radio_pub_int(subtopic, &value)`         | číslo                       |
| `twr_radio_pub_uint32(subtopic, &value)`      | číslo                       |
| `twr_radio_pub_float(subtopic, &value)`       | číslo                       |
| `twr_radio_pub_string(subtopic, value)`       | text v uvozovkách           |
| `twr_radio_pub_buffer(buffer, length)`        | surové bajty                |

Například `twr_radio_pub_float("outdoor/temperature", &temperature)` se objeví jako `node/{id}/outdoor/temperature 21.5`. Pokud je subtopic nebo hodnota příliš dlouhá, funkce vrátí `false` a nic neodešle (viz [limity](#limits)).

:::tip

Každá rádiová zpráva se potvrzuje, takže mnoho samostatných zpráv rychle za sebou je pomalé a může se ztratit. Hodnoty, které k sobě patří, posílejte v jedné zprávě, například `twr_radio_pub_acceleration()` pro všechny tři osy akcelerometru, textový řetězec nebo buffer.

:::

## Příjem hodnot {#receiving-values}

Uzel má tabulku vlastních topiců a zaregistruje je u brány; brána pak zprávy MQTT na těchto topicích přeposílá uzlu a ten zavolá callback daného topicu.

- **Topic v tabulce má přesně čtyři úrovně**, např. `report/-/interval/set`: brána přeposílá jen `node/{id}/+/+/+/+`. Nepište do něj `node/`, ID ani alias a nepoužívejte zástupné znaky `+` a `#`.
- **Typ payloadu** je jeden z `TWR_RADIO_SUB_PT_BOOL`, `TWR_RADIO_SUB_PT_INT`, `TWR_RADIO_SUB_PT_FLOAT`, `TWR_RADIO_SUB_PT_STRING` a `TWR_RADIO_SUB_PT_NULL`. Callback dostane ukazatel na hodnotu: `*(int *) value`, `*(float *) value`, `*(bool *) value` nebo `(char *) value`.
- **Uzel musí umět přijímat:** u napájeného uzlu inicializujte rádio s `TWR_RADIO_MODE_NODE_LISTENING`, jinak s `TWR_RADIO_MODE_NODE_SLEEPING` a `twr_radio_set_rx_timeout_for_sleeping_node()`, aby uzel po každé své zprávě chvíli poslouchal.
- **Uzel topicy zaregistruje po své první potvrzené zprávě**, takže po startu něco odešlete, například požadavek na spárování. Tabulka musí zůstat v paměti po celou dobu běhu (`static const`). Pokud brána po změně tabulky topic nepřeposílá, uzel odeberte a spárujte znovu.

<details>
<summary>
<b>
Příklad kódu: vlastní topicy
</b>
</summary>

```c showLineNumbers
#include <application.h>

#ifndef FW_VERSION
#define FW_VERSION "vdev"
#endif

static int report_interval = 60;

static void interval_set(uint64_t *id, const char *topic, void *value, void *param)
{
    (void) id;
    (void) param;

    report_interval = *(int *) value;
    twr_log_info("%s = %d", topic, report_interval);
}

static void text_set(uint64_t *id, const char *topic, void *value, void *param)
{
    (void) id;
    (void) topic;
    (void) param;

    twr_log_info("text: %s", (char *) value);
}

// Topic (exactly four levels), payload type, callback, parameter of the callback
static const twr_radio_sub_t subs[] = {
    {"report/-/interval/set", TWR_RADIO_SUB_PT_INT, interval_set, NULL},
    {"display/-/text/set", TWR_RADIO_SUB_PT_STRING, text_set, NULL},
};

void application_init(void)
{
    twr_log_init(TWR_LOG_LEVEL_DUMP, TWR_LOG_TIMESTAMP_ABS);

    twr_radio_init(TWR_RADIO_MODE_NODE_LISTENING);
    twr_radio_set_subs((twr_radio_sub_t *) subs, sizeof(subs) / sizeof(twr_radio_sub_t));
    twr_radio_pairing_request("custom-topics", FW_VERSION);
}
```

</details>

S aliasem `custom-topics:0`, který služba brány vytvoří z názvu v požadavku na spárování, pak posíláte:

```bash
mosquitto_pub -t 'node/custom-topics:0/report/-/interval/set' -m 300
mosquitto_pub -t 'node/custom-topics:0/display/-/text/set' -m '"Hello"'
```

:::caution

Payload musí být platný JSON: text patří do dvojitých uvozovek (`'"Hello"'`). Zprávu, jejíž payload není platný JSON, služba brány zahodí.

:::

## Vestavěné příkazy ve vašem firmwaru {#built-in-commands-in-your-firmware}

Vestavěné topicy `set` a `get` z [**přehledu topiců**](../../mqtt-protocol/topics-reference.md) dorazí do uzlu jako volání slabých (weak) funkcí SDK. Nadefinujte ve své aplikaci funkci stejného jména a linker použije tu vaši:

| Topic MQTT            | `state_id`                                |
| :-------------------- | :---------------------------------------- |
| `led/-/state/set`     | `TWR_RADIO_NODE_STATE_LED`                |
| `relay/-/state/set`   | `TWR_RADIO_NODE_STATE_POWER_MODULE_RELAY` |
| `relay/0:0/state/set` | `TWR_RADIO_NODE_STATE_RELAY_MODULE_0`     |
| `relay/0:1/state/set` | `TWR_RADIO_NODE_STATE_RELAY_MODULE_1`     |

Topicy `set` volají `twr_radio_node_on_state_set(id, state_id, state)`, odpovídající topicy `get` volají `twr_radio_node_on_state_get(id, state_id)`. Topicy LED pásku mají vlastní funkce:

| Topic MQTT                    | Funkce                                          |
| :---------------------------- | :---------------------------------------------- |
| `led-strip/-/color/set`       | `twr_radio_node_on_led_strip_color_set()`       |
| `led-strip/-/brightness/set`  | `twr_radio_node_on_led_strip_brightness_set()`  |
| `led-strip/-/compound/set`    | `twr_radio_node_on_led_strip_compound_set()`    |
| `led-strip/-/effect/set`      | `twr_radio_node_on_led_strip_effect_set()`      |
| `led-strip/-/thermometer/set` | `twr_radio_node_on_led_strip_thermometer_set()` |

Rádio uzlu musí i tady poslouchat. Po změně stavu potvrďte nový stav funkcí `twr_radio_pub_state()`, která publikuje například `node/{id}/relay/-/state`.

<details>
<summary>
<b>
Příklad kódu: relé na Power Module
</b>
</summary>

```c showLineNumbers
void twr_radio_node_on_state_set(uint64_t *id, uint8_t state_id, bool *state)
{
    (void) id;

    if (state_id == TWR_RADIO_NODE_STATE_POWER_MODULE_RELAY)
    {
        twr_module_power_relay_set_state(*state);
        twr_radio_pub_state(TWR_RADIO_PUB_STATE_POWER_MODULE_RELAY, state);
    }
}
```

</details>

## Limity {#limits}

Rádiový paket má 64 bajtů; po odečtení hlaviček platí tyto limity:

| Co                                                           | Limit         |
| :----------------------------------------------------------- | :------------ |
| Subtopic u `pub_bool`, `pub_int`, `pub_uint32`, `pub_float`  | 50 znaků      |
| Subtopic a text u `pub_string` dohromady                     | 53 znaků      |
| `pub_buffer`                                                 | 55 bajtů      |
| Topic v tabulce odběrů                                       | 50 znaků      |
| Text poslaný do uzlu (`TWR_RADIO_SUB_PT_STRING`)             | 47 znaků      |

## Ladění {#debugging}

Abyste viděli, co brána přijímá, zastavte službu brány (na Raspberry Pi `pm2 stop bcg-ud`), spusťte ji ručně s `--debug` a restartujte uzel:

```bash
bcg --device /dev/ttyUSB0 --debug
```

Řádek s `$sub` potvrzuje, že uzel zaregistroval topic; `pt` je typ payloadu (0 bool, 1 int, 2 float, 3 string, 4 null):

```
DEBUG: read b'["$sub", {"topic": "836d19833c33/report/-/interval/set", "pt": 1}]\n'
```

Zpráva s payloadem, který není platný JSON, se objeví jako chyba začínající `parse json`.
