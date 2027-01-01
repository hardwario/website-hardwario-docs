---
slug: how-to-temperature-sensor
title: "Jak na: Teplotní senzor"
---
import Image from '@theme/IdealImage';

Modul [**Core Module**](../../hardware-modules/about-core-module.md) má integrovaný teplotní senzor **TMP112**. Jde o vysoce přesný senzor s nízkou spotřebou připojený přes sběrnici I²C (viz adresní prostor).

:::note

  Jak je senzor **TMP112** zapojený, ukazují [**schémata**](https://github.com/hardwario/twr-hardware/tree/master/out/bc-module-core).

:::

:::caution

TMP112 je blízko mikrokontroléru. Když mikrokontrolér nespí (vzhůru ho drží komunikace přes USB i rušná smyčka v aplikaci), jeho teplo zvýší údaj asi o 2 °C. Pro přesnou teplotu použijte [**Temperature Tag**](../../hardware-modules/about-temperature-tag.md) nebo [**Humidity Tag**](../../hardware-modules/about-humidity-tag.md) dál od mikrokontroléru, odečtěte stálý posun, nebo uzel napájejte z baterií, kdy mikrokontrolér většinu času spí.

:::

## Odkazy {#references}
- [**Modul SDK pro TMP112**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tmp112.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-air-quality-monitor/blob/7e8b21a8becbf9e9834c08a17c04bcb95d62233c/src/application.c)

<details>
<summary>
<b>
Příklad kódu: integrovaný teplotní senzor
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  twr_tmp112_t temp;

  void tmp112_event_handler(twr_tmp112_t *self, twr_tmp112_event_t event, void *event_param)
  {
      (void) self;
      (void) event_param;

      if (event == TWR_TMP112_EVENT_UPDATE)
      {
          float temperature = 0.0;
          int16_t rawTemperature = 0;
          twr_tmp112_get_temperature_celsius(&temp, &temperature);
          twr_tmp112_get_temperature_raw(&temp, &rawTemperature);
          twr_log_debug("%.4f °C\r\n%d", temperature, rawTemperature);
      }
  }

  void application_init(void)
  {
      // initialize logging
      twr_log_init(TWR_LOG_LEVEL_DEBUG, TWR_LOG_TIMESTAMP_ABS);

      // initialize TMP112 sensor
      twr_tmp112_init(&temp, TWR_I2C_I2C0, 0x49);

      // set measurement handler (call "tmp112_event_handler()" after measurement)
      twr_tmp112_set_event_handler(&temp, tmp112_event_handler, NULL);

      // automatically measure the temperature every 5 seconds
      twr_tmp112_set_update_interval(&temp, 5000);
  }
  ```

</details>
