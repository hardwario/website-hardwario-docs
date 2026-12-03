---
slug: how-to-co2-module
title: "Jak na: CO₂ Module"
---
import Image from '@theme/IdealImage';

S modulem CO₂ Module snadno změříte koncentraci **oxidu uhličitého**.

Jde o modul s nízkou spotřebou, který může dlouho běžet na baterie. Počítejte s tím, že zařízení může potřebovat několik dní, než začne měřit nejpřesněji.

Modul měří pomocí [**infračerveného světla**](https://en.wikipedia.org/wiki/Carbon_dioxide_sensor).

## Odkazy {#references}
- [**Modul SDK pro CO₂ Module**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_module_co2.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-co2-monitor/blob/main/src/application.c)

:::info

  V tomto příkladu se každé 2 minuty změří koncentrace CO₂ a odešle **přes rádio**.

:::

<details>
<summary>
<b>
Ukázka kódu: CO₂ přes rádio
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  #define CO2_UPDATE_INTERVAL (2 * 60 * 1000)

  void co2_event_handler(twr_module_co2_event_t event, void *event_param)
  {
      (void) event_param;
      float value;

      if (event == TWR_MODULE_CO2_EVENT_UPDATE)
      {
          if (twr_module_co2_get_concentration_ppm(&value))
          {
              twr_radio_pub_co2(&value);
          }
      }
  }

  void application_init(void)
  {
      twr_module_co2_init();
      twr_module_co2_set_update_interval(CO2_UPDATE_INTERVAL);
      twr_module_co2_set_event_handler(co2_event_handler, NULL);
  }
  ```

</details>

## Kalibrace {#calibration}

### Automatická kalibrace {#automatic-calibration}

SDK si od senzoru každých 8 dní provozu vyžádá kalibraci ABC (automatic baseline correction). ABC počítá s tím, že senzor čas od času uvidí čerstvý vzduch (asi 400 ppm), a proto se hodnoty ustálí až po několika dnech.

### Kalibrace na čerstvém vzduchu {#calibration-in-fresh-air}

Pro kalibraci na vyžádání dejte zařízení na čerstvý venkovní vzduch (asi 400 ppm) a zavolejte:

```c
twr_module_co2_calibration(TWR_LP8_CALIBRATION_BACKGROUND_FILTERED);
```

[**Firmware CO₂ Monitor**](https://github.com/hardwario/twr-radio-co2-monitor/blob/main/src/application.c) ji po 4 minutách náběhu volá 32krát, jednou za minutu. S tímto firmwarem:

1. Vyneste zařízení ven, ideálně bez krabičky, aby vzduch proudil kolem senzoru.
2. Držte tlačítko na Core Module, dokud LED nezačne rychle blikat. Uzel publikuje `node/{id}/co2-meter/-/calibration` `"start"`.
3. Po 4 minutách LED bliká pomalu a uzel jednou za minutu publikuje odpočet od `32` do `1`. CO₂ se mezitím měří a publikuje každou minutu.
4. Asi po 36 minutách uzel publikuje `"end"` a LED zhasne.

Dalším podržením tlačítka během kalibrace ji zrušíte.
