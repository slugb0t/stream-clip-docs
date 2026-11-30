# Find streamers

<AppScreenshot desktop="/screenshots/scout-1440.png" mobile="/screenshots/scout-390.png" alt="Find streamers with weighted discovery score explanations" />

`clips-scout.timer` (`scout.py`) suggests streamers to watch on the site's **Find streamers**
page (`/scout`, also from the Streamers page and the More menu). Suggestions only: nothing is
added without the Add button.

## Every 10 minutes

The top `scout.top_n` (300) live English streams of each scouted
category (`scout.categories`, default: the main category) and whether a recorder was free
(fewer than `capture.max_recordings` busy).

## Once a day

After `scout.daily_at`: the past day's Twitch clips of the
`scout.clip_candidates` streamers seen longest, plus the watched ones. The first run also
takes the category's clips of the past 7 days, so suggestions show on day one.

## Score

(0 to 100, against everyone seen with at least `scout.min_hours` hours, watched
streamers included): clip moments per hour (several clips of one moment count once, at
least `scout.min_clip_views` views), hours streamed, the share of their live time when a
recorder was free, and typical viewers (`scout.w_*`). Before a full day is sampled the
score uses clip moments and viewers only ("Early look").

Open **How discovery scores work** for the current weight diagram. On each card,
**Why this score?** shows the actual points contributed by each factor. Points add to
the rounded score; the server configuration supplies the weights.

After a full day of sampling:

```mermaid
flowchart LR
  A[Hours, clip rate, viewers] --> B[Relative ranks]
  C[Recorder availability] --> D[Share of live time]
  B --> E[Apply configured weights]
  D --> E
  E --> F[Sum points: 0 to 100]
```

A discovery score is not a prediction of reach or clip quality.

## Cards

Why in words, the best clip, Live now, Add (the Add drawer, filled in),
Twitch, and Not for me (hidden, with undo). "Your streamers" shows the same score for the
watch list, with a note when one was quiet this week or many suggestions score higher.
- About 3 Twitch calls every 10 minutes and about 70 a day. Samples older than
`scout.keep_days` (14) are deleted.
