import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { estimateCostUsd } from './pricing.js';
import { effectiveConfig } from './config.js';
import { contentWords, similarity } from './words.js';

export { contentWords, similarity } from './words.js';

/**
 * Which development a reading reports.
 *
 * Every run is independent and rates "the current top news", so a story that
 * dominates for four days is re-reported hourly at about the same score, and
 * the front page shows the same number for days. Ageing that number needs to
 * know what it is ageing — and specifically, that a story superseded at midday
 * and back on top by evening is the same story, still ageing from the morning.
 * Nothing in a stored row said that.
 *
 * Text similarity was tried first, over the stored series. It finds the coarse
 * story well enough (134 of 155 readings matched their neighbour's story) but
 * it cannot tell a re-report from a new development inside a running story: it
 * chained six days of Iran readings into one, so the resumption of strikes on
 * 31 August — which the rater scored 4 to 7 — would have displayed as 1. That
 * distinction is a judgement about the news, not about the words, so a model
 * makes it.
 *
 * The judgement is made once, when the reading arrives, and stored on the row.
 * The display rule then replays deterministically over stored columns, exactly
 * as the median rule already does — so the front page and the admin chart
 * cannot disagree, and re-reading history never re-judges it.
 *
 * The rater is not involved and does not change. This runs after a reading
 * exists, sees only sentences already stored, and cannot alter the score. A
 * failure here is never a rejection: the reading stores unjudged, carrying the
 * reason, and the display rule falls back to the score-only rule.
 */

/**
 * How far back the judge is shown, and the rule looks for a root: as long as a
 * development competes for the front page (`LOOKBACK_HOURS` in current.js, a
 * test pins the two together). It was 48 until 2026-10-05, when a Monday
 * reading of Asian stocks rising on Friday's weak US jobs report could not
 * name the 67-hour-old jobs development, so it was filed as new: labelled
 * "New:" and dated that morning. Its judge note said so: "that development is
 * not listed". Six days of developments is about 20 entries, not 60 readings.
 */
export const PRIOR_HOURS = 144;

/** At most this many prior developments in the prompt. An hourly caller opens
 *  at most one development an hour, so over `PRIOR_HOURS` it can never exceed
 *  this and no development that can still lead the page is left off; the cap
 *  only bounds a backlog of extra runs. It was 60, which a six-day window could
 *  outgrow and silently drop the oldest. Measured: 19 developments on record
 *  over six days in October 2026, about 300 characters each. */
const MAX_PRIORS = PRIOR_HOURS + 6;

/** How many story names the judge is shown. Enough to cover a fortnight of a
 *  news cycle without turning the vocabulary into a wall to skim past. */
const MAX_STORIES = 20;

/**
 * Append-only, like the rating prompt registry: a stored judgement names the
 * version that produced it, so a later rewording cannot silently reinterpret
 * what is already recorded.
 *
 * Third person throughout, and no imperatives. The rating instructions carry
 * the same constraint for the same reason — a page of "you must" read by a
 * summarising fetch tool comes back as orders it refuses — and a prompt that
 * describes the task as a fact about the system survives paraphrase.
 */
const V1 = `A news rating service records one reading per hour. Each reading is
one sentence naming the biggest development at that moment, with a score from 1
to 10. Every reading is produced independently, with no memory of the others, so
the same development is re-reported hour after hour while it stays on top.

The task is to say whether a new reading reports a development already recorded,
or a new one.

A development is a specific event: a strike, a collapse, a ruling, a decision, a
toll crossing a threshold. A story is the broader thread it belongs to — a war, a
disaster, a rate cycle. One story contains many developments over time.

A reading reports an existing development when it describes the same event
already recorded, including when it restates it with different wording, a
revised figure, or added detail.

A reading reports a new development when something happened that the recorded
developments do not cover: an escalation, a reversal, a spread to a new party or
place, a decision taken, or a story with no prior readings at all. A new
development in an existing story is new.

Answer format: a single JSON object and nothing else, no prose, no markdown
fences.
{"development_of": <id of the recorded development, or null if new>, "story": "<lowercase-slug, two words at most>", "note": "<at most 12 words, what makes it same or new>"}

The id is one of the ids listed under Recorded, or null. The slug names the
broader story, and reuses the slug already listed for that story when the
reading belongs to one of them.`;

