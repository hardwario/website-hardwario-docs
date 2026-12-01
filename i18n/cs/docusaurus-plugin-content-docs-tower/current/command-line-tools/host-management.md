---
slug: host-management
title: Správa hostitele
---
import Image from '@theme/IdealImage';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

:::info

Aby to fungovalo, musíte mít v počítači nainstalovaný a spuštěný broker MQTT Mosquitto.

Jak nainstalovat Mosquitto:
<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

Ve Windows Mosquitto nainstalujete a spustíte podle návodu [**How to Install The Mosquitto MQTT Broker on Windows**](http://www.steves-internet-guide.com/install-mosquitto-broker/).

</TabItem>
<TabItem value="linux" label="Linux">

V Ubuntu Mosquitto nainstalujete a spustíte podle návodu [**Install Mosquitto MQTT Broker On Ubuntu 20.04 Server**](https://www.vultr.com/docs/install-mosquitto-mqtt-broker-on-ubuntu-20-04-server/).

</TabItem>
<TabItem value="macOS" label="macOS">

V macOS Mosquitto nainstalujete příkazem:

```
brew install mosquitto
```

Po instalaci spusťte v terminálu `mosquitto`.

</TabItem>
</Tabs>

Dále potřebujete [**nainstalovanou a spuštěnou službu Gateway Service**](./gateway-service.md).

:::

Tento **multiplatformní** nástroj v Pythonu slouží k ovládání **rádia** a **uzlů**.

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
uv tool install bch
```

Na nejnovější verzi ho aktualizujete příkazem `uv tool upgrade bch`. Pokud terminál po instalaci příkaz `bch` nenajde, spusťte `uv tool update-shell` a otevřete nový terminál.

### Přes pip {#with-pip}

:::caution

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

Abyste mohli nástroj **Host Management Tool** nainstalovat, musíte mít v počítači [**nainstalovaný Python a pip, oba v systémové proměnné PATH**](https://www.tutorialspoint.com/how-to-install-python-in-windows).

</TabItem>
<TabItem value="linux" label="Linux">

Abyste mohli nástroj **Host Management Tool** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-linux/), oba v systémové proměnné **PATH**.

</TabItem>
<TabItem value="macOS" label="macOS">

Abyste mohli nástroj **Host Management Tool** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-macos/), oba v systémové proměnné **PATH**.

</TabItem>
</Tabs>

:::

Nástroj **Host Management Tool** nainstalujete tak, že otevřete příkazovou řádku (**CLI**) a spustíte tento příkaz:

:::tip

Stejným příkazem nástroj **Host Management Tool** také aktualizujete na nejnovější verzi.

:::

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

```bash
pip install --upgrade --no-cache-dir bch
```

</TabItem>
<TabItem value="linux" label="Linux">

```bash
sudo pip install --upgrade --no-cache-dir bch
```

</TabItem>
<TabItem value="macOS" label="macOS">

```bash
pip install --upgrade --no-cache-dir bch
```

</TabItem>
</Tabs>

:::tip

Všechny dostupné příkazy zobrazíte zadáním **`bch --help`** do příkazové řádky (**CLI**).

<details>
<summary>
<b>
Výstup bch --help
</b>
</summary>

  ``` showLineNumbers
  Usage: bch [OPTIONS] COMMAND [ARGS]...

  Options:
  --gateway TEXT                 Gateway name [default: usb-dongle].
  -H, --mqtt-host TEXT           MQTT host to connect to [default: 127.0.0.1].
  -P, --mqtt-port INTEGER RANGE  MQTT port to connect to [default: 1883].
  --mqtt-username TEXT           MQTT username.
  --mqtt-password TEXT           MQTT password.
  --mqtt-cafile PATH             MQTT cafile.
  --mqtt-certfile PATH           MQTT certfile.
  --mqtt-keyfile PATH            MQTT keyfile.
  -v, --verbosity LVL            Either CRITICAL, ERROR, WARNING, INFO or
                                  DEBUG

  --version                      Show the version and exit.
  -h, --help                     Show this message and exit.

  Commands:
  gw       Gateway
  node
  pairing
  pub
  sub      Subscribe topic.
  ```

</details>

:::

## Příklad použití {#usage-example}

:::info

V jiném terminálu nebo na pozadí musí běžet `mosquitto` a `bcg --device YOUR_RADIO_DONGLE`.

:::

#### Odběr všech topiců MQTT (#) {#subscribe-to-all-mqtt-topics-}

```
bch sub
```

#### Pokud máte [vlastní server](../server-raspberry-pi/index.md), spusťte příkaz s hostname nebo IP adresou serveru (v příkladu `hub.local`) {#if-you-have-your-own-server-you-can-run-following-command-with-a-server-hostname-or-ip-address-example-is-hublocal}

```
bch -H hub.local sub
```

#### Odběr konkrétních topiců {#subscribe-to-specific-topics}

```
bch sub node/kitchen/#
```

#### Publikování zprávy MQTT na brokeru MQTT, který běží na localhostu {#publish-mqtt-message-on-mqtt-broker-running-localhost}

```
bch pub node/kitchen/thermometer/0:0/temperature 21.70
```

#### Spuštění režimu párování {#start-pairing-mode}

```
bch pairing --start
bch -H hub.local pairing --start
```

#### Ukončení režimu párování {#stop-pairing-mode}

```
bch pairing --stop
bch -H hub.local pairing --stop
```

#### Výpis spárovaných uzlů {#list-paired-nodes}

```
bch node list
```
