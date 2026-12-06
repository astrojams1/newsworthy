# Story timeline

Below the reading, the home screen lists the week's developments. The rules that are product choices, not just
code:

- **One entry per development, never per reading**, ordered and dated by first coverage (`opened`), which never
  moves. Not by `since`, the decay anchor an escalation restarts. The development the newest reading reports is
  left out by id, not by matching text.
- **It ends after one week** (`TIMELINE_DAYS`) of first coverage. A timeline that scrolls forever is a feed.
- **On by default**, behind the Show timeline switch in Settings (`showTimeline`). Off, the home screen is the
  reading alone and fetches no timeline.
- **One column on every screen**, the sentence's own. The reading keeps the whole first screen; the scroll snaps
  between it and the top of the timeline.
- Tag lines show story and age only where they change from the entry above. Ages read "just now", "5m ago",
  "5h ago", "1d ago", as everywhere in the app.

## Story updates

The hourly caller checks every other recent story for anything newer than its newest development (caller
instructions section 5) and posts it to `POST /api/updates`; `checkStoryUpdate()` in `src/updates.js` decides what
is stored.

- An update has no score and never touches the number or moves its entry.
- An entry shows its story's newest update only while that update is the story's newest word: once a reading opens
  a later development, the reading has taken the story on.
- The update is drawn below the entry's sentence as its own quieter block ("**Update** · 3h ago", then its
  sentence).
