# Results and feedback

<AppScreenshot desktop="/screenshots/results-1440.png" mobile="/screenshots/results-390.png" alt="Post results with visual platform comparisons and sortable clip metrics" caption="Fictional sample numbers demonstrate the interface, not expected growth." />

How posted clips did, entered on the site, steers what gets clipped (`analytics.py`).

## Platforms

`posts.platforms` (TikTok, Instagram, Facebook Reels, YouTube Shorts) on
each clip's Posting section and Results.

## Entering numbers

A posted clip's page has **How it did**, with **Add numbers**: pick
screenshots of the post or its insights page (one per platform) and the caption model in
`clips-posts` reads views, likes, comments, shares, reposts, saves and, when shown,
average watch time and the share watched to the end. Check them, fix any (`12.3K` and
`1,234` work), set the posted date, save. Numbers can also be typed. Screenshots are scaled
to a JPEG in the browser (at most `analytics.max_upload_mb`), stored in the clip's folder
(`stats/`) and never leave the server. Every save is a snapshot (`post_stats`); add newer
numbers as views grow.

## Settled numbers

A snapshot counts once it was read `taste.audience_min_age_h` (48)
after posting. Posted clips between `analytics.due_after_h` (3 days) and
`analytics.due_window_days` old without settled numbers are listed as "Add how it did"
(Today, Results).

## Result per clip

On each platform, a percentile among the past
`taste.audience_window_days` of clips there: views (`taste.audience_views_weight`, 0.7) and
engagement, (likes + comments + shares + reposts + saves) / views. A clip's result is the
mean over its platforms; a platform with one clip does not count yet.

## Steering

Once `taste.audience_min_clips` (10) clips have settled numbers, each
streamer's taste weight becomes `(1 - s) * owner weight + s * viewers' weight`, with
`s = taste.audience_share * n / (n + taste.audience_prior)` for a streamer with `n` such
clips (the viewers' weight is their results shrunk to 0.5 with the same prior). That moves
their clip budget, recording time and ranking. Twitch top clips do not move a streamer. The
caption model also sees the `posts.audience_examples` posted clips that did best and
worst, with their captions and views.

## Results page

The page starts with **What works**: typical views by streamer, category, tags,
length, chat reaction, and posting time. Comparisons use settled numbers; fewer
than three clips is too few to tell.

**Account analytics** compares tracked clip metrics by platform with view-share
rings, view bars, typical views, and engagement. It does not collect follower
counts or account-wide reach.

**Add how it did** brings clip results and posts needing numbers into one list.
Choose Every clip, Needs numbers, Best results, or Worst results. Filter by
streamer, search, or early/settled number status. The platform and period controls
at the top apply to analytics and the list. Sort by date, views, result score,
or engagement. Filters and sorting cover the full selected population, with
30 clips per page. Best/worst use settled, platform-normalized result scores;
missing metrics sort last. Remove filter badges to broaden the list.

## Numbers from Meta

(`metastats.py`): once Instagram is connected (`clips ig login`),
`clips-posts` reads the numbers of clips on Instagram and Facebook by itself,
`analytics.meta_read_days` after posting (1, 3, 7, then weekly to 28 days), one read at a
time. Clips the app published are known by id; clips posted there by hand need their link
on the post (an Instagram link is matched through the account's recent posts). Each read
is a snapshot like typed numbers (`source = api`). "Add how it did" then only lists clips
posted by hand elsewhere (TikTok); Results shows which platforms come in by themselves.

## Watch time

Where a platform gives the average watch time, how much of the clip
viewers watched (as a percentile on that platform) counts `taste.audience_hold_weight`
(0.2) of a clip's result, taken out of the views weight. Results shows it as "watched 62%".

## Clip traits

Once `analytics.trait_min_clips` (20) clips have settled numbers, a draft's
ranking score is multiplied by how clips with its category, length and chat reaction do
(typical views of the group against all, to the power 0.25, groups of at least
`analytics.trait_min_group` clips, capped at `analytics.trait_max_lift`, +/- 15%). The clip
page's "Why this clip" says which traits moved it.
