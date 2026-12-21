---
slug: first-steps
title: Rychlý průvodce
description: "Rychlý průvodce zařízením GLIDER: přihlaste se do GLIDER Cloud, přidejte zařízení, namontujte ho, zapojte a podívejte se na první data."
title_meta: "Rychlý průvodce (GLIDER)"
---

# Rychlý průvodce zařízením GLIDER {#glider-quick-start-guide}

Tento průvodce vás provede od vybalení nové desky GLIDER-M až k prvním datům v GLIDER Cloud.

## Než začnete {#before-you-start}

Ke zprovoznění zařízení GLIDER budete potřebovat:

- GLIDER-M
- Napájecí zdroj 9–36 V DC
- Anténu LTE s konektorem SMA
- Přístup do GLIDER Cloud: pozvánku zaslanou na vaši e-mailovou adresu
- Štítek s QR kódem, na kterém je ID zařízení (IMEI) a claim token

SIM je osazená z výroby, takže žádnou nepotřebujete.

## Krok 1: Přihlaste se do GLIDER Cloud {#step-1-sign-in-to-glider-cloud}

Pozvánka do GLIDER Cloud vám přijde e-mailem. Přihlaste se ověřenou e-mailovou adresou, na kterou pozvánka přišla.

## Krok 2: Přidejte zařízení {#step-2-add-the-device}

Zařízení můžete přidat ještě předtím, než ho poprvé zapnete.

1. Otevřete **Zařízení** a klikněte na **Přidat zařízení**.
2. Klikněte na **Naskenovat QR kód** a namiřte kameru na QR kód na štítku. Naskenováním se vyplní **ID zařízení** (IMEI) a **Claim token**. Bez kamery obě hodnoty opište ze štítku.
3. Vyplňte **Název**.
4. Klikněte na **Vytvořit**.

Pokud některá hodnota neodpovídá štítku, GLIDER Cloud zobrazí **Tomuto ID zařízení a claim tokenu neodpovídá žádné zařízení. Zkontrolujte obojí podle štítku na zařízení.**

Data, která zařízení poslalo, než jste ho přidali, se smažou. Rozložení vstupů a teploměrů si GLIDER Cloud přečte ze zařízení při jeho prvním připojení.

## Krok 3: Namontujte a zapojte {#step-3-mount-and-connect}

1. Namontujte zařízení GLIDER na DIN lištu.
2. Připojte anténu LTE ke konektoru SMA.
3. Zapojte senzory podle stránky [Zapojení](wiring.md).
4. Připojte napájecí zdroj 9–36 V DC.

## Krok 4: Zkontrolujte stavovou LED {#step-4-check-the-status-led}

Žlutá barva stavové LED ukazuje mobilní síť, zelená spojení s GLIDER Cloud. Obě barvy mohou svítit zároveň.

| Barva | Stav | Význam |
|---|---|---|
| Žlutá | Bliká | Zařízení hledá mobilní síť |
| Žlutá | Svítí | Zařízení je registrované v síti |
| Žlutá | Nesvítí | Bez sítě, odmítnutá registrace nebo chyba SIM |
| Zelená | Bliká | Zařízení se připojuje ke GLIDER Cloud |
| Zelená | Svítí | Zařízení je připojené ke GLIDER Cloud |

## Krok 5: Podívejte se na svá data {#step-5-see-your-data}

V seznamu **Zařízení** se stav zařízení po připojení změní ze **Zatím nepřipojeno** na **Online**. S výchozím nastavením posílá zařízení hlášení každých 300 s.

### Když se zařízení nepřipojí {#if-the-device-does-not-connect}

Když se spojení nepodaří navázat, zařízení to zkusí znovu. Před druhým pokusem počká 5 s a čekání pokaždé zdvojnásobí, nejvýš na 5 min. Po hodině bez spojení restartuje modem.

1. Zkontrolujte anténu a pokrytí mobilní sítí. Žlutá barva LED ukazuje, jestli zařízení našlo síť.
2. Pokud se zařízení stále nepřipojí, kontaktujte HARDWARIO.

## Další kroky {#next-steps}

- [Konfigurace](configuration.md): hlášení, režim napájení, vstupy a teploměry.
- [GLIDER Cloud](cloud-setup.md): prostory, role, stavy zařízení a oznámení.
