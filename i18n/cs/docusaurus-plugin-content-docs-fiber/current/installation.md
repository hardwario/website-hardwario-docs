---
slug: installation
title: Instalace
description: "Nastavte FIBER v aplikaci FIBER Setup: Raspberry Pi OS s platformou FIBER a vaším nastavením, zapsaný přes USB, až do osmi zařízení najednou."
title_meta: "Instalace (FIBER)"
---

# Instalace {#installation}

**FIBER Setup** nastaví FIBER z vašeho počítače, stačí k tomu jen kabel USB. Do vestavěné paměti
zařízení FIBER (eMMC) zapíše Raspberry Pi OS, ve kterém už je **platforma FIBER**, spolu s vaším
nastavením, a FIBER při prvním startu sám zapne součásti, které zaškrtnete. Trvá to asi 15 minut:
asi 5 minut zápis a asi 4 minuty první start se všemi součástmi zaškrtnutými.

:::warning

Všechno ve vestavěné paměti zařízení FIBER se přepíše.

:::

## Co budete potřebovat {#what-you-need}

- Zařízení FIBER a jeho napájení: PoE injektor (IEEE 802.3af).
- Kabel USB s konektorem USB-B pro FIBER: datový, ne jen nabíjecí.
- Malý šroubovák k otevření krytu.
- Název a heslo vaší Wi-Fi, nebo ethernetový kabel do vaší sítě.
- Internet v počítači pro stažení (jednou). FIBER pro první start internet nepotřebuje.

## Stáhněte FIBER Setup {#get-fiber-setup}

