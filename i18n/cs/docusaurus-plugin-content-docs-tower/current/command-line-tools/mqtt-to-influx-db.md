---
slug: mqtt-to-influx-db
title: Ukládání zpráv MQTT
description: "Instalace nástroje mqtt2influxdb, který ukládá data senzorů TOWER z MQTT do InfluxDB 3 (pro InfluxDB 1.x verze 1.5.2): konfigurace, test a spuštění jako služby."
---
import Image from '@theme/IdealImage';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

K ukládání dat z našich senzorů rádi používáme **InfluxDB, databázi pro časové řady**. Jako most mezi **MQTT** a **InfluxDB** jsme vytvořili nástroj `mqtt2influxdb`. Připojí se k **InfluxDB** i k **brokeru MQTT**, podle uživatelské konfigurace odebírá topicy MQTT a ukládá data ze zpráv.

:::info

Aktuální `mqtt2influxdb` (2.x) ukládá data do **InfluxDB 3**. Pro **InfluxDB 1.x** nainstalujte verzi 1.5.2, viz [**InfluxDB 1.x**](#influxdb-1x).

:::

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
uv tool install mqtt2influxdb
```

Na nejnovější verzi ho aktualizujete příkazem `uv tool upgrade mqtt2influxdb`. Pokud terminál po instalaci příkaz `mqtt2influxdb` nenajde, spusťte `uv tool update-shell` a otevřete nový terminál.

### Přes pip {#with-pip}

:::caution

<Tabs groupId="operating-system">
<TabItem value="windows" label="Windows" default>

Abyste mohli nástroj **mqtt2influxdb** nainstalovat, musíte mít v počítači [**nainstalovaný Python a pip, oba v systémové proměnné PATH**](https://www.tutorialspoint.com/how-to-install-python-in-windows).

</TabItem>
<TabItem value="linux" label="Linux">

Abyste mohli nástroj **mqtt2influxdb** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-linux/), oba v systémové proměnné **PATH**.

</TabItem>
<TabItem value="macOS" label="macOS">

Abyste mohli nástroj **mqtt2influxdb** nainstalovat, musíte mít v počítači nainstalovaný [**Python**](https://www.python.org/downloads/) a [**pip**](https://www.geeksforgeeks.org/how-to-install-pip-in-macos/), oba v systémové proměnné **PATH**.

</TabItem>
</Tabs>

:::

```bash
pip install --upgrade mqtt2influxdb
```

## Konfigurace {#configuration}

Vytvořte adresář pro konfigurační soubor:

```
sudo mkdir /etc/hardwario
```

Konfigurační soubor vytvoříte v libovolném textovém editoru; v tomto návodu použijeme `nano`:

```bash
sudo nano /etc/hardwario/mqtt2influxdb.yml
```

:::tip

V editoru `nano` uložíte změny klávesovou zkratkou `Ctrl + O` a editor ukončíte zkratkou `Ctrl + X`.

:::

V sekci `influxdb` vyplňte adresu své InfluxDB 3, její API token, organizaci a bucket pro data. Sekce `points` určuje, které topicy MQTT se ukládají do kterých měření.

<details>
<summary>
<b>
Ukázka konfiguračního souboru
</b>
</summary>

  ```yaml
  mqtt:
    host: 127.0.0.1
    port: 1883

  influxdb:
    host: localhost
    port: 8181
    token: your-api-token
    org: your-organization
    bucket: node

  points:
    - measurement: temperature
      topic: node/+/thermometer/+/temperature
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: relative-humidity
      topic: node/+/hygrometer/+/relative-humidity
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: illuminance
      topic: node/+/lux-meter/0:0/illuminance
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: pressure
      topic: node/+/barometer/0:0/pressure
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: co2
      topic: node/+/co2-meter/-/concentration
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: voltage
      topic: node/+/battery/+/voltage
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: button
      topic: node/+/push-button/+/event-count
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
        channel: $.topic[3]

    - measurement: tvoc
      topic: node/+/voc-lp-sensor/0:0/tvoc
      fields:
        value: $.payload
      tags:
        id: $.topic[1]

    - measurement: tvoc
      topic: node/+/voc-sensor/0:0/tvoc
      fields:
        value: $.payload
      tags:
        id: $.topic[1]
  ```

</details>

:::note

V sekci `tags` můžete použít vlastní identifikátory, např.: `tags: room: bedroom`

:::

Jestli konfigurační soubor funguje, otestujete tímto příkazem:

```
mqtt2influxdb -c /etc/hardwario/mqtt2influxdb.yml --test
```

Když je konfigurace v pořádku, vypíše `Configuration file is valid.`

## Spuštění jako služby {#running-as-a-service}

Aby `mqtt2influxdb` běžel na pozadí i po restartu, můžete použít PM2. S volbou `-d` nástroj při chybě spojení počká a zkusí to znovu, místo aby skončil:

```
pm2 start "$(which mqtt2influxdb)" --name "mqtt2influxdb" --interpreter none -- -c /etc/hardwario/mqtt2influxdb.yml -d
pm2 save
```

## InfluxDB 1.x {#influxdb-1x}

Pro InfluxDB 1.x nainstalujte verzi 1.5.2 (přes pip: `pip install mqtt2influxdb==1.5.2`):

```bash
uv tool install mqtt2influxdb==1.5.2
```

Její konfigurace má místo tokenu, organizace a bucketu název databáze; sekce `mqtt` a `points` jsou stejné:

```yaml
influxdb:
  host: 127.0.0.1
  port: 8086
  database: node
```
