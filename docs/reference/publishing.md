# Publishing and notifications

For setup and alternatives, start with [publishing accounts](../guide/connections.md): [Instagram](../guide/instagram.md), [Facebook](../guide/facebook.md), [YouTube Shorts](../guide/youtube-shorts.md), and [TikTok](../guide/tiktok.md).

`clips-posts` can publish planned posts as Instagram Reels and as Facebook Reels on the linked
Page through Meta's official Graph API (Instagram API with Facebook Login, Reels Publishing
API). The video goes straight from this host to Meta's upload endpoint, so nothing on the host
needs a public link. TikTok and YouTube currently use sharing/downloads from Queue followed by an upload on the platform. They have no publishing connector in this build.

## Needs

An Instagram professional (creator or business) account linked to a Facebook
Page, and a Meta developer app configured for the existing Facebook Login route. Eligible own/managed-account use can use Standard Access with appropriate app roles. Serving users outside those roles requires the applicable Advanced Access, App Review, and verification. This build has host-side login rather than a general end-user OAuth flow. See [Meta's access requirements](https://developers.facebook.com/documentation/instagram-platform/overview/).

## Connect

In the Graph API Explorer, pick the app, add `instagram_basic`,
`instagram_content_publish`, `instagram_manage_insights`, `pages_show_list`,
`pages_read_engagement`, `pages_manage_posts`, `pages_manage_engagement` and
`read_insights`. These are the permissions this build checks; follow the app dashboard for any additional business-asset dependencies. Generate a user token
and allow the Page and the Instagram account. Then run `clips ig login` on the service host
and paste the app ID, app secret and that token (input is hidden). It swaps them for a
Page credential and stores only that and the account IDs in
`instagram.token_path` (0600). The app secret is not stored. It also lists any permission
the token is missing. One login serves both platforms; `clips ig status` and
`clips fb status` check it. Saved credentials can stop working after account, app-role, permission, or security changes; re-authorize if status checks report lost access.

## Switch on

`[instagram] enabled = true` and `[facebook] enabled = true`. The post page
then has "Publish to Instagram now" and "Publish to Facebook now". With
`auto_publish = "approved"` (or `"all"`, which includes auto-picks) planned posts go out at
their slot, at least `min_gap_min` apart per platform; posts more than `max_overdue_h` late
are skipped. Each platform has its own settings (`publish.py` decides what goes out when).

## Done and automatic posts

Pressing Done (posted on TikTok) before the slot does not stop
them: `posts.planned_as` remembers whether the post was approved or auto-picked, and
clean-up keeps the video until every automatic post is out (or too late, or out of tries).

## Facebook per post

The same Reels copy as Instagram; `video_reels` start, upload,
finish with the caption as description, then status is polled and the link stored. Meta
currently limits the Reels endpoint to 30 API-published posts per Page in a rolling 24 hours. See [Meta's Reels reference](https://developers.facebook.com/documentation/video-api/guides/reels-publishing/).

## Per post

The clip is re-muxed (video copied, AAC audio at `instagram.audio_kbps`, index
first, no edit list; re-encoded smaller when over `instagram.max_upload_mb`), a REELS container is created with the saved caption and hashtags and
the chat peak as the cover frame, the file is uploaded (sent again to the same container
when Instagram answers `ProcessingFailedError`, up to `upload_tries`; when the container then
refuses the video, a fresh container gets it, up to `containers_per_try`), processing is polled,
then the reel is published and its link stored with the post.

## Failures

Are shown on the post and the Posts page. A failed automatic post is tried again
after `retry_after_min` (10, 30, then 60 minutes), up to `max_attempts` tries in all. A publish
interrupted by a restart, or one that failed after Meta accepted the video, is never retried
by itself, since it may have gone out.

## Discord

With a channel webhook stored, the owner gets a message when a post will not go
out by itself any more (tries used up, "Publish now" failed, or a restart cut it off), with
the reason and a link to the post. Create the webhook in the channel's settings
(Integrations, Webhooks, New Webhook, Copy Webhook URL), then run `clips notify set`
(input is hidden; stored in `notify.webhook_path`, 0600, never printed) and
`clips notify test`. `[notify] events` can add `"retry"` (each failed try another follows)
and `"published"` (each post that went out); `site_url` is the review site address for links.

## Limits

The app checks Instagram's publishing quota before posting. Meta currently documents 100 API-published posts in a rolling 24 hours; consult the [current publishing limits](https://developers.facebook.com/documentation/instagram-platform/content-publishing/). This build caps prepared Instagram captions at 2,200 characters and 30 hashtags; platform/account restrictions can be stricter. Requirements checked 2026-11-30.
