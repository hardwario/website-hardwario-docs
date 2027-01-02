---
slug: compact-split-module
title: Compact Split Module
description: "TOWER Compact Split Module: a thinner board with bottom-entry pins for two top modules or two stacks; it cannot connect directly to the Battery Module."
---
import Image from '@theme/IdealImage';

<div className="device-photo" style={{"--dp-w": "319px"}}>

<Image img={require('./images/compact-split-module.webp')} alt="Compact Split Module, a bare board with two sets of labeled module header footprints" />

</div>

The <b>Compact Split Module</b> makes it possible to use <b>two top modules</b> or create more compact designs. Now you can create much more devices that combine for example <a href="../about-lcd-module"><b>LCD Module</b></a>, <a href="../about-climate-module"><b>Climate Module</b></a>, <a href="../about-pir-module"><b>PIR Module</b></a> and many others. You can also use this module to create two stacks of modules and create <b>more compact devices</b>.

This module has bottom entry pins which make the <b>module thinner</b>.


:::caution

This module cannot be connected directly to the [**Battery Module**](./about-battery-module.md) because of a collision with **Battery Module's tag connector**. If you want to use the Battery Module directly connected, you need to use [**Split Module**](./about-split-module.md).

:::

## References
- [**Store**](https://www.hardwario.store/tower/compact-split-module)
- [**Schematics**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-hardware/out/bc-module-split-compact)
