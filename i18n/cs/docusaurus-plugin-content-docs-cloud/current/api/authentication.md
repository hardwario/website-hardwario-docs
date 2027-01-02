---
title: Autentizace
description: "Autentizace požadavků na API HARDWARIO Cloud hlavičkou X-API-KEY: vytvoření klíče API pro prostor, volba oprávnění a bezpečné uložení."
---

# Autentizace {#authentication}

Každý požadavek se ověřuje **klíčem API** v hlavičce `X-API-KEY`.
Klíče API jsou **vázané na prostor**. Co klíč smí, určují jeho **oprávnění**, a pomocí **tagů** ho můžete omezit na konkrétní zařízení.

**Vytvoření klíče v HARDWARIO Cloud:**

1. Otevřete prostor, v levém panelu přejděte na **API Keys** a klikněte na **+ NEW KEY**.

   ![Stránka API Keys s tlačítkem „+ NEW KEY“](../../../../../cloud/api/images/api-keys-list.png)

2. Vyplňte **Name** klíče, zaškrtněte jeho oprávnění ([**Permissions**](#permissions)), případně vyberte **Tags**, které určí, ke kterým zařízením bude mít klíč přístup, a klikněte na **CREATE**. Klíč bez oprávnění nemá přístup k ničemu.

3. Zkopírujte klíč z dialogu **API Key Created** a bezpečně ho uložte, protože **se zobrazí jen jednou**. Pokud ho ztratíte, nahraďte ho novým klíčem.

   ![Dialog „API Key Created“: zkopírujte klíč, který se zobrazí pouze jednou](../../../../../cloud/api/images/api-key-created.png)

Potom ho posílejte s každým voláním:

```bash
curl -H 'X-API-KEY: <api-key>' \
  'https://api.hardwario.cloud/v2/spaces'
```

:::caution
Klíče API držte v tajnosti a nikdy je neukládejte do repozitáře. Klíči dejte jen ta oprávnění a zařízení,
která potřebuje, a pokud unikne, okamžitě ho smažte nebo vyměňte (klíče lze spravovat i programově
přes `.../spaces/{space_id}/keys`).
:::

## Oprávnění {#permissions}

Oprávnění klíče mají dvě větve:

- **space**: klíč pracuje s celým prostorem.
- **tag**: klíč pracuje jen se zařízeními, která mají některý z jeho tagů (**Tags**). Takovému klíči dejte alespoň jeden tag, jinak se nedostane k žádnému zařízení.

| Oprávnění | Co klíč smí | space | tag |
|---|---|---|---|
| **message** → **read** | Číst zprávy | ✓ | ✓ |
| **device** → **read**, **update** | Číst a měnit zařízení | ✓ | ✓ |
| **device** → **create**, **delete** | Přidávat a mazat zařízení | ✓ | |
| **device** → **config**, **shell**, **downlink**, **firmware** | Odeslat konfiguraci, příkazy, data nebo aktualizaci firmwaru (**create**) a zrušit je (**delete**) | ✓ | ✓ |
| **tag**, **connector**, **user** | Číst, vytvářet, měnit a mazat tagy, konektory a členy prostoru | ✓ | |

Chcete-li číst data všech zařízení, zaškrtněte **space** → **device** → **read** a **space** → **message** → **read**. Je-li totéž oprávnění zaškrtnuté v obou větvích, platí to pro celý prostor.
