---
title: GLIDER Cloud
description: "Jak se zařízení GLIDER připojuje ke GLIDER Cloud, kdo dostane přístup do prostoru, co znamenají stavy zařízení a jak vám chodí oznámení."
---

# GLIDER Cloud {#glider-cloud}

GLIDER Cloud je webová aplikace, ve které přidáváte zařízení GLIDER, sledujete jejich data, měníte jejich nastavení a dostáváte oznámení.

## Jak se zařízení GLIDER připojuje {#how-glider-connects}

Zařízení GLIDER komunikuje s GLIDER Cloud přímo přes mobilní síť, bez brány. Zprávy se přenášejí protokolem CoAP zabezpečeným DTLS. Každé zařízení má vlastní klíč a jeho identitou je IMEI. Klíč a adresa serveru se do zařízení zapisují ve výrobě, takže v něm nic nenastavujete.

## Přístup a prostory {#access-and-spaces}

Do GLIDER Cloud se dostanete jen na pozvánku. Přijde vám e-mailem a přihlásíte se ověřenou e-mailovou adresou, na kterou přišla.

Jedna instance GLIDER Cloud obsahuje více prostorů a jeden účet může být členem několika z nich. Co v prostoru smíte, určuje vaše role:

| Role | Co smí |
|---|---|
| **Administrátor** | Spravuje všechna zařízení, uživatele a skupiny a může měnit role ostatních administrátorů. |
| **Manažer** | Vytváří a upravuje skupiny, zařazuje do nich zařízení, mění nastavení zařízení a posílá příkazy. Nespravuje uživatele ani jejich členství ve skupinách. |
| **Uživatel** | Vidí pouze zařízení ve skupinách, do kterých patří. |

## Stav zařízení {#device-status}

GLIDER Cloud u každého zařízení ukazuje jeden z těchto stavů:

| Stav | Význam |
|---|---|
| **Zatím nepřipojeno** | Zařízení se ještě nikdy nepřipojilo. |
| **Online** | Zařízení běží v režimu **Nízká latence** a od jeho poslední zprávy uplynulo méně než 2,5násobek hodnoty **Heartbeat interval (s)**. |
| **Spí** | Zařízení běží v režimu **Úsporný režim** a jeho poslední zpráva přišla před kratší dobou, než je **Wake interval (s)** plus 10 min. Dashboard ukazuje, kdy se zařízení příště probudí. |
| **Offline** | Zařízení mlčí déle, než dovoluje limit jeho režimu napájení. |

Oba intervaly se nastavují v [konfiguraci](configuration.md#power-mode).

## Oznámení {#notifications}

GLIDER Cloud posílá oznámení v aplikaci, přes Web Push a e-mailem. V **Nastavení oznámení** vyberete, které druhy událostí vám mají chodit, zapnete Web Push v každém prohlížeči nebo telefonu, který používáte, a zapnete nebo vypnete e-maily.

## Odebrání zařízení {#removing-a-device}

Zařízení smí z prostoru odebrat jen administrátor. Odebráním se smažou záznamy zařízení, jeho nastavení se vrátí na výchozí hodnoty a vydá se nový claim token, takže starý QR kód přestane platit.
