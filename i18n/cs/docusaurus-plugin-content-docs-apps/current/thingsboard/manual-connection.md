---
slug: manual-connection
title: Ruční připojení
description: "Zařízení s vlastním formátem dat nebo vlastními názvy připojíte k platformě ThingsBoard přes jeho access token a konektor v HARDWARIO Cloud."
title_meta: "Ruční připojení (ThingsBoard)"
---
import Image from '@theme/IdealImage';
import EditCodeBlock from '../../../../../apps/thingsboard/edit-code-block.js';

# Ruční připojení {#manual-connection}

:::tip Většina zařízení to nepotřebuje
[Automatické připojení](/apps/thingsboard/cloud-connection) je jednodušší: přidáte jeden konektor a každé otagované zařízení se objeví samo. Ruční připojení použijte, když potřebujete **vlastní formát dat** nebo **vlastní názvy** v ThingsBoard, třeba vlastní klíče telemetrie, profil zařízení s pravidly alarmů, nebo zařízení, které tam už existuje.
:::

Při ručním připojení má každé zařízení v ThingsBoard svůj **access token**. Konektor v HARDWARIO Cloud si token přečte z labelu zařízení a pošle na něj data zařízení.

```mermaid
flowchart LR
  Device([Device]) -->|uplink| Cloud[(HARDWARIO Cloud)]
  Cloud -->|connector + access token| HD[(ThingsBoard)]
  classDef hero stroke-width:1.5px;
  class Cloud hero;
  class HD hero;
```

**Video:** tento návod jako krátké video, díl 03 našich [videonávodů ThingsBoard](/apps/videos-apps/thingsboard-tutorials) (anglicky, s českými titulky).

<div style={{ position: "relative", paddingBottom: "56.25%", height: 0, marginBottom: "1.5rem" }}>
  <iframe
    src="https://www.youtube.com/embed/nY7DJjKONIE?rel=0"
    title="ThingsBoard Tutorials 03: Manual connection"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
  ></iframe>
</div>

---

## Krok 1: Vytvořte zařízení {#step-1-create-the-device}

Pokud zařízení v ThingsBoard už existuje, tento krok přeskočte.

1. Otevřete **Devices** (správci tenantu **Entities → Devices**) vpravo nahoře klikněte na **Add device** a zvolte **Add new device**.

   ![Seznam zařízení s otevřenou nabídkou Add device a zvýrazněnou volbou Add new device](../../../../../apps/thingsboard/images/devices-add-menu.webp)

2. Zadejte **Name** (1), například sériové číslo, a **Label** (2), tedy srozumitelný název jako *Chladírna A*. Můžete vybrat i skupiny (**Groups**). Klikněte na **Add** (3).

   ![Dialog Add new device se zvýrazněnými poli Name a Label a tlačítkem Add](../../../../../apps/thingsboard/images/devices-add-dialog.webp)

Zařízení se objeví v seznamu.

---

## Krok 2: Zkopírujte access token {#step-2-copy-the-access-token}

Klikněte na zařízení v seznamu. V detailu zařízení klikněte na **Copy access token**.

![Detail zařízení s tlačítkem Copy access token](../../../../../apps/thingsboard/images/devices-details.webp)

:::caution
S access tokenem může do zařízení posílat data kdokoli. Nesdílejte ho nikde jinde než v konektoru.
:::

---

## Krok 3: Připravte zařízení v HARDWARIO Cloud {#step-3-prepare-the-device-in-hardwario-cloud}

