---
slug: index
title: ThingsBoard
description: "ThingsBoard promění data ze zařízení HARDWARIO v živé dashboardy, grafy, sdílené odkazy a upozornění. Co umí, přihlášení a návody krok za krokem."
---
import Image from '@theme/IdealImage';

# ThingsBoard {#thingsboard}

**ThingsBoard** zobrazuje data z vašich zařízení HARDWARIO v živých dashboardech. Vidíte aktuální hodnoty i historii v grafech, dashboardy sdílíte se svými zákazníky, vložíte je na svůj web a dostanete upozornění, když hodnota překročí limit.

[ThingsBoard](https://thingsboard.io/) je open-source IoT platforma a HARDWARIO ji pro vás provozuje.

:::info Přihlášení
Naše platforma ThingsBoard běží na adrese **[app.hardwario.cloud](https://app.hardwario.cloud/)**.

Ještě nemáte účet? Napište nám na **[ask@hardwario.com](mailto:ask@hardwario.com)**. Účet vám založíme a pomůžeme s připojením zařízení.
:::

---

## Jak to funguje {#how-it-works}

```mermaid
flowchart LR
  Device([HARDWARIO device]) -->|data| Cloud[(HARDWARIO Cloud)]
  Cloud -->|connector| HD[(ThingsBoard)]
  HD --> Dash[Dashboards & charts]
  HD --> Share[Public link & website]
  HD --> Alert[Notifications]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
  class HD hero;
```

1. Vaše zařízení posílají data do **HARDWARIO Cloud**.
2. **Konektor** v HARDWARIO Cloud data předává do ThingsBoard. S [automatickým připojením](/apps/thingsboard/cloud-connection#automatic-connection) se každé zařízení ve vašem účtu objeví samo.
3. V ThingsBoard data **zobrazíte** v dashboardech, **sdílíte** je a **hlídáte** pomocí notifikací.

---

## Ukázkový dashboard {#example-dashboard}

Toto je interaktivní ukázkový dashboard s ukázkovými daty, vložený přímo do této stránky:

import ThingsBoardDashboard from '@site/src/components/ThingsBoardDashboard';

<ThingsBoardDashboard />

**Video:** tento návod jako krátké video, díl 01 našich [videonávodů ThingsBoard](/apps/videos-apps/thingsboard-tutorials) (anglicky, s českými titulky).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "1.5rem" }}>
  <iframe
    src="https://www.youtube.com/embed/K-lI2zIQiUQ?rel=0"
    title="ThingsBoard Tutorials 01: Overview"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
  ></iframe>
</div>

---

## Krok za krokem {#step-by-step}

Návody jdou v pořadí, v jakém vše nastavujete: od připojení prvního zařízení až po upozornění ve vaší e-mailové schránce. Ke každému návodu existuje díl naší [video série](/apps/videos-apps/thingsboard-tutorials).

### Začínáme {#getting-started}

| # | Návod | Co uděláte |
|---|---|---|
| 01 | **Přehled** (tato stránka) | Zjistíte, co ThingsBoard umí a jak se přihlásit. |
| 02 | [Připojení zařízení](/apps/thingsboard/cloud-connection) | Přidáte jeden konektor a zařízení se objeví sama. **Doporučeno.** |
| 03 | [Ruční připojení](/apps/thingsboard/manual-connection) | Vlastní formát dat a názvy, pomocí access tokenu. |
| 04 | [Správa zařízení](/apps/thingsboard/devices) | Dáte zařízením srozumitelné názvy, roztřídíte je do skupin a zkontrolujete jejich data. |

### Dashboardy {#dashboards}

| # | Návod | Co uděláte |
|---|---|---|
| 05 | [První dashboard](/apps/thingsboard/creating-dashboard) | Vytvoříte dashboard a přidáte kartu s živou hodnotou. |
| 06 | [Grafy a jejich vzhled](/apps/thingsboard/charts) | Přidáte graf s více hodnotami, druhou osou, limitní čarou a legendou. |
| 07 | [Časové okno](/apps/thingsboard/time-window) | Zvolíte, jaké období dashboard ukazuje, a uložíte ho jako výchozí. |

### Sdílení {#sharing}

| # | Návod | Co uděláte |
|---|---|---|
| 08 | [Veřejný odkaz](/apps/thingsboard/public-link) | Nasdílíte dashboard komukoli jen pro čtení, bez přihlášení. |
| 09 | [Vložení dashboardu do webu](/apps/thingsboard/embedding-dashboards) | Dáte dashboard nebo jeden graf na svůj web. |

### Uživatelé a přístup {#users--access}

| # | Návod | Co uděláte |
|---|---|---|
| 10 | [Skupiny, role a oprávnění](/apps/thingsboard/users-managing) | Přesně určíte, kteří uživatelé vidí která zařízení a dashboardy. |
| 11 | [Přidání uživatelů](/apps/thingsboard/users) | Založíte účet a pozvete uživatele. |

### Notifikace {#notifications}

| # | Návod | Co uděláte |
|---|---|---|
| 12 | [Pravidla notifikací](/apps/thingsboard/notifications-manager) | Dostanete e-mail nebo SMS, když hodnota překročí limit. Bez programování. |

---

## Pokročilé {#advanced}

Až budete mít základy hotové, v sekci [Pokročilé](/apps/thingsboard/features) najdete [assety](/apps/thingsboard/assets) (budova → patro → místnost), [Rule Engine](/apps/thingsboard/rule-engine) a [integrace](/apps/thingsboard/integrations), například ChirpStack.

:::tip Nastavíme to za vás
Pokud si nevíte rady nebo to nechcete nastavovat sami, napište nám na **[ask@hardwario.com](mailto:ask@hardwario.com)**. Vše nastavíme za vás.
:::

:::info Dokumentace ThingsBoard
Podrobnosti najdete v oficiální dokumentaci ThingsBoard (anglicky): [ThingsBoard PE documentation](https://thingsboard.io/docs/pe/).
:::