/**
 * v2 adds the story vocabulary, and nothing else.
 *
 * v1 named the slug rule in one clause at the end — "reuses the slug already
 * listed for that story" — and left the slugs themselves scattered inline, one
 * per recorded development. Judged over 231 real readings that produced four
 * names for one story: `hormuz-threat` (40 readings), then `iran-war` (87),
 * then `iran-nuclear`, then `hormuz-conflict`. The reading that coined
 * `iran-war` had `hormuz-threat` developments in front of it at the time, so a
 * slug seen in passing is demonstrably not enough to get it reused.
 *
 * So the names are lifted out into a list of their own and the rule about them
 * is stated where the list is. Everything above it is byte-identical to v1:
 * only the naming changed, so which development a reading reports is judged by
 * the same text and the two versions stay comparable.
 */
const V2 = V1.replace(
  `The id is one of the ids listed under Recorded, or null. The slug names the
broader story, and reuses the slug already listed for that story when the
reading belongs to one of them.`,
  `The id is one of the ids listed under Recorded, or null.

The slug names the broader story the development belongs to. A reading whose
story appears under "Stories on record" takes that story's slug back verbatim,
character for character, however differently the new sentence is worded — a war
reported through a strait one hour and a capital the next is one story with one
name. A new slug is for a story with nothing on record.`);

/**
 * v3 lets the judge say that two names on record are one story, and nothing
 * else changes: everything in v2 is kept byte-identical and one paragraph is
 * appended, so which development a reading reports is judged by the same text.
 *
 * v2 got a story named once, when it was coined, and never again: a name coined
 * twice stayed two stories for as long as either was used, and a dormant one
 * could come back — `hormuz-conflict` returned on 18 September after two weeks
 * unused and split the Iran war for five days. A merge is recorded as a row and
 * resolved wherever names are read (src/merges.js), so every run is a chance to
 * mend a split rather than only the run that made it.
 */
const V3 = `${V2}

Two names under "Stories on record" can be one story coined twice — the same
war, disaster or rate cycle recorded under both. When they are, the answer adds
"same_story": ["<one name>", "<the other>"], both copied from the list. It is
for one story under two names, never for two stories that are related, share a
cause or affect each other. At most one pair per answer; otherwise the key is
left out.`;

/**
 * v4 says a market reaching a level is a development, and nothing else changes:
 * v3 is kept byte-identical and one paragraph is appended.
 *
 * v1 was written while the score rated a reader's attention. Since rating
 * prompt v18 it rates the risk of a sharp market move, but the judge still
 * read a market's move as detail about the event behind it: v1 counts "a toll
 * crossing a threshold" as new and "a revised figure, or added detail" as the
 * same, and a record in a market fits both. On 2026-09-28 reading 827, "US
 * borrowing costs hit their highest since 2007 after President Trump rejected
 * Iran's truce offer", was judged "Same Trump rejection of Iran offer; adds
 * yield reaction detail" and joined a development two and a half days old.
 *
 * The line it draws is the level, not the figure: oil up 3% and then 4% is one
 * development restated, a first record is another. It keeps the slug of the
 * story behind the move, so a war's daily market records are weighed against
 * the war's routine level rather than opening a fresh story at full value.
 */
const V4 = `${V3}

A market at a record, or its highest or lowest in years, is a new development
the first time no recorded development names that level, under the slug of the
story that moved it. A figure already reported moving again short of such a
level, oil up 3% then 4%, restates its development.`;

/**
 * v5 says what makes two readings one development, and nothing else changes:
 * v4 is kept byte-identical and one paragraph is appended.
 *
 * v1 defines a development by example — "a strike, a collapse, a ruling" —
 * and lists what makes one new ("a spread to a new party or place") and what
 * restates one ("a revised figure, or added detail"). It never says what makes
 * two readings the same, so the judge matched on subject: same party, same
 * place, same kind of event. On 6 October the Houthis said they struck
 * Riyadh's main airport; later, deadlier strikes there were filed under it,
 * and by 12 October the page showed the 6 October sentence, "6d ago", for
 * them. v4's market levels were the same failure in another form: a record
 * read as detail on the event that moved it.
 *
 * The rule states identity once, in general: a development is one occurrence,
 * and timing separates occurrences — the record lists when each development
 * was first seen, and the caller knows when its event happened. Splitting a
 * story into more developments does not make the page jumpy: a story's
 * routine developments open discounted by its age (`fatigued()` in
 * current.js).
 */
