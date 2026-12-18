---
slug: first-steps
title: Quick Start Guide
description: "Quick start guide for CHESTER: unpack the device, insert the SIM and battery, connect with HARDWARIO Manager and send the first data to the cloud."
title_meta: "Quick Start Guide (CHESTER)"
---
import Image from '@theme/IdealImage';

# CHESTER Quick Start Guide

Thank you for choosing the CHESTER device.

Follow these steps to set it up and start viewing your live data in the HARDWARIO Cloud.

The printed [**CHESTER manual**](https://www.hardwario.com/resources/manuals/#chester) that ships in the box (safety, first start, radio, battery and disposal information) is also available as a PDF in English and Czech.


---

## Step 1: Create a HARDWARIO Cloud account

1. Go to [**https://hardwario.cloud**](https://hardwario.cloud)  
2. Click **SIGN UP**  
3. Create an account using:  
   - **Google** or **Microsoft** account
   - **Email and password** (don’t forget to verify your email)  
4. Once verified, **log in**.

:::info
For improved security, we recommend authenticating via **Google** or **Microsoft**, as these identity providers use verified credentials and **advanced account protection** mechanisms.
:::

---

## Step 2: Create your space

1. In the top-right corner, click **SPACES → NEW SPACE**  
2. Name your space (for example: `my-home`, `office-sensors`, `warehouse`)  
3. This is where your **CHESTER devices** will live.

:::caution
Please follow our [**Naming Conventions**](/cloud/#naming-conventions) when creating your space.
:::

---

## Step 3: Add a device

1. Select your **Space**  
2. Go to **DEVICES → +NEW DEVICE**  
3. Enter the information about your **CHESTER**: you can choose one of the following options:

   **Option 1: Scan the QR Code**  
   Use the **`⛶ SCAN DEVICE`** feature in the HARDWARIO Cloud to **scan the QR code** on your CHESTER, and all the **information** will be **filled in automatically**!  

   **Option 2: Manually**  
   You can add a device manually by filling in the following fields:  
   - **Name**  
   - **HARDWARIO Serial Number (HSN)**  
   - **Claim Token**

:::info
The **Claim Token** is unique for each device. You can obtain it by **scanning the QR code** on the device with any QR code reader, or by using the **`info show`** command when the device is connected via **J-Link**.
:::


4. Save it: your CHESTER is now **registered in the Cloud**!

:::tip
**Need more details?**  
You can find more in-depth information about the **HARDWARIO Cloud** here:  
👉 [https://docs.hardwario.com/cloud/](/cloud/)

Or check out our **video tutorial** on how to add your CHESTER device to the Cloud:  
👉 [https://docs.hardwario.com/chester/videos-chester/chester-cloud](/chester/videos-chester/chester-cloud)
:::



---

## Step 4: Power up your CHESTER

:::caution
> **Important:** Add the device to the Cloud **before powering it up.**  
> Otherwise, it might take longer (up to several hours) to connect.
:::

- Insert the batteries or connect an external power source  
- Wait a few minutes while your device connects to the HARDWARIO Cloud. The device will **blink the green LED** once it’s successfully connected  
  *(See LED behavior explained below in [Step 5: Check the Status LED](#step-5-check-the-status-led))*  
- If you are using an older **CHESTER-M** model with supercapacitors, wait about **30 seconds** after inserting the batteries, because the capacitors need to charge before the LED starts blinking.  
- If it doesn’t connect, try one of these quick actions:

   🔹 **Press the button four times** → reboots the device  
   🔹 **Remove and reinsert the batteries**  
   🔹 For **CHESTER-M** (with blue supercapacitors):  
     - Hold the button or press it **five times** until the **white LED** turns on. This discharges the capacitors (takes ≈ 30 s)

---

### Network mode & connectivity troubleshooting

If your device still has trouble connecting to the network (especially when using your own SIM card or roaming):

* **Check Network Mode:** You might need to force a specific mode like **NB-IoT** or **LTE-M** based on your region. See the [**SIM Card Setup guide**](/chester/platform-connectivity/cellular-networks/sim-card-setup) for details.
* **Verify APN/PLMN:** If you are outside the Czech Republic or using a non-Vodafone SIM, follow the [**SIM Card Setup guide**](/chester/platform-connectivity/cellular-networks/sim-card-setup) to configure your PLMN and APN correctly, or see the [**Configuration Parameters**](/chester/platform-connectivity/cellular-networks/configuration-parameters) reference.
* **Public IP for HARDWARIO Cloud:** When using your own SIM, you must also set the [**correct IP and Port parameters**](/chester/firmware-sdk/how-to-lte-v2#ip-and-port) for HARDWARIO Cloud compatibility.

---


## Step 5: Check the status LED

- **Blinking green every 5 seconds** → Connected to HARDWARIO Cloud ✅  
- **No blinking /** [**other colors**](/chester/catalog-applications/common-functionality/#led-behaviour) → Still connecting or an error occurred. Check SIM, network coverage, or power  

:::info
For details about all LED color states and meanings, see the [**LED Behaviour documentation**](/chester/catalog-applications/common-functionality/#led-behaviour).
:::

## Step 6: See your data in the Cloud

1. In [**HARDWARIO Cloud**](https://hardwario.cloud), open **DEVICES**  
2. Click the **chat icon** next to your device  
3. You’ll see **messages and live data** sent from CHESTER 🎉  

---

## Step 7: Configure your device

Once connected, you can:

- Use [**HARDWARIO Manager**](/chester/platform-connectivity/hardwario-manager) (mobile app via BLE), shown step by step in the five-minute [**video tutorial**](/apps/videos-apps/hardwario-manager-chester)
- Use [**HARDWARIO Monitor**](/chester/platform-connectivity/hardwario-monitor) (J-Link or BLE from your PC)
- Use [**HARDWARIO Terminal**](/chester/platform-connectivity/hardwario-terminal) (Google Chrome browser via WebSerial/WebBluetooth)
- Access a [**Remote shell**](/cloud/downlink/shell) and even perform [**firmware updates over the air**](/cloud/firmware)

---

## Step 8: Check and update CHESTER firmware

It’s always a good idea to make sure your CHESTER is running the **latest firmware version**.

### Check firmware version
You can check it in three ways:

1. **Using** [**HARDWARIO Manager (mobile app)**](/chester/platform-connectivity/hardwario-manager)
   - Open the app and connect to your CHESTER via Bluetooth
   - The firmware version will be displayed automatically

2. **Using** [**HARDWARIO Monitor (desktop app)**](/chester/platform-connectivity/hardwario-monitor)
   - Connect CHESTER via J-Link or BLE
   - Run the command:
     ```bash
     info show
     ```
   - You'll see firmware and application details in the console

3. **Using** [**HARDWARIO Terminal (Google Chrome)**](/chester/platform-connectivity/hardwario-terminal)
   - Open Chrome and go to [**terminal.hardwario.com**](https://terminal.hardwario.com)
   - Connect CHESTER via J-Link (WebSerial) or BLE (WebBluetooth)
   - Run the command:
     ```bash
     info show
     ```
   - You'll see firmware and application details in the terminal

### Download the latest firmware
You can always find the newest firmware builds here:  
👉 [**Available Application Firmware Builds**](/chester/catalog-applications/catalog-applications#application-firmware)

:::info
 The firmware table is organized by CHESTER type, so make sure to select the correct one for your device.
:::

### Update firmware
If a newer version is available, you can update it using one of these methods:

1. **Update via HARDWARIO Manager (mobile app)**

   - Follow this step-by-step guide: 👉 [**Firmware update using HARDWARIO Manager**](/chester/platform-connectivity/hardwario-manager#firmware-update)

2. **Update Firmware from the Cloud (FOTA)**
   - You can also update your CHESTER **remotely** via the cloud.
   - For full technical details, see this guide: 👉 [**Firmware documentation**](/cloud/firmware/)

3. **Manual Update via J-Link**
   - If you prefer flashing manually, see this guide: 👉 [**Application update over J-Link**](/chester/firmware-flashing/application-over-j-link)

---

✅ **Done.**  
Your CHESTER is now connected, configured, and up to date, ready to collect and send data to the cloud.

---

## Step 9: Explore applications and integrations

CHESTER can do more than send data.  
You can extend its functionality using [**HARDWARIO Applications**](/apps/), ready-made modules and tools that help you:

- 📊 **Visualize your data** using dashboards and charts  
- 🌐 **Integrate CHESTER** into existing **LoRaWAN networks** or other IoT systems  
- ⚙️ **Build automations and analytics** for your specific use case  

All applications are easy to deploy and can transform your CHESTER into a complete IoT solution.

:::info
👉 Learn more and explore available applications here:  
[**https://docs.hardwario.com/apps/**](/apps/)
:::