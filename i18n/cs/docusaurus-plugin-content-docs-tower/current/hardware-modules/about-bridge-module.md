---
slug: bridge-module
title: Bridge Module
description: "Bridge Module pro TOWER připojí moduly a tagy k počítači nebo Raspberry Pi přes Micro-USB: převodník FT260, dvě sběrnice I2C, UART a napájení modulů."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "311px"}}>

<Image img={require('../../../../../tower/hardware-modules/images/bridge-module.webp')} alt="Bridge Module s konektorem micro-USB a převodníkem USB-UART pro připojení modulů k USB hostu" />

</div>

<b>Bridge Module</b> snadno připojí některé moduly nebo tagy TOWER k hostiteli USB, například k Raspberry Pi nebo k libovolnému stolnímu či přenosnému počítači.

Konektor micro-USB <b>slouží ke komunikaci</b> a zároveň <b>napájí</b> modul Bridge Module i periferie k němu připojené.


## Vlastnosti {#features}
- Integrovaný převodník USB HID na I2C/UART FT260
- Konektor micro-USB
- Dvě nezávislé sběrnice I2C zajištěné multiplexerem I2C TCA9543
- Červená LED (řízená pinem GPIO obvodu FT260)
- Rozsah provozního napětí: 3,0 až 3,6 V nebo z USB hostu
- Rozsah provozních teplot: -20 až 70 °C
- Mechanické rozměry: 33 x 55 mm

## Odkazy {#references}
- [**E-shop**](https://www.hardwario.store/cs/tower/bridge-module)
- [**Schémata**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-bridge)
