---
slug: mqtt-tls
title: MQTT over TLS
description: "Add an encrypted MQTT port to FIBER: a certificate of your own, a TLS listener on port 8883 with a login, and clients that check the certificate."
title_meta: "MQTT over TLS (FIBER)"
---

# MQTT over TLS

Out of the box the FIBER's MQTT broker serves the FIBER itself on port 1883, and, with *MQTT from the
network* on, your network on port 1884 with a login but without encryption. This page adds an
**encrypted port, 8883**, in its place: TLS with a certificate of your own, and a login. It takes
about 10 minutes, on the FIBER, over SSH.

What stays as it is: port 1883 on the FIBER itself, without a login, which the FIBER agent, Node-RED,
ChirpStack and your programs on the FIBER use.

## Before you start

TLS takes the place of port 1884, so **MQTT from the network must be off**:

```sh
grep lan /etc/fiber/platform.yaml
```

It must say `mqtt: { lan: false }`. If it says `true`, change it to `false` in
`/etc/fiber/platform.yaml` and run `sudo fiber platform apply`.

:::warning

With this page's file in place, do not turn *MQTT from the network* on again: Mosquitto then refuses
to start (`per_listener_settings must be set before any other security settings`), and with it the
FIBER agent's MQTT. Remove the file first, as in [Undo](#undo).

:::

## 1. Make a certificate

A small certificate authority of your own (CA) signs the FIBER's certificate. Your clients trust the
CA's certificate, `ca.crt`. On the FIBER:

```sh
NAME=$(hostname)
cd /etc/mosquitto/certs
sudo openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -noenc -days 3650 \
  -subj "/CN=$NAME MQTT CA" -keyout ca.key -out ca.crt
sudo openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -noenc \
  -subj "/CN=$NAME.local" -addext "subjectAltName=DNS:$NAME.local" \
  -keyout server.key -out server.csr
sudo openssl x509 -req -in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial -days 825 \
  -copy_extensions copy -out server.crt
sudo chown root:mosquitto server.key
sudo chmod 640 server.key
```

The certificate names the FIBER as `fiber-a1b2c3d4.local`, so clients connect by that name. For
clients that connect by address, add the address, for example
`-addext "subjectAltName=DNS:$NAME.local,IP:192.168.1.50"`, and give the FIBER a fixed address in
your DHCP server.

`ca.key` signs certificates: it stays readable by root only. Keep a copy somewhere safe, or delete it
and make a new CA when the server certificate expires.

## 2. Make the login

The TLS port has its own password file. Use the user name from FIBER Setup, or any other:

```sh
sudo mosquitto_passwd -c /etc/mosquitto/tls-passwd fiber
sudo chown mosquitto:mosquitto /etc/mosquitto/tls-passwd
sudo chmod 600 /etc/mosquitto/tls-passwd
```

`mosquitto_passwd` asks for the password twice. Without `-c`, it adds another user to the file.

## 3. Add the listener

```sh
sudo tee /etc/mosquitto/conf.d/tls.conf > /dev/null <<'EOF'
# MQTT over TLS on port 8883, and port 1883 on the FIBER itself as before.
per_listener_settings true

listener 1883 127.0.0.1
allow_anonymous true

listener 8883
allow_anonymous false
password_file /etc/mosquitto/tls-passwd
certfile /etc/mosquitto/certs/server.crt
keyfile /etc/mosquitto/certs/server.key
EOF
sudo systemctl restart mosquitto
```

The file is yours: the FIBER platform writes only `/etc/mosquitto/conf.d/fiber.conf`, and leaves
other files in that folder alone. Check that the broker runs and the agent is back:

```sh
systemctl status mosquitto --no-pager
fiber status
```

`fiber status` says `Agent online`. If Mosquitto did not start, its reason is in
`/var/log/mosquitto/mosquitto.log`.

## 4. Connect from your computer

Copy the CA's certificate to your computer, then subscribe with the login:

```sh
scp fiber@fiber-a1b2c3d4.local:/etc/mosquitto/certs/ca.crt .
mosquitto_sub -h fiber-a1b2c3d4.local -p 8883 --cafile ca.crt \
  -u fiber -P '<password>' -t 'fiber/#' -v
```

Every retained topic arrives at once: the agent's status, the power, the ports, the thermometers.
The broker refuses a client without the login, a client that speaks plain MQTT, and a client that
does not trust `ca.crt`; a client that connects by a name or address the certificate does not hold
refuses the broker.

**Node-RED** on another computer: in the *mqtt-broker* node, the server `fiber-a1b2c3d4.local`, port
`8883`, *Use TLS* with a TLS configuration whose CA certificate is `ca.crt`, and on the *Security*
tab the user name and password.

**Python**, with paho-mqtt 2:

```python
import paho.mqtt.client as mqtt

def on_connect(client, userdata, flags, reason_code, properties):
    client.subscribe("fiber/#")

def on_message(client, userdata, msg):
    print(msg.topic, msg.payload.decode())

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.username_pw_set("fiber", "<password>")
client.tls_set(ca_certs="ca.crt")
client.on_connect = on_connect
client.on_message = on_message
client.connect("fiber-a1b2c3d4.local", 8883)
client.loop_forever()
```

The requests of the [MQTT API](/fiber/mqtt/) work the same over this port.

## Renew the certificate

The FIBER's certificate is valid for 825 days, the CA's for 10 years. To renew the FIBER's, run step 1
again without its first `openssl` command (the one with `-x509`, which makes the CA), then
`sudo systemctl restart mosquitto`. Clients keep the same `ca.crt`.

## Undo

```sh
sudo rm /etc/mosquitto/conf.d/tls.conf
sudo systemctl restart mosquitto
```

The broker is back to the FIBER platform's settings, and *MQTT from the network* can be turned on
again.