const V5 = `${V4}

A development is one occurrence. Readings that share a subject, a party, a
place or a kind of event still report different developments when they describe
different occurrences, and anything that happened after a recorded development
was first seen is a later occurrence, not added detail on it.`;

/**
 * v6 says a slug is reused only for what it names, and nothing else changes:
 * v5 is kept byte-identical and one paragraph is appended.
 *
 * v2 made a name on record sticky and v3 said two related stories are not one,
 * but nothing said which readings a name may take. So a story grew by
 * association. `korea-stocks` was coined on 12 October for a 4% fall in Seoul;
 * by 30 October 123 readings sat under it — Tokyo stocks, CoreWeave's debt,
 * Musk on a SpaceX-Tesla merger, then Alphabet's, Amazon's and Intel's
 * results — each linked to the one before by the AI-spending worry, and the
 * page labelled an Amazon sentence "Korea Stocks". The rule is v3's limit on a
 * merge applied to filing: related, a shared cause or a shared market move is
 * not the story. A name that has outgrown its story is the admin's to rename
 * (src/merges.js), not the judge's.
 */
const V6 = `${V5}

A slug on record is taken back only by a reading about what it names,
never by one that is merely related to it, shares its cause or moves with it:
a company's results are not news about another country's stocks.`;

/**
 * v7 says a market move is one market in one trading session, and nothing else
 * changes: v6 is kept byte-identical but for v4's last sentence, which is
 * extended rather than followed by a new paragraph, because that sentence is
 * where the failure came from.
 *
 * v4 gave "oil up 3% then 4%" as a restatement, and v5 said anything after a
 * development was first seen is a later occurrence. On 2026-11-05 the caller
 * settled that conflict v4's way: a chip selloff that briefly halted trading in
 * Seoul at 05:04 UTC (reading 1740) took every later reading of the selloff,
 * including "US chip stocks fell 11%" at 16:04 (1751) and "US stocks down 4%"
 * at 18:04 (1753), judged "the same selloff deepening". The app's push
 * notification never fired and the front page showed 4 beside the Seoul
 * sentence while the rater was scoring 8.
 *
 * Splitting by market and session does not make the page jumpy: a story's
 * routine developments still open discounted by its age (`fatigued()` in
 * current.js), and only a score two clear of the story's routine level opens
 * whole.
 */
const V7 = V6.replace(
  `A figure already reported moving again short of such a
level, oil up 3% then 4%, restates its development.`,
  `A figure already reported moving again short of such a
level, oil up 3% then 4%, restates its development only within one market and
trading session. The same move in another market, or in a later session, is a
later occurrence: a selloff in London and then in New York is two developments.`);

/**
 * v8 says a reading is filed by the news it leads with, and nothing else
 * changes: v7 is kept byte-identical and one paragraph is appended.
 *
 * v5 and v7 made every later occurrence new, and the caller applied that to
 * whatever a sentence named, including a closing clause. From 14 to 16
 * November nearly every reading led "Nvidia reports results Nov 17, its first
 * since its CEO quit/resigned" and added one item after "as": investors urging
 * his return (1969), US draft chip limits for Southeast Asia (1997), the Nasdaq
 * down 2% (2008), President Trump backing his return (2009). Each opened a
 * development, so the timeline listed near-identical sentences one above the
 * other, and each opened at 6 in a five-day-old story, which `fatigued()`
 * barely discounts. The rater chose the lead; the judge files by it. A
 * closing-clause item that is real news still moves the page: a level two
 * clear of the development's usual one re-anchors it (`current.js`).
 */
const V8 = `${V7}

A reading is filed by the news its sentence leads with. When the lead restates
a recorded development, the reading reports that development even if a closing
clause ("as…", "after…", "while…") names something that happened later: a
clause added as context does not make a reading new. A result, vote or meeting
still to come is not an occurrence, so a reading that leads with the same
preview as a recorded development restates it.`;

