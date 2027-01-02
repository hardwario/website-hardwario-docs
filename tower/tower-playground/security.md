---
slug: security
title: Security
title_meta: "Security (TOWER Playground)"
description: How TOWER protects its radio, what happens during pairing, who can reach your values on the computer, and which limits you should know.
---

# Security

This page says in plain words what protects a TOWER network and where the limits are. The full description for specialists is the [**security model**](https://github.com/hardwario/tower/blob/main/docs/security-model.md) in the repository.

## The radio

- **Every node has its own key.** Messages are encrypted and authenticated with AES-128-CCM. Somebody who listens cannot read them, and the gateway refuses a message that was changed or made up.
- **A recorded message does not work twice.** Every message has a number that only grows, and the gateway and the nodes refuse a number they have seen.
- **Keys are renewed.** The gateway and a node agree on a new key after 30 days of operation, or at once when you choose **Renew the key**. The old one is erased on both sides.

## Pairing

| Way | How the key gets to the node | When to use it |
|---|---|---|
| Over the cable | Through the USB cable. Nothing about the key goes over the air. | Whenever the board is at the computer anyway, and where others may listen or interfere. |
| Over the air | The node and the gateway agree on it by X25519 key agreement. Somebody who only listens does not learn it. | In a place you trust. |

Pairing over the air does not prove which node is asking. Somebody nearby who transmits at the very moment the gateway waits for a node could join in its place. The gateway therefore waits only when you ask it to, and stops after the first node that joins. Check that the list contains only the nodes you know.

## On your computer

- All values, the history and the rules stay on your computer. The app contacts GitHub once a day to look for a new version, which you can switch off.
- The MQTT broker accepts only programs on the same computer until you open it to the network. On the network it always needs a login. Use a certificate too, so that the messages are encrypted.
- Programs on the same computer can use the broker without a login, unless you set one. Keep that in mind on a computer shared by more people.
- Access for AI assistants is off until you turn it on, and reading and changing are two separate options.

## Limits to know

- **Physical access:** whoever holds a board can read the key from its memory and install other firmware. Remove a lost node from the list: the gateway then forgets its key.
- **Interference:** any radio can be jammed. Do not rely on TOWER alone where somebody's safety depends on it.

## Report a vulnerability

Write to us as described on the [**HARDWARIO security page**](https://www.hardwario.com/security/), or use the private report in the [**repository**](https://github.com/hardwario/tower/security).
