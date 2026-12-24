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

Most tables below are for `caytu iot`. Robots have a shorter list, at [Robots](#robots).

## Setting up

| Command | What it does |
| --- | --- |
| `caytu iot setup` | Background services, timers and the dashboard |
| `caytu iot install` | Docker |
| `caytu iot onboard` | Enrol, install, deploy, all in one |
| `caytu iot bootstrap` | Fetch what this device should run, and run it |
| `caytu auth whoami` | Is this device enrolled, and as what |
| `caytu auth logout` | Forget this device's credentials |

## Day to day

| Command | What it does |
| --- | --- |
| `caytu iot status` | The scheduled jobs, and when they last ran. For the services themselves, see [Troubleshooting](troubleshooting#a-service-says-it-is-running-but-it-is-not). |
| `caytu iot logs` | Logs of the scheduled jobs |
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
| `caytu iot check-updates --install` | Apply it. Add `--service <name>` for one service only. |
| `caytu iot sync` | What the automatic update runs. Does nothing more than check while automatic updates are off. |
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
| `--force` | On `sync`, run even though automatic updates are off |

## Robots

| Command | What it does |
| --- | --- |
| `caytu robot setup` | Background services and the dashboard |
| `caytu robot install` | Docker and ROS 2 |
| `caytu robot onboard` | Enrol, install, deploy, all in one |
| `caytu robot bootstrap` | Fetch what this robot should run, and run it |
| `caytu robot check-updates` | Is there a newer release. Add `--install` to apply it. |
| `caytu robot sync` | What the automatic update runs |
| `caytu robot config show` / `validate` / `ui` | Print the configuration, check it, serve the dashboard |

`caytu auth`, `caytu license` and `caytu selfupdate` work the same on both. There
is no `status`, `logs`, `restart` or `uninstall` for robots.

## Removing everything

On an IoT device:

```bash
caytu iot uninstall
```