const REGISTRY = {
  1: { label: 'same-development-or-new-v1', added: '2026-09-04', text: V1 },
  2: { label: 'story-vocabulary-v2', added: '2026-09-04', text: V2 },
  3: { label: 'same-story-merge-v3', added: '2026-09-25', text: V3 },
  4: { label: 'market-levels-v4', added: '2026-09-28', text: V4 },
  5: { label: 'one-occurrence-v5', added: '2026-10-11', text: V5 },
  6: { label: 'slug-names-story-v6', added: '2026-10-30', text: V6 },
  7: { label: 'market-session-v7', added: '2026-11-05', text: V7 },
  8: { label: 'lead-occurrence-v8', added: '2026-11-16', text: V8 },
};

export function judgeVersion() {
  return Math.max(...Object.keys(REGISTRY).map(Number));
}

export function renderJudgePrompt(version = judgeVersion()) {
  const entry = REGISTRY[version];
  if (!entry) {
    throw new Error(`Unknown judge prompt version: ${version}. Known: ${Object.keys(REGISTRY).join(', ')}`);
  }
  const digest = createHash('sha256').update(entry.text, 'utf8').digest('hex');
  return { version, label: entry.label, added: entry.added, text: entry.text, hash: digest.slice(0, 16) };
}

export function allJudgePrompts() {
  return Object.keys(REGISTRY)
    .map(Number)
    .sort((a, b) => a - b)
    .map((v) => renderJudgePrompt(v));
}

const iso = (value) => (value instanceof Date ? value.toISOString() : value);
const day = (value) => new Date(value).toISOString().slice(0, 10);
const minute = (value) => new Date(value).toISOString().slice(0, 16).replace('T', ' ');
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/**
 * The prior readings, grouped into the developments they reported.
 *
 * The judge is shown developments rather than every reading: fifty sentences
 * about one war is fifty ways to phrase the same question, and the answer has
 * to be the id of a development, so that is what it reads. Each group carries
 * the sentence that opened it and the latest restatement, which between them
 * say what the development is and how far it has run.
 *
 * A development can outlive the window its readings are drawn from: re-reports
 * inside it keep naming a root reported before it. Without that root, the group
 * read as if its earliest re-report were the event, dated then. On 12 October a
 * 147-hour-old Houthi strike on Riyadh's airport was offered that way, first
 * seen days after it happened, and a newer strike was filed under it. `roots`
 * supplies those roots (`priorRoots()` in db.js), so `first` and `first_at` are
 * the development's own first report wherever its re-reports fall.
 *
 * @param {Array<object>} priors ascending, oldest first, judged or not
 * @param {Map<number, object>} [roots] root rows not among `priors`, by id
 */
export function groupDevelopments(priors, roots = new Map()) {
  const present = new Set(priors.map((row) => row.id));
  const groups = new Map();
  let previousRoot = null;
  for (const row of priors) {
    // An unjudged row joins whatever the row before it reported: it never
    // starts a development of its own, because that would rejuvenate a story
    // on nothing more than a judge outage.
    const root = row.judge_version != null
      ? (row.development_of ?? row.id)
      : (previousRoot ?? row.id);
    previousRoot = root;
    const existing = groups.get(root);
    if (existing) {
      existing.latest = row.explanation;
      existing.latest_at = iso(row.created_at);
      existing.readings += 1;
      existing.story ??= row.story ?? null;
    } else {
      const outside = present.has(root) ? null : roots.get(root);
      groups.set(root, {
        id: root,
        story: row.story ?? outside?.story ?? null,
        first: outside?.explanation ?? row.explanation,
        first_at: iso(outside?.created_at ?? row.created_at),
        latest: row.explanation,
        latest_at: iso(row.created_at),
        readings: outside ? 2 : 1,
      });
    }
  }
  return [...groups.values()];
}

function renderPriors(groups) {
  if (groups.length === 0) return 'Recorded: nothing yet.';
  const lines = groups.map((g) => {
    const head = `[${g.id}] ${g.story ? `${g.story} · ` : ''}first seen ${g.first_at}, ${g.readings} reading${g.readings === 1 ? '' : 's'}`;
    const body = g.readings > 1 && g.latest !== g.first
      ? `    first: ${g.first}\n    latest (${g.latest_at}): ${g.latest}`
      : `    ${g.first}`;
    return `${head}\n${body}`;
  });
  return `Recorded developments:\n\n${lines.join('\n\n')}`;
}

