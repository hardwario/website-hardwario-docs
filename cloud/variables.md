---
slug: variables
title: Variables
description: "In the Variables section, you can upload decryption keys used to decode data when encryption is applied."
title_meta: "Variables (HARDWARIO Cloud)"
---
import Image from '@theme/IdealImage';

In the Variables section, you can upload **decryption keys** used to decode data when encryption is applied. Some transmitted data may be encrypted to ensure secure or efficient communication, in which case decryption keys are required to make the data readable. This section explains how to add individual decryption keys to the Cloud through the Variables section.

---

## Setting up decryption keys

### Step-by-step instructions

1. In the left sidebar, select **Variables**.  
2. Click the **+ NEW VARIABLE** button in the top-right corner.  

![Cloud Variables](images/cloud-variables-0.webp)

3. Fill in the following information:  
   - **Device** → select your device  
   - **Name of Variable** → enter the wM-Bus address of the meter, all 8 digits including the leading zeros  
   - **Value of Variable** → enter the decryption key of the meter  
   - **Environment** → select `wmbus`  
   - **Comment** → optional, you may add a comment if needed  

:::info
If a device is specified, the decryption key applies **only to that specific device**.  
If no device is selected, the key will apply **to the entire space**.
:::

![Variables - informations](images/cloud-variables-1.webp)

4. From the next message on, the data should appear **decrypted** in the Cloud. CHESTER wM-Bus also needs [`cloud-decode`](/chester/catalog-applications/chester-wm-bus#cloud-decode-configuration) set to `true`; by default, the Cloud passes the telegrams on as they were received.  