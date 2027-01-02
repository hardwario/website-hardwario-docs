---
slug: firmware-flashing
title: Nahrání firmwaru
title_meta: "Nahrání firmwaru (HARDWARIO TOWER)"
---
import Image from '@theme/IdealImage';
import ReactPlayer from 'react-player'

:::info[Předchozí generace]

Tato stránka popisuje HARDWARIO Playground, aplikaci pro předchozí generaci firmwaru TOWER. Pro nový firmware slouží [**TOWER Playground**](../tower-playground/index.md). Sadu, kterou už máte, převedete podle [**průvodce přechodem**](../tower-playground/migration.md).

:::

Tato kapitola popisuje **záložku Firmware** aplikace Playground.

## Záložka Firmware {#firmware-tab}

Na této záložce **nahrajete předkompilovaný firmware** všech projektů HARDWARIO z našeho [**GitHubu**](https://github.com/orgs/hardwario/repositories).

Seznam firmwaru se **stahuje automaticky**.

**Vyberte firmware**, nebo začněte psát a vyhledejte projekt, který chcete vyzkoušet. Můžete také **nahrát binární soubor nebo soubor HEX** ze svého počítače.

:::tip

Firmware z počítače nahrajete přes **tři tečky** vpravo.

:::

Po výběru firmwaru se ujistěte, že máte **vybrané správné zařízení**.

:::caution

Pokud nahráváte firmware do zařízení **Radio Dongle**, ujistěte se, že je na **záložce Devices** odpojené (**Disconnected**).

:::

<Image img={require('../../../../../tower/desktop-programming/images/playground-firmware.png')} alt="Záložka Firmware s vybraným firmwarem, rozbalovacím seznamem zařízení a červeným tlačítkem Flash firmware" />

## Videonávod {#video-tutorial}

Pokud dáváte přednost videonávodu, podívejte se na toto video. Je natočené ve starší verzi aplikace Playground, postup je ale stejný.

<ReactPlayer controls src='https://youtu.be/3IXLBQ5M6Us' />
