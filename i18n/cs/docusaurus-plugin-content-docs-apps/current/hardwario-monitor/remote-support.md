---
slug: remote-support
title: Vzdálená podpora
description: "Sdílení konzole zařízení CHESTER z aplikace HARDWARIO Monitor s podporou HARDWARIO: šestimístný kód, váš souhlas s příkazy i s každým nahráním či resetem."
---

# Vzdálená podpora {#remote-support}

Podpora HARDWARIO se může ze své kanceláře podívat do konzole vašeho zařízení a posílat příkazy. S vaším souhlasem
pokaždé znovu může také nahrát firmware z katalogu, zařízení smazat, obnovit nebo resetovat. Vzdálená podpora běží přes
server [HARDWARIO Terminal](https://terminal.hardwario.com/).

---

## Sdílení konzole {#share-your-console}

1. Připojte zařízení (J-Link nebo Bluetooth) a otevřete stránku **Konzole**.
2. Klikněte na **Sdílet s podporou…** v liště zařízení. Stránka vysvětlí, co podpora může dělat. Klikněte na
   **Zahájit sdílení**.
3. Banner ukáže **Sdíleno s podporou** a šestimístný kód. Přečtěte kód podpoře HARDWARIO do telefonu, nebo použijte
   **Kopírovat odkaz**.
4. Když se někdo připojí, aplikace se zeptá, zda mu povolit posílat příkazy. Klikněte na **Povolit** jen tehdy, když vám
   podpora HARDWARIO právě řekla, že se připojuje. Bez odpovědi relace po 2 minutách skončí.
5. Příkazy od podpory se zobrazí v konzoli, každý označený jako vzdálený příkaz.
6. Když podpora požádá o nahrání firmwaru, smazání, obnovení nebo reset, aplikace ukáže, o co přesně žádá. Výchozí je
   **Zamítnout** a žádost bez odpovědi se po 60 sekundách zamítne. Firmware pochází jen z katalogu HARDWARIO; váš
   HARDWARIO Monitor ho stáhne a ověří.
7. Když podpora požádá o aktualizaci firmwaru LTE, otevře se u vás
   [aktualizace firmwaru LTE](./flashing.md#lte-firmware-update) s průvodcem. Postupujte podle ní a přepojte kabel,
   když o to požádá.

<img className="app-screenshot" src="/img/hw-monitor/cs/hw-monitor-share-with-support.webp" alt="Stránka Sdílet tuto konzoli s podporou HARDWARIO s popisem, co podpora může, serverem, upozorněním na kód a tlačítkem Zahájit sdílení" width="800" height="306" loading="lazy" />

Až budete hotovi, klikněte na **Ukončit sdílení**.

---

## Dobré vědět {#good-to-know}

- Kdo zná kód, vidí výstup konzole, proto každý příkaz potřebuje váš souhlas.
- Sdílení skončí po 30 minutách bez aktivity nebo po 8 hodinách.
- Vzdálená podpora nenahrává firmware do modulu LoRaWAN, nemaže ho ani neodemyká a kartu s čipem STM32 sdílet nelze.
- HARDWARIO Monitor se připojuje k `terminal.hardwario.com` přes HTTPS (port 443). Firewall nebo proxy, které blokují
  WebSockets, sdílení znemožní.

Dále: [Příkazový řádek](./command-line.md).
