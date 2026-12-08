---
sidebar_position: 14
title: Automate and alert
---

# Automate and alert

<p className="lede">Make the device act on its own, and tell you when something matters.</p>

## Rules

**Auto Control** holds rules of the shape: when these sensors say this, do that,
for this long.

| Field | What it means |
| --- | --- |
| Sensors | A reading and a value, like `occupancy` and `false` |
| Trigger Logic | All sensors must agree, or any one of them |
| Target Devices | What the rule switches |
| Timeout | How long the action holds |
| Off Command | What to send when it releases |

A lighting rule is the usual first one: nobody in the room for ten minutes,
lights off.

## Events

**Events Tracker** turns a reading into a named event something downstream can
act on.

| Field | Example |
| --- | --- |
| Feature | `occupancy` |
| Trigger value | `false` |
| Severity | `info`, `warning` or `critical` |
| Category | `presence` |
| Description | `{device} in {location} is now empty` |

The description is filled in from whichever device triggered it, so one rule
covers a whole building.

:::tip[Keep critical for things that need someone tonight]
A tracker where everything is critical is one nobody reads.
:::

## Schedules

**Schedules & Jobs** sets when recurring work runs: the health check, cleanup,
update checks, and any jobs that publish a fixed set of values on a timer.

Each has a cadence, a delay after boot, and a random spread so a fleet of
devices does not all wake at the same second. Leave the spread in place.

## Notifications

Two channels, under **Notifications**.

### Email

| Field | Notes |
| --- | --- |
| SMTP Host, Port | 587 for STARTTLS, 465 for SSL |
| Encryption | Match the port |
| Username, From address | |
| Recipients | Added one at a time |
| Password | Stored, never shown back |

:::note[Gmail needs an app password]
A normal account password will not authenticate. Create an app password in your
Google account and use that.
:::

### Telegram

| Field | Notes |
| --- | --- |
| Chat IDs | Added one at a time |
| Bot token | Stored, never shown back |

Create the bot with `@BotFather`, which gives you the token. To find your chat
id, message `@userinfobot`. For a group, add the bot to it and use the group id.

## Testing it

```bash
caytu iot health check
caytu iot health logs
```

The logs show what was sent and what the server replied, so a wrong password or
chat id shows up there rather than silently failing.
