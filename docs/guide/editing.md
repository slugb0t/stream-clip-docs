# Edit a clip

<AppScreenshot desktop="/screenshots/editor-1440.png" mobile="/screenshots/editor-390.png" alt="Clip editor with video preview, timeline, caption text, and layout controls" caption="Sample workspace. Clip artwork is illustrative." />

**Edit video** on the clip page opens the editor (`/edit/<id>`), so the video the app holds is
the one that gets posted, and Results and steering use the posted length:

- **Trim** the start and end, **Cut** out dead parts (up to 11), fix misheard words in the
  **Captions** (a line keeps its word timing when the word count stays; new words get the
  channel's lingo fixes and profanity masking), and switch the **Layout** between webcam on top
  and the whole stream (rendered again from the source snippet, which clean-up keeps for
  approved and auto-picked posts until Done; no new speech recognition).
- The preview skips the removed parts. Space plays/pauses, S or Ctrl+B splits, Q/W trim to the playhead, and arrows step 0.1 s (Shift: 1 s). Hold **2** or press and hold the playing video for a temporary **2× speed** preview. Release to restore your previous speed; saved timing and exported video stay the same.
- **Save** queues the edit; the worker renders it before new clips (about half a minute, a
  minute and a half with a layout switch) with the same size ceiling as new clips. Every edit
  starts from the clip as first rendered (kept as `portrait.orig.mp4` and friends), so
  changing or **Undo edits** loses nothing. The captioned and caption-free videos, captions,
  thumbnail (at the chat peak) and `evidence.json` follow the edit; `candidates.edited_dur` is
  the new length.
- Edits wait while the clip is being published, and publishing waits for an edit that is
  rendering. A post already on a platform keeps its video there. Rendering the clip again
  from scratch (a layout re-check, `clips rerender`) drops the edit; clips with an edit are not
  re-checked by the layout reconcile.