/**
 * The stories already named, newest first, as a vocabulary to reuse.
 *
 * Listed apart from the developments because the two questions are separate:
 * which event this is, and what the thread it belongs to is called. Drawn from
 * a wider window than the developments, so a story quiet for two days keeps its
 * name when it returns rather than being renamed on the way back in.
 */
function renderStories(stories = []) {
  if (stories.length === 0) return 'Stories on record: none yet.';
  const lines = stories.slice(0, MAX_STORIES).map((s) => (s.sentences?.length
    ? `  ${s.story} · ${plural(s.sentences.length, 'reading')}, ${day(s.first_at)} to ${day(s.latest_at)}`
    : `  ${s.story}${s.latest ? ` — ${s.latest}` : ''}`));
  return `Stories on record:\n${lines.join('\n')}`;
}

/**
 * Every reading filed under each story on record, oldest first: what a story
 * is, in full, for deciding whether two names are one story. Listed last, after
 * the developments, and each reading once — the developments above quote only
 * the first and latest sentence of each. One sentence per name once made the
 * Trump-Xi trade summit read as the Iran war, because its last reading was
 * about Hormuz.
 */
function renderStoryReadings(stories = []) {
  const listed = stories.slice(0, MAX_STORIES).filter((s) => s.sentences?.length);
  if (listed.length === 0) return null;
  const blocks = listed.map((s) => [`${s.story}:`,
    ...s.sentences.map((r) => `  ${minute(r.at)} ${r.text}`)].join('\n'));
  return `Readings by story, oldest first:\n\n${blocks.join('\n\n')}`;
}

/** The message the judge is sent, kept out of the call so a test can read it. */
export function judgeMessage({ score, explanation, created_at, priors = [], stories = [], roots }) {
  return [
    judgeContext({ priors, stories, roots }),
    '',
    `New reading (${iso(created_at) ?? 'now'}), scored ${score}:`,
    explanation,
  ].join('\n');
}

/** Everything in the judge message but the new reading: the prompt, then the
 *  record — the story names and the recorded developments. */
function judgeContext({ priors = [], stories = [], roots }) {
  return [renderJudgePrompt().text, '', judgeRecord({ priors, stories, roots }).text].join('\n');
}

/** The ids the answer is allowed to name. */
function knownRoots(priors) {
  return new Set(groupDevelopments(priors).map((g) => g.id));
}

/**
 * What the judge compares a reading against: the story names on record and
 * the developments recorded over `PRIOR_HOURS`. Data only — the judge prompt
 * itself is part of the caller instructions, like the rating prompt — so a
 * caller fetches this after it has scored and written, and the history cannot
 * steer either. `roots` are the ids the text lists, the only ids an answer may
 * name.
 */
export function judgeRecord({ priors = [], stories = [], roots } = {}) {
  const groups = groupDevelopments(priors, roots).slice(-MAX_PRIORS);
  const readings = renderStoryReadings(stories);
  return {
    text: [renderStories(stories), '', renderPriors(groups),
      ...(readings ? ['', readings] : [])].join('\n'),
    roots: groups.map((g) => g.id),
  };
}

/**
 * The readings a judgement of `reading` is made against: those stored before
 * it, over the `PRIOR_HOURS` before it. The backfill judges a stored reading
 * against the record as it stood when the reading arrived, not as it stands now.
 *
 * @param {Array<object>} rows ascending, oldest first
 */
export function priorsBefore(rows, reading) {
  const at = Date.parse(iso(reading.created_at));
  return rows.filter((row) => {
    if (row.id === reading.id) return false;
    const t = Date.parse(iso(row.created_at));
    return (t < at || (t === at && row.id < reading.id)) && at - t <= PRIOR_HOURS * 3600_000;
  });
}

/** The columns stored when no judgement was made, and why. */
function unjudged(note) {
  return {
    story: null,
    development_of: null,
    judge_version: null,
    judge_model: null,
    judge_note: String(note).slice(0, 120),
    judge_cost_usd: null,
  };
}