Stáhněte nejnovější vydání z
[**github.com/hardwario/fiber-setup/releases**](https://github.com/hardwario/fiber-setup/releases/latest):

| Váš počítač | Soubor |
|---|---|
| Windows 10 nebo 11 (x64) | `fiber-setup-<version>-windows-x64-setup.exe` (instalátor), nebo `fiber-setup-<version>-windows-x64-portable.zip` |
| macOS 11 nebo novější (Apple silicon i Intel) | `fiber-setup-<version>-macos-universal.dmg` |
| Linux (x86_64) | `fiber-setup-<version>-linux-x86_64.AppImage`, nebo `fiber-setup-<version>-linux-x86_64.deb` |

Vedle každého souboru je jeho kontrolní součet (`shasum -a 256 -c <file>.sha256`).

- **Windows:** spusťte instalátor. Nainstaluje aplikaci, WebView2 od Microsoftu, pokud chybí,
  a ovladač USB pro FIBER v režimu BOOT; Windows se jednou zeptají, zda důvěřovat softwaru od
  HARDWARIO a.s. Aplikace si při spuštění vyžádá práva správce, protože zápis na disk je vyžaduje.
  U přenosné verze v souboru zip nabídne krok *Připojte FIBER* tlačítko *Nainstalovat ovladač USB*.
- **macOS:** přetáhněte *FIBER Setup* do složky *Aplikace*. Aplikace je podepsaná a notarizovaná.
  Když začne zápis, macOS se zeptá na heslo správce nebo na Touch ID: jde o oprávnění otevřít paměť
  zařízení FIBER, a žádný jiný disk.
- **Linux:** nastavte souboru AppImage právo ke spuštění a spusťte ho, nebo nainstalujte balíček deb
  (`sudo apt install ./fiber-setup-*-linux-x86_64.deb`). Napoprvé krok *Připojte FIBER* požádá
  o povolení přístupu k USB: nainstaluje dvě pravidla udev. Samotná aplikace běží pod vaším
  uživatelem.

## Kroky {#the-steps}

Aplikace vás provede devíti kroky ve třech částech. Seznam kroků vlevo ukazuje, kde právě jste,
a tlačítko *Zpět* je k dispozici vždy.

### Příprava {#prepare}

1. **Než začnete:** co budete potřebovat, viz výše.
2. **Připravte software:** stáhne se Raspberry Pi OS Lite (64bitový) s platformou FIBER, ověří se
   podle zveřejněného kontrolního součtu a rozbalí se. Děje se to jen jednou: obraz zůstane
   v počítači pro další FIBER.
3. **Zadejte nastavení:** časové pásmo, uživatelské jméno a heslo, váš klíč SSH, součásti a Wi-Fi.
   Viz [Nastavení](#the-settings) níže.

   ![FIBER Setup, krok 3: název zařízení, časové pásmo, uživatelské jméno, heslo a klíč SSH](../../../../fiber/images/cs/fiber-setup-settings.webp)

### Zápis {#write}

4. **Aktivujte režim BOOT:** vyšroubujte čtyři šrouby pod gumovými nožičkami, sejměte kryt
   a přesuňte propojku na `BOOT`.

   ![FIBER Setup, krok 4: nákres otevřeného zařízení FIBER s kolíky propojky v kroužku](../../../../fiber/images/cs/fiber-setup-boot-mode.webp)

5. **Připojte FIBER:** kabel USB-B do počítače, PoE injektor a pak stiskněte `RESET`. Aplikace
   FIBER najde sama a přečte jeho sériové číslo.

   ![FIBER Setup, krok 5: FIBER nalezený na USB, s nákresem kabelu USB-B a tlačítka RESET](../../../../fiber/images/cs/fiber-setup-connect.webp)

6. **Zapište software:** systém s vaším nastavením se zapíše a pak zpětně přečte, asi za 5 minut.

   ![FIBER Setup, krok 6: co se do zařízení FIBER zapíše a průběh zápisu obrazu](../../../../fiber/images/cs/fiber-setup-write.webp)

### Start {#start}

7. **Spusťte FIBER:** propojku sundejte z `BOOT`, stiskněte `RESET` a nasaďte kryt zpět.
8. **Sledujte první start:** FIBER se připojí k vaší síti a zapne součásti, které jste zaškrtli,
   se všemi zaškrtnutými součástmi asi za 4 minuty. Aplikace ho po síti sleduje krok za krokem
   a displej zařízení FIBER ukazuje totéž.
9. **Přihlaste se do systému:** aplikace ukáže příkaz `ssh` pro váš FIBER, přes název i přes
   adresu, uživatelské jméno a odkaz na každou službu ve vaší síti s uživatelským jménem, na které
   se ptá.

   ![FIBER Setup, krok 9: příkaz ssh přes název i přes adresu a Node-RED s dashboardem](../../../../fiber/images/cs/fiber-setup-done.webp)

## Nastavení {#the-settings}

- **Přihlášení:** uživatelské jméno (`fiber`, pokud ho nezměníte) a heslo o délce alespoň 8 znaků,
  předvyplněné jako `hardwario`. Pro FIBER, ke kterému mají přístup i jiní, **zvolte vlastní**:
  stejné přihlášení otevírá SSH, `sudo` a každou součást dostupnou ze sítě (Node-RED, MQTT na portu
  1884 nebo 8883, pokud ho otevřete, a ChirpStack, kde je uživatelské jméno `admin`).
- **Klíč SSH:** se zaškrtnutím vás veřejný klíč vašeho počítače z `~/.ssh` přihlásí bez hesla.
- **Časové pásmo:** pro hodiny na displeji a pro systémové logy.
- **Součásti:** co FIBER zapne při prvním startu. Co součást potřebuje, se zaškrtne s ní. Každá
  součást už na zařízení FIBER je, takže první start nepotřebuje internet; když nic nezaškrtnete,
  nic se nezapne a všechny součásti zůstanou na zařízení, vypnuté, na později. Co která součást je,
  popisuje stránka [Součásti](/fiber/components/).

  ![FIBER Setup, krok 3: součásti platformy FIBER, každá se zaškrtávacím políčkem, a karta ve slotu mini-PCIe](../../../../fiber/images/cs/fiber-setup-components.webp)

- **MQTT ze sítě:** vypnuto, dokud ho nezaškrtnete. *I ze sítě: port 1884, s přihlášením výše*
  otevře port 1884 s přihlášením; *I ze sítě přes TLS: port 8883, s přihlášením výše* otevře port
  8883, šifrovaně, se stejným přihlášením (viz [MQTT přes TLS](/fiber/mqtt-tls/)).
- **Karta ve slotu mini-PCIe:** žádná, modem LTE, nebo koncentrátor LoRaWAN RAK5146.
- **Wi-Fi:** *Wi-Fi hned* s názvem, heslem a zemí vaší sítě; *Wi-Fi později z telefonu*, v aplikaci
  HARDWARIO Manager přes Bluetooth (první start zařízení FIBER pak potřebuje ethernetový kabel, aby
  ho aplikace mohla sledovat); nebo *Bez Wi-Fi*. Ethernetový kabel funguje vždy: FIBER dostane
  adresu přes DHCP.

Vaše nastavení se uloží do zařízení FIBER a nikam jinam se neposílá. Hesla se přenesou jednou,
v souboru na zaváděcím oddílu, který FIBER po přečtení smaže, a aplikace je po zavření zapomene.

## Několik zařízení FIBER najednou {#several-fibers-at-once}

Najednou lze nastavit až osm zařízení FIBER, se stejným nastavením. Každé připojte stejným způsobem
(propojka na `BOOT`, kabel USB-B, napájení, `RESET`): krok *Připojte FIBER* vypíše každé nalezené
zařízení, každé se zaškrtnutím, které lze zrušit.

![FIBER Setup, krok 5 se čtyřmi zařízeními FIBER nalezenými na USB, každé zaškrtnuté](../../../../fiber/images/cs/fiber-setup-several-connect.webp)

Krok *Zapište software* pak nabídne dva způsoby:

- **Všechny najednou:** nejrychlejší, když je každý FIBER ve vlastním portu USB počítače.
- **Jeden po druhém:** pro zařízení FIBER za jedním rozbočovačem USB, která stejně sdílejí jeho
  rychlost.

![FIBER Setup, krok 6 se čtyřmi zařízeními FIBER, každé s vlastním průběhem](../../../../fiber/images/cs/fiber-setup-several-write.webp)

FIBER, u kterého zápis selže, nezastaví ostatní: lze ho zapsat znovu ze stejného kroku, stejně jako
FIBER připojený později. Každý FIBER dostane název podle svého sériového čísla a poslední kroky
sledují každý z nich.

## Po prvním startu {#after-the-first-start}

- **Jeho název** je `fiber-` a posledních 8 znaků jeho sériového čísla, ve vaší síti
  `fiber-a1b2c3d4.local`. První stránka displeje ukazuje název i adresu.
- **Přihlaste se** příkazem `ssh fiber@fiber-a1b2c3d4.local`, se svým uživatelským jménem.
- **Rozhlédněte se:** `fiber status` ukáže desku, `fiber platform status` součásti a `fiber doctor`
  zkontroluje hardware. Viz [Příkaz `fiber`](/fiber/fiber-command/).
- **Node-RED** je na `http://fiber-a1b2c3d4.local:1880`, s vaším přihlášením; jeho úvodní flow
  zobrazuje teploměry. Viz [Teploměry](/fiber/thermometers/).
- **Výběr později změníte** příkazy `fiber platform enable` a `apply`. Viz
  [Součásti](/fiber/components/).

## Když něco nejde {#if-something-goes-wrong}

- **FIBER se na USB nenajde:** zkontrolujte, že je propojka na `BOOT` a že kabel přenáší data,
  a znovu stiskněte `RESET`. Jakmile FIBER odpoví, aplikace pokračuje sama.
- **První start selže** (například kvůli chybějící síti): FIBER to sám zkusí znovu, za 30 s a při
  každém startu, a aplikace řekne, co selhalo. Stačí později zapojit ethernetový kabel. Log je na
  zařízení FIBER v `/var/log/fiber-setup.log`, s kopií `fiber-setup.log` na jeho zaváděcím oddílu.
- **Aplikace nenajde FIBER v síti:** na první stránce displeje najděte jeho adresu a přihlaste se
  přes ni.

## Aktualizace aplikace FIBER Setup {#updates-of-fiber-setup}

Při spuštění a pak jednou denně, dokud zůstává otevřená, se aplikace zeptá GitHubu na nejnovější
vydání. Když vyjde novější, úvodní stránka to oznámí s tlačítkem *Stáhnout*. Aplikace se sama
neaktualizuje: novou verzi nainstalujte místo staré. Každá verze FIBER Setup zapisuje vydání
platformy FIBER, se kterým byla vyzkoušena; FIBER, který už je nastavený, aktualizuje svou platformu
příkazem `sudo fiber platform update`.

Příkazový řádek, soubor s obrazem pro vlastní nástroje nebo platformu FIBER na Raspberry Pi OS
zapsaném jinak popisuje stránka [Pokročilá instalace](/fiber/install-advanced/).
