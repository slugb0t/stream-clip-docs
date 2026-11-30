---
search: false
sidebar: false
---

# UI review

The app UI and documentation are approved as of 2026-11-30. Final media uses
fictional browser data; no live accounts were reset for screenshots. The approved
source is ready for the app and documentation repositories. Hosting is configured
separately from pushing the source.

## Current revision

- Today has a command-center automation overview, actionable health checks,
  post counts, recording, seven-day performance, and today's posts. The automation status uses a plain dot and label, without button styling.
- Posts today opens the shared Settings goal editor in a modal.
- Settings owns connection setup, stage switches, posting preferences, and caption
  style. Section buttons stay sticky; bordered panels use large icons. Reports stay under Advanced, while pilot review/audit routes redirect to Posts/Status.
- Scout has an actual weight diagram and point-by-point score breakdown. Category
  artwork and labels align when names wrap or artwork is absent.

- Status has dropdown event filters, removable badges, and matching chat/disk panels.
- Results starts with What works, then visual platform analytics, then a sortable,
  filterable, paginated clip list.
- Posts offers a shared Grid/Feed switch, defaulting to Feed on mobile and Grid on desktop.
- Failed health statuses lead to Settings or a server recovery dialog.

- Advanced configuration now edits 25 operational fields with validation, a change
  preview, conflict detection, and per-field restoration to file values. Capacity
  and storage reductions require explicit acknowledgment.

- Connections now has four platform cards with setup, limitations, host commands,
  manual alternatives, metrics support, and dated official sources. Instagram/Facebook
  are native publishers; YouTube Shorts/TikTok are labeled manual.

- Clip details, Feed, and the editor preview support hold **2** or press and hold video for temporary **2× speed**, with an active speed indicator and restoration on release/cancellation.

## Final screenshots

These images use fictional browser data, rendered with the finalized app. No live
database was changed. Superseded review assets and unused captures have been removed.

| State | Layout | Screenshots |
|---|---|---|
| Fresh install | Desktop, 1440 px | [Today](../public/screenshots/fresh-today-1440.png), [Setup](../public/screenshots/fresh-setup-1440.png) |
| Fresh install | Mobile, 390 px | [Today](../public/screenshots/fresh-today-390.png), [Setup](../public/screenshots/fresh-setup-390.png) |
| Configured sample | Desktop, 1440 px | [Today](../public/screenshots/today-1440.png), [Status](../public/screenshots/status-1440.png), [Results](../public/screenshots/results-1440.png) |
| Configured sample | Mobile, 390 px | [Today](../public/screenshots/today-390.png), [Status](../public/screenshots/status-390.png), [Results](../public/screenshots/results-390.png) |
| Configured sample | Desktop, 1440 px | [Advanced configuration](../public/screenshots/server-config-1440.png), [Publishing accounts](../public/screenshots/connections-1440.png) |
| Configured sample | Mobile, 390 px | [Advanced configuration](../public/screenshots/server-config-390.png), [Publishing accounts](../public/screenshots/connections-390.png) |

The public guides retain 22 referenced desktop/mobile screenshots. Narrow-mobile
behavior was checked at 320 px; there is no separate 320 px image set.

## Approval

| State | Desktop | Mobile |
|---|---|---|
| Fresh state | Accepted for media | Accepted for media |
| Connected private instance | Accepted for media | Accepted for media |

The app UI baseline was accepted for committing and final media, and the documentation was approved on 2026-11-30. New screenshots were rendered from the finalized build at 1440/390 px using fictional API data. The three README promo panels and 13.5-second animated tour replace the old candidates. The docs build now includes focused screenshots and a responsive app tour. Hosting is not enabled. Clip artwork remains original illustrative sample content; no third-party footage was supplied or published. Real iPhone/Safari interaction testing remains a follow-up, not an automated-test claim.

## Checks

- Web build/typecheck and 31 web tests pass.
- 29 earlier targeted Python tests cover Scout, score explanations, and automation controls.
- 142 targeted backend tests pass on Linux, including 14 advanced-configuration checks. Temporary databases cover preview, save, reload, restore, conflicts, acknowledgments, and the current daily-goal slot constraint.
- Fixture browser checks at 1440, 390, and 320 px cover goal saving, category alignment,
  score breakdowns, Settings anchors, health dialogs, view switching, filter removal, and overflow.
- Live desktop/mobile checks block all API writes and take no screenshots.
- Platform-guide checks cover all four modals at 1440/390/320 px, official links, host instructions, and manual-only labels. Live checks cover desktop/mobile with API writes blocked. The five docs pages and local search also pass responsive browser checks.
- Still needed: real iPhone review and owner-performed live goal/config saves if desired. Automated live checks do not change configuration values.

## Final media

- Public screenshots: 22 referenced images in `docs/public/screenshots/`, rendered from the finalized app with fictional data.
- Promo panels and optional animated tour: `docs/public/showcase/stream-clips-*`.
- README: the compact tour GIF is the single visual; reduced-motion preferences select the static overview. The other final promo stills remain available as source assets.
- Docs homepage: static overview first, explicit Play/Pause app tour control.
- Capture checks: 35 desktop/mobile views, no page errors, missing assets, or horizontal overflow.
- Public images contain no live accounts, credentials, or third-party video.

- Final pre-commit validation: all 301 Python tests pass on Linux from an isolated source copy, with zero skips. App TypeScript and 31 web tests pass. The docs build and 24 responsive media checks pass, including Play/Pause, static reduced-motion defaults, and desktop/mobile image variants.

- Media cleanup: removed superseded review folders, old promo candidates, and 13 unused final captures. Final README promo assets and every screenshot referenced by public guides remain. The 35-view capture count above records validation performed before unused captures were pruned.
