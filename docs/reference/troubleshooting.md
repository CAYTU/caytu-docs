---
sidebar_position: 3
title: Troubleshooting
---

# Troubleshooting

<p className="lede">The things that actually go wrong, and what to check first.</p>

## Everything looks fine but no data arrives

The most common problem on a new site, and the hardest to spot, because nothing
reports an error.

Three things to check, in this order:

**1. The local broker host.** If your device runs the proxy service, it must be
`mqtt-proxy`. Anything else and the proxy keeps blocking your sensors.
[Connect a broker](../connect).

**2. Streaming mode.** With streaming **off**, a reading only goes out if the
other end asked for that topic. With your own broker, nothing is asking, so
nothing goes out. Turn it on.

**3. The topic prefix.** If it changed, whatever was listening for the old one
hears nothing.

Confirm with a capture rather than a guess:

```bash
mosquitto_sub -h 127.0.0.1 -p 1883 -u USER -P PASS -t '#' -v -W 60 \
  | awk '{print $1}' | sort | uniq -c | sort -rn | head
```

Counts of 1 are stored messages. Counts above 1 are live traffic.

## A service says it is running, but it is not

The quick container listing caches its answer and can show something as healthy
long after it stopped. Ask directly:

```bash
docker inspect -f '{{.Name}} {{.State.Running}} {{.State.ExitCode}}' $(docker ps -aq)
```

## Services will not start

Check the license first. Almost every service needs a valid one.

```bash
caytu license status
```

If you have just installed it, start the services with `sudo caytu iot bootstrap`,
or `sudo caytu robot bootstrap`.

If that is fine, read the logs of the service that is failing from the
**Services** page, or:

```bash
docker ps -a --format '{{.Names}}'
docker logs --tail 100 <name>
```

## The disk is full

Usually logs from a service stuck restarting.

```bash
df -h /
```

Fix the service that is restarting, then lower its log level. On the Zigbee
page, `debug` is the usual culprit.

## Enrolment fails

| Message | Usually means |
| --- | --- |
| Token invalid or expired | Enrolment links are single use and short-lived. Get a fresh one. |
| Device already enrolled | Run `caytu auth logout`, then the new link. |
| Device is not enrolled | Something ran before enrolment finished. Run the link again. |

## Enrolment is very slow

It is downloading container images. Let it run detached and check back:

```bash
sudo setsid nohup bash -c 'curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXX" | bash' \
  > /root/onboard.log 2>&1 < /dev/null &
tail -f /root/onboard.log
```

Nothing is lost if you interrupt the `tail`, and a restart resumes from the
layers already downloaded.

## A camera will not play

1. Try the stream URL from the device itself: `ffprobe rtsp://…`. Credentials in
   the URL are the usual problem.
2. Check **Stream Status** in the dashboard.
3. On the **Stream** page, the channel name must start with the device's thing
   name.

## The network looks unreliable

Measure from the device, not from your laptop, and test against the gateway
first:

```bash
ping -c 100 <gateway-ip>
ethtool -S eth0 | grep -i err
```

Loss to its own gateway, or a rising error count, points at a cable or a switch
port rather than at the internet connection. Replace the cable first.

## Getting help

Send Caytu the output of these, plus an **Export** of the configuration from the
dashboard, which carries no secrets:

```bash
caytu --version
caytu auth whoami
caytu license status
docker inspect -f '{{.Name}} {{.State.Running}} {{.State.ExitCode}}' $(docker ps -aq)
```
