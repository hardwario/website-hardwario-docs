---
slug: bluetooth
title: Bluetooth
description: "Shell zařízení CHESTER přes Bluetooth LE v aplikaci HARDWARIO Monitor bez J-Linku: vyhledání zařízení, párování s přístupovým klíčem a řešení problémů."
---

# Bluetooth {#bluetooth}

CHESTER nabízí svůj příkazový shell přes Bluetooth LE. HARDWARIO Monitor se k němu dostane bez J-Linku a kabelu,
v aplikaci i příkazem `hwio ble`. Konzole funguje stejně jako přes J-Link: příkazy, návrhy, historie, hledání, dávkové
soubory a soubory konzole ([Konzole](./console.md)). Zprávy logu se zobrazí, když je firmware posílá.

---

## Připojení {#connect}

1. Otevřete novou kartu (<kbd>Ctrl</kbd>+<kbd>T</kbd>) a přepněte **Připojit přes** na **Bluetooth**. Aplikace si
   volbu pamatuje pro další kartu.
2. Seznam ukazuje zařízení CHESTER v okolí, nejsilnější signál první. Můžete ho filtrovat podle názvu, nebo zaškrtnout
   **Zobrazit všechna zařízení** a vidět všechna zařízení Bluetooth.
3. Vyberte zařízení a klikněte na **Připojit** (nebo na něj dvakrát klikněte).

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-device-choice-bluetooth.webp" alt="Karta Nové zařízení s volbou Bluetooth a seznamem vyfiltrovaným podle názvu na dvě zařízení CHESTER s adresou a silou signálu" width="800" height="500" loading="lazy" />

Rozdíly proti kartě J-Link:

- **Nahrát FW** je vypnuté: nahrávání firmwaru potřebuje J-Link.
- **Automaticky znovu připojit** je v nabídce **⋯** lišty zařízení a ve výchozím stavu je vypnuté.
- K zařízení může být najednou připojený jen jeden program. Nejdřív ho odpojte od telefonů (HARDWARIO Manager)
  a jiných počítačů.

---

## Párování {#pairing}

CHESTER chrání svůj shell přes Bluetooth přístupovým klíčem, proto se s ním počítač jednou spáruje. Přístupový klíč je
`123456`, pokud ho při konfiguraci zařízení nikdo nezměnil. HARDWARIO Monitor přístupový klíč nikdy neukládá a nikdy ho
nezapisuje do logu.

| Systém | Jak |
|---|---|
| **Linux** | Při prvním připojení HARDWARIO Monitor zobrazí vlastní okno **Párování Bluetooth** s předvyplněným `123456`. Pokud byl přístupový klíč zařízení změněn, upravte ho a klikněte na **Spárovat** |
| **Windows** | Při prvním připojení se na přístupový klíč zeptá Windows; **Spárovat** v aplikaci párování spustí znovu |
| **macOS** | Při prvním připojení se na přístupový klíč zeptá macOS |

Přístupový klíč zadejte do 60 sekund.

---

## Když párování selže {#when-pairing-fails}

- **Špatný přístupový klíč nebo odmítnuté párování:** aplikace napíše, že párování selhalo. Zkontrolujte přístupový
  klíč a klikněte na **Spárovat**.
- **Staré spárování v tomto počítači:** po aktualizaci firmwaru už zařízení nemusí přijímat spárování, které si počítač
  dál drží. Aplikace na to upozorní. Odeberte zařízení v nastavení Bluetooth systému a připojte se znovu; aplikace ho
  spáruje nově. V macOS aplikace tento případ nerozpozná, proto tam zařízení odeberte, když připojení opakovaně selhává.
- **Připojení se nepodařilo:** zkontrolujte, že je zařízení v dosahu a zapnuté a že není připojené k telefonu nebo
  jinému počítači. **Pomozte mi to vyřešit** otevře téma Bluetooth v průvodci řešením potíží.

---

## Příkazový řádek {#command-line}

```sh
hwio ble scan                                 # CHESTER devices nearby, 5 seconds
hwio ble console -a F1:22:33:44:55:66         # interactive console by address
hwio ble console --name "CHESTER Clime"       # or by a part of the name
hwio ble command -a F1:22:33:44:55:66 "info show"
hwio ble pair -a F1:22:33:44:55:66            # Linux and Windows
```

V Linuxu a ve Windows je ID adresa Bluetooth. V macOS je to UUID, které zařízení přidělí macOS; platí jen na tom Macu.
V Linuxu se `hwio` na přístupový klíč zeptá v terminálu, nebo ho převezme z volby `--passkey N`.

Dále: [Nahrání firmwaru](./flashing.md).
