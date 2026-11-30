# Review and post clips

## Find your way around

Desktop has a sidebar. Mobile has **Today**, **Posts**, **Queue**, **Streamers**, and **More** along the bottom.

| Page | Use it to |
|---|---|
| Today | See system health, recording, posting stats, and seven-day post performance |
| Posts | Review drafts and decide what to share |
| Queue | Copy post text, share or download approved clips, and mark manual posts done |
| Streamers | Add streamers, choose categories, and manage recording priority |
| Results | Check how posted clips performed |
| Settings | Manage connections, setup, automation, daily goals, publishing, and caption style |
| Status | Investigate recording or processing problems |

On mobile, **Results**, **Settings**, and **Status** are under **More**. Historical reports are under **Settings > Advanced server configuration**. The old pilot review and missed-moment pages redirect to Posts and Status. Regular clip decisions and performance numbers provide feedback without a separate audit workflow.

Posts opens in **Feed** on mobile and **Grid** on desktop. Use the Grid/Feed switch on either screen to choose a view; your browser remembers it. The reset icon restores the device default. Filters follow you between views.

<AppScreenshot desktop="/screenshots/posts-1440.png" mobile="/screenshots/feed-390.png" alt="Clip review in the desktop Grid and mobile Feed" caption="Actual app UI with fictional sample clips and illustrative artwork." />

## Review your first clip

1. Open **Posts** and choose a draft.
2. Watch it. Check the caption, hashtags, and whether the moment makes sense.
3. Adjust the post text, ask for new options with a note, or use **Edit video** to [trim and fix captions](./editing.md).
4. Select **Approve** to put it in the posting plan, or **Reject** to skip it. **Save** keeps your edits.

While a clip is playing, hold **2** on your keyboard or press and hold the video for **2× speed**. Release to return to your previous speed. This works in Feed, clip details, and the editor preview. Swipe, seek, and normal tap controls still work; the video file is unchanged.

Tags and notes help later drafts follow your taste. [Post desk and ranking](../reference/post-desk.md) explains shortlists, scoring, and auto-picks.

## Set your own pace

Select **Posts today** on Today to open the goal editor, or use the same form in **Settings > Posting and schedule**. Change the minimum and maximum goal, or switch the goal off. Turning it off removes the target and regular automatic draft picks. It keeps existing planned posts and lets you approve clips at your own pace.

The goal is a planning target, not a publishing limit. The available range follows your configured daily posting slots. **Posting while away** has its own schedule and takes priority while it is active; turning the daily goal off does not disable that schedule or platform publishing.

Use **Settings > Automation** for **Pause all**, **Start automation**, and each individual stage. Today shows status without control switches. Active work may finish, and storage retention still applies.

Settings section buttons stay visible as you scroll. Each section has its own bordered panel and large icon.

<AppScreenshot desktop="/screenshots/automation-running-1440.png" mobile="/screenshots/automation-running-390.png" alt="Master pause and stage controls in Settings" />

## Adjust advanced settings

Open **Settings > Advanced server configuration** for recording capacity, clip
limits, caption options and hashtags, posting times, and storage rules.

1. Expand a group and change its fields.
2. Select **Review changes** to compare current and proposed values and their effects.
3. Acknowledge any recording stops or permanent media cleanup, then save.

Changes apply at job boundaries without a service restart. Active jobs keep their
current settings. Recording capacity changes at the next monitor poll; retention
rules apply at the next cleanup, normally within 10 minutes. Existing captions,
rendered clips, and planned post slots are not rewritten.

**Use file value** restores an individual field to the server file's value after
reviewing and saving. Saved app values take priority over the file and are included
in SQLite backups. Restoring a setting cannot recover deleted media.

Credentials, access rules, paths, recording quality, time zone, models, and other
infrastructure settings remain managed on the host. Advanced editing does not enable
publishing. Use the regular daily-goal and posting-while-away controls for those preferences.

<AppScreenshot desktop="/screenshots/server-config-1440.png" mobile="/screenshots/server-config-390.png" alt="Advanced server configuration with editable operational settings" />

## Share from Queue

1. Open **Queue** and choose an approved clip.
2. Copy the text and share or download the video.
3. After posting by hand, select **Done**.

::: warning Done removes video files
Done takes the clip off the queue and normally deletes its video files immediately. Download anything you want to keep first. Videos needed for pending automatic posts are kept until those posts finish or expire.
:::

Instagram and Facebook publishing are optional and off by default. YouTube Shorts and TikTok use manual sharing/upload in this version. See [publishing accounts](./connections.md) for setup, limits, and workarounds.

## Learn what worked

Open **Results** to add numbers for posted clips. Connected Meta accounts can supply their numbers automatically. Manual entries and screenshots work for other posts. Results need enough clips and time before comparisons are useful.

See [results and feedback](../guide/results.md) for timing and how results affect future picks.
