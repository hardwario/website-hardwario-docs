---
slug: how-to-soil-sensor
title: "Jak na: Soil Sensor"
---
import Image from '@theme/IdealImage';

Senzor půdní vlhkosti (Soil Sensor) měří vlhkost a teplotu půdy.

## Odkazy {#references}
- [**Modul SDK pro Soil Sensor**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_soil_sensor.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-soil-sensor/blob/main/src/application.c)

:::info

Toto je nejjednodušší příklad s jedním senzorem připojeným k modulu [**Sensor Module**](../../hardware-modules/about-soil-sensor.md).

:::

<details>
<summary>
<b>
Příklad kódu: výpis hodnot jednoho senzoru do konzole
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  // Soil sensor instance
  twr_soil_sensor_t soil_sensor;

  void soil_sensor_event_handler(twr_soil_sensor_t *self, uint64_t device_address, twr_soil_sensor_event_t event, void *event_param)
  {
      if (event == TWR_SOIL_SENSOR_EVENT_UPDATE)
      {
          uint16_t moisture;
          float temperature;

          twr_soil_sensor_get_cap_raw(self, device_address, &moisture);
          twr_soil_sensor_get_temperature_celsius(self, device_address, &temperature);
          twr_log_debug("Moisture: %d\tTemperature %.2f", moisture, temperature);
      }
  }

  void application_init(void)
  {
      twr_log_init(TWR_LOG_LEVEL_DUMP, TWR_LOG_TIMESTAMP_ABS);

      // Initialize soil sensor
      twr_soil_sensor_init(&soil_sensor);
      twr_soil_sensor_set_event_handler(&soil_sensor, soil_sensor_event_handler, NULL);
      twr_soil_sensor_set_update_interval(&soil_sensor, 1000);
  }
  ```

</details>

:::info

Když připojíte **více senzorů**, inicializujte je funkcí `twr_soil_sensor_init_multiple`. V **obslužné funkci události** pak dostanete v parametru `device_address`; index senzoru můžete zjistit také voláním `twr_soil_sensor_get_index_by_device_address()`.

Příklad níže ukazuje, jak pracovat s více senzory.

:::

<details>
<summary>
<b>
Příklad kódu: více připojených senzorů
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  #define MAX_SOIL_SENSORS                    5
  #define SENSOR_UPDATE_SERVICE_INTERVAL      (15 * 60 * 1000)

  // Soil sensor instance
  twr_soil_sensor_t soil_sensor;

  // Sensors array
  twr_soil_sensor_sensor_t sensors[MAX_SOIL_SENSORS];

  void soil_sensor_event_handler(twr_soil_sensor_t *self, uint64_t device_address, twr_soil_sensor_event_t event, void *event_param)
  {
      if (event == TWR_SOIL_SENSOR_EVENT_UPDATE)
      {
          int index = twr_soil_sensor_get_index_by_device_address(self, device_address);
          uint16_t moisture;

          if (twr_soil_sensor_get_cap_raw(self, device_address, &moisture))
          {
              twr_log_debug("Sensor %d: moisture %d", index, moisture);
          }
      }
  }

  void application_init(void)
  {
      twr_log_init(TWR_LOG_LEVEL_DUMP, TWR_LOG_TIMESTAMP_ABS);

      // Initialize soil sensors
      twr_soil_sensor_init_multiple(&soil_sensor, sensors, MAX_SOIL_SENSORS);
      twr_soil_sensor_set_event_handler(&soil_sensor, soil_sensor_event_handler, NULL);
      twr_soil_sensor_set_update_interval(&soil_sensor, SENSOR_UPDATE_SERVICE_INTERVAL);

  }
  ```

</details>

## Vlhkost v procentech {#moisture-in-percent}

`twr_soil_sensor_get_moisture()` převádí hodnotu RAW na procenta podle 11 kalibračních bodů (0, 10, …, 100 %) uložených v paměti EEPROM senzoru, mezi nimi lineárně. Ve výrobě se každý senzor kalibruje ve dvou bodech, na suchu a ve vodě; 11 bodů je připraveno pro jemnější kalibraci. Testy v terénu ukázaly, že rozsah 0 až 100 % často není praktický, proto pro většinu aplikací čtěte hodnotu RAW funkcí `twr_soil_sensor_get_cap_raw()` a převádějte ji ve své aplikaci.

Senzor zkalibrujete tak, že si zapíšete jeho hodnotu RAW na suchu (na vzduchu) a ve vodě (ponořený po začátek smršťovací bužírky), mezi ně rozložíte 11 bodů a uložíte je do senzoru:

```c
void soil_sensor_calibrate(uint64_t device_address, uint16_t dry, uint16_t wet)
{
    for (int point = 0; point <= 100; point += 10)
    {
        uint16_t value = dry + (uint32_t) (wet - dry) * point / 100;
        twr_soil_sensor_calibration_set_point(&soil_sensor, device_address, point, value);
    }

    twr_soil_sensor_eeprom_save(&soil_sensor, device_address);
}
```

## Adresa senzoru {#sensor-address}

Každý senzor má 64bitovou adresu: obsluha událostí ji dostane jako `device_address`. Mimo obsluhu inicializujte ovladač funkcí `twr_soil_sensor_init_multiple()` (stačí pole pro jeden senzor) a zavolejte `twr_soil_sensor_get_device_address_by_index()`. SDK prohledá sběrnici až po spuštění aplikace, takže adresa je k dispozici od prvního měření. Vypíšete ji formátem `PRIx64`.
