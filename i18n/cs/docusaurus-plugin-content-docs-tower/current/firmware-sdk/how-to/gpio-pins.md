---
slug: how-to-gpio-pins
title: "Jak na: Piny GPIO"
---
import Image from '@theme/IdealImage';

S okolním světem propojíte modul Core Module pomocí řady **pinů GPIO** (**G**eneral **P**urpose **I**nput/**O**utput).
Piny popisuje stránka Pinout konektorů. V SDK mají názvy `TWR_GPIO_P0` až `TWR_GPIO_P17`. Dva speciální piny jsou navíc vyhrazené pro `TWR_GPIO_LED` a `TWR_GPIO_BUTTON`.

## Odkazy {#references}
- [**Modul SDK pro GPIO**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_gpio.h)
- Příklad v repozitáři na GitHubu

:::info

Tento příklad rozsvítí **LED na modulu Core Module**. Běžnější a pohodlnější je ovládat LED přes [**`twr_led`**](./led-control.md), tady ale kvůli vysvětlení **základů GPIO** používáme `twr_gpio`.

:::

<details>
<summary>
<b>
Příklad kódu: GPIO jako výstup
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  void application_init(void)
  {
      twr_gpio_init(TWR_GPIO_LED);
      twr_gpio_set_mode(TWR_GPIO_LED, TWR_GPIO_MODE_OUTPUT);
      twr_gpio_set_output(TWR_GPIO_LED, 1);
  }
  ```

</details>

:::info

Tento příklad **přečte stav tlačítka** a podle něj **LED zapne, nebo vypne**.

:::

<details>
<summary>
<b>
Příklad kódu: GPIO jako vstup a výstup
</b>
</summary>

  ```c showLineNumbers
  #include <application.h>

  void application_init(void)
  {
      twr_gpio_init(TWR_GPIO_LED);
      twr_gpio_set_mode(TWR_GPIO_LED, TWR_GPIO_MODE_OUTPUT);

      twr_gpio_init(TWR_GPIO_BUTTON);
      twr_gpio_set_mode(TWR_GPIO_BUTTON, TWR_GPIO_MODE_INPUT);

      // The Core Module has hardware pull-down so next call is commented out
      // twr_gpio_set_pull(TWR_GPIO_BUTTON, TWR_GPIO_PULL_DOWN);
  }

  void application_task()
  {
      uint8_t button_state = twr_gpio_get_input(TWR_GPIO_BUTTON);
      twr_gpio_set_output(TWR_GPIO_LED, button_state);

      // Repeat this task again after 10 ms
      twr_scheduler_plan_current_relative(10);
  }
  ```

</details>
