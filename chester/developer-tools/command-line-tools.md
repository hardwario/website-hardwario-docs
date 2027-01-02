---
slug: command-line-tools
title: Command line tools
description: "Install the HARDWARIO CLI with pip to flash CHESTER application and LTE modem firmware, open the console, and read or write the PIB."
title_meta: "Command Line Tools (CHESTER)"
---
import Image from '@theme/IdealImage';

# HARDWARIO Command Line Tools

:::caution

You do not need to install this separately if you use **Firmware SDK**. This tool is installed automatically when you follow **[Firmware SDK](/chester/category/firmware-sdk/) > Installation on ...** articles.

:::

HARDWARIO command line tool allows you to:

- **Flash APP/BLE** application firmware (nRF52)
- Show interactive terminal for **configuration** and **debugging**
- Access **Product Information Block** (PIB) in UICR flash memory that contains **HARDWARIO Serial Number** (HSN) and other parameters
- Update modem firmware (nRF9160)

## Install Python

**HARDWARIO CLI** is a **Python** tool and needs version 3.10 or newer. Please install Python by following the steps below based on your operating system.

- **Ubuntu**: Python 3 should already be installed on your OS (Ubuntu 22.04 or newer). Add the package for virtual environments: `sudo apt install python3-venv`.

- **macOS**: Follow the [Install Package Manager](firmware-sdk/../../firmware-sdk/installation-on-macos.md#install-package-manager) chapter to install Homebrew. Then run `brew install python3`.

- **Windows**: Follow the [Install Python](firmware-sdk/../../firmware-sdk/installation-on-windows.md#install-python) chapter.

## Install HARDWARIO CLI

:::caution

Install HARDWARIO CLI in a Python virtual environment, as explained in [**SEGGER J-Link**](segger-j-link.md). This helps to prevent conflicts with the dependencies of another package.

Ubuntu 24.04 and Homebrew on macOS do not allow `pip install` outside of a virtual environment; it ends with the error `externally-managed-environment`.

:::

Activate the virtual environment and install HARDWARIO CLI by typing the following command in your terminal:

```
pip install hardwario
```

After installation, try to run the following:

```
hardwario --version
```

you should get a similar response:

```
hardwario, version 1.7.2
```

## APP/BLE application firmware

Connect J-Link to the [APP SWD Port](segger-j-link.md#segger-j-link-to-app-port-connection).

In this chapter, we use the `hardwario chester app` commands. If you type the previous command, the tool will show you all the possible commands so you can explore the options.

### Interactive console

Use the command `hardwario chester app console` to open the interactive terminal.

### Image flashing

Use the command `hardwario chester app flash <parameter>` to flash the firmware.

The `<parameter>` can be:

- A **HEX** file.
- A unique ID that was sent to you by email or from our [Catalog Application firmwares](../catalog-applications/index.md#application-firmware). It has this format `34677881d57f4b0eb85507f176627bee`.

### Processor reset

Use the command `hardwario chester app reset` to reset the firmware.

### Product information block

PIB is a separate UICR flash block in NRF52 memory that contains factory-programmed device information.

Use `hardwario chester app pib read` to read the PIB data.

```
Vendor name: HARDWARIO
Product name: CHESTER-M
Hardware variant: CDGLS
Hardware revision: R3.2
Serial number: 0000000000
Claim token: 98ae432aa12ea82458ed04b4816bf225
BLE passkey: 275889
```

You can also use the `write` command in case you delete the PIB by mistake. The tool will ask you for every parameter. You can find the original parameters in the last **JSON** message in the **HARDWARIO Cloud**.

## LTE modem firmware

Connect J-Link to the [LTE SWD Port](segger-j-link.md#segger-j-link-to-lte-port-connection).

### Image flashing

Use the command `hardwario chester lte flash firmware.zip` to flash the modem firmware.

### Flash erasing

Use the command `hardwario chester lte erase` to erase the modem firmware.

### Processor reset

Use the command `hardwario chester lte reset` to reset the modem.

### Modem trace

Use the command `hardwario chester lte trace --file trace.bin` to record the trace of the modem, see [**Diagnostics**](../platform-connectivity/cellular-networks/diagnostics.md#modem-trace).

## LoRaWAN modem firmware

The HARDWARIO CLI has no commands for the LoRaWAN modem. To flash its firmware, follow [**LoRaWAN modem over J-Link**](../firmware-flashing/lorawan-modem-over-j-link.md).

## Command aliases

If you develop and iterate quite frequently, you might find these command aliases useful. Add them to your terminal init script.

```
alias wb='west build'
alias wu='west update'
alias wf='west flash'
alias wr='rm -rf build/'
alias wc='hardwario chester app console'
alias wfc='west flash && hardwario chester app console'
```
