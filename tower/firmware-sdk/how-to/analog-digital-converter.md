---
slug: how-to-analog-digital-converter
title: "How to: Analog/digital converter"
description: "Read voltage on inputs A0 to A6 with the TOWER SDK analog-to-digital converter, as a 16-bit value or volts, with synchronous or asynchronous sampling."
---
import Image from '@theme/IdealImage';

Analog to digital converter can measure the voltage on one of the seven inputs **`A0`** to **`A6`** and return the measured value. The result can be a **`16-bit`** value or **`float`** number in volts.

## References
- [**ADC SDK Module**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_adc.h)
- [**GitHub Repository Example**](https://github.com/hardwario/twr-radio-sensor-module-analog-inputs/blob/main/src/application.c)

## Sampling types

Each channel can be configured to a **different resolution and oversampling**.

No matter what resolution you choose (**6, 8, 10, 12**) the result is always scaled to a **16-bit** value of **0-65535**.
In asynchronous mode, you can also get the value directly in volts in the **float** data type.

Sampling can be **synchronous** and **asynchronous**.

## Synchronous sampling

:::info

  During the synchronous measurement, the code is **blocked until the measurement is over**.

:::

<details>
<summary>
<b>
Synchronous Sampling Code Example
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

## Asynchronous sampling

:::info

  Asynchronous sampling is **not blocked** and is **running in the background**.

  When the result is ready, your callback function is called. It is possible to **start multiple channels**, the scheduler samples each channel and calls the callback for **each channel separately**.

:::

<details>
<summary>
<b>
Asynchronous Sampling Code Example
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

## Input range and protection

:::caution

An analog input measures from 0 V to the supply voltage of the Core Module, about **3 V**. A higher voltage can damage the pin: the 5 V tolerance in the [**Core Module pinout**](../../hardware-modules/about-core-module.md) applies to digital inputs only.

:::

- To measure a higher voltage, use a voltage divider. Keep its resistors in the order of kilohms: the STM32L083 needs a low source impedance for an exact sample (R<sub>AIN</sub> in its datasheet, up to about 50 kΩ depending on the sampling time). On a battery-powered node, connect the divider only for the measurement.
- A series resistor of about 100 Ω in front of the input helps the clamping diodes of the pin when the voltage goes above 3 V by mistake.
- The [**Sensor Module**](../../hardware-modules/about-sensor-module.md#voltage-divider) has places for a divider on the board.

## Sensor Module channels

| Sensor Module channel | ADC channel          |
| :-------------------- | :------------------- |
| A                     | `TWR_ADC_CHANNEL_A4` |
| B                     | `TWR_ADC_CHANNEL_A5` |
| C                     | `TWR_ADC_CHANNEL_A6` |

The [**Sensor Module analog inputs firmware**](https://github.com/hardwario/twr-radio-sensor-module-analog-inputs/blob/main/src/application.c) measures all three channels and publishes the voltages over the radio as `node/{id}/sensormodule/a/voltage`, `.../b/voltage` and `.../c/voltage`.

## Measuring 4–20 mA

A 4–20 mA sensor needs its own loop supply (12 or 24 V); the TOWER node can still run on batteries. Convert the current to a voltage with a resistor between the input and GND:

- At 20 mA, the voltage across the resistor must not exceed 3 V, so use **at most 150 Ω** (150 Ω × 0.02 A = 3 V). With 150 Ω, 4 mA gives 0.6 V and 20 mA gives 3.0 V; the current is the measured voltage divided by the resistance.
- A Zener or TVS diode together with a series resistor protects the pin when the loop voltage gets to it, for example when the ground disconnects.