Otevřete zařízení v [HARDWARIO Cloud](https://hardwario.cloud/):

- **Přiřaďte mu tag** (například `dashboards-manual`), viz [Přiřazování tagů](/cloud/tags#assigning-tags). Konektor posílá data všech zařízení s tímto tagem.
- **Přidejte access token jako label.** Úplně dole na stránce zařízení v sekci **Labels** vytvořte label:
  - **Name**: `thingsboardtoken`. Můžete zvolit i jiný název, ale musí být stejný u všech zařízení, která konektor sdílejí, a musí odpovídat názvu v transformačním kódu (`job.device.label.thingsboardtoken`).
  - **Value**: access token z kroku 2.

---

## Krok 4: Vytvořte konektor {#step-4-create-the-connector}

1. V HARDWARIO Cloud otevřete v levém menu **Connectors**, klikněte na **New connector** a zvolte **Webhook**.

   ![Stránka s výběrem typu konektoru se zvýrazněným Webhookem](../../../../../apps/thingsboard/images/thingsboard-cloud-1.webp)

2. Vyplňte nastavení:
   - **Name** (1): například `dashboards-manual`,
   - **Flows** (2): nechte jen **Uplink data**, tedy data, která zařízení posílá,
   - **Tags** (3): tag z kroku 3.

   ![Nastavení nového webhook konektoru se zvýrazněným polem Name (1), flow Uplink data (2) a polem Tags (3)](../../../../../apps/thingsboard/images/thingsboard-cloud-2.webp)

3. Klikněte na **Create**.

---

## Krok 5: Vložte transformační kód {#step-5-add-the-transformation-code}

ThingsBoard očekává vlastní formát dat. Transformační kód do něj zprávu zařízení převede.

1. Na stránce konektoru otevřete záložku **Transformation**.

   ![Stránka konektoru se zvýrazněnou záložkou Transformation](../../../../../apps/thingsboard/images/thingsboard-cloud-4.webp)

2. Vložte kód níže do prostředního editoru **Transformation** a klikněte na **Save**.

   ![Editor Transformation s transformační funkcí](../../../../../apps/thingsboard/images/thingsboard-cloud-6.webp)

Kód pokrývá běžná měření CHESTER a BLE tagy. Před zkopírováním ho můžete upravit přímo tady:

<EditCodeBlock initialText={`function main(job) {
    let body = job.message.body;
    const timemultiply = 1000;
    const sharedtimestamp = new Date(job.message.created_at).getTime();
    const sn = job.device.serial_number;
    const accesstoken = job.device.label.thingsboardtoken;

    const dataMap = {};
    function getTimestamp(possibleTimestamp) {
        return (typeof possibleTimestamp === 'number' && !isNaN(possibleTimestamp)) ? possibleTimestamp * timemultiply : sharedtimestamp;
    }
    function pushToData(ts, values) {
        if (!dataMap[ts]) {
            dataMap[ts] = {};
        }
        Object.assign(dataMap[ts], values);
    }

    // Voltages: in body.power since firmware v4.1.0, in body.system and body.backup before
    const battery = body.power?.system || body.system;
    const external = body.power?.external;
    const backup = external
        ? { line_voltage: external.line_voltage, batt_voltage: external.backup_voltage, state: external.line }
        : body.backup;

    // Common CHESTER parameters
    pushToData(sharedtimestamp, {
        'current_load': battery?.current_load,
        'voltage_load': battery?.voltage_load,
        'voltage_rest': battery?.voltage_rest,
        'uptime': body.system?.uptime,
        'message.version': body.message?.version,
        'message.sequence': body.message?.sequence,
        'message.timestamp': body.message?.timestamp,
        'attribute.vendor_name': body.attribute?.vendor_name,
        'attribute.product_name': body.attribute?.product_name,
        'attribute.hw_variant': body.attribute?.hw_variant,
        'attribute.hw_revision': body.attribute?.hw_revision,
        'attribute.fw_name': body.attribute?.fw_name,
        'attribute.fw_version': body.attribute?.fw_version,
        'attribute.serial_number': body.attribute?.serial_number,
        'backup.line_voltage': backup?.line_voltage,
        'backup.batt_voltage': backup?.batt_voltage,
        'backup.state': backup?.state,
        'thermometer.temperature': body.thermometer?.temperature,
        'accelerometer.accel_x': body.accelerometer?.accel_x,
        'accelerometer.accel_y': body.accelerometer?.accel_y,
        'accelerometer.accel_z': body.accelerometer?.accel_z,
        'accelerometer.orientation': body.accelerometer?.orientation,
        'network.parameter.eest': body.network?.parameter?.eest,
        'network.parameter.ecl': body.network?.parameter?.ecl,
        'network.parameter.rsrp': body.network?.parameter?.rsrp,
        'network.parameter.rsrq': body.network?.parameter?.rsrq,
        'network.parameter.snr': body.network?.parameter?.snr,
        'network.parameter.plmn': body.network?.parameter?.plmn,
        'network.parameter.cid': body.network?.parameter?.cid,
        'network.parameter.band': body.network?.parameter?.band,
        'network.parameter.earfcn': body.network?.parameter?.earfcn,
        'network.imei': body.network?.imei,
        'network.imsi': body.network?.imsi
    });

    // BLE Tags - use index instead of addr
    body.ble_tags?.forEach((tag, tagIndex) => {
        tag.humidity?.measurements.forEach(m => {
            const ts = getTimestamp(m.timestamp);
            pushToData(ts, {
                [\`ble_tags.\${tagIndex}.humidity.measurement.min\`]: m?.min,
                [\`ble_tags.\${tagIndex}.humidity.measurement.max\`]: m?.max,
                [\`ble_tags.\${tagIndex}.humidity.measurement.avg\`]: m?.avg,
                [\`ble_tags.\${tagIndex}.humidity.measurement.mdn\`]: m?.mdn
            });
        });
        tag.temperature?.measurements.forEach(m => {
            const ts = getTimestamp(m.timestamp);
            pushToData(ts, {
                [\`ble_tags.\${tagIndex}.temperature.measurement.min\`]: m?.min,
                [\`ble_tags.\${tagIndex}.temperature.measurement.max\`]: m?.max,
                [\`ble_tags.\${tagIndex}.temperature.measurement.avg\`]: m?.avg,
                [\`ble_tags.\${tagIndex}.temperature.measurement.mdn\`]: m?.mdn
            });
        });
    });

    const sensorTypes = [
        'w1_thermometers', 'analog_channels', 'rtd_thermometer', 'weight', 'counter', 'current', 'voltage'
    ];

    sensorTypes.forEach(sensorType => {
        body[sensorType]?.forEach((entry, index) => {
            entry.measurements?.forEach(measurement => {
                const ts = getTimestamp(measurement.timestamp);
                const prefix = \`\${sensorType}.\${entry.serial_number || entry.channel || index}.measurement\`;
                const values = {};
                for (const key in measurement) {
                    if (key !== 'timestamp') {
                        values[\`\${prefix}.\${key}\`] = measurement[key];
                    }
                }
                pushToData(ts, values);
            });
        });
    });

    // Buttons
    body.buttons?.forEach((btn, index) => {
        pushToData(sharedtimestamp, {
            [\`button_\${index}.button\`]: btn?.button,
            [\`button_\${index}.count_click\`]: btn?.count_click,
            [\`button_\${index}.count_hold\`]: btn?.count_hold,
            [\`button_\${index}.events\`]: btn?.events
        });
    });

    // Weather Station, Hygrometer, Barometer, Radon Probe, IAQ Sensor, Soil Sensors
    const nestedSensors = [
        ['weather_station', ['wind_speed', 'wind_direction', 'rainfall']],
        ['hygrometer', ['temperature', 'humidity']],
        ['barometer', ['pressure']],
        ['radon_probe', ['chamber_humidity', 'chamber_temperature', 'concentration_daily', 'concentration_hourly']],
        ['iaq_sensor', ['temperature', 'humidity', 'illuminance', 'altitude', 'pressure', 'co2_conc', 'motion_count', 'press_count']],
        ['soil_sensors', ['moisture', 'temperature']]
    ];

    nestedSensors.forEach(([sensorKey, subkeys]) => {
        const sensor = body[sensorKey];
        if (!sensor) return;

        subkeys.forEach(subkey => {
            sensor?.[subkey]?.measurements?.forEach(m => {
                const ts = getTimestamp(m.timestamp);
                const prefix = \`\${sensorKey}.\${subkey}.measurements\`;
                const values = {};
                for (const k in m) {
                    if (k !== 'timestamp') {
                        values[\`\${prefix}.\${k}\`] = m[k];
                    }
                }
                pushToData(ts, values);
            });
        });
    });

    const data = Object.entries(dataMap).map(([ts, values]) => ({
        ts: Number(ts),
        values: values
    }));

    const url = "https://app.hardwario.cloud/api/v1/" + accesstoken + '/telemetry';
    return {
        method: "POST",
        url: url,
        header: {
            "Content-Type": "application/json"
        },
        data: data
    };
}`} />

---

## Krok 6: Zkontrolujte data {#step-6-check-the-data}

Na záložce **Transformation** vyberte zařízení v poli **Select device** (1). Vlevo (**Input**, 2) vidíte poslední zprávu ze zařízení, vpravo (**Output**, 3) transformovaná data, která se posílají do ThingsBoard. Pokud zařízení v seznamu ještě není, zapněte **Allow devices without connector tags**.

![Záložka Transformation s vybraným zařízením (1), jeho vstupní zprávou (2) a transformovaným výstupem (3)](../../../../../apps/thingsboard/images/thingsboard-cloud-7.webp)

Po další zprávě zařízení ho otevřete v ThingsBoard a přepněte na **Latest telemetry**. Hodnoty by se měly objevit a s každou zprávou aktualizovat.

![Záložka Latest telemetry zařízení s klíči a hodnotami](../../../../../apps/thingsboard/images/devices-latest-telemetry.webp)

### Řešení potíží {#troubleshooting}

| Problém | Co dělat |
|---|---|
| V Latest telemetry nejsou žádná data | Zkontrolujte, že zařízení má tag i label a že název labelu odpovídá kódu. Počkejte na další zprávu zařízení. |
| Transformovaná data vypadají správně, ale nic nepřichází | Access token v labelu je nejspíš špatně. Zkopírujte ho znovu z detailu zařízení. |

Cokoli dalšího: [ask@hardwario.com](mailto:ask@hardwario.com).

### Další kroky {#next-steps}

- [Správa zařízení](/apps/thingsboard/devices): labely, skupiny a data vašich zařízení.
- [První dashboard](/apps/thingsboard/creating-dashboard): zobrazte data.

:::info Dokumentace ThingsBoard
Podrobnosti najdete v oficiální dokumentaci ThingsBoard (anglicky): [HTTP device API](https://thingsboard.io/docs/pe/reference/http-api/getting-connected/).
:::
