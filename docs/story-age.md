# The “New:” and “Update:” labels

- **What they mean.** A sentence that opened its own development is labelled **New:** when its story had nothing
  on record before it (the replay's four-week story memory), and **Update:** when the story was already on record.
  The server decides (`explanationLabel()` in `src/updates.js`, sent as `explanation_label`). Neither is a verified
  event date or a claim that the broader story is new.
- **Only a judged reading can be new**: judged (`judge_version` set) and opening a development (`development_of`
  null). A judge outage never shows as new. The label follows the newest reading's own judgement, never the score's
  `since` anchor.
- **How long.** Bold, in the sentence's colour and size, for two hours from the reading's `created_at`.
- **Which sentence.** A judged re-report shows its development's first report word for word (`sentenceFor()` in
  `src/current.js`), or the first reading at the newest prompt version when the wording was re-versioned, dated from
  the first report. An escalation restarts the number, not the sentence.
- **The age.** In the app, a muted line below the sentence names the story and its age ("US Iran War · 5h ago");
  on opening, on returning and for two seconds after a tap it says "Checked 23m ago" instead. Settings says "Last
  checked 18m ago". Widgets and share text lead the sentence with the age ("5h ago:") and give the clock time of the
  check ("Checked at 10:21"), so they need no redraw between updates.
- **Budgets.** The display is 140 characters. Behind "Update: " the body is fitted to 132 (prompt v25 asks for 132);
  behind every other prefix it keeps 135. Overlong legacy sentences are shortened with an ellipsis for display only;
  storage is unchanged. Count Unicode code points.
- **Installed builds.** `explanation_new` keeps its meaning for builds already installed (they show “New:” for
  both labels). Never reuse a retired field name such as `explanation_since`: an installed build would read it with
  its old meaning.
- **Android widgets** cannot tint part of a sentence with a colour span (it keeps the old theme's colour after a
  theme switch), so the muted age is a second stacked TextView, `widget_explanation_age`.

## Caller sequence

The caller writes its sentence without stored history, then reads `/api/developments`, answers the judge prompt and
submits the reading already judged; the steps are in the caller instructions (`src/caller.js`). A refused or missing
answer stores the reading unjudged, which is never new.
