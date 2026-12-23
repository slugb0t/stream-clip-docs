# Post desk and ranking

For the daily workflow, start with [Review and post clips](../guide/daily-use.md).

`clips-posts` drafts the text that goes under each clip on TikTok or Instagram Reels, and
the review site turns approved drafts into a daily posting plan. TikTok posts are made by
hand from the plan (copy the text, share or download the video); Instagram and Facebook Reels
can be published by the app (see [Instagram and Facebook publishing](../reference/publishing.md)),
off by default.

## Drafts

For every ready clip from the last `posts.lookback_h` hours (newest first) a
local model gets the streamer's own words (the burned-in captions), everything else heard,
the chat around the spike and the clip's still frame, and returns `posts.options` caption
options, up to `posts.extra_tags` hashtags from `posts.hashtag_pool`, and a 1 to 10 rating
of how likely a stranger keeps watching. Captions are masked with the same profanity rules
as the video, links, tags and mentions are removed, and long dashes become commas.

## Hashtags

`posts.fixed_tags` (empty: the category's own, such as `#JustChatting`), then the streamer (`#<login>`, or
`posts.channel_tags`), then the model's picks, at most `posts.max_tags`. The credit line
(`posts.credit`) names the channel.

## Score

65% model rating, 35% chat spike (`2.5 * log2(ratio)`, capped at 10), plus 1.5
if the clip was accepted in review (minus 3 if rejected).

## Shortlist

Only the best `posts.shortlist_per_day` clips of each day (by score) wait for
review, at most `posts.shortlist_per_streamer` per streamer and one per moment (clips of the
same stream closer than `posts.shortlist_moment_s`). Clips already decided keep their place,
so a decision does not pull in the next clip. The other drafts are held back: they have their
own tab, can still be approved, and are cleaned up like any unreviewed clip. `0` turns it off.

## Caption feedback

Edits made before approving, and notes ("less cringe", "never say bro"),
are stored in `post_feedback`; the newest style notes and edits go into every request, so
the drafts follow the owner's taste. "New options with this note" redrafts one clip.

## Plan

Approving takes the next free slot in `posts.slots` (2 to 4 a day). If fewer
than `posts.min_per_day` posts are planned for the day by `posts.autopick_at`, the best
drafts are auto-picked, one per streamer first.

## Done

After posting by hand, "Done" (clip page or Queue, one or several at once) marks
the post as posted, takes it off the Queue and deletes its video files right away.

## Review feedback

Every clip page on Posts has one set of decision buttons for its status
(to review: Approve, Save, Reject; approved: Save, Reject, Back to drafts; posted: Save;
rejected: Approve, Save; no draft yet: Draft now, Reject) and optional good and bad tags
(`taste.TAGS_GOOD`, `taste.TAGS_BAD`: funny, great reaction, needs context, setup missing,
drags on and so on) with a note. Approve and Reject save the ticked tags; on an already
decided clip, Save does. Pilot review rates with Good clip, Not sure or Bad clip and the same
tags. Both store tags in `reviews` (column `page`); only Pilot review ratings keep a clip
from clean-up.

## Taste

Every judged clip counts once, as good or bad, by its latest judgment: approve,
Done or posted, or reject on Posts, Good clip or Bad clip on Pilot review (Not sure only adds
tags). That
gives each streamer a weight, `(good + 2) / (good + bad + 4)`, and a factor (weight / 0.5,
limited to `taste.min_factor` to `taste.max_factor`). The factor scales that streamer's clip
budget (`budget.per_channel_per_hour`), decides whether their over-budget clips are rendered
later when the GPU is idle (`taste.backfill_min_factor`), and divides their recorded time
when streamers wait for a recording slot. Drafts rank with `taste.score_bonus * (weight -
0.5)`, and the caption model sees the most used tags and the newest good and bad clips with
their tags and notes when it rates new ones. Timing tags are counted only; they do not move
cut points. `clips taste` prints the table and the tag counts.

## Filters

The Posts and Pilot review filters are remembered per browser (local storage
in the app, a cookie on the classic pages).
Approve, Reject and Done move on to the next clip in the filtered, sorted list; the clip page
shows
Previous and Next within it.

## Model

Llama.cpp's `llama-server` with Qwen3.8-27B (Q4_K_M GGUF plus the vision
projector, Apache 2.0), about 17.5 GB of GPU memory next to the 1.5 GB speech model. The
service starts the server on a free localhost port when it has work, checks free GPU
memory first (`llm.min_free_vram_gb`), and stops it after `llm.idle_unload_s` idle. llama-server's
own host-RAM prompt cache stays off (`llm.cache_ram_mb`, `llm.ctx_checkpoints`): it grows with
every request and stalls the server inside the service's memory limit. Set `llm.url` to use a
shared llama.cpp server instead.

### Shared server

If the host already runs a llama.cpp server for other tools, clips can use it as a second
user instead of loading its own model. Set these in `[llm]`:

| Setting | What it does |
|---|---|
| `url` | The server's address, for example `http://<server address>:8080`. clips then never starts its own llama-server. |
| `api_key_file` | A file with the server's API key on one line, for example `/etc/clips/secrets/llm_api_key` (0640, root:clips). Sent as a Bearer token, never logged and never shown in errors. Empty = no key. |
| `model_name` | The model name the server answers to; it is also saved with each draft. |
| `slot` | The server slot clips always uses (llama.cpp `id_slot`), so the other user keeps its own slot and prompt cache. Start the server with `-np 2` or more. `-1` lets the server pick. |
| `vision` | `true` when the server has the vision projector (mmproj). With `false`, drafts go without the thumbnail, layout checks keep the last layout, and screenshot reads ask you to type the numbers. Unset = on when `mmproj` is set. |
| `top_p`, `top_k`, `presence_penalty` | Sampling sent with each request. Unset = the server's own defaults. |
| `defer_max_min` | New clips' drafts wait while another slot is busy (`GET /slots`), unless the next posting time or the daily auto-pick is less than this many minutes away. Default 60. **Draft now** and **New options** never wait. |

While the shared server is down, still loading its model or slow to answer, or rejects the
key, clips keeps the clips in line and tries again a few minutes later. The error shows on
the site. Each answer's speed goes to `llm.log` as one JSON line.



See also [Edit a clip](../guide/editing.md).
