---
slug: how-to-analog-digital-converter
title: "Jak na: Analogově-digitální převodník"
description: "Měření napětí na vstupech A0 až A6 analogově-digitálním převodníkem v SDK pro TOWER: 16bitová hodnota nebo volty, synchronní a asynchronní vzorkování."
---
import Image from '@theme/IdealImage';

Analogově-digitální převodník měří napětí na jednom ze sedmi vstupů **`A0`** až **`A6`** a vrací naměřenou hodnotu. Výsledkem může být hodnota **`16-bit`** nebo číslo typu **`float`** ve voltech.

## Odkazy {#references}
- [**Modul SDK pro ADC**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_adc.h)
- [**Příklad v repozitáři na GitHubu**](https://github.com/hardwario/twr-radio-sensor-module-analog-inputs/blob/main/src/application.c)

## Typy vzorkování {#sampling-types}

Každý kanál lze nastavit na **jiné rozlišení a převzorkování**.

Ať zvolíte jakékoli rozlišení (**6, 8, 10, 12**), výsledek se vždy přepočítá na **16bitovou** hodnotu v rozsahu **0-65535**.
V asynchronním režimu můžete hodnotu získat i přímo ve voltech v datovém typu **float**.

Vzorkování může být **synchronní**, nebo **asynchronní**.

## Synchronní vzorkování {#synchronous-sampling}

:::info

  Během synchronního měření je kód **blokovaný, dokud měření neskončí**.

:::

<details>
<summary>
<b>
Příklad kódu: synchronní vzorkování
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  void application_init(void)
  {
      twr_log_init(TWR_LOG_LEVEL_DEBUG, TWR_LOG_TIMESTAMP_OFF);

      twr_adc_init();
  }

  void application_task()
  {
      uint16_t adc;

      twr_adc_get_value(TWR_ADC_CHANNEL_A2, &adc);
      twr_log_debug("%d", adc);

      twr_scheduler_plan_current_relative(200);
  }
  ```

</details>

## Asynchronní vzorkování {#asynchronous-sampling}

:::info

  Asynchronní vzorkování **není blokující** a **běží na pozadí**.

  Jakmile je výsledek k dispozici, zavolá se vaše funkce callback. Můžete **spustit i více kanálů**: plánovač navzorkuje každý z nich a callback zavolá **pro každý kanál zvlášť**.

:::

<details>
<summary>
<b>
Příklad kódu: asynchronní vzorkování
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  static void _adc_event_handler(twr_adc_channel_t channel, twr_adc_event_t event, void *param)
  {
      (void) channel;
      (void) param;

      if (event == TWR_ADC_EVENT_DONE)
      {
          uint16_t adc;
          twr_adc_async_get_value(TWR_ADC_CHANNEL_A2, &adc);
          twr_log_debug("%d", adc);

          float voltage;
          twr_adc_async_get_voltage(TWR_ADC_CHANNEL_A2, &voltage);
          twr_log_debug("%f", voltage);
      }
  }

  void application_init(void)
  {
      twr_log_init(TWR_LOG_LEVEL_DEBUG, TWR_LOG_TIMESTAMP_OFF);

      twr_adc_init();
      twr_adc_set_event_handler(TWR_ADC_CHANNEL_A2, _adc_event_handler, NULL);
      twr_adc_resolution_set(TWR_ADC_CHANNEL_A2, TWR_ADC_RESOLUTION_12_BIT);
      twr_adc_oversampling_set(TWR_ADC_CHANNEL_A2, TWR_ADC_OVERSAMPLING_256);
  }

  void application_task()
  {
      twr_adc_async_measure(TWR_ADC_CHANNEL_A2);

      twr_scheduler_plan_current_relative(200);
  }
  ```

</details>

## Vstupní rozsah a ochrana {#input-range-and-protection}

:::caution

Analogový vstup měří od 0 V do napájecího napětí modulu Core Module, tedy asi **3 V**. Vyšší napětí může pin poškodit: tolerance 5 V v [**zapojení pinů Core Module**](../../hardware-modules/about-core-module.md) platí jen pro digitální vstupy.

:::

- Vyšší napětí měřte přes dělič napětí. Jeho rezistory volte v řádu kiloohmů: STM32L083 potřebuje pro přesný vzorek nízkou impedanci zdroje (R<sub>AIN</sub> v jeho datasheetu, podle doby vzorkování až asi 50 kΩ). U uzlu na baterie připojujte dělič jen po dobu měření.
- Sériový rezistor asi 100 Ω před vstupem pomůže ochranným diodám pinu, když napětí omylem překročí 3 V.
- [**Sensor Module**](../../hardware-modules/about-sensor-module.md#voltage-divider) má na desce místa pro dělič.

## Kanály Sensor Module {#sensor-module-channels}

| Kanál Sensor Module | Kanál ADC            |
| :------------------ | :------------------- |
| A                   | `TWR_ADC_CHANNEL_A4` |
| B                   | `TWR_ADC_CHANNEL_A5` |
| C                   | `TWR_ADC_CHANNEL_A6` |

[**Firmware pro analogové vstupy Sensor Module**](https://github.com/hardwario/twr-radio-sensor-module-analog-inputs/blob/main/src/application.c) měří všechny tři kanály a napětí posílá přes rádio jako `node/{id}/sensormodule/a/voltage`, `.../b/voltage` a `.../c/voltage`.

## Měření 4–20 mA {#measuring-420-ma}

Senzor 4–20 mA potřebuje vlastní napájení smyčky (12 nebo 24 V); uzel TOWER může dál běžet na baterie. Proud převeďte na napětí rezistorem mezi vstupem a GND:

- Při 20 mA nesmí napětí na rezistoru překročit 3 V, použijte tedy **nejvýš 150 Ω** (150 Ω × 0,02 A = 3 V). Se 150 Ω dá 4 mA napětí 0,6 V a 20 mA 3,0 V; proud je naměřené napětí dělené odporem.
- Zenerova nebo transilová dioda spolu se sériovým rezistorem chrání pin, když se k němu dostane napětí smyčky, třeba při odpojení země.
