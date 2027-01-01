---
slug: homekit-and-siri
title: HomeKit and Siri
---
import Image from '@theme/IdealImage';

With HomeKit integration, you will be able to control your IoT projects from your **iOS** or **macOS** device. After you have your device in your Home app,
you can control it using Siri.

:::info

At the end of the article, you will ask Siri for the temperature in your bedroom and it will answer with the temperature from your HARDWARIO temperature sensor.

:::

## Installation

If you want to use the following integration on [**HARDWARIO Hub**](../server-raspberry-pi/installation-os.md) or on a Debian or Ubuntu system, you have to install a few dependencies.
Connect to the command line of **HARDWARIO Hub** as the article [**Raspberry Pi Login**](../server-raspberry-pi/login-guide.md) describes.

After you log in, copy, paste and run the following commands.

```bash showLineNumbers
sudo apt-get update
sudo apt-get install libavahi-compat-libdnssd-dev
```

Open **HARDWARIO Hub** in your browser (Linux and macOS can use `hub.local`, on Windows you have to use the IP address of HARDWARIO Hub).
In the menu, select **Functions** and in the top right corner click on the **hamburger menu**. Click on **manage palette** and select the **Install** tab, where you search for:

```
node-red-contrib-homekit-bridged
```

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/node-red-pallete.webp')} alt="Node-RED palette manager with node-red-contrib-homekit-bridged highlighted for install" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>
<br />

:::info

When a message with the title **Installing 'node-red-contrib-homekit-bridged'** pops up, click **Install**. After the installation, you should see the **module** in the **advanced group**.

:::

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/node-red-advanced-tab.png')} alt="Node-RED palette with the homekit node in the advanced section" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

## Connect hardware

#### Flash firmware

- Open [**HARDWARIO Playground**](../desktop-programming/about-playground.md) on your computer.
- Connect [**Core Module**](../hardware-modules/about-core-module.md) to the computer via a micro USB cable.
- Click on the [**Firmware**](../desktop-programming/firmware-flashing.md) tab in the side menu.
- Select `hardwario/twr-radio-push-button` and click **Flash**.

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/playgroud-flash-firmware.webp')} alt="Playground Firmware tab with hardwario/bcf-radio-push-button selected and the Flash firmware button" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Pair the device

Open the **HARDWARIO Hub** page in the browser, same as in the chapter **Installation**, select the **Devices** tab in the side menu and click the **Start pairing** button.

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/playgroud-pair-hardware.png')} alt="Playground Devices tab connected to the Radio Dongle, with the Start pairing button ready" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Assemble the device

Now unplug the **Core Module** from the computer and connect it to the [**Battery Module**](../hardware-modules/about-battery-module.md).

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-and-siri-core-standart-battery.jpg')} alt="Core Module seated on the Battery Module, ready to report temperature" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Test

You should see the device now (it should be paired). You can look at the **Messages** tab and see that the temperature messages are incoming now.

## Connect it all together

#### Open the **Functions** tab in the side menu, open the **hamburger menu**, select **Import > Clipboard** and paste the following code {#open-the-functions-tab-in-the-side-menu-open-the-hamburger-menu-select-import--clipboard-and-paste-the-following-code}

```json
    [{"id":"c10a49.8c0905b8","type":"mqtt in","z":"2c41a2bd.aa36ae","name":"Temperature from Core Module","topic":"node/push-button:0/thermometer/0:1/temperature","qos":"2","broker":"29fba84a.b2af58","x":230,"y":180,"wires":[["d7033322.3f2d5"]]},{"id":"d7033322.3f2d5","type":"template","z":"2c41a2bd.aa36ae","name":"Convert payload to HomeKit JSON format","field":"payload","fieldType":"msg","format":"handlebars","syntax":"mustache","template":"{\n\"CurrentTemperature\": \"{{payload}}\"\n}","output":"str","x":600,"y":180,"wires":[[]]},{"id":"29fba84a.b2af58","type":"mqtt-broker","z":"","broker":"127.0.0.1","port":"1883","clientid":"","usetls":false,"compatmode":true,"keepalive":"60","cleansession":true,"birthTopic":"","birthQos":"0","birthPayload":"","willTopic":"","willQos":"0","willPayload":""}]
```

