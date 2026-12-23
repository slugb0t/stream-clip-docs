# Troubleshooting

Start with **Today** for warnings and **Status** for service health. On mobile, **Status** is under **More**.

| What you see | Check next |
|---|---|
| Get started still asks for Twitch | Finish approving the code on Twitch. If it expired, start the login again. Check `clips auth status` on the service host. |
| No streamers yet | Connect Twitch first, then open **Streamers > Add**. |
| Streamer added, no recording | They must be live in a chosen category, with a recording slot available. Check their state on **Streamers**. |
| Recording, no clips yet | Clips depend on chat reactions and processing time. Check worker health on **Status**. |
| Clips exist, no post text | Check `clips-posts` first. With the built-in model, check its configuration and available GPU memory. With a shared model server (`llm.url`), check instead that it is up and has finished loading, and that the key in `llm.api_key_file` is accepted. New drafts also wait while the server's other slot is busy, unless a post is due within `llm.defer_max_min`. |
| Nothing in Queue | Approve a draft in **Posts**. The queue is for the posting plan. |
| No publishing buttons | Check the token status and that publishing is enabled for that platform. Account login alone does not enable it. |
| An automatic post failed | Read the warning on the clip. Check the [retry rules](../reference/publishing.md) before posting again; an interrupted attempt may already have reached the platform. |
| Results are empty | Add numbers for posted clips, or wait for the connected platform to supply them. Comparisons need enough settled results. |
| The app shows older pages | A Python-only checkout without the built `webui/` falls back to the classic pages. Build the review app as part of [deployment](../operations/deploy.md). |

## Resolve a health warning

Select a failing health status on Today or Status. Connection issues link to the relevant Settings section. Server and storage issues open a dialog with checks and recovery steps to run on the service host. The app does not run those commands for you.

On Status, use the filter icon beside Recent events to choose an event type, severity, streamer, time range, search text, or routine checks. Remove an active filter using its badge. The feed scans up to 1,500 recent raw events within the selected streamer and time range; narrow those filters for older details.

## Look at service logs

Run these on the service host:

```sh
clips status
systemctl status clips-monitor clips-chat clips-worker clips-web clips-posts
journalctl -u clips-monitor -u clips-chat -u clips-worker -n 100
```

For caption drafting, use `journalctl -u clips-posts -n 100`. More commands are in the [command reference](../operations/commands.md).

## Report a problem

Use the repository's [bug report form](https://github.com/slugb0t/stream-clips/issues/new/choose). Include what you expected, what happened, and relevant redacted logs. Remove tokens, passwords, webhook URLs, and private addresses.

Report security problems privately using [SECURITY.md](https://github.com/slugb0t/stream-clips/blob/main/SECURITY.md).