/**
 * A caller's answer about its own reading, as the columns to store. Never
 * throws.
 *
 * The version stamped is the server's own. The caller echoes the judge prompt
 * version it read only so that an answer to a retired version is refused: its
 * claim can stop a judgement being stored, never decide what is stored. An id
 * the record did not list is a miss, not a finding, exactly as it is for the
 * server-side judge. `judge_model` says `caller`, because which model answered
 * is the caller's claim and is not recorded.
 */
export function callerJudgement(answer, { version = judgeVersion(), roots = [] } = {}) {
  const task = { version, roots };
  if (answer === undefined || answer === null) return unjudged('no judgement sent');
  let parsed;
  let object;
  try {
    object = typeof answer === 'string' ? JSON.parse(answer) : answer;
    if (Number(object?.judge_version) !== task.version) {
      return unjudged(`judge prompt version ${object?.judge_version ?? 'missing'}, current is ${task.version}`);
    }
    // Required rather than defaulted: a missing id must not read as "new".
    if (!('development_of' in object)) return unjudged('development_of is required: an id, or null for new');
    parsed = normalizeJudgement(object);
  } catch (err) {
    return unjudged(`caller judgement unusable: ${String(err?.message ?? err)}`);
  }
  if (parsed.development_of !== null && !task.roots.includes(parsed.development_of)) {
    return unjudged(`caller named an unknown development ${parsed.development_of}`);
  }
  return {
    story: parsed.story,
    development_of: parsed.development_of,
    judge_version: task.version,
    judge_model: 'caller',
    judge_note: parsed.note,
    judge_cost_usd: null,
    // Not a column: a proposed merge, which the server weighs on its own.
    ...(object.same_story !== undefined ? { same_story: object.same_story } : {}),
  };
}

/**
 * The sentence is labelled new when a judgement placed the reading and it
 * opened a development of its own. An unjudged reading is not new: an outage
 * must not masquerade as a fresh story.
 */
export function opensDevelopment(reading) {
  return reading.judge_version != null && reading.development_of == null;
}

function parseJudgement(text) {
  const match = String(text ?? '').match(/\{[\s\S]*\}/);
  if (!match) throw new Error(`no JSON object in judge reply: ${String(text ?? '').slice(0, 200)}`);
  return normalizeJudgement(JSON.parse(match[0]));
}

function normalizeJudgement(parsed) {
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('judgement must be an object');
  }
  const raw = parsed.development_of;
  // "new" is accepted beside null because a query string cannot carry a null.
  const development_of = raw === null || raw === undefined || raw === '' || raw === 'new' || raw === 'null'
    ? null : Number(raw);
  if (development_of !== null && !Number.isInteger(development_of)) {
    throw new Error(`development_of must be an integer id or null, got ${JSON.stringify(raw)}`);
  }
  const slug = String(parsed.story ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const note = String(parsed.note ?? '').replace(/\s+/g, ' ').trim();
  return {
    development_of,
    story: slug ? slug.slice(0, 40) : null,
    note: note ? note.slice(0, 120) : null,
  };
}

/**
 * The mock judge, for tests and `NEWSWORTHY_MOCK=1`.
 *
 * Deterministic and free: a reading joins the development of the prior reading
 * whose sentence shares the most content words, when that overlap clears a
 * threshold. It is the similarity rule that was measured and rejected for
 * production — it cannot see a new development inside a running story — which
 * is exactly what makes it a good stand-in: the tests that matter drive the
 * grouping directly rather than relying on it.
 */
const MOCK_THRESHOLD = 0.12;

export function mockJudgement({ explanation, priors = [], stories = [] }) {
  let best = null;
  let bestSim = 0;
  for (const row of priors) {
    const sim = similarity(explanation, row.explanation);
    if (sim > bestSim) {
      bestSim = sim;
      best = row;
    }
  }
  if (!best || bestSim < MOCK_THRESHOLD) {
    // A new development still takes an existing story's name when it plainly
    // belongs to one — the same rule the real judge is given, so a test can
    // exercise it rather than only the prompt wording.
    const named = stories.find((s) => s.story && similarity(explanation, s.latest) >= MOCK_THRESHOLD);
    const [word] = [...contentWords(explanation)];
    return {
      development_of: null,
      story: named?.story ?? word ?? 'story',
      note: named ? `mock: new development in ${named.story}` : 'mock: no similar prior reading',
    };
  }
  const groups = groupDevelopments(priors);
  const root = groups.find((g) => g.id === best.id)
    ?? groups.find((g) => g.id === (best.judge_version != null ? best.development_of ?? best.id : best.id));
  const [word] = [...contentWords(best.explanation)];
  return {
    development_of: root?.id ?? best.development_of ?? best.id,
    story: root?.story ?? word ?? 'story',
    note: `mock: ${bestSim.toFixed(2)} word overlap`,
  };
}

