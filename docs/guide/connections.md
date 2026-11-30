# Connect publishing accounts

Twitch is the only account needed for recording. Connect it in **Settings > Connections and setup** using the [first-run guide](./first-run.md). Publishing is optional.

| Platform | What this app supports | Setup and alternatives |
|---|---|---|
| Instagram | Reels publishing and automatic post metrics | [Professional account + linked Facebook Page](./instagram.md) |
| Facebook | Reels publishing to the linked Page and automatic post metrics | [Shared Meta login and separate publishing switch](./facebook.md) |
| YouTube Shorts | Manual sharing/upload; numbers entered by hand or screenshot | [Upload in YouTube and API limitations](./youtube-shorts.md) |
| TikTok | Manual sharing/upload; numbers entered by hand or screenshot | [Manual workflow, Direct Post limits, and draft-upload alternative](./tiktok.md) |

The app's Settings page has the same four platform cards with **Setup & limitations** guides. A Configured badge means credentials are saved, not that live access was verified. No YouTube or TikTok Connect button is available in this version.

<AppScreenshot desktop="/screenshots/connections-1440.png" mobile="/screenshots/connections-390.png" alt="Publishing account cards for Instagram, Facebook, YouTube Shorts, and TikTok" />

## Use your own Meta app

For a self-hosted instance, configure your own Meta app for accounts you own or manage. Standard Access covers eligible app-role/owned-account use. Serving unrelated users through one shared Meta app requires the appropriate Advanced Access, App Review, and verification. This build has host-side credential setup rather than an end-user Meta OAuth login screen; running a public multi-user service would need additional integration work. See [Meta's access requirements](https://developers.facebook.com/documentation/instagram-platform/overview/).

## Keep sharing without an API connection

1. Approve a clip and open **Queue**.
2. Copy the post text, then share the video if your device offers the target app, or download it.
3. Upload and finish the post in the platform's app or website.
4. On the clip's Posting section, record **Posted on** the target platform and its link. Add performance numbers in **Results**.
5. Finish all intended uploads or keep a downloaded copy before marking **Done**, which can delete video files.

## Enable automatic publishing deliberately

Only Instagram and Facebook have native publishers here. Authorize on the service host, check `clips ig status` / `clips fb status`, then enable the chosen platform in the host configuration. Automatic posting and the master/stage switches are separate controls. Follow the platform guide before enabling a schedule.

## Discord and the local model

For publishing-failure notifications, create a Discord channel webhook, then run `clips notify set` on the host and enter it at the hidden prompt. Use `clips notify test` to check delivery. See [notifications](../reference/publishing.md#discord).

Caption drafting and webcam measurements use the local model configured under `llm.*`, not a social account login. See [requirements](./requirements.md).
