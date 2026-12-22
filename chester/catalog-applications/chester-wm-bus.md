---
slug: chester-wm-bus
title: CHESTER wM-Bus
description: "CHESTER wM-Bus: whitelist or pass-thru mode for any T1/C1 meter, battery or mains power, periodic to monthly scans, two antennas, enrollment, cloud decoding."
---
import Image from '@theme/IdealImage';

# CHESTER wM-Bus

<div className="device-photo" style={{"--dp-w": "305px"}}>

<Image img={require('./images/chester-wm-bus.webp')} width={376} height={376} alt="CHESTER wM-Bus gateway in a white wall-mount enclosure with two external antennas" />

</div>
:::caution

Some of the basics are not provided, as they are common for all CHESTER catalog applications. Please see:

- [**Getting started**](/chester/first-steps) on how to connect device to Cloud.
- [**Common functionality**](common-functionality.md) to know how LED, button and network configuration works.
- [**Platform Connectivity**](/chester/category/platform-connectivity/) on how to work with the interactive console.

:::


## Application overview

**CHESTER wM-Bus** is a **Wireless M-Bus** gateway. It **supports all wM-Bus meters of the T1 and C1 classes, regardless of manufacturer**, and forwards the received telegrams **without decoding them**. By default, the decoding into meaningful units happens in the end IoT application.

