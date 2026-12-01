---
slug: about-voc-lp-tag
title: O tagu VOC-LP Tag
description: "VOC-LP Tag pro TOWER se senzorem Sensirion SGPC3 na I²C: celkové těkavé organické látky od 0 do 60 000 ppb, spolehlivé hodnoty po 24 hodinách."
---
import Image from '@theme/IdealImage';

**VOC-LP Tag** měří **celkové těkavé organické látky (TVOC)** ve vzduchu senzorem **SGPC3** od firmy Sensirion. Komunikuje po sběrnici I²C na adrese 0x58. Na rozdíl od VOC Tagu se senzorem SGP30 hlásí jen TVOC.

:::caution

Senzor potřebuje asi **24 hodin** nepřetržitého provozu, než jsou jeho hodnoty spolehlivé; do té doby může hlásit 0. Mezi měřeními ho nevypínejte: po každém zapnutí potřebuje 24 hodin znovu. SDK nechává senzor napájený a nechá ho měřit každých 30 sekund.

:::

## Vlastnosti {#features}
- **Senzor kvality vzduchu SGPC3 (Sensirion)**
- Celkové těkavé organické látky (TVOC): **0 až 60 000 ppb**
- Komunikace po **sběrnici I²C**, adresa 0x58

## Firmware {#firmware}

SDK tag čte funkcemi `twr_tag_voc_lp_init()` a `twr_tag_voc_lp_get_tvoc_ppb()`. [**Firmware Air Quality Monitor**](https://github.com/hardwario/twr-radio-air-quality-monitor/blob/main/src/application.c) hodnotu publikuje jako `node/{id}/voc-lp-sensor/0:0/tvoc`.

<details>
<summary>
<b>
Příklad kódu: VOC-LP Tag
</b>
</summary>

```c showLineNumbers
#include <application.h>

static twr_tag_voc_lp_t voc_lp;

void voc_lp_event_handler(twr_tag_voc_lp_t *self, twr_tag_voc_lp_event_t event, void *event_param)
{
    (void) event_param;

    if (event == TWR_TAG_VOC_LP_EVENT_UPDATE)
    {
        uint16_t tvoc;

        if (twr_tag_voc_lp_get_tvoc_ppb(self, &tvoc))
        {
            int value = tvoc;
            twr_radio_pub_int("voc-lp-sensor/0:0/tvoc", &value);
        }
    }
}

void application_init(void)
{
    twr_radio_init(TWR_RADIO_MODE_NODE_SLEEPING);

    twr_tag_voc_lp_init(&voc_lp, TWR_I2C_I2C0);
    twr_tag_voc_lp_set_event_handler(&voc_lp, voc_lp_event_handler, NULL);
    twr_tag_voc_lp_set_update_interval(&voc_lp, 5 * 60 * 1000);
}
```

</details>

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/p/voc-lp-tag)
- [**Schémata**](https://github.com/hardwario/bc-hardware/tree/master/out/bc-tag-voc-lp)
- [**Knihovna SDK**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_tag_voc_lp.h)
- [**Ovladač senzoru**](https://github.com/hardwario/twr-sdk/blob/master/twr/inc/twr_sgpc3.h)
