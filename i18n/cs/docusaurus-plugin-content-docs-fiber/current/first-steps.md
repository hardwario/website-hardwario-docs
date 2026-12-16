---
slug: first-steps
title: Rychlý průvodce
description: "Rychlý průvodce zařízením FIBER: nastavte ho z počítače v aplikaci FIBER Setup, přihlaste se a podívejte se na první teplotu v Node-RED."
title_meta: "Rychlý průvodce (FIBER)"
---

# Rychlý průvodce zařízením FIBER {#fiber-quick-start-guide}

Děkujeme, že jste si vybrali FIBER.

Tyto kroky dovedou FIBER od vybalení k prvnímu měření asi za 15 minut. Každý krok aplikace ukazuje,
co máte udělat, s nákresy zařízení FIBER. Podrobnosti najdete v části
[Instalace](/fiber/installation/).

## Co budete potřebovat {#what-you-need}

- Zařízení FIBER a jeho PoE injektor (IEEE 802.3af).
- Kabel USB s konektorem USB-B: datový, ne jen nabíjecí.
- Malý šroubovák k otevření krytu.
- Ethernetový kabel do vaší sítě, nebo název a heslo vaší Wi-Fi.
- Počítač s Windows 10 nebo 11, macOS 11 nebo novějším, nebo s Linuxem (x86_64), s internetem pro
  první stažení.

---

## Krok 1: Stáhněte FIBER Setup {#step-1-get-fiber-setup}

Stáhněte nejnovější vydání z
[**github.com/hardwario/fiber-setup/releases**](https://github.com/hardwario/fiber-setup/releases/latest)
a spusťte ho: ve Windows instalátor, v macOS soubor dmg, v Linuxu AppImage nebo balíček deb.

---

## Krok 2: Připravte software a zadejte nastavení {#step-2-prepare-and-enter-the-settings}

1. **Připravte software:** aplikace stáhne Raspberry Pi OS s platformou FIBER a ověří ho. Děje se to
   jen jednou; obraz zůstane v počítači pro další FIBER.
2. **Zadejte nastavení:** uživatelské jméno a heslo o délce alespoň 8 znaků, časové pásmo, Wi-Fi,
   pokud ji chcete, a součásti. Pro první vyzkoušení nechte součásti tak, jak jsou: agent FIBER,
   Mosquitto a Node-RED.

---

## Krok 3: Zapište systém do zařízení FIBER {#step-3-write-the-fiber}

1. **Aktivujte režim BOOT:** vyšroubujte čtyři šrouby pod gumovými nožičkami, sejměte kryt
   a přesuňte propojku na `BOOT`.
2. **Připojte FIBER:** kabel USB-B do počítače, PoE injektor a pak stiskněte `RESET`. Aplikace
   FIBER najde sama.
3. **Zapište software:** asi 5 minut. Aplikace zapíše systém s vaším nastavením a pro kontrolu ho
   celý zpětně přečte.

---

## Krok 4: Spusťte FIBER {#step-4-start-the-fiber}

1. Sundejte propojku z `BOOT`, stiskněte `RESET` a nasaďte kryt zpět.
2. Zapojte FIBER do sítě ethernetovým kabelem (port LAN na PoE injektoru), pokud nemá vaši Wi-Fi.
3. Aplikace sleduje první start krok za krokem. Trvá asi 4 minuty a nepotřebuje internet.

---

## Krok 5: Přihlaste se a podívejte se na měření {#step-5-log-in-and-see-a-reading}

Poslední krok aplikace ukazuje název zařízení FIBER, například `fiber-a1b2c3d4`, a jeho adresu.

1. Zapojte teplotní sondu DS18B20 do jednoho z osmi portů. Asi do 10 s je její teplota na stránce
   displeje **Thermometers**.
2. Otevřete Node-RED na `http://fiber-a1b2c3d4.local:1880` a přihlaste se svým uživatelským jménem
   a heslem. Flow, který tam už je, ukazuje každé měření; dashboard je na
   `http://fiber-a1b2c3d4.local:1880/dashboard/thermometers`.
3. Přihlaste se do systému příkazem, který aplikace ukazuje:

   ```sh
   ssh fiber@fiber-a1b2c3d4.local
   fiber status
   ```

---

✅ **Hotovo.**
Váš FIBER je nastavený a každé měření posílá přes MQTT.

**Co dál:** [Teploměry](/fiber/thermometers/) pro sondy, [Přední panel](/fiber/front-panel/)
pro displej a tlačítka a [MQTT API](/fiber/mqtt/), chcete-li měření dostat do svých vlastních
programů.
