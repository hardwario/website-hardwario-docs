---
slug: mqtt-tls
title: MQTT over TLS
description: "Turn on encrypted MQTT on FIBER: port 8883 over TLS with the login from FIBER Setup, a certificate the FIBER makes and renews, and clients that check it."
title_meta: "MQTT over TLS (FIBER)"
---

# MQTT over TLS

With **MQTT over TLS** on, the FIBER's broker also listens on **port 8883** for your network:
encrypted, with the login from FIBER Setup. The FIBER makes its own certificate and renews it by
itself; your clients trust one file from the FIBER, once.

It needs the FIBER platform 1.2.0 or newer: `fiber version` shows the release. On an older one,
run `sudo fiber platform update` first.

Port 1883 on the FIBER itself stays as it is, without a login, for the FIBER agent, Node-RED,
ChirpStack and your programs on the FIBER. Port 1884 (*MQTT from the network*, without encryption)
is a setting of its own: leave it off when every client uses TLS.

## Turn it on

**In FIBER Setup:** under Mosquitto, tick *Also from the network over TLS: port 8883, with the
login above*. The FIBER has it from its first start.

**On a FIBER that runs:** set `tls: true` under `mqtt:` in `/etc/fiber/platform.yaml`:

```yaml
settings:
  mqtt:
    lan: false
    tls: true
```

Then apply it:

```sh
sudo fiber platform apply
```

The apply makes the certificates and restarts Mosquitto. `/etc/mosquitto/conf.d/fiber.conf` is the
FIBER platform's: change the setting, not that file.

## Copy the certificate to your computer

```sh
scp fiber@fiber-a1b2c3d4.local:/etc/fiber/mqtt-ca.crt .
```

`mqtt-ca.crt` is the certificate of the FIBER's own certificate authority, which signs the
certificate Mosquitto serves. Your clients trust this file. It is valid for 10 years, and stays the
same when Mosquitto's certificate is renewed, so you copy it once per FIBER.

## Connect

```sh
mosquitto_sub -h fiber-a1b2c3d4.local -p 8883 --cafile mqtt-ca.crt \
  -u fiber -P '<password>' -t 'fiber/#' -v
```

Every retained topic arrives at once: the agent's status, the power, the ports, the thermometers.
The requests of the [MQTT API](/fiber/mqtt/) work the same over this port.

**Connect by the name,** `fiber-a1b2c3d4.local`: the certificate names the FIBER, not an address,
as the address can change. A client that cannot look up `.local` names gets the name in its hosts
file, with the FIBER's address.

The broker refuses a client without the login and a client that speaks plain MQTT. A client that
does not trust `mqtt-ca.crt`, or connects by an address, refuses the broker.

**Node-RED** on another computer: in the *mqtt-broker* node, the server `fiber-a1b2c3d4.local`, port
`8883`, *Use TLS* with a TLS configuration whose CA certificate is `mqtt-ca.crt`, and on the
*Security* tab the user name and password.

**Python**, with paho-mqtt 2:

```python
import paho.mqtt.client as mqtt

def on_connect(client, userdata, flags, reason_code, properties):
    client.subscribe("fiber/#")

def on_message(client, userdata, msg):
    print(msg.topic, msg.payload.decode())

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.username_pw_set("fiber", "<password>")
client.tls_set(ca_certs="mqtt-ca.crt")
client.on_connect = on_connect
client.on_message = on_message
client.connect("fiber-a1b2c3d4.local", 8883)
client.loop_forever()
```

## How the certificate stays valid

Mosquitto's certificate is valid for 825 days. The FIBER makes a new one when fewer than 90 days
are left, or when the FIBER gets another name: at every `fiber platform apply`, and by a timer 10
minutes after each start and then once a week. Mosquitto then restarts for a moment, and the
clients connect again with the `mqtt-ca.crt` they have.

To see when the timer runs next, and until when the certificate is valid:

```sh
systemctl list-timers fiber-mqtt-cert.timer
openssl x509 -in /etc/mosquitto/certs/fiber-server.crt -noout -enddate
```

## Turn it off

Set `tls: false` in `/etc/fiber/platform.yaml` and run `sudo fiber platform apply`. Port 8883
closes and the timer stops. The certificates stay, so your clients' `mqtt-ca.crt` still works when
you turn it on again.

The password of ports 1884 and 8883 is one: to change it, see [Components](/fiber/components/#mosquitto).
