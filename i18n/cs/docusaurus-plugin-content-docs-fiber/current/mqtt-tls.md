---
slug: mqtt-tls
title: MQTT přes TLS
description: "Přidejte do zařízení FIBER šifrovaný port MQTT: vlastní certifikát, listener s TLS na portu 8883 s přihlášením a klienty, kteří certifikát ověřují."
title_meta: "MQTT přes TLS (FIBER)"
---

# MQTT přes TLS {#mqtt-over-tls}

Po vybalení obsluhuje broker MQTT na zařízení FIBER samotný FIBER na portu 1883 a se zapnutým *MQTT
ze sítě* i vaši síť na portu 1884, s přihlášením, ale bez šifrování. Tato stránka místo něj přidá
**šifrovaný port 8883**: TLS s vlastním certifikátem a s přihlášením. Zabere to asi 10 minut, na
zařízení FIBER přes SSH.

Co zůstane beze změny: port 1883 na samotném zařízení FIBER, bez přihlášení, který používají agent
FIBER, Node-RED, ChirpStack a vaše programy na zařízení FIBER.

## Než začnete {#before-you-start}

TLS nahrazuje port 1884, takže **MQTT ze sítě musí být vypnuté**:

```sh
grep lan /etc/fiber/platform.yaml
```

Výstup musí být `mqtt: { lan: false }`. Pokud je tam `true`, změňte to v
`/etc/fiber/platform.yaml` na `false` a spusťte `sudo fiber platform apply`.

:::warning

Když je soubor z této stránky na místě, *MQTT ze sítě* znovu nezapínejte: Mosquitto pak odmítne
nastartovat (`per_listener_settings must be set before any other security settings`) a s ním
přestane fungovat i MQTT agenta FIBER. Nejdřív soubor odstraňte, jak popisuje část
[Vrácení změn](#undo).

:::

## 1. Vytvořte certifikát {#1-make-a-certificate}

Certifikát zařízení FIBER podepíše malá vlastní certifikační autorita (CA). Vaši klienti důvěřují
certifikátu CA, `ca.crt`. Na zařízení FIBER:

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

Certifikát pojmenovává FIBER jako `fiber-a1b2c3d4.local`, takže se klienti připojují přes tento
název. Pro klienty, kteří se připojují přes adresu, přidejte adresu, například
`-addext "subjectAltName=DNS:$NAME.local,IP:192.168.1.50"`, a dejte zařízení FIBER pevnou adresu ve
vašem serveru DHCP.

`ca.key` podepisuje certifikáty: zůstává čitelný jen pro uživatele root. Uložte si jeho kopii na
bezpečné místo, nebo ho smažte a až certifikát serveru vyprší, vytvořte novou CA.

## 2. Vytvořte přihlášení {#2-make-the-login}

Port s TLS má vlastní soubor s hesly. Použijte uživatelské jméno z aplikace FIBER Setup, nebo
jakékoli jiné:

```sh
sudo mosquitto_passwd -c /etc/mosquitto/tls-passwd fiber
sudo chown mosquitto:mosquitto /etc/mosquitto/tls-passwd
sudo chmod 600 /etc/mosquitto/tls-passwd
```

`mosquitto_passwd` se na heslo zeptá dvakrát. Bez `-c` přidá do souboru dalšího uživatele.

## 3. Přidejte listener {#3-add-the-listener}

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

Soubor je váš: platforma FIBER zapisuje jen `/etc/mosquitto/conf.d/fiber.conf` a ostatní soubory
v této složce nechává být. Zkontrolujte, že broker běží a agent je zpět:

```sh
systemctl status mosquitto --no-pager
fiber status
```

`fiber status` vypíše `Agent online`. Pokud Mosquitto nenastartoval, důvod najdete
v `/var/log/mosquitto/mosquitto.log`.

## 4. Připojte se ze svého počítače {#4-connect-from-your-computer}

Zkopírujte certifikát CA do svého počítače a pak se s přihlášením přihlaste k odběru:

```sh
scp fiber@fiber-a1b2c3d4.local:/etc/mosquitto/certs/ca.crt .
mosquitto_sub -h fiber-a1b2c3d4.local -p 8883 --cafile ca.crt \
  -u fiber -P '<password>' -t 'fiber/#' -v
```

Všechny retained topicy přijdou hned: stav agenta, napájení, porty, teploměry. Broker odmítne
klienta bez přihlášení, klienta, který mluví nešifrovaným MQTT, a klienta, který nedůvěřuje
`ca.crt`; klient, který se připojuje přes název nebo adresu, které certifikát neobsahuje, odmítne
broker.

**Node-RED** na jiném počítači: v uzlu *mqtt-broker* server `fiber-a1b2c3d4.local`, port `8883`,
*Use TLS* s konfigurací TLS, jejímž certifikátem CA je `ca.crt`, a na záložce *Security* uživatelské
jméno a heslo.

**Python** s paho-mqtt 2:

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

Požadavky [MQTT API](/fiber/mqtt/) fungují přes tento port stejně.

## Obnovení certifikátu {#renew-the-certificate}

Certifikát zařízení FIBER platí 825 dní, certifikát CA 10 let. Chcete-li certifikát zařízení FIBER
obnovit, spusťte znovu krok 1 bez jeho prvního příkazu `openssl` (toho s `-x509`, který vytváří CA)
a pak `sudo systemctl restart mosquitto`. Klienti si ponechají stejný `ca.crt`.

## Vrácení změn {#undo}

```sh
sudo rm /etc/mosquitto/conf.d/tls.conf
sudo systemctl restart mosquitto
```

Broker je zpět v nastavení platformy FIBER a *MQTT ze sítě* lze znovu zapnout.
