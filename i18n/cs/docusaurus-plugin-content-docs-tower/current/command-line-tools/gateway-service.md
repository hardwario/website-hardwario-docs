---
slug: gateway-service
title: Služba brány
---
import Image from '@theme/IdealImage';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Tento **multiplatformní** nástroj v Pythonu propojuje **rádiovou bránu** s MQTT.
Rádiová brána komunikuje přes virtuální sériový port USB zprávami JSON.

## Instalace {#installation}

### Přes uv (doporučeno) {#with-uv-recommended}

[**uv**](https://docs.astral.sh/uv/) nainstaluje nástroj do vlastního prostředí i s Pythonem, který potřebuje, takže nemusíte řešit verze Pythonu ani virtuální prostředí.

Nejdřív nainstalujte uv:

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

</TabItem>
</Tabs>

Potom nainstalujte nástroj:

```bash
uv tool install --python 3.11 bcg
```

:::note

Vydaná verze `bcg` (1.17.0) běží na Pythonu 3.11 nebo starším. S volbou `--python 3.11` si ho uv stáhne sám.

:::

Na nejnovější verzi ho aktualizujete příkazem `uv tool upgrade bcg`. Pokud terminál po instalaci příkaz `bcg` nenajde, spusťte `uv tool update-shell` a otevřete nový terminál.

### Přes pip {#with-pip}

:::caution

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

Abyste mohli službu **Gateway Service** nainstalovat, musíte mít v počítači [**nainstalovaný Python a pip, oba v systémové proměnné PATH**](https://www.tutorialspoint.com/how-to-install-python-in-windows).

</TabItem>
<TabItem value="linux" label="Linux">

Abyste mohli službu **Gateway Service** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-linux/), oba v systémové proměnné **PATH**.

</TabItem>
<TabItem value="macOS" label="macOS">

Abyste mohli službu **Gateway Service** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-macos/), oba v systémové proměnné **PATH**.

</TabItem>
</Tabs>

:::

:::note

`bcg` 1.17.0 potřebuje Python 3.11 nebo starší: na novějším Pythonu skončí hned po spuštění chybou `No module named 'distutils'`.

:::

Službu **Gateway Service** nainstalujete tak, že otevřete příkazovou řádku (**CLI**) a spustíte tento příkaz:

:::tip

Stejným příkazem službu **Gateway Service** také aktualizujete na nejnovější verzi.

:::

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```bash
pip install --upgrade --no-cache-dir bcg
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
sudo pip install --upgrade --no-cache-dir bcg
```

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
pip install --upgrade --no-cache-dir bcg
```

</TabItem>
</Tabs>

:::tip

Všechny dostupné příkazy zobrazíte zadáním **`bcg --help`** do příkazové řádky (**CLI**).

<details>
<summary>
<b>
Výstup bcg --help
</b>
</summary>

  ``` showLineNumbers
  Usage: bcg [OPTIONS] COMMAND [ARGS]...

  HARDWARIO gateway between USB serial port and MQTT broker

  Options:
  -c, --config FILENAME  configuration file (YAML format).
  -d, --device TEXT      device
  -H, --mqtt-host TEXT   MQTT host to connect to (default is 127.0.0.1)
  -P, --mqtt-port TEXT   MQTT port to connect to (default is 1883)
  --no-wait              no wait on connect or reconnect serial port
  --mqtt-username TEXT   MQTT username
  --mqtt-password TEXT   MQTT password
  --mqtt-cafile TEXT     MQTT cafile
  --mqtt-certfile TEXT   MQTT certfile
  --mqtt-keyfile TEXT    MQTT keyfile
  -v, --verbosity LVL    Either CRITICAL, ERROR, WARNING, INFO or DEBUG
  -D, --debug            Print debug messages, same as --verbosity DEBUG.
  --version              Show the version and exit.
  --help                 Show this message and exit.

  Commands:
  devices  Print available devices.
  help     Show help.
  ```

</details>

:::

## Použití {#usage}

Připojte bránu (Radio Dongle) a spusťte službu s jejím sériovým portem. Dostupné porty vypíše `bcg devices`:

```bash
bcg devices
bcg --device /dev/ttyUSB0
```

Ve Windows je to port `COM`, např. `bcg --device COM3`.

## Konfigurační soubor {#configuration-file}

Místo voleb můžete předat konfigurační soubor ve formátu YAML volbou `bcg -c <soubor>`:

```yaml
device: /dev/ttyUSB0
name: usb-dongle
mqtt:
  host: 127.0.0.1
  port: 1883
```

| Klíč | Výchozí hodnota | Popis |
| :--- | :-------------- | :---- |
| `device` | | Sériový port brány, např. `/dev/ttyUSB0` nebo `COM3` |
| `name` | podle firmwaru (u zařízení Radio Dongle `usb-dongle`) | Jméno brány v topicích `gateway/{name}/...`. `{ip}` se nahradí IP adresou počítače a `{id}` ID brány, např. `"{ip}-ttyUSB0"` |
| `mqtt.host` | `127.0.0.1` | Broker MQTT |
| `mqtt.port` | `1883` | |
| `mqtt.username`, `mqtt.password` | | Přihlášení k brokeru |
| `mqtt.cafile`, `mqtt.certfile`, `mqtt.keyfile` | | TLS; `cafile` zapne TLS. Soubory musí existovat. |
| `retain_node_messages` | `false` | Publikovat zprávy uzlů jako retained |
| `qos_node_messages` | `1` | QoS zpráv uzlů (0 až 2) |
| `base_topic_prefix` | | Předpona všech topiců, např. `home-` dá `home-node/...` |
| `automatic_rename_nodes`, `automatic_rename_kit_nodes`, `automatic_rename_generic_nodes` | `true` | Automatické [aliasy](../mqtt-protocol/topics-reference.md#aliases) nových uzlů |
| `automatic_remove_kit_from_names` | `true` | Vynechat z aliasů úvodní `kit-` |

Topicy MQTT brány najdete v [přehledu topiců](../mqtt-protocol/topics-reference.md#gateway-topics).

## Více zařízení Radio Dongle {#multiple-radio-dongles}

S jedním brokerem MQTT můžete provozovat více zařízení Radio Dongle, každé s vlastní službou brány. Každé bráně dejte vlastní `name`. Uzly brány spravujete přes MQTT nebo [**nástrojem pro správu hostitele**](./host-management.md):

```bash
bch gw list
bch --gateway <name> node list
```
