# Tighter-cut experiment

`clip.cut_mode` is `off` by default. `shadow` records a `tight-v1` proposal in each
new detector clip's `meta.json` and `evidence.json` while rendering its baseline.
`on` renders safe proposals. Switching back to `off` restores the old behavior for
future processing; it does not overwrite existing videos or undo manual edits.

The trial keeps about 10 seconds before reaction onset and 8 after its peak, with
a 20 to 40 second target. Intersected ASR segments extend the edges within the
existing five-second refinement allowance. Long reactions, incomplete reaction
coverage and speech needing more context keep the baseline. ASR boundaries do
not establish semantic completeness. Story versions and viewer-made Twitch clips
keep their source cuts. Detection, recording and ranking are unchanged.

The saved `cut` evidence includes baseline/proposed snippet-relative times, mode,
treatment, fallback reason and the rendering configuration hash. Old clips have
no such evidence and are baseline. Compare retention and sharing on consistent
post ages; a shorter duration alone can improve watch percentage. Replay with
`python -m streamclips.replay_cuts --state-db /var/lib/clips/state.db
--run <run-id> --output /tmp/cut-replay.json` from the source tree on a host
with the media mounted. This opens SQLite
read-only, creates only the requested report, and never queues jobs or renders.