The device listens to the wM-Bus meters in specific intervals, aggregates the raw received wM-Bus packets and sends them over the **NB-IoT/LTE-M** network. It sends either only the meters on its address list (**whitelist mode**, up to 128 meters guaranteed) or every meter it hears (**pass-thru mode**, no list to maintain and no limit on the number of meters), see [Operating modes](#operating-modes).

It is used in homes and apartments for measuring the consumption of **heat**, **gas**, **electricity**, **water** and reading **other wM-Bus devices**.

The device has **two antennas** that can be switched during reception to achieve ideal reception for scanning in **both polarizations**.

The device can be configured to do **periodic**, **daily**, **weekly** or **monthly scans**.

The device has a sufficiently low power consumption that it can operate from batteries for 7+ years at a daily readout. A version with an external power supply can also be ordered.

CHESTER wM-Bus only receives raw hexadecimal wM-Bus telegrams and does not interpret the meter data. Each wM-Bus meter has its own representation of the encoded data, and the telegrams may also be encrypted. By default, HARDWARIO Cloud passes the telegrams on as they were received, and decrypting them and decoding the values into meaningful units is up to the customer or integrator. Optionally, the Cloud can do both, see [Cloud decode configuration](#cloud-decode-configuration).

This device supports the newer **LTEv2** stack and the current **HARDWARIO Cloud**.

## Application variants

**CHESTER wM-Bus** can be ordered in one of these variants:

### CHESTER wM-Bus

Battery powered from primary cells: 3.6 V nominal, 26 000 mAh.

The catalog **CHESTER wM-Bus** hardware consists of the following ordering codes:

* `CHESTER-M-CES`: Standard mainboard w/o supercapacitors

* `CHESTER-B1W`: B1 carrier board with wM-Bus radio.

See [**Ordering Codes**](../ordering-codes.md) for more details.

### CHESTER wM-Bus DC

Externally powered from a mains adapter (230 V AC).

The catalog **CHESTER wM-Bus DC** hardware consists of the following ordering codes:

* `CHESTER-M-CS`: Standard mainboard w/ supercapacitors

* `CHESTER-B1W`: B1 carrier board with wM-Bus radio.

See [**Ordering Codes**](../ordering-codes.md) for more details.

## Operating modes

CHESTER wM-Bus works in one of two modes. The mode follows from the address list: with addresses configured the gateway runs in the **whitelist mode**, with an empty list it runs in the **pass-thru mode**. The address list and all scan parameters can be changed locally over Bluetooth or remotely over the Cloud.

| | Whitelist mode | Pass-thru mode |
|---|---|---|
| What is sent | Only the meters on the address list | Every meter the gateway hears |
| Number of meters | Up to 128 guaranteed, 256 with typical frame length | No limit, only what the gateway receives and sends |
| End of the scan | As soon as all listed meters are received, at the latest after `scan-timeout` | Always after the full `scan-timeout` (2× with `scan-ant dual`) |
| Typical use | Billing, a known set of meters, battery operation | Site survey, apartment buildings, meters you do not want to list one by one |

### Whitelist mode

The gateway sends only the telegrams of the meters on the address list. Telegrams of other meters in range (for example the neighbor's) are ignored.

- **Capacity**: up to **128 addresses** are guaranteed. The firmware accepts up to **256 addresses**; above 128 it works as long as the meters send frames of typical length (see [How a scan works](#how-a-scan-works)).
- **Shorter scan**: the scan ends as soon as a telegram from every listed meter has arrived, and the data is sent right away. `scan-timeout` is only the upper limit for the case that a meter is out of range or broken. A shorter scan saves the battery.
- **Filling the list**: add the addresses one by one with `app config address add`, send them in a batch over the Cloud, or let the gateway learn the meters in range with `wm enroll`. See [Address list configuration](#address-list-configuration).

### Pass-thru mode

Without any configured address, the gateway sends **everything it hears**. There is no list to maintain: new or replaced meters show up in the Cloud on their own, and the selection of the meters you need is done in your application.

- **No limit on the number of meters**: there is no address list and no maximum number of meters. The only limit is what the gateway receives during the scan and manages to send over LTE-M/NB-IoT (see [NB-IoT or LTE-M](#nb-iot-or-lte-m)).
- **Scan length**: the gateway cannot know when it has heard everybody, so each scan always runs for the full `scan-timeout`, and with `scan-ant dual` for 2× `scan-timeout`. Set `scan-timeout` a little longer than the transmit interval of the slowest meter.
- **Switching on**: erase the address list (`app config address erase` and `config save` over Bluetooth, or `app config address count 0` over the Cloud). The gateway decides the mode after the restart that follows saving the configuration.

:::tip
The pass-thru mode is also the quickest way to find out which meters are in range at a new site. Run one scan, check the received addresses and RSSI in the Cloud, and switch to the whitelist mode later if you need to.
:::

### How a scan works

These rules apply in both modes:

- **One telegram per meter and scan**: the gateway keeps only the first telegram it receives from each address and ignores the repeats, also when the meter is heard on both antennas. The RSSI in the message belongs to this first telegram.
- **Memory**: the received telegrams are kept in RAM until they are sent, up to approx. 46 kB in one scan (256 telegrams of 180 bytes on average). Long telegrams use up this space faster, which is why the whitelist guarantees 128 addresses.
- **Messages of 20 telegrams**: when the scan ends, the receiver turns off and the gateway sends the telegrams in messages of up to **20 telegrams** each, one message after another. 100 meters make 5 messages. The `cycle` field counts the scans, the `part` field numbers the messages of one scan, starting from 0.
- **Nothing is kept for later**: after sending, the buffer is cleared. Telegrams that arrive while the gateway is sending are not received.

### NB-IoT or LTE-M

The application works over both networks, the choice is a setting of the cellular modem (`lte config mode`, see [Configuration parameters](/chester/platform-connectivity/cellular-networks/configuration-parameters)).

- **LTE-M** has a higher data rate and lower latency. It is the **recommended choice for the pass-thru mode** and for whitelists of more than a few dozen meters, where one scan produces several messages.
- **NB-IoT** has better coverage in basements and deep indoor locations, but sending many messages takes longer and uses more energy. It suits smaller whitelists, where one scan fits in one or two messages.

Where the operator offers both, use `lte-m,nb-iot`: prefer LTE-M, fall back to NB-IoT.

### Recommended configuration

**Whitelist mode**, battery variant, meters sending every 2 minutes, one readout a day:

```
app config scan-mode daily
app config scan-hour 12
app config scan-timeout 130
app config scan-ant dual
app config address count 2
app config address add 111111
app config address add 222222
```

The scan usually ends after the first telegram of each meter, `scan-timeout` with `dual` only limits the worst case to 260 seconds.

**Pass-thru mode**, DC variant, meters sending every 2 minutes, readout every 2 hours:

```
app config scan-mode interval
app config scan-interval 7200
app config scan-timeout 130
app config scan-ant single
app config address count 0
lte config mode "lte-m,nb-iot"
```

Every scan runs the full 130 seconds. With `scan-ant dual` it would run 260 seconds, which helps when the meters are mounted in different orientations. For the battery variant, use the pass-thru mode with `daily`, `weekly` or `monthly` scans and a short `scan-timeout`.

## Default configuration

This is the default configuration (printed using the `app config show` command):

```
app config scan-timeout 130
app config scan-interval 600
app config scan-hour 12
app config scan-weekday 3
app config scan-day 15
app config scan-mode off
app config scan-ant single
app config poll-interval 28800
app config downlink-wdg-interval 172800
```

If you have any wM-Bus addresses configured (whitelist mode), you will also see them in the log together with the count of them. Without addresses the gateway runs in the [pass-thru mode](#pass-thru-mode).

```
app config address count 1
app config address add 81763000
```

## Specific commands

:::info

You can easily explore the whole command tree structure. Start with the `help` command.

:::

:::caution

To apply a new configuration, you need to call `config save`, which applies the new configuration parameters and reboots the device. This applies only if you configure the device over Bluetooth or J-Link.
This is not needed if you apply commands in a batch over the cloud.

:::

### Address list configuration

`wm scan`

Performs a scan and lists all devices in range (shows their addresses and manufacturer).

`wm enroll <timeout> <threshold>`

Registers (enrolls) all devices within range: erases the current address list, listens to all meters, saves every meter it hears as the new address list (up to 256), sends the received data and restarts in the whitelist mode.

- `timeout`: duration of the scan in seconds (5–86400). If omitted, `scan-timeout` is used.  
- `threshold` (RSSI): minimum signal strength of devices to be accepted (-128 to 0 dBm). If omitted, there is no limit.  

Example: `wm enroll 300 -90` listens for 5 minutes and saves only the meters received at -90 dBm or stronger, which leaves out the weak meters of the neighbors.

`app config address`

Lists all saved device addresses. If this listing is done via BLE and contains a large number of devices (dozens), we recommend resetting the device after this listing.

`app config address add 123456`

Adding a sensor that broadcasts all year round with the address 123456.

`app config address remove 123456`

Removing a sensor from the list.

`app config address erase`

Removing all sensors from the list.

`config save`

After completing the configuration, you need to confirm everything.

`send`

Sends values from the collected data to the cloud.  
Useful to verify the data flow and check if sensors are sending data correctly.

:::tip
**No addresses = pass-thru mode.** If no addresses are configured, the gateway sends the data of every meter it hears, see [Pass-thru mode](#pass-thru-mode).
:::

### Cloud decode configuration

`app config cloud-decode false/true`

- `false` (default): HARDWARIO Cloud passes each telegram on as it was received, as a hexadecimal string in the `data` field.  
- `true`: HARDWARIO Cloud decodes each telegram into readable JSON fields.  
  If the telegram is encrypted, the Cloud uses the meter's key from **Variables**, see [HARDWARIO Cloud decryption keys](#hardwario-cloud--decryption-keys).

Decoding in the Cloud depends on the type of the meter. With `true`, an item of the `packets` list looks like one of these:

- **Decoded telegram**: the fields of the meter, for example `id`, `media`, `total_m3` and `status`, together with `rssi`. The fields differ from one meter type to another, and the raw telegram is not part of the message.
- **Encrypted telegram with a missing or wrong key**: the `error` field and the raw telegram in `data`.
- **Meter type the Cloud does not know, or a telegram it decoded only in part**: the `warning` field and the raw telegram in `data`.


### Scan configuration

Scanning indicates the time during which CHESTER captures wM-Bus packets. The scan method is set by the `scan-mode` parameter.

`app config scan-mode <mode>`

- **off**: automatic scan off, ideal for shipping or location tuning with manual scan start
- **interval**: scan in intervals. For debug only, `scan-interval` parameter (ignores set months to scan)
- **daily**: scan once a day, always at the hour set by the `scan-hour` parameter
- **weekly**: scan once a week, always at the hour and day of the week set by the `scan-hour` and `scan-weekday` parameters
- **monthly**: scan once a month, always at the hour and day of the month set by the `scan-hour` and `scan-day` parameters

`app config scan-timeout 480`

After the scan is started, it is scanned for the maximum `scan-timeout` time (adjustable in the range of 1–86400 seconds), or until packets arrive from all devices from the address list. In the [pass-thru mode](#pass-thru-mode) there is no list, so the scan always runs for the full `scan-timeout`.

This is a safety timer which, in the worst case, prevents the scanning from remaining on indefinitely in case of non-acceptance/failure of the sensor. The timeout is doubled if both antennas are activated by the `scan-ant` parameter.

`app config scan-interval 600`

Fixed scan in intervals if `scan-mode` is set to **interval**, in seconds (30–604800).

`app config scan-hour 12`

It determines the hour at which the scan should start. CHESTER device clocks operate in UTC. The device does not distinguish between time zones or daylight savings time. The correct hour must be considered with some margin if wM-Bus sensors automatically change their clocks to summer/winter time.

`app config scan-weekday 2`

Specifies the day of the week to scan for a weekly scan. 0 = Sunday, 1 = Monday, ...

`app config scan-day 2`

Specifies the day of the month for the monthly scan (1–31). Use 1–28 if the scan must run every month: on a day the month does not have, no scan takes place.

`app config scan-ant <mode>`

**single**: scan uses only one cycle with one antenna, if it receives data from all devices, it sends data immediately, if not, it sends data after the `scan-timeout` timeout

**dual**: the scan takes place twice, each time with a different antenna. If all devices are not scanned in the first cycle with antenna 1, a second scan with the second antenna is started. Each scan takes a maximum of scan-timeout seconds. The maximum time when the wM-Bus receiver is active is equal to 2x `scan-timeout`.

`config save`

After completing the configuration, you need to confirm everything.

## Example configurations

When configuring over BLE, you need to apply the configuration changes with the `config save` command; otherwise the configuration is not applied.

When configuring over [Cloud config downlink commands](/cloud/downlink/config), don't add the `config save` command; it is applied automatically.

### Interval and wM-Bus packets every 2 minutes

wM-Bus devices send a packet every 2 minutes.
We want to use only one antenna.
We want to send data to the cloud every 2 hours.
All devices are year-round, transmitting (the same) in summer and winter.

```
app config scan-mode interval
app config scan-interval 7200   (measurement every 2 hours = 7200 seconds)
app config scan-timeout 130     (sensors send every 2 minutes = 120 seconds + reserve)
app config scan-ant single      (only one antenna, we scan for 130 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Interval and wM-Bus packets every 2 minutes, two antennas

wM-Bus devices send a packet every 2 minutes.
We want to use both antennas for better reception, each oriented differently to change polarity.
We want to send data to the cloud every 2 hours.
All devices are year-round, transmitting (the same) in summer and winter.

```
app config scan-mode interval
app config scan-interval 7200   (scanning every 2 hours = 7200 seconds)
app config scan-timeout 130     (sensors send every 2 minutes = 120 seconds + reserve)
app config scan-ant dual        (both antennas, we scan up to 130 seconds with one antenna and another up to 130 seconds with the second antenna, effectively scanning up to 260 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Interval and wM-Bus packets sending every hour

wM-Bus devices send a packet every 1 hour.
We want to use only one antenna.
We want to send data to the cloud every hour.
All devices are year-round, transmitting (the same) in summer and winter.

**This configuration is not for battery variant, because it scans constantly**

```
app config scan-mode interval
app config scan-interval 3620   (scanning every hour = 3600 seconds + 20 seconds reserve for sending)
app config scan-timeout 3600    (scanning up to 3600 seconds)
app config scan-ant single      (one antenna, we scan up to 3580 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

### Daily scanning

wM-Bus devices send a packet every 1 hour.
We want to use only one antenna.
We want to send data to the cloud once a day.
All devices are year-round, transmitting (the same) in summer and winter.

**This configuration is not optimal for battery variant**

```
app config scan-mode daily      (daily scanning)
app config scan-hour 12         (always at 12 o'clock UTC (for CET, conversion is needed))
app config scan-timeout 3600    (scanning up to 3600 seconds)
app config scan-ant single      (one antenna, we scan up to 3600 seconds)
app config address count 2
app config address add 111111
app config address add 222222
```

## Firmware

The latest firmware is available in Catalog Applications [Firmware chapter](index.md#application-firmware).

## Example JSON message

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="lte" label="LTE">
    
In this example **JSON** you can see raw data from two wM-Bus sensors (`cloud-decode` is `false`)

Each JSON cloud message contains up to 20 wM-Bus packets. If more than 20 meters are received in one scan, the raw wM-Bus packets are split into multiple JSON messages with the same `cycle` and an increasing `part`. The `devices` field is the number of addresses on the list, in the pass-thru mode the number of different meters heard in this scan; `received` is the number of packets received in this scan.

<details>
<summary><b>Show JSON Example</b></summary>

```json
{
    "accelerometer": {
        "accel_x": 0.22,
        "accel_y": 0.07,
        "accel_z": 9.42,
        "orientation": 2
    },
    "battery": {
        "current_load": null,
        "voltage_load": null,
        "voltage_rest": null
    },
    "frame": {
        "protocol": 3,
        "sequence": 0,
        "timestamp": 1698660040
    },
    "network": {
        "parameter": {
            "band": 1184866148,
            "cid": 248833,
            "earfcn": -2121962691,
            "ecl": 536882852,
            "eest": 0,
            "plmn": 536882852,
            "rsrp": 384479,
            "rsrq": 508,
            "snr": 0
        }
    },
    "state": {
        "uptime": 47
    },
    "thermometer": {
        "temperature": 22.31
    },
    "wmbus": {
        "cycle": 1,
        "devices": 2,
        "packets": [
            {
                "data": "32446850003076816980a0919f2b06007007000061087c08000000000000000000000000010101020100000000000000000000",
                "rssi": -65
            },
            {
                "data": "32446850003076816980a0919f2b06007007000061087c08000000000000000000000000010101020100000000000000000000",
                "rssi": -72
            }
        ],
        "part": 0,
        "received": 2,
        "scan_time": 17
    }
}
```

</details>

  </TabItem>
  <TabItem value="lora" label="LoRaWAN">

<details>
<summary><b>Show JSON Example</b></summary>

```json
{
  "system": {
    "uptime": 15000,
    "voltage_rest": 3.6
  },
  "wmbus": {
    "status": 0,
    "packet_count": 125,
    "message": "0412345678..." 
  }
}
```

</details>

  </TabItem>
</Tabs>



## HARDWARIO Cloud – decryption keys

Many wM-Bus meters send **encrypted telegrams**. Each meter has its own **decryption key**, which you get from the supplier of the meter.  

By default, the Cloud passes the telegrams on encrypted and your application decrypts them. If you want the Cloud to decrypt and decode them, set [`cloud-decode`](#cloud-decode-configuration) to `true` on the device and store the keys of the meters in the Cloud.  

In this section, we will show **how to add individual decryption keys** into the Cloud using the **Variables** section.  

:::tip
If you are not sure how to **get started with the Cloud**, follow this tutorial: [**HARDWARIO Cloud**](/cloud/)
:::

### Step-by-step instructions

1. In the left sidebar, select **Variables**.  
2. Click the **+ NEW VARIABLE** button in the top-right corner.  
3. Fill in the following information:  
   - **Device** → select your device  
   - **Name of Variable** → enter the wM-Bus address of the meter, all 8 digits including the leading zeros  
   - **Value of Variable** → enter the decryption key of the meter  
   - **Environment** → select `wmbus`  
   - **Comment** → optional, you may add a comment if needed  
4. From the next message on, the data should appear **decrypted** in the Cloud.  

:::info
There is also the option to take the incoming data from the Cloud and **manually decrypt** it using the **online tool**: [https://wmbusmeters.org/](https://wmbusmeters.org/).  
:::

## Supported wM-Bus sensors

**CHESTER wM-Bus receives packets from any wM-Bus meter transmitting in the T1 or C1 mode, regardless of manufacturer.** There is no compatibility list to check your meters against.

The device forwards the received wM-Bus telegrams to the Cloud without decoding them, and by default the **decoding into meaningful units happens in the end IoT application**. Optionally, the Cloud can decrypt and decode the telegrams of the meter types it knows, see [Cloud decode configuration](#cloud-decode-configuration).

The meters listed below are the ones we have tested in-house and documented, including **water meters**, **heat meters** and **heat cost allocators** from **BMeters** and **Zenner**. They are a starting point, not a limitation.

➡️ [Tested wM-Bus Sensors](/chester/supported-devices/wm-bus_sensors)

---

## Changelog

### v3.5.1 – 2025-12-08

- **Added**: Enroll (teach) mode for wireless meter pairing
- **Added**: Scan-all mode with cloud-side decode configuration support
- **Added**: Shell send command for manual packet injection
- **Added**: Manufacturer field in decoded data

### v3.5.0 – 2025-12-03

- **Fixed**: Receiving of long wM-Bus packets (previously truncated or dropped)
- **Added**: Battery-powered variant support (6× D-cell) alongside the existing DC-powered variant
- **Changed**: HARDWARIO Cloud protocol adopted (CBOR encoding, new API endpoints); Cloud Legacy firmware was not available for this application

:::info

For a complete overview of all platform changes, see the [**CHESTER Changelog**](/chester/changelog).

:::
