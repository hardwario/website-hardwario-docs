---
slug: enclosures
title: Krabičky
title_meta: "Krabičky (TOWER)"
description: "Krabičky pro 3D tisk pro sestavy modulů TOWER a nastavení tisku; jak chránit zařízení TOWER ve vlhkém prostředí a venku."
---
import Image from '@theme/IdealImage';

Složka [**HARDWARIO Enclosures**](https://github.com/hardwario/tower-legacy/tree/main/hardware/twr-enclosures) obsahuje krabičky pro 3D tisk pro běžné sestavy modulů TOWER, jako soubory STL i jako zdrojové soubory OpenSCAD, které můžete upravit. V jeho README najdete, které moduly se do kterého modelu vejdou.

<div class="container">
  <div class="row">
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "257px"}}><Image img={require('../../../../../tower/hardware-modules/images/enclosure-hwe101.webp')} alt="3D model krabičky HWE101 pro Mini Battery Module, Core Module a Mini Cover Module" /></div>
      <p style={{textAlign: 'center'}}>HWE101: Mini Battery, Core, Mini Cover</p>
    </div>
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "317px"}}><Image img={require('../../../../../tower/hardware-modules/images/enclosure-hwe204.webp')} alt="3D model krabičky HWE204 pro Battery Module, CO2 Module, Core Module a LCD Module s otvorem pro displej" /></div>
      <p style={{textAlign: 'center'}}>HWE204: Battery, CO₂, Core, LCD</p>
    </div>
    <div class="col col--4">
      <div className="device-photo device-photo--center" style={{"--dp-w": "326px"}}><Image img={require('../../../../../tower/hardware-modules/images/enclosure-hwe301.webp')} alt="3D model krabičky HWE301 pro Power Module, Core Module a Cover Module s otvory pro konektory" /></div>
      <p style={{textAlign: 'center'}}>HWE301: Power, Core, Cover</p>
    </div>
  </div>
</div>

- Moduly se do krabičky zasunou bez šroubů a horní modul (například Mini Cover, PIR nebo Climate Module) tvoří víko.
- Modely jsou odladěné pro výšku vrstvy 0,2 mm nebo jemnější. Stěny mají tloušťku 2 mm, takže stačí výplň 20 %.
- Do standardní elektroinstalační krabice se hodí platforma HWE901: do krabice ABB 00852 pojme Battery Module nebo Power Module a až tři další moduly.

## Vlhké prostředí a venku {#humid-places-and-outdoors}

Krabičky z 3D tisku jsou určené do interiéru.

- Venku umístěte zařízení do uzavřené krabice IP54 nebo IP66 a senzory (například Humidity Tag nebo Lux Meter Tag) pod radiační štít, který chrání před deštěm a přímým sluncem a propouští vzduch.
- Ve vlhkém prostředí chraňte desky ochranným lakem ve spreji (conformal coating). Nalakujte obě strany desek, hlavně okolí mikrokontroléru s krystaly a děliče napětí na bateriových modulech; lak nesmí přijít na konektory, konektor USB, tlačítka ani senzory.
- Vlhkost na deskách se projeví náhlým zvýšením spotřeby. Desky očistěte izopropylalkoholem a štětcem, nechte je uschnout a nalakujte.
