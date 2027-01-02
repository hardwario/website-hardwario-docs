---
slug: firmware-hardening
title: Zabezpečení firmwaru
description: "Zabezpečení firmwaru CHESTER snippety z CHESTER SDK: vlastní podpisový klíč, ochrana před návratem ke starší verzi, uzamčený ladicí port a dopady na výrobu."
---

# Zabezpečení firmwaru {#firmware-hardening}

Zabezpečený CHESTER spustí jen firmware podepsaný vaším klíčem, nevrátí se ke starší verzi a jeho ladicí port zůstává zavřený. **CHESTER SDK** to nabízí jako dva snippety pro sestavení. Stejné snippety používá HARDWARIO pro sestavení [**katalogových aplikací**](../catalog-applications/index.md#application-firmware) se secure bootem.

Článek je určen vývojářům, kteří na zařízení CHESTER provozují vlastní firmware a chtějí ho zabezpečit, a každému, koho zajímá, co sestavení se secure bootem mění. Samotné mechanismy pocházejí z projektů nRF Connect SDK, MCUboot a Zephyr; podrobnosti najdete v jejich dokumentaci, na kterou odkazujeme.

## Snippety {#the-snippets}

[**Snippet**](https://docs.zephyrproject.org/latest/build/snippets/using.html) je pojmenovaná sada nastavení, kterou přidáte k sestavení, aniž byste měnili aplikaci. CHESTER používá sysbuild, který sestavuje bootloader **MCUboot** a vaši aplikaci jako dva samostatné obrazy (image), a každý obraz má vlastní snippet:

| Snippet | Obraz | Volby | Účinek |
| :--- | :--- | :--- | :--- |
| `ctr-secure-boot-mcuboot` | MCUboot | `CONFIG_MCUBOOT_DOWNGRADE_PREVENTION`, `CONFIG_NRF_APPROTECT_LOCK`, `CONFIG_DISABLE_FLASH_PATCH`, `CONFIG_REBOOT` | Odmítá starší obrazy, drží ladicí port uzamčený, vypíná jednotku Flash Patch and Breakpoint |
| `ctr-secure-boot-app` | Aplikace | `CONFIG_NRF_APPROTECT_LOCK`, `CONFIG_MCUBOOT_BOOTLOADER_NO_DOWNGRADE` | Drží ladicí port uzamčený i po předání řízení z MCUbootu a hlásí ochranu před downgradem přes mcumgr |

Sestavení s oběma snippety a vaším podpisovým klíčem:

```
west build -- -Dmcuboot_SNIPPET=ctr-secure-boot-mcuboot \
              -D<app>_SNIPPET=ctr-secure-boot-app \
              -DSB_CONFIG_BOOT_SIGNATURE_KEY_FILE=\"/path/to/key.pem\"
```

- `<app>` je název obrazu vaší aplikace v sysbuildu, tedy název jejího adresáře (například `clime`). Předpona `<obraz>_` uplatní volbu jen v jednom obrazu, viz [**jmenné prostory proměnných v sysbuildu**](https://docs.zephyrproject.org/latest/build/sysbuild/index.html#cmake-variable-namespacing).
- Escapované uvozovky kolem cesty ke klíči jsou nutné, protože hodnota je řetězec Kconfig.
- Snippety platí jen pro desky CHESTER a volby MCUbootu jsou v obrazu aplikace neplatné, proto každý snippet předávejte s jeho vlastní předponou.

## Co zabezpečení přináší {#what-it-enables}

### Obrazy podepsané vaším klíčem {#images-signed-with-your-key}

MCUboot před spuštěním i před instalací aktualizace ověří podpis každého obrazu. Bez vlastního klíče se sestavení podepíše vývojovým klíčem MCUbootu, který je veřejný. `SB_CONFIG_BOOT_SIGNATURE_KEY_FILE` nastaví váš klíč na obou místech najednou: veřejná část se vloží do MCUbootu, soukromou se podepíše aplikace. Viz [**Signing key files**](https://docs.zephyrproject.org/latest/build/signing/index.html#signing-key-files) v dokumentaci projektu Zephyr.

### Ochrana před návratem ke starší verzi {#downgrade-prevention}

MCUboot odmítne aktualizaci s nižší verzí, než jakou má běžící firmware. Porovnává hlavní a vedlejší verzi a revizi, číslo sestavení ignoruje; stejnou verzi přijme znovu. Odmítnutý obraz se ze slotu pro aktualizaci smaže a jednotka dál používá stávající firmware. Viz [**Downgrade protection**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/app_dev/bootloaders_dfu/mcuboot_nsib/bootloader_downgrade_protection.html#software-based-downgrade-protection) v dokumentaci nRF Connect SDK.

CHESTER s touto volbou ponechává MCUboot v režimu swap, takže nepotvrzená aktualizace se stále může vrátit k předchozímu obrazu.

### Uzamčený ladicí port {#locked-debug-port}

AP-Protect blokuje přístup ladicího nástroje k nRF52840 přes port SWD. Má dvě části:

- **Hardware:** registr `UICR.APPROTECT`, který se zapíše jednou při zprovoznění jednotky, například příkazem `nrfutil device protection-set All`. Snippety ho nezapisují.
- **Firmware:** `CONFIG_NRF_APPROTECT_LOCK` port při každém startu znovu uzamkne, v MCUbootu i v aplikaci. U některých hardwarových kódů sestavení nRF52840 závisí zámek jen na registru, proto je krok při zprovoznění vždy nutný.

Viz [**Managing access port protection**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/security/ap_protect.html#nrf52-series) v dokumentaci nRF Connect SDK.

### Vypnutá jednotka Flash Patch and Breakpoint {#flash-patch-and-breakpoint-unit-off}

Jednotku Flash Patch and Breakpoint (FPB) procesoru Cortex-M4 může škodlivý kód zneužít k obejití kontrol secure bootu. `CONFIG_DISABLE_FLASH_PATCH` ji vypne: MCUboot při prvním startu zapíše registr `UICR.DEBUGCTRL` a jednou restartuje. Nastavení platí až do úplného smazání a vypíná také breakpointy v kódu, který běží z flash paměti. Viz popis volby ve [**zdrojovém kódu nRF Connect SDK**](https://github.com/nrfconnect/sdk-nrf/blob/main/lib/flash_patch/Kconfig).

## Dopady na výrobu {#implications-for-production}

- **Chraňte klíč.** Každou další aktualizaci je nutné podepsat stejným klíčem. Bez něj už jednotky v terénu na dálku neaktualizujete; pokud unikne, kontrola podpisu přestane cokoli chránit. Nedávejte ho do repozitáře ani do logů sestavení.
- **Každé vydání potřebuje vyšší verzi.** MCUboot čte verzi z hlavičky obrazu, kterou Zephyr vyplní ze [**souboru `VERSION`**](https://docs.zephyrproject.org/latest/build/version/index.html) aplikace. Katalogové aplikace tento soubor zapisují podle posledního tagu v Gitu. Ve vlastním projektu ji udržujte v souladu s `FW_VERSION` popsanou v článku [**Sestavení a nasazení**](build-and-deploy.md). Vadné vydání vrátíte tak, že předchozí kód vydáte s vyšší verzí.
- **Uzamčená jednotka je pro J-Link zavřená.** Nahrávání firmwaru, logy přes RTT i [**ladění**](debug.md) vyžadují odemčenou jednotku. Vyvíjejte na odemčených jednotkách a zamykejte jen ty, které expedujete.
- **Odemčení smaže všechno.** Z uzamčeného portu vede jediná cesta zpět, úplné smazání, například příkazem [**`nrfutil device recover`**](https://docs.nordicsemi.com/bundle/nrfutil/page/nrfutil-device/nrfutil-device-recover.html). Smaže flash paměť i UICR, a v UICR je uložené sériové číslo jednotky, claim token a passkey pro Bluetooth. Než jednotku smažete, poznamenejte si je pomocí `info show` a zapište je zpět podle části [**Product Information Block**](../developer-tools/command-line-tools.md#product-information-block). Potom znovu nahrajte MCUboot i aplikaci.
- **Aktualizace fungují dál.** Aktualizace firmwaru na dálku z [**HARDWARIO Cloud**](/cloud/firmware/) i přes Bluetooth z [**HARDWARIO Manager**](../platform-connectivity/hardwario-manager.md#firmware-update) fungují jako dosud, pokud je obraz podepsaný vaším klíčem a má vyšší verzi.

Širší souvislosti popisuje kapitola [**Security**](https://nrfconnectdocs.nordicsemi.com/ncs/latest/nrf/security.html) v dokumentaci nRF Connect SDK.

## Jednotky s katalogovými aplikacemi {#catalog-application-units}

Sestavení katalogových aplikací se secure bootem, jejichž balíček firmwaru končí na `.sb`, jsou sestavena s oběma snippety a podpisovým klíčem HARDWARIO. Jednotky s katalogovými aplikacemi, na kterých tato sestavení běží, opouštějí výrobu s uzamčeným ladicím portem a přijmou jen firmware podepsaný společností HARDWARIO, tedy sestavení Secure boot z tabulky [**Firmware aplikací**](../catalog-applications/index.md#application-firmware).

Jednotek CHESTER objednaných pro váš vlastní firmware se to netýká. Zda a jak je zabezpečíte, je na vás: se snippety výše a vlastním klíčem.
