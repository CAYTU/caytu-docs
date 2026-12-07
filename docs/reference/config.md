---
sidebar_position: 2
title: Files and ports
---

# Files and ports

<p className="lede">Where things live, for when you need a terminal.</p>

## Paths

| What | Smart infrastructure | Robotics |
| --- | --- | --- |
| Configuration | `/etc/caytu/iot/config/config.yaml` | `/etc/caytu/robot/config.yaml` |
| Encrypted secrets | `/var/lib/caytu/iot/` | `/var/lib/caytu/robot/` |
| Logs | `/var/log/caytu/iot/` | `/var/log/caytu/robot/` |
| Deployment | `/opt/caytu/iot/` | `/opt/caytu/robot/` |

## Ports

| Port | What |
| --- | --- |
| 8765 | The dashboard |
| 1883 | The local MQTT broker |
| 8554 | Camera streams, over RTSP |

Integrations that listen for incoming connections add their own, one per
instance.

## Background services

Named `caytu-iot-*` or `caytu-robot-*`:

```bash
systemctl list-timers 'caytu-*'
journalctl -u caytu-iot-config-ui -n 100
```

## The configuration file

Settings only. No password, token or certificate is ever written here, which is
why exporting it from the dashboard is safe to share.

```yaml
local_broker:
  host: mqtt-proxy
  port: 1883
  auth_type: username_password
  topics_prefix: MY-SITE
  client_id: controller

remote_broker:
  host: broker.example.com
  port: 8883
  auth_type: certificate
  use_tls: true

controller:
  thingName: MY-SITE
  streaming: false
```

Check it after editing by hand:

```bash
caytu iot config validate
```

Easier still: use the dashboard, which validates as it saves.

## Secrets

Passwords, tokens and certificates live in an encrypted store on the device. The
key is derived at runtime from something unique to that machine, so a copy of
the file taken elsewhere will not open.

Two things follow from that:

- **Reinstalling the operating system means re-entering your secrets.** They
  cannot be restored from a backup of the old system.
- **There is no read-back.** You can replace a password from the dashboard; you
  cannot look one up. If nobody wrote it down, set a new one.
