# Before you install

stream-clips is a self-hosted Linux service with a private browser-based review app. You can review clips on desktop or mobile; the recording and model processing run on the host.

## Host and tools

| Need | Notes |
|---|---|
| Linux host or container | Developed on Debian 13 in an unprivileged Proxmox LXC |
| NVIDIA GPU with NVENC and CUDA 12 | ASR and encoding run on the GPU; in a container the user-space libraries must match the host driver |
| ffmpeg 7 with `h264_nvenc` and `libass`, Python 3.13, sqlite3, `libegl1`, `libgles2` | See the header of `requirements.txt` |
| Disk | Raw video is about 3.7 GB per hour per 1080p60 stream; raw retention is capped by `retention.raw_quota_gb` |
| Twitch account and developer app | Public client type, device code flow, scope `user:read:chat` only |
| llama.cpp CUDA build and a GGUF model (post desk only) | `llm.server_bin`, `llm.model`, `llm.mmproj`; about 19 GB of disk and 18 GB of GPU memory while drafting. Or a [shared llama.cpp server](../reference/post-desk.md#shared-server) on your network, with nothing to install here |
| Latest Node LTS and pnpm on the deploying machine | Builds the review site's app (`web/`); not needed on the service host |

## Accounts

- Your own Twitch account and developer app are required for live status, chat, and adding streamers.
- Instagram, Facebook, and Discord are optional. You can share clips by hand without connecting them.
- Get permission to record and repost the streamers you watch.

## Before you continue

Keep the review app on a private network or behind a TLS reverse proxy. Read [Security and responsible use](../operations/security.md) before making it reachable.

Ready? [Install stream-clips](./install.md).
