---
sidebar_position: 3
title: Create the device
---

# Create the device

<p className="lede">Everything starts on the platform. A device has to exist there before it can be enrolled or licensed.</p>

## Add it

Sign in at [caytu.link](https://caytu.link) and create the device. You give it:

- a **name**, which is what you will recognise it by;
- a **product line**, smart infrastructure or robotics. This decides what the
  device runs, so pick the right one. It is not something you switch later by
  editing a file.

The platform assigns the device id. Note it down.

## Copy the enrolment link

```bash
curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXXXXXXXXXX" | bash
```

Three things to know about it:

- **Single use.** Once a device uses it, it is spent.
- **Short-lived.** A link left in a ticket for a week will have expired. Issue a fresh one.
- **Secret.** Anyone who runs it can add a device to your organization.

Want to read it before running it? Fetch it without the pipe:

```bash
curl -fsSL "https://caytu.link/api/robots/enroll/est_XXXX" > enroll.sh
less enroll.sh
sudo bash enroll.sh
```

## Collect the other two things

**A license token** for this device, issued by Caytu. It looks like
`caytu-lic.v1.…`.

**Your organization key**, created in your organization's settings on the
platform. It looks like `ct_live_…`. One key covers every device you own, and
you can revoke it there at any time.

:::note[Why both]
The license says what this device is allowed to run. The organization key is how
the device proves the license is yours when it activates. [More on
licensing](license).
:::

## Ready

| Item | Looks like |
| --- | --- |
| Device id | assigned by the platform |
| Enrolment link | `https://caytu.link/api/robots/enroll/est_…` |
| License token | `caytu-lic.v1.…` |
| Organization key | `ct_live_…` |

Next: [enrol the device](enroll).
