---
slug: how-to-gps-module
title: "Jak na: GPS Module"
---
import Image from '@theme/IdealImage';

Modul GPS Module určí **polohu**, **čas**, **datum** a **nadmořskou výšku**.

## Odkazy {#references}
- [**Modul SDK pro GPS Module**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_gps.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-sdk/blob/master/_examples/gps/application.c)

Díky **SDK** je nastavení a používání modulu GPS Module **velmi jednoduché**. Stačí udělat dvě věci:

1. Inicializovat modul GPS Module
2. Naprogramovat **obsluhu události** (co se má stát, když modul GPS Module načte nová data)

:::info

Tento příklad pošle funkcí `twr_log` přes UART do počítače datum, čas, polohu, počet satelitů, které modul vidí, a kvalitu fixu.

:::

<details>
<summary>
<b>
Příklad kódu: modul GPS Module
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  twr_led_t led;
  twr_led_t gps_led_r;
  twr_led_t gps_led_g;

  void gps_module_event_handler(twr_module_gps_event_t event, void *event_param)
  {
      if (event == TWR_MODULE_GPS_EVENT_START)
      {
          twr_log_info("APP: Event TWR_MODULE_GPS_EVENT_START");

          twr_led_set_mode(&gps_led_g, TWR_LED_MODE_ON);
      }

      else if (event == TWR_MODULE_GPS_EVENT_STOP)
      {
          twr_log_info("APP: Event TWR_MODULE_GPS_EVENT_STOP");

          twr_led_set_mode(&gps_led_g, TWR_LED_MODE_OFF);
      }

      else if (event == TWR_MODULE_GPS_EVENT_UPDATE)
      {
          twr_led_pulse(&gps_led_r, 50);

          twr_module_gps_time_t time;

          if (twr_module_gps_get_time(&time))
          {
              twr_log_info("APP: Date: %04d-%02d-%02d",
                          time.year, time.month, time.day);

              twr_log_info("APP: Time: %02d:%02d:%02d",
                          time.hours, time.minutes, time.seconds);
          }

          twr_module_gps_position_t position;

          if (twr_module_gps_get_position(&position))
          {
              twr_log_info("APP: Lat: %03.5f", position.latitude);
              twr_log_info("APP: Lon: %03.5f", position.longitude);
          }

          twr_module_gps_altitude_t altitude;

          if (twr_module_gps_get_altitude(&altitude))
          {
              twr_log_info("APP: Altitude: %.1f %c", altitude.altitude, tolower(altitude.units));
          }

          twr_module_gps_quality_t quality;

          if (twr_module_gps_get_quality(&quality))
          {
              twr_log_info("APP: Fix quality: %d", quality.fix_quality);
              twr_log_info("APP: Satellites: %d", quality.satellites_tracked);
          }

          twr_module_gps_invalidate();
      }

      else if (event == TWR_MODULE_GPS_EVENT_ERROR)
      {
          twr_log_info("APP: Event TWR_MODULE_GPS_EVENT_ERROR");
      }
  }

  void application_init(void)
  {
      twr_log_init(TWR_LOG_LEVEL_DUMP, TWR_LOG_TIMESTAMP_ABS);

      twr_led_init(&led, TWR_GPIO_LED, false, false);
      twr_led_set_mode(&led, TWR_LED_MODE_ON);

      if (!twr_module_gps_init())
      {
          twr_log_error("APP: GPS Module initialization failed");
      }

      else
      {
          twr_module_gps_set_event_handler(gps_module_event_handler, NULL);
          twr_module_gps_start();
      }

      twr_led_init_virtual(&gps_led_r, TWR_MODULE_GPS_LED_RED, twr_module_gps_get_led_driver(), 0);
      twr_led_init_virtual(&gps_led_g, TWR_MODULE_GPS_LED_GREEN, twr_module_gps_get_led_driver(), 0);
  }
  ```

</details>

## Sledování s nízkou spotřebou {#low-power-tracking}

Při sledování odebírá GPS Module asi 26 mA; `twr_module_gps_stop()` jeho napájení vypne. Pro úsporu baterie:

- Volejte `twr_module_gps_start()` na začátku sledování a `twr_module_gps_stop()` na jeho konci, ne kolem každé jednotlivé polohy.
- Sledování spouštějte alarmem [**akcelerometru**](./accelerometer.md) na Core Module a po nějaké době bez pohybu, třeba po 5 minutách, ho automaticky ukončete.

## Řešení potíží {#troubleshooting}

Chyba inicializace skoro vždy znamená, že Core Module nedosáhne na I/O expandér modulu GPS Module na sběrnici I2C0 (adresa 0x21). Zkontrolujte, že jsou moduly správně spojené, a sběrnici I²C vyzkoušejte s jiným senzorem, třeba s teploměrem v Core Module.
