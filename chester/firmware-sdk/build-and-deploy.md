---
slug: build-and-deploy
title: Build and deploy
description: "Build CHESTER firmware with west build, give it a name and a version, and upload it to HARDWARIO Cloud with the HARDWARIO CLI to share by QR code."
---
import Image from '@theme/IdealImage';

# Build and deploy

This article will explain how to build, deploy and upload an application firmware to the **HARDWARIO Cloud**.

## Build

1. Go to the application folder. It could be:
    - Your `application/` folder of your project.
    - Catalog application from `chester/applications/` folder.
    - Code samples in the `chester/samples/` folder.

2. Build the application with `west build` command.

   :::tip

   Make sure that the `build.board` is configured with `west config build.board chester`, please see the previous **Installation chapter**

   :::

## Deploy

For the final firmware build, you would like to build a firmware with the name and version in it. Both are visible in the **HARDWARIO Manager** application and in the device's shell when you type the `info show` command. The device also sends them to **HARDWARIO Cloud**.

1. Clean previous build with `rm -rf build/`.

2. Set the name and the version. The way depends on where the application comes from, see the next two sections.

3. Build the application with `west build`.

:::tip

HARDWARIO uses [Semantic Versioning](https://semver.org/). Please note that also the letter **v** has to be in the firmware version, for example, `v1.2.0`.

:::

Now you can distribute the binary or ZIP file for **DFU update**. Or you can upload it to the **HARDWARIO Cloud**, see [**Firmware upload**](#firmware-upload).

### Your own project {#name-and-version-own-project}

Add environment variables `FW_NAME` and `FW_VERSION` to the build command:

- Linux and macOS: `FW_NAME="CHESTER Input Z" FW_VERSION="v1.5.0" west build`.
- Windows: `cmd /C "set FW_NAME=CHESTER Input Z && set FW_VERSION=v1.5.0 && west build"`.

You can also hardcode the firmware name and version in your project. Add the two `set` lines to the `CMakeLists.txt` file of the application, before the `find_package` command:

```
set(ENV{FW_NAME} "CHESTER Input Z")
set(ENV{FW_VERSION} "v1.5.0")

find_package(Zephyr REQUIRED HINTS $ENV{ZEPHYR_BASE})
project(input)
```

:::note

The build prints the warning `Deprecated FW_VERSION is used`. The version is still set correctly. The newer way is to take the version from a Git tag as the catalog applications do: they include `scripts/version.cmake` from the SDK before the `find_package` command.

:::

### Catalog application {#name-and-version-catalog-application}

The catalog applications in `chester/applications/` set the name and the version themselves, so the variable `FW_NAME` on the command line has no effect there.

- **Name:** it is the `name` of the variant in `project.yaml`. Change it there and run `west chester-update` with the new name, for example, `west chester-update --variant "CHESTER Input Z"`. The command writes it to `CMakeLists.txt`.
- **Version:** it comes from the last annotated Git tag. Commit your changes and create the tag before the build, for example, `git tag -a v1.5.0 -m "v1.5.0"`. When there are newer commits after the tag, the version also carries their number and the commit hash.

## Firmware upload

You can also use **HARDWARIO CLI** upload function, so the firmware is uploaded to your **HARDWARIO Cloud** account, and you can share firmware with your customers with a **QR Code**, **URL**, or by **e-mail**.

:::tip

You must have your **HARDWARIO Cloud** secret token in the environment variable `HARDWARIO_CLOUD_TOKEN`, or you must supply your secret token in the `--token` parameter. This parameter needs to be placed exactly between the `fw` and `upload` parameters.

You find the needed token in [HARDWARIO Cloud Legacy in your profile](https://legacy.hardwario.cloud/#/profile) as the `API token`.

:::

When your firmware is built, just call from the same project folder:

`hardwario chester app fw upload --name="hio-chester-input-z" --version="v1.5.0"`

Then you receive an email containing **links to the firmware** and **QR Code**, which can be scanned in **HARDWARIO Manager** phone application for firmware upgrade.
