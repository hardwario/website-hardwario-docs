---
slug: diagnostics
title: Diagnostics and troubleshooting
description: "Troubleshoot a CHESTER that does not register on a cellular network: check lte state, then scan visible operators with AT%COPS over J-Link RTT."
---
import Image from '@theme/IdealImage';

# Diagnostics and troubleshooting

If a device does not reach a registered state, work through this order:

1. Confirm the radio mode is set to `lte`, see [**SIM Card Setup**](sim-card-setup.md).
2. Check the current settings and registration state with `lte config show` and `lte state`. Since firmware v4.1.0, `lte history` shows the last changes of the registration and the reason why the network refused the device.
3. Scan for the networks actually visible at the site, as described below.
4. Compare the result against the [**Network Requirements**](network-requirements.md) checklist and, for Vodafone SIM cards, against the [**Vodafone SIM EU28+2**](vodafone-coverage.md) table.

The network scan is the only method that tells you what is genuinely available at a given location, which makes it the right tool when a documented configuration does not work.

---

## List available networks

:::tip

If you build your own firmware with SDK v4.1.0 or newer, add `CONFIG_CTR_LTE_V2_SCAN=y` to it. The command `lte scan now` then does the scan for you, without the test mode. The catalog applications are built without it.

:::

You can use CHESTER to scan for networks it can see. This is mainly for troubleshooting purposes.
You have to use a J-Link RTT connection with [HARDWARIO CLI](../../developer-tools/command-line-tools.md); this doesn't work with a BLE connection.

Open HARDWARIO CLI console by typing `hardwario chester app console`

```
lte config test true
config save

lte test uart enable
lte test wakeup
lte test cmd at\%xsystemmode=1,1,0,0
lte test cmd at+cfun=1
lte test cmd at\%cops=?

<wait for %COPS response>

lte config test false
config save
```

:::warning

Don't forget to disable modem test mode after you get the `%COPS` response so CHESTER can work properly again.

```
lte config test false
config save
```

:::

Response will be in application log during several minutes (e.g. approx. 3 minutes with usual bandlock for Bands 2, 4, 5, 8, 12, 20, 28) in the form like:

`%COPS: (2,"","","26201",7),(1,"","","26202",7)`

**Output explanation:**

`%COPS: [(<stat>,long alphanumeric <oper>,short alphanumeric <oper>,numeric <oper>[,<AcT>])]`

`<stat>`
- 0: Unknown
- 1: Available
- 2: Current
- 3: Forbidden

`<oper>`
- PLMNID of operator

`<AcT>`
- 7: LTE-M
- 9: NB-IoT

## Modem trace

For network issues, HARDWARIO support may ask you for a trace of the LTE modem:

1. In the console, turn the trace on: `lte config modemtrace true` and `config save`.
2. Connect the J-Link to the [**LTE port**](../../developer-tools/segger-j-link.md#segger-j-link-to-lte-port-connection).
3. Record the trace with [**HARDWARIO CLI**](../../developer-tools/command-line-tools.md): `hardwario chester lte trace --file trace.bin` (`--duration` stops it after the given number of seconds).
4. Send the file to the support, then turn the trace off: `lte config modemtrace false` and `config save`.