/**
 * A backstop, not a budget: adaptive thinking counts toward `max_tokens`, so a
 * tight limit cut replies off mid-thought and stored them unjudged. A reply that
 * still reaches it is stored unjudged with a note saying so (`judgementFromReply`).
 */
export const JUDGE_MAX_TOKENS = 16000;

async function callJudge({ model, message }) {
  const client = new Anthropic();
  return client.messages.create({
    model,
    max_tokens: JUDGE_MAX_TOKENS,
    // No tools: this reads sentences already stored and never searches. The
    // effort is low because the question is a comparison, not a judgement call
    // about the news itself.
    output_config: { effort: 'low' },
    messages: [{ role: 'user', content: message }],
  });
}

/**
 * Judge one reading. Never throws.
 *
 * Returns the columns to store. `judge_version` is null when no judgement was
 * made — a failed call, an unparseable reply, an answer naming an id that was
 * not offered — and `judge_note` says why, so an outage is visible in the admin
 * table rather than appearing as a run of new developments.
 */
export async function judgeReading({
  score,
  explanation,
  created_at,
  priors = [],
  stories = [],
  roots,
  model,
  mock = process.env.NEWSWORTHY_MOCK === '1',
} = {}) {
  if (mock) {
    const answer = mockJudgement({ explanation, priors, stories });
    return {
      story: answer.story,
      development_of: answer.development_of,
      judge_version: judgeVersion(),
      judge_model: 'mock-judge',
      judge_note: answer.note,
      judge_cost_usd: 0,
    };
  }

  model ??= (await effectiveConfig()).judgeModel;
  const message = judgeMessage({ score, explanation, created_at, priors, stories, roots });
  let response;
  try {
    response = await callJudge({ model, message });
  } catch (err) {
    const note = `judge call failed: ${String(err?.message ?? err)}`;
    console.warn(note);
    return unjudged(note);
  }

  return judgementFromReply(response, { priors, model });
}

/**
 * The columns to store for the judge's reply. Never throws.
 *
 * A reply cut off at `max_tokens` or refused is unjudged, with a note naming the
 * stop reason, rather than parsed: a truncated reply can hold no answer, or a
 * partial one.
 */
export function judgementFromReply(response, { priors = [], model } = {}) {
  if (response?.stop_reason === 'max_tokens') {
    const note = `judge reply cut off at max_tokens (${JUDGE_MAX_TOKENS})`;
    console.warn(note);
    return unjudged(note);
  }
  if (response?.stop_reason === 'refusal') {
    const note = `judge refused: ${response.stop_details?.category ?? 'no category given'}`;
    console.warn(note);
    return unjudged(note);
  }
  try {
    const text = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n');
    const answer = parseJudgement(text);
    // An id the judge was not offered is not a finding, it is a miss: taking it
    // would anchor the reading to a development that may not exist.
    const roots = knownRoots(priors);
    if (answer.development_of !== null && !roots.has(answer.development_of)) {
      const note = `judge named an unknown development ${answer.development_of}`;
      console.warn(note);
      return unjudged(note);
    }
    const usage = {
      inputTokens: response.usage?.input_tokens ?? 0,
      outputTokens: response.usage?.output_tokens ?? 0,
    };
    return {
      story: answer.story,
      development_of: answer.development_of,
      judge_version: judgeVersion(),
      judge_model: response.model ?? model,
      judge_note: answer.note,
      judge_cost_usd:
        estimateCostUsd({ model: response.model, ...usage })
        ?? estimateCostUsd({ model, ...usage }),
    };
  } catch (err) {
    const note = `judge reply unusable: ${String(err?.message ?? err)}`;
    console.warn(note);
    return unjudged(note);
  }
}
