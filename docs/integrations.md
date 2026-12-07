---
sidebar_position: 10
title: Integrations
---

# Integrations

<p className="lede">Bridges put equipment you already own on the device: alarm panels, access control, battery monitors and meters.</p>

## What is available

| Bridge | Connects to |
| --- | --- |
| **Victron** | A SmartShunt battery monitor, over Bluetooth |
| **Ajax** | An Ajax alarm system |
| **HikVision AX** | A HikVision alarm panel |
| **HikVision Access** | A HikVision door controller |
| **DLMS** | A meter concentrator |

## Adding one

Each bridge has its own page under **Bridges**. Press **New instance**, fill in
the fields, **Save**, then **Deploy**.

Once it is running, you stop, restart and read its logs from the **Services**
page, like anything else.

## More than one of the same thing

Two alarm panels, three battery monitors, several concentrators: add one
instance each. Every instance runs on its own and has its own settings.

:::warning[Give each one its own port]
Bridges that listen for incoming connections, the HikVision panel and DLMS, need
a different port per instance. Two instances on the same port will not both
start.
:::

## Doors

With a HikVision access controller connected, the dashboard grows a **Doors**
page.

| Command | What it does |
| --- | --- |
| **Open** | Unlocks for the door's configured time |
| **Stay open** | Holds open until you change it |
| **Stay locked** | Holds locked until you change it |
| **Close** | Back to normal |

You can also enrol cards and set PINs there. A card can be normal, obeying door
rights and schedules, or a master card that opens everything.

:::note[One employee number per person]
Each controller keeps its own list of people, so enrolling someone sends one
enrolment per controller. Events only carry the employee number, so use the same
number for the same person everywhere, or you cannot follow them between doors.
:::

## Keeping bridges up to date

Bridges update on their own schedule, separately from the rest of the device.
Each one shows its version on the [Updates](updates) page, and updates
individually.
