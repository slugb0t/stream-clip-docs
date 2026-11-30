# Connect Twitch and add streamers

<AppScreenshot desktop="/screenshots/fresh-setup-1440.png" mobile="/screenshots/fresh-setup-390.png" alt="Settings on a new install with Twitch connection steps and empty optional publishing accounts" caption="Fresh install. No accounts or streamers connected." />

Open your private review app after [installing](./install.md). On a fresh instance, **Today** links to **Settings > Connections and setup**, which has two steps.

## 1. Connect Twitch

1. Open the Twitch developer console from **Get started** and register a **Public** app. Use `https://localhost` as the required redirect URL; the device login does not use it.
2. Copy the app's **Client ID** into the review app.
3. Select **Log in with Twitch**.
4. Open the Twitch approval page, enter the code if needed, and authorize the login.

The card updates when approval finishes. If a Client ID is already set in the server configuration, the app uses that one.

::: tip Your own Twitch app
Every Twitch check uses your app and login, including live status, chat, and adding streamers. The token only needs `user:read:chat`; stream-clips does not post to Twitch.
:::

## 2. Add your first streamer

1. Select **Add a streamer** in **Get started**, or open **Streamers** and select **Add**.
2. Enter a Twitch login and check the account shown.
3. Pick the categories to record, then add the streamer.

Repeat for the streamers you have permission to record. **Find streamers** can suggest more once it has sampled streams.

## What happens next?

**Get started** disappears once Twitch is connected and at least one streamer is watched.

Automation is on by default. **Settings > Automation** has its master control before setup, so you can select **Pause all** before adding streamers if you want to start later. When paused, select **Start automation** to resume the stages you left on.

- A streamer must be live in one of their chosen categories before recording starts.
- A recording slot must be available. An offline streamer or an empty queue is normal.
- Both the master control and **Recording** must be on. Recording starts automatically when these conditions are met; completing setup does not enable platform publishing.
- Chat reactions create candidates. Processing turns them into clips and caption drafts.
- When drafts are ready, open **Posts** to [review your first clips](./daily-use.md).

You do not need Instagram, Facebook, or Discord to start. Add those later under [optional connections](./connections.md).

Use **Settings > Automation** to switch recording, clip processing, caption drafts and picks, publishing, and streamer discovery individually. Master pause preserves these choices. Active renders or uploads may finish, recording stops at its next check, and storage retention and health checks continue.
