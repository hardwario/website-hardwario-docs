---
slug: enclosures
title: Enclosures
title_meta: "Enclosures (TOWER)"
description: "3D-printable enclosures for TOWER module stacks with their print settings, and how to protect a TOWER device in humid places and outdoors."
---
import Image from '@theme/IdealImage';

The folder [**HARDWARIO Enclosures**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-enclosures) has 3D-printable enclosures for common stacks of TOWER modules, as STL files and as OpenSCAD sources you can adapt. Its README lists which modules each model holds.

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "257px"}}><Image img={require('./images/enclosure-hwe101.webp')} alt="3D model of the enclosure HWE101 for a Mini Battery Module, Core Module and Mini Cover Module" /></div>
      <p style={{textAlign: 'center'}}>HWE101: Mini Battery, Core, Mini Cover</p>
    </div>
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "317px"}}><Image img={require('./images/enclosure-hwe204.webp')} alt="3D model of the enclosure HWE204 for a Battery Module, CO2 Module, Core Module and LCD Module, with an opening for the display" /></div>
      <p style={{textAlign: 'center'}}>HWE204: Battery, CO₂, Core, LCD</p>
    </div>
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "326px"}}><Image img={require('./images/enclosure-hwe301.webp')} alt="3D model of the enclosure HWE301 for a Power Module, Core Module and Cover Module, with openings for the connectors" /></div>
      <p style={{textAlign: 'center'}}>HWE301: Power, Core, Cover</p>
    </div>
  </div>
</div>

- The modules slide into the enclosure without screws, and the top module (for example the Mini Cover, PIR or Climate Module) forms the lid.
- The models are tuned for a layer height of 0.2 mm or finer. The walls are 2 mm thick, so an infill of 20 % is enough.
- For a standard electrical box, the platform HWE901 holds a Battery Module or a Power Module and up to three other modules in the ABB 00852 enclosure.

## Humid places and outdoors

The 3D-printed enclosures are meant for indoor use.

- Outdoors, place the device in a closed IP54 or IP66 box, and the sensors (for example the Humidity Tag or the Lux Meter Tag) under a radiation shield, which keeps off rain and direct sun and lets the air through.
- In humid places, protect the boards with a conformal coating spray. Coat both sides of the boards, above all the area around the MCU and its crystals and the voltage dividers of the battery modules; keep the coating off the connectors, the USB connector, the buttons and the sensors.
- Moisture on the boards shows as a sudden rise of the consumption. Clean the boards with isopropyl alcohol and a brush, let them dry and coat them.
