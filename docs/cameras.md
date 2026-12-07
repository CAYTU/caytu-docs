---
sidebar_position: 9
title: Add cameras
---

# Add cameras

<p className="lede">IP cameras, USB cameras, and cameras on another site. The device discovers them, you name them, and they appear in Live View.</p>

## Find what is there

**Find Cameras** scans your network and reports what answered. **Stream Status**
shows everything discovered so far, IP and USB.

If nothing turns up, check that the camera is reachable from the device itself,
not just from your laptop.

## IP cameras

| Field | What to put |
| --- | --- |
| Name | Something you will recognise, like `parking-exit` |
| Camera Type | Pick the closest match. It sets the URL shape for you. |
| Stream URL | `rtsp://user:pass@host:554/path` |
| Brand, username, password | For the brand presets |
| PTZ Control | If the camera can pan and tilt |
| Video Codec | H.264 or H.265 |

If the camera needs credentials, put them in the URL.

## USB cameras

Plug it in and set a default width and height. That is usually all.

## Cameras on another site

**Remote Cameras** adds a camera that is not on this network but should still
appear with this device's. Give it a stream URL and a room name.

## Live view

**Live View** plays whatever has been set up. The video is served directly by
the device's streaming service, so it stays fast on the local network and keeps
working without internet.

## Publishing a camera

**Publish** pushes one camera to an outside service.

| Service | What you need |
| --- | --- |
| YouTube Live, Twitch, Facebook Live, Telegram | A stream key |
| Custom RTMP | A server URL and key |
| Apple Home | An 8-digit pairing PIN, entered once in the Home app |

Stream keys are stored encrypted, like every other secret.

## If a camera stays black

1. Check the stream URL from the device: `ffprobe rtsp://…`. Credentials in the
   URL are the usual culprit.
2. Check **Stream Status**. If it says unreachable, the streaming service is not
   running.
3. On the **Stream** page, the channel name has to start with the device's thing
   name. The device is only allowed to publish to its own channels.
