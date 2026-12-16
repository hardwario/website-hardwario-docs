---
slug: mqtt-tls
title: MQTT přes TLS
description: "Zapněte na zařízení FIBER šifrované MQTT: port 8883 přes TLS s přihlášením z aplikace FIBER Setup a certifikát, který si FIBER sám vytvoří a obnovuje."
title_meta: "MQTT přes TLS (FIBER)"
---

# MQTT přes TLS {#mqtt-over-tls}

Se zapnutým **MQTT přes TLS** naslouchá broker na zařízení FIBER pro vaši síť i na **portu 8883**:
šifrovaně, s přihlášením z aplikace FIBER Setup. FIBER si svůj certifikát sám vytvoří a sám ho
obnovuje; vaši klienti jednou začnou důvěřovat jednomu souboru ze zařízení FIBER.

Potřebuje platformu FIBER 1.2.0 nebo novější: vydání ukáže `fiber version`. Na starším vydání nejdřív
spusťte `sudo fiber platform update`.

Port 1883 na samotném zařízení FIBER zůstává, jak je, bez přihlášení, pro agenta FIBER, Node-RED,
ChirpStack a vaše programy na zařízení FIBER. Port 1884 (*MQTT ze sítě*, bez šifrování) je
samostatné nastavení: nechte ho vypnuté, když všichni klienti používají TLS.

## Zapnutí {#turn-it-on}

**V aplikaci FIBER Setup:** u součásti Mosquitto zaškrtněte *I ze sítě přes TLS: port 8883,
s přihlášením výše*. FIBER ho pak má od prvního startu.

**Na zařízení FIBER, které už běží:** v `/etc/fiber/platform.yaml` nastavte pod `mqtt:` hodnotu
`tls: true`:

```yaml
settings:
  mqtt:
    lan: false
    tls: true
```

Pak ho použijte:

```sh
sudo fiber platform apply
```

Apply vytvoří certifikáty a restartuje Mosquitto. Soubor `/etc/mosquitto/conf.d/fiber.conf` patří
platformě FIBER: měňte nastavení, ne tento soubor.

## Zkopírujte certifikát do svého počítače {#copy-the-certificate-to-your-computer}

```sh
scp fiber@fiber-a1b2c3d4.local:/etc/fiber/mqtt-ca.crt .
```

`mqtt-ca.crt` je certifikát vlastní certifikační autority zařízení FIBER, která podepisuje
certifikát, jímž se Mosquitto prokazuje. Vaši klienti důvěřují tomuto souboru. Platí 10 let
a zůstává stejný, když se certifikát Mosquitta obnoví, takže ho z každého zařízení FIBER zkopírujete
jen jednou.

## Připojení {#connect}

```sh
mosquitto_sub -h fiber-a1b2c3d4.local -p 8883 --cafile mqtt-ca.crt \
  -u fiber -P '<password>' -t 'fiber/#' -v
```

Všechny retained topicy přijdou hned: stav agenta, napájení, porty, teploměry. Požadavky
[MQTT API](/fiber/mqtt/) fungují přes tento port stejně.

**Připojujte se přes název,** `fiber-a1b2c3d4.local`: certifikát jmenuje FIBER, ne adresu, protože
adresa se může změnit. Klient, který neumí vyhledat názvy `.local`, dostane název do svého souboru
hosts, s adresou zařízení FIBER.

Broker odmítne klienta bez přihlášení a klienta, který mluví nešifrovaným MQTT. Klient, který
nedůvěřuje `mqtt-ca.crt` nebo se připojuje přes adresu, odmítne broker.

**Node-RED** na jiném počítači: v uzlu *mqtt-broker* server `fiber-a1b2c3d4.local`, port `8883`,
*Use TLS* s konfigurací TLS, jejímž certifikátem CA je `mqtt-ca.crt`, a na záložce *Security*
uživatelské jméno a heslo.

**Python**, s paho-mqtt 2:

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

## Jak certifikát zůstává platný {#how-the-certificate-stays-valid}

Certifikát Mosquitta platí 825 dní. FIBER vytvoří nový, když zbývá méně než 90 dní, nebo když
FIBER dostane jiný název: při každém `fiber platform apply` a díky časovači 10 minut po každém startu
a pak jednou týdně. Mosquitto se pak na okamžik restartuje a klienti se znovu připojí se souborem
`mqtt-ca.crt`, který mají.

Kdy časovač poběží příště a do kdy certifikát platí:

```sh
systemctl list-timers fiber-mqtt-cert.timer
openssl x509 -in /etc/mosquitto/certs/fiber-server.crt -noout -enddate
```

## Vypnutí {#turn-it-off}

V `/etc/fiber/platform.yaml` nastavte `tls: false` a spusťte `sudo fiber platform apply`. Port 8883
se zavře a časovač se zastaví. Certifikáty zůstanou, takže soubor `mqtt-ca.crt` u vašich klientů
bude fungovat i po opětovném zapnutí.

Heslo portů 1884 a 8883 je jedno: jak ho změnit, popisuje stránka [Součásti](/fiber/components/#mosquitto).
