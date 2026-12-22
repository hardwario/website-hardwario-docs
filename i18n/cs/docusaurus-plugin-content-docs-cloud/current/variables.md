---
slug: variables
title: Proměnné
description: "V sekci Variables můžete nahrát dešifrovací klíče, kterými se dešifrují data ze zařízení, která používají šifrování."
title_meta: "Proměnné (HARDWARIO Cloud)"
---
import Image from '@theme/IdealImage';

V sekci **Variables** můžete nahrát **dešifrovací klíče** k šifrovaným datům. Některá přenášená data mohou být kvůli bezpečné nebo efektivní komunikaci zašifrovaná a bez dešifrovacích klíčů je nelze přečíst. Tato stránka popisuje, jak v sekci Variables přidat do HARDWARIO Cloud jednotlivé dešifrovací klíče.

---

## Nastavení dešifrovacích klíčů {#setting-up-decryption-keys}

### Postup krok za krokem {#step-by-step-instructions}

1. V levém panelu vyberte **Variables**.  
2. Klikněte na tlačítko **+ NEW VARIABLE** v pravém horním rohu.  

![Sekce Variables v HARDWARIO Cloud](../../../../cloud/images/cloud-variables-0.webp)

3. Vyplňte tyto údaje:  
   - **Device** → vyberte své zařízení  
   - **Name of Variable** → zadejte adresu wM-Bus měřiče, všech 8 číslic včetně úvodních nul  
   - **Value of Variable** → zadejte dešifrovací klíč měřiče  
   - **Environment** → vyberte `wmbus`  
   - **Comment** → nepovinný komentář  

:::info
Pokud zařízení vyberete, dešifrovací klíč platí **jen pro toto zařízení**.  
Pokud žádné zařízení nevyberete, klíč platí **pro celý prostor**.
:::

![Sekce Variables: vyplněné údaje](../../../../cloud/images/cloud-variables-1.webp)

4. Od příští zprávy by se data v HARDWARIO Cloud měla zobrazovat **dešifrovaná**. V zařízení CHESTER wM-Bus musí být navíc nastaveno [`cloud-decode`](/chester/catalog-applications/chester-wm-bus#cloud-decode-configuration) na `true`; ve výchozím nastavení předává cloud telegramy tak, jak přišly.
