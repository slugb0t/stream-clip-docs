# Command reference

Run commands on the service host. On Proxmox, prefix with `pct exec <ctid> --` when needed.

| Task | Command |
|---|---|
| Status | `clips status` (or `--json`) |
| Services | `systemctl status 'clips-*'` |
| Logs | `journalctl -u clips-monitor -u clips-chat -u clips-worker -f`, recorder: `journalctl -u clips-record@<login>` |
| Stop everything | `systemctl stop 'clips-*'` |
| Start everything | `systemctl start clips-monitor clips-chat clips-worker clips-web 'clips-record@*' clips-report.timer clips-retention.timer clips-backup-state.timer clips-topclips.timer clips-scout.timer` |
| Twitch login | **Log in with Twitch** in Settings while the login is missing; or `clips auth login` (device code), `clips auth status` |
| Measured run | `clips run start --days 7`, `clips run status` |
| Reports | `clips report` (files in `/var/lib/clips/reports/<run>/`); any window: `clips report --last-hours 6` |
| Candidates | `clips candidates --status ready` |
| Story version | `clips story <candidate-id>` |
| Render again | `clips rerender <candidate-id>` (after a layout change; old video kept as `portrait.prev.mp4`) |
| Draft a post now | `clips post-draft <candidate-id> [--note "funnier"]` (starts and stops the model) |
| Post desk logs | `journalctl -u clips-posts -f`; model server output in `/var/log/clips/llm.log` |
| Instagram | `clips ig login`, `clips ig status`, `clips ig publish <candidate-id> --dry-run` (checks everything, posts nothing), `clips ig publish <candidate-id>`, `clips ig logout` |
| Discord messages | `clips notify set` (paste the channel webhook), `clips notify test`, `clips notify status`, `clips notify off` |
| Facebook Reels | `clips fb status`, `clips fb publish <candidate-id> --dry-run` (checks everything, posts nothing), `clips fb publish <candidate-id>` (same login as Instagram) |
| Find streamers | `clips scout --show` (suggestions now), `clips scout --clips` (also fetch the day's Twitch clips now); timer: `systemctl list-timers clips-scout.timer` |
| Detector replay | `clips replay-detect /srv/clips-media/chat/<login>/<stream>.jsonl --set detect.trigger_ratio=2.5` |
| Retention | `clips retention --dry-run` |
| Clip clean-up | `clips cleanup --dry-run` (also runs with retention) |
| Taste per streamer | `clips taste` |
| Webcam per streamer | `clips layout` (latest measurements), `clips layout --measure <login>` (measure again while recording) |
| Add a streamer | Streamers page, Add: checks the Twitch account, pick categories; `clips-recorders.path` starts `clips-record@<login>` within seconds (`journalctl -u clips-recorders`) |
| Stop watching a streamer | Streamers page, the streamer's menu, Remove: stops recording at once, then deletes their clips, raw recording, chat archive and webcam frames, takes their clips off Posts, the queue and the taste signal; database rows stay for history. `clips remove-streamer <login> [--dry-run]` does the same purge for a streamer no longer watched |
| Twitch top clips | `clips topclips --dry-run` (show picks), `clips topclips` (make them now, even if already done today); timer: `systemctl list-timers clips-topclips.timer` |

`pct exec` does not put `/usr/local/bin` on PATH: use `/usr/local/bin/clips` there.