:::info

The imported flow should look like this:

:::

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/playground-flow-basic.png')} alt="Imported flow: Temperature from Core Module wired to Convert payload to HomeKit JSON format" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Place the **Homekit node** from the **advanced group** and connect it to the template node in the flow

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-connected.png')} alt="The flow with the Service homekit node connected after the template node" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Double-click the **HomeKit node** in the flow to open the settings window {#double-click-on-the-homekit-node-in-flow-the-settings-window-should-popup}

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-settings.png')} alt="Edit homekit node dialog opened in Node-RED with Service, Bridge, and revision fields" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Set up the bridge {#setup-the-bridge}

:::info

This will be the bridge between our **hardware sensors** and your **iPhones**, **iPads**, **Macs**, etc.

:::

Click on the **little pencil icon** next to the bridge part of the settings, fill it in as follows and click **Add**.

<div class="container">
  <div class="row">
    <div class="col col--5">
      <div><Image img={require('./images/home-kit-bridge-settings.png')} alt="homekit-bridge config: Pin Code 111-11-111, Manufacturer HARDWARIO, Model and Name HARDWARIO Bridge" /></div>
    </div>
    <div class="col col--5">
    </div>
  </div>
</div>

#### Fill in the rest of the settings according to the screenshot below, click **Done** and then **Deploy** {#fill-in-the-rest-of-the-settings-according-to-the-screenshot-below-click-done-and-then-deploy}

<div class="container">
  <div class="row">
    <div class="col col--5">
      <div><Image img={require('./images/home-kit-settings.png')} alt="homekit node properties: Service TemperatureSensor, Bridge HARDWARIO Bridge, Name Temperature Sensor" /></div>
    </div>
    <div class="col col--5">
    </div>
  </div>
</div>

#### Pairing

As you can see on your screen and in the screenshot below, the device is waiting for pairing with the code `111-11-111`.
Open the **Home app** on your iPhone or iPad and click **Add Accessory > Don't Have a Code or Can't Scan > HARDWARIO Bridge**.
Select **Add anyway** on the next screen. On the screen where you have to enter the code, enter the number `1` in all the boxes.

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-and-siri-iphones-screens-1.jpg')} alt="iPhone Home app: Add Accessory, the HomeKit setup-code scanner, and the nearby bridge accessory" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

#### Setup

Now just set where your bridge and temperature sensor are.

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-and-siri-iphones-screens-2.jpg')} alt="Home app setup assigning the bridge and temperature sensor to rooms; the sensor then shows in Home" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

## Siri

:::info

If you have a device in the **Home app**, you can control it or get information from it via Siri.

:::

So if you want to get the temperature from **Core Module** which we just set up, ask Siri, for example: "**What's the temperature in the bedroom?**".

<div class="container">
  <div class="row">
    <div class="col col--9">
      <div><Image img={require('./images/homekit-and-siri-iphones-screens-siri.webp')} alt="Siri answering the bedroom temperature question with 26 degrees Celsius" /></div>
    </div>
    <div class="col col--1">
    </div>
  </div>
</div>

## Conclusion

With the **HomeKit** plugin, you can simulate real **HomeKit devices**.
This plugin can also control things. So you can use it to control the [**Relay Module**](../hardware-modules/about-relay-module.md), etc.

:::caution

This plugin has a little issue. Every time you **deploy** the flow, you have to **restart Node-RED**, or the HomeKit plugin won't work.

:::

You can do it with the following command (run it on **HARDWARIO Hub** if the plugin is installed there):

```bash
pm2 restart node-red
```
