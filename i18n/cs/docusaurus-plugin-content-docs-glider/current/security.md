---
slug: security
title: Zabezpečení
description: Jak zařízení GLIDER chrání spojení s GLIDER Cloud, kde je uložený klíč zařízení a co držet v tajnosti.
---

# Zabezpečení {#security}

Tato stránka vysvětluje, jak zařízení GLIDER zabezpečuje spojení s GLIDER Cloud, kde je uložený jeho klíč a co byste měli držet v tajnosti.

## Šifrované spojení {#encrypted-connection}

- **DTLS 1.2:** každá zpráva mezi zařízením a GLIDER Cloud je šifrovaná a ověřená protokolem DTLS 1.2 (TLS pro UDP). Nešifrovaný režim neexistuje.
- **Vlastní klíč pro každé zařízení:** každé zařízení má vlastní 16bajtový klíč, který kromě něj zná jen GLIDER Cloud. Klíč uniklý z jednoho zařízení neotevře žádné jiné.
- **Identita:** zařízení se prokazuje číslem IMEI svého modemu.

## Kde je klíč uložený {#where-the-key-is-kept}

- **V zařízení:** klíč se zapisuje do modemu ve výrobě a zůstává v chráněném úložišti modemu, ne v paměti aplikace.
- **V GLIDER Cloud:** server ukládá klíče zařízení zašifrované.

## Claim token {#claim-token}

Na štítku s QR kódem je IMEI zařízení a claim token, tedy kód, kterým zařízení přidáte do svého prostoru v GLIDER Cloud. Klíč na štítku není.

:::caution Claim token nikomu neukazujte
Kdo má claim token, může si zařízení přivlastnit. Nezveřejňujte fotografie štítku.
:::

## Firmware {#firmware}

- **Produkční firmware nemá shell:** produkční obraz nemá na servisním portu USB-C shell. Port posílá jen log.
- **Automatický návrat:** když nový firmware neběží správně, zařízení se vrátí k předchozímu, viz [**Aktualizace firmwaru**](firmware-update.md).
