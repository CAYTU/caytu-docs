---
sidebar_position: 1
title: Command reference
---

# Command reference

<p className="lede">The commands you actually need. Most require root.</p>

```text
caytu auth        device identity
caytu iot         smart infrastructure devices
caytu robot       robots
caytu license     licensing
caytu selfupdate  the Caytu software itself
```

Swap `iot` for `robot` throughout if you are on a robot.

## Setting up

| Command | What it does |
| --- | --- |
| `caytu iot setup` | Background services, timers and the dashboard |
| `caytu iot install` | Docker, and ROS 2 on a robot |
| `caytu iot onboard` | Enrol, install, deploy, all in one |
| `caytu iot bootstrap` | Fetch what this device should run, and run it |
| `caytu auth whoami` | Is this device enrolled, and as what |
| `caytu auth logout` | Forget this device's credentials |

## Day to day

| Command | What it does |
| --- | --- |
| `caytu iot status` | What is running |
| `caytu iot logs` | Service logs |
| `caytu iot restart` | Restart the timers |
| `caytu iot config ui` | Serve the dashboard, if it is not already |
| `caytu iot config show` | Print the effective configuration |
| `caytu iot config validate` | Check the configuration is valid |
| `caytu iot health check` | Run a health check now |
| `caytu iot cleanup run --dry-run` | Show what cleanup would delete |
| `caytu iot job list` / `job run <name>` | Scheduled jobs |

## Licensing

| Command | What it does |
| --- | --- |
| `caytu license org-key ct_live_…` | Store your organization key |
| `caytu license install ./device.lic` | Install and activate a license |
| `caytu license status` | Is the license valid, and until when |

## Updates

| Command | What it does |
| --- | --- |
| `caytu iot check-updates` | Is there a newer release. Changes nothing. |
| `caytu iot pull` | Download new images while the device keeps running |
| `caytu iot sync` | Apply a new release |
| `caytu selfupdate check` / `run` / `rollback` | The Caytu software itself |

## Integrations

| Command | What it does |
| --- | --- |
| `caytu iot bridges list` | What is configured |
| `caytu iot bridges up` / `down` | Start or stop instances |
| `caytu iot bridges remove <type> <name>` | Remove one |

## Useful options

| Option | What it does |
| --- | --- |
| `--config <path>` | Use a different configuration file |
| `--dry-run` | On `bootstrap` and `cleanup run`, show without doing |
| `--force` | On `sync`, apply even if nothing looks changed |

## Removing everything

```bash
caytu iot uninstall
```
