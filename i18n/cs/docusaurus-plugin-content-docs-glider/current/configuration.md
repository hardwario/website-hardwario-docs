---
title: Konfigurace
description: "Jak se nastavení dostane z GLIDER Cloud do zařízení GLIDER a co dnes na GLIDER-M nastavíte: hlášení, časové pásmo, APN, režim napájení, vstupy a teploměry."
title_meta: "Konfigurace (GLIDER)"
---

# Konfigurace {#configuration}

Zařízení GLIDER se nastavuje v GLIDER Cloud. Tato stránka popisuje nastavení, která dnes používá deska GLIDER-M.

## Jak se nastavení dostane do zařízení {#how-settings-reach-the-device}

- Změny, které uděláte v panelu nastavení, se nejdřív jen ukládají jako čekající. Do zařízení je pošlete tlačítkem **Aktualizovat nastavení**.
- Změněné sekce si zařízení stáhne samo: v režimu **Nízká latence** hned, v režimu **Úsporný režim** při příštím probuzení.
- U každé sekce vidíte, jestli dorazila: **Potvrzeno**, **Čeká se na zařízení** nebo **Odmítnuto** s důvodem, který zařízení uvedlo.
- Když se nastavení mění často, zařízení omezuje, jak často zapisuje do paměti flash. GLIDER Cloud pak sekci pošle později znovu.

## Nastavení zařízení {#device-settings}

Tyto řádky zobrazuje GLIDER Cloud anglicky i v českém rozhraní.

| Nastavení | Výchozí | Poznámka |
|---|---|---|
| **Status Reports Interval (s)** | 300 | Jak často zařízení posílá hlášení. |
| **Time Zone** | UTC | Lze změnit nejvýš jednou za hodinu. Zařízení dostane časové pásmo jako posun od UTC. Při přechodu na letní nebo zimní čas se nový posun sám neodešle. |
| **Network APN** | prázdné | Prázdné znamená automaticky. Pokud se zařízení s novým APN do 10 min nespojí s GLIDER Cloud, vrátí se k předchozímu a vyvolá alarm. |
| **Power mode** | Automaticky | Viz [Režim napájení](#power-mode). |
| **Heartbeat interval (s)** | 120 | 30–120. Používá se v režimu **Nízká latence**. |
| **Wake interval (s)** | 3600 | 900–10800. Používá se v režimu **Úsporný režim**. |

Zařízení neumí zadat PIN, proto ho SIM nesmí vyžadovat.

## Režim napájení {#power-mode}

Nastavení **Power mode** má tři volby:

- **Automaticky:** na desce GLIDER-M to znamená **Nízká latence**.
- **Nízká latence:** spojení zůstává otevřené. Když se po dobu **Heartbeat interval (s)** neposílá nic jiného, pošle zařízení heartbeat. Příkazy a nastavení se projeví hned.
- **Úsporný režim:** zařízení se probouzí každý **Wake interval (s)**. Za jeden interval probuzení pošle nejvýš 6 hlášení a příkaz může čekat celý interval probuzení.

## Digitální vstupy {#digital-inputs}

Vstupy **in1** a **in2** jsou dva digitální vstupy desky GLIDER-M. U každého nastavíte:

- **Zpoždění aktivace (s)** a **Zpoždění deaktivace (s)**: jak dlouho musí změna trvat, aby se započítala.
- **Čítač**: čítá impulzy, například z vodoměru nebo elektroměru. Je dostupný, když je **Režim vstupu** nastavený na Digital. **Potlačení zákmitů čítače (ms)** filtruje zákmity kontaktu, 1–1000 ms, výchozí 20 ms.
- **Hlášení při aktivaci** a **Hlášení při deaktivaci**: zda změna vstupu vytvoří oznámení.

Jednotka čítače a počet jednotek na impulz se nastavují na dashboardu. Zůstávají v GLIDER Cloud a do zařízení se neposílají.

## Teploměry a alarmy {#thermometers-and-alarms}

GLIDER Cloud přidá teploměr DS18B20 poté, co zařízení dvakrát po sobě nahlásí stejnou sadu teploměrů. U každého teploměru nastavíte alarm nízké a vysoké teploty:

| Nastavení | Výchozí |
|---|---|
| **Práh nízkého alarmu (°C)** | 20 |
| **Práh vysokého alarmu (°C)** | 30 |
| **Hystereze nízkého alarmu (°C)** a **Hystereze vysokého alarmu (°C)** | 0,5 |

Zařízení kontroluje teploměry každých 5 s. Kdy alarmy začínají a končí, popisuje stránka [Alarmy](alarms.md).

## Výstupy, automatizace a kalendář {#outputs-automations-and-calendar}

Výstupy, automatizace a kalendář potřebují modul GLIDER-A.

## Co přežije restart {#what-a-restart-keeps}

- **Zůstane:** všechna nastavení a až 4 alarmy, které čekají na odeslání.
- **Čítače:** zařízení ukládá součty před plánovaným restartem a jinak zhruba každých 15 min. Po výpadku napájení může ztratit impulzy načítané od posledního uložení.
- **Ztratí se:** fronta až 14 zpráv, které čekají v paměti RAM.
