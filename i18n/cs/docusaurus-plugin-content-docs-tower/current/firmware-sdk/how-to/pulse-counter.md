---
slug: how-to-pulse-counter
title: "Jak na: čítač impulzů"
description: "Počítání impulzů z vodoměrů, plynoměrů, elektroměrů a průtokoměrů na kanálech Sensor Module pro TOWER a čtení kontaktů, které jsou dlouho sepnuté."
---
import Image from '@theme/IdealImage';

Čítač impulzů počítá impulzy na kanálech A, B a C modulu [**Sensor Module**](../../hardware-modules/about-sensor-module.md), například z výstupu S0 elektroměru, z jazýčkového kontaktu vodoměru nebo z průtokoměru.

## Odkazy {#references}
- [**Modul SDK pro čítač impulzů**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_pulse_counter.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-pulse-counter/blob/main/src/application.c)

## Zapojení {#wiring}

Kontakt nebo výstup S0 připojte mezi kanál a GND. Čítač impulzů zapne interní pull-up kanálu. Pokud spínání relé nebo solenoidů v okolí přidává falešné impulzy, použijte po inicializaci silnější pull-up 4,7 kΩ na Sensor Module: `twr_module_sensor_set_pull(TWR_MODULE_SENSOR_CHANNEL_A, TWR_MODULE_SENSOR_PULL_UP_4K7)`.

Ke kanálu C na Sensor Module R1.1 viz [**revize Sensor Module**](../../hardware-modules/about-sensor-module.md#revisions).

## Příklad {#example}

Uzel hlásí počet každých 5 minut. Měřič může dát tisíce impulzů, proto počet hlaste v intervalech, ne po každém impulzu.

<details>
<summary>
<b>
Příklad kódu: čítač impulzů
</b>
</summary>

```c showLineNumbers
#include <application.h>

#define REPORT_INTERVAL (5 * 60 * 1000)

void application_init(void)
{
    twr_radio_init(TWR_RADIO_MODE_NODE_SLEEPING);

    // Count falling edges on channel A of the Sensor Module
    twr_pulse_counter_init(TWR_MODULE_SENSOR_CHANNEL_A, TWR_PULSE_COUNTER_EDGE_FALL);

    twr_radio_pairing_request("pulse-counter", FW_VERSION);
}

void application_task(void *param)
{
    (void) param;

    uint32_t count = twr_pulse_counter_get(TWR_MODULE_SENSOR_CHANNEL_A);
    twr_radio_pub_uint32("pulse-counter/a/count", &count);

    twr_scheduler_plan_current_relative(REPORT_INTERVAL);
}
```

</details>

Hotový [**firmware Pulse Counter**](https://github.com/hardwario/twr-radio-pulse-counter) počítá na kanálu A a každých 5 minut publikuje `node/{id}/pulse-counter/a/count`; kanál B funguje jako tlačítko.

## Kontakty, které jsou dlouho sepnuté {#contacts-that-stay-closed-for-long}

Pro kontakt, který se mění pomalu a může zůstat sepnutý týdny, například srážkoměr nebo dveřní kontakt, použijte `twr_switch` s dynamickým pull-upem. Ten pull-up zapne jen na dobu čtení vstupu, takže sepnutý kontakt neodebírá proud pořád:

```c
static twr_switch_t contact;

twr_switch_init(&contact, TWR_GPIO_P4, TWR_SWITCH_TYPE_NO, TWR_SWITCH_PULL_UP_DYNAMIC);
twr_switch_set_event_handler(&contact, contact_event_handler, NULL);
```
