import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  allJudgePrompts, callerJudgement, groupDevelopments, judgeMessage, judgeReading, judgeRecord, judgeVersion,
  judgementFromReply, JUDGE_MAX_TOKENS, mockJudgement, renderJudgePrompt, similarity, PRIOR_HOURS, priorsBefore,
} from '../src/story.js';
import { LOOKBACK_HOURS } from '../src/current.js';
import { ADMIN_TOKEN, CALLER_TOKEN, PORTS, caller, withServer } from './with-server.js';

const HOUR = 3600_000;
const at = (h) => new Date(Date.now() - h * HOUR).toISOString();

const row = (id, explanation, extra = {}) => ({
  id, explanation, score: 5, created_at: at(48 - id), judge_version: 1, ...extra,
});

test('prior readings are grouped into the developments they reported', () => {
  const groups = groupDevelopments([
    row(1, 'Strikes resume on Larak Island', { development_of: null, story: 'iran-war' }),
    row(2, 'Larak Island strikes continue overnight', { development_of: 1 }),
    row(3, 'Glacier collapse floods Nepal', { development_of: null, story: 'nepal-floods' }),
    row(4, 'Larak strikes draw missile reply', { development_of: 1 }),
  ]);
  assert.deepEqual(groups.map((g) => g.id), [1, 3]);
  assert.equal(groups[0].readings, 3);
  assert.equal(groups[0].first, 'Strikes resume on Larak Island');
  assert.equal(groups[0].latest, 'Larak strikes draw missile reply', 'and how far it has run');
  assert.equal(groups[0].story, 'iran-war', 'the slug survives on the group');
});

test('an unjudged prior joins the reading before it rather than opening a development', () => {
  // A judge outage must not read, later, as a story breaking afresh every hour.
  const groups = groupDevelopments([
    row(1, 'Strikes resume', { development_of: null }),
    { id: 2, explanation: 'Strikes continue', score: 5, created_at: at(3) }, // no judge_version
    { id: 3, explanation: 'Strikes continue still', score: 5, created_at: at(2) },
  ]);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].id, 1);
  assert.equal(groups[0].readings, 3);
});

test('the message shows the developments, the new sentence, and nothing else', () => {
  const message = judgeMessage({
    score: 6,
    explanation: 'Iran strikes Kuwait for a second night',
    created_at: at(0),
    priors: [
      row(1, 'Strikes resume on Larak Island', { development_of: null, story: 'iran-war' }),
      row(2, 'Larak strikes continue', { development_of: 1 }),
    ],
  });
  assert.match(message, /\[1\]/, 'the id the answer may name');
  assert.match(message, /iran-war/);
  assert.match(message, /Iran strikes Kuwait for a second night/);
  assert.match(message, /scored 6/);
  assert.doesNotMatch(message, /\[2\]/, 'a restatement is not an id the judge may pick');
});

test('the judge prompt is a specification, not a set of orders', () => {
  // Same constraint the caller instructions carry, for the same reason: a
  // summarising fetch tool reads a page of "you must" as orders to itself. A
  // prompt is not fetched by a tool, but the rule is cheap and the failure it
  // prevents is expensive, so the whole prompt surface keeps one voice.
  const { text } = renderJudgePrompt();
  assert.doesNotMatch(text, /\byou (must|should|will|need)\b/i);
  // Each version appends one paragraph to the last; v5 took it past the 2,500
  // this once was, and v7 past 3,000 (its sentence could not fit the 18 left,
  // and tightening wording v1 to v6 share would cost their comparability),
  // and v8's paragraph past 3,200 for the same reason.
  // A cap still keeps growth a decision rather than a drift.
  assert.ok(text.length < 3700, `judge prompt is ${text.length} characters`);
  assert.match(text, /development_of/, 'and it names the field it wants back');
});

test('judge prompts are append-only, pinned by hash', () => {
  // A stored judgement names the version that produced it. Editing a published
  // version would reinterpret readings already recorded, silently.
  const pins = { 1: '7b2971d31e2b3a2b', 2: '6b3fab61e669b659', 3: 'a58d75edcb5fa60c', 4: '8c5c784935a6da52', 5: '2aa2059729dcee6f', 6: '283696c11d9ccac2', 7: '36f0717d02bc13b7', 8: '62b58902a1dacd0b' };
  const prompts = allJudgePrompts();
  assert.deepEqual(prompts.map((p) => p.version), Object.keys(pins).map(Number),
    'every published version is pinned here');
  for (const prompt of prompts) {
    assert.equal(prompt.hash, pins[prompt.version],
      `judge prompt v${prompt.version} changed: add the next version, never edit a published one`);
  }
});

test('the judge is shown the names already in use, and told to reuse them', () => {
  // v1 mentioned the rule once, at the end, and left the names scattered inline
  // one per development. Over 231 real readings that produced four names for
  // one story — hormuz-threat, iran-war, iran-nuclear, hormuz-conflict — and
  // the reading that coined the second had the first in front of it at the
  // time, so a name seen in passing is not enough to get it reused.
  const message = judgeMessage({
    score: 5,
    explanation: 'Iran struck Kuwait overnight',
    created_at: at(0),
    stories: [{ story: 'iran-war', latest: 'Strikes resume on Larak Island' }],
    priors: [row(1, 'Strikes resume on Larak Island', { development_of: null, story: 'iran-war' })],
  });
  assert.match(message, /Stories on record:/);
  assert.match(message, /iran-war — Strikes resume on Larak Island/);
  assert.match(renderJudgePrompt().text, /verbatim/, 'and the rule sits with the list');

  const empty = judgeMessage({ score: 5, explanation: 'x', created_at: at(0) });
  assert.match(empty, /Stories on record: none yet/, 'an empty vocabulary says so');
});

test('every reading of each story is in the record, once, after the developments', () => {
  // On 2026-09-26 us-china-trade, the Trump-Xi summit, was listed only by its
  // latest line, about Hormuz, beside iran-war, and a caller merged the two.
  const sentences = [
    { at: at(48), text: 'Trump hosted Xi and both extended their trade truce.' },
    { at: at(30), text: 'Xi toured a Boeing plant on the second day of his visit.' },
    { at: at(20), text: 'Trump and Xi ended their summit with no deal to reopen Hormuz.' },
  ];
  const { text } = judgeRecord({
    stories: [{ story: 'us-china-trade', sentences, first_at: at(48), latest_at: at(20) }],
    priors: [row(1, 'Strikes on Larak Island', { development_of: null, story: 'iran-war' })],
  });
  assert.match(text, /^ {2}us-china-trade · 3 readings, \d{4}-\d\d-\d\d to \d{4}-\d\d-\d\d$/m,
    'the list of names carries counts, not sentences');
  assert.ok(text.indexOf('Recorded developments') < text.indexOf('Readings by story'),
    'the long history comes last');
  for (const { text: sentence } of sentences) {
    assert.equal(text.split(sentence).length - 1, 1, `${sentence} appears exactly once`);
  }
  assert.match(text, /us-china-trade:\n {2}\d{4}-\d\d-\d\d \d\d:\d\d Trump hosted Xi/, 'oldest first, dated');
});

test('v2 changed the naming and nothing about the developments', () => {
  // Which development a reading reports is judged by the same text in both, so
  // readings judged under either version stay comparable.
  const [v1, v2] = allJudgePrompts();
  const upTo = (text) => text.slice(0, text.indexOf('The id is one of the ids'));
  assert.equal(upTo(v2.text), upTo(v1.text));
  assert.notEqual(v1.text, v2.text);
});

test('v3 adds the same-story pair and keeps v2 whole', () => {
  // A name coined twice used to be permanent. v3 lets any answer say two names
  // on record are one story; everything v2 says is kept byte for byte, so which
  // development a reading reports is judged by the same text.
  const [, v2, v3] = allJudgePrompts();
  assert.ok(v3.text.startsWith(v2.text), 'v2 verbatim, then one paragraph');
  assert.match(v3.text.slice(v2.text.length), /"same_story"/);
  assert.match(v3.text, /never for two stories that are related/, 'one story under two names, not related stories');
});

test('v4 makes a market reaching a level a development and keeps v3 whole', () => {
  // Since rating prompt v18 the score is market risk, but reading 827, "US
  // borrowing costs hit their highest since 2007", was judged added detail on
  // a two-day-old development. v3 is kept byte for byte and one paragraph added.
  const [, , v3, v4] = allJudgePrompts();
  assert.ok(v4.text.startsWith(v3.text), 'v3 verbatim, then one paragraph');
  const added = v4.text.slice(v3.text.length);
  assert.match(added, /highest or lowest in years, is a new development/, 'a multi-year level counts');
  assert.match(added, /moving again short of such a\nlevel, oil up 3% then 4%, restates its development/,
    'a figure moving again does not, unless it reaches such a level');
  assert.match(added, /under the slug of the\nstory that moved it/, 'and it stays in the story behind it');
});

test('v5 says a development is one occurrence and keeps v4 whole', () => {
  // v1 never said what makes two readings one development, so the judge matched
  // on subject: later, deadlier Houthi strikes on Riyadh's airport were filed
  // under a 6 October strike there. v5 states identity in general rather than
  // naming that case. v4 is kept byte for byte and one paragraph added.
  const [, , , v4, v5] = allJudgePrompts();
  assert.ok(v5.text.startsWith(v4.text), 'v4 verbatim, then one paragraph');
  const added = v5.text.slice(v4.text.length);
  assert.match(added, /^\n\nA development is one occurrence\./, 'identity, stated first');
  assert.match(added, /share a subject, a party, a\nplace or a kind of event still report different developments/, 'a shared subject is not identity');
  assert.match(added, /happened after a recorded development\nwas first seen is a later occurrence, not added detail on it/, 'timing separates occurrences');
  assert.doesNotMatch(added, /strike|attack|airport|Houthi/i, 'a rule, not the case that prompted it');
});

test('v6 says a slug is taken back only for what it names and keeps v5 whole', () => {
  // korea-stocks, coined for a fall in Seoul, took three weeks of AI-spending
  // news by association, and the page labelled an Amazon sentence "Korea
  // Stocks". v6 applies v3's limit on a merge to filing. v5 is kept byte for
  // byte and one paragraph added.
  const [, , , , v5, v6] = allJudgePrompts();
  assert.ok(v6.text.startsWith(v5.text), 'v5 verbatim, then one paragraph');
  const added = v6.text.slice(v5.text.length);
  assert.match(added, /^\n\nA slug on record is taken back only by a reading about what it names,/, 'the rule, stated first');
  assert.match(added, /never by one that is merely related to it, shares its cause or moves with it/,
    'related is not the story, as v3 says of a merge');
  assert.doesNotMatch(added, /korea|amazon|seoul|\bAI\b/i, 'a rule and a general example, not the case that prompted it');
});

test('v7 makes a market move one market in one session and keeps v6 otherwise whole', () => {
  // v4's "oil up 3% then 4%" let the caller file "US chip stocks fell 11%"
  // under a selloff that had paused trading in Seoul eleven hours earlier,
  // "the same selloff deepening", and the page showed 4 while readings said 8.
  // v7 extends that one sentence in place rather than appending a paragraph
  // that would contradict it; every other byte of v6 is kept.
  const v6 = renderJudgePrompt(6).text;
  const v7 = renderJudgePrompt(7).text;
  const old = 'oil up 3% then 4%, restates its development.';
  const at = v6.indexOf(old);
  assert.ok(at > 0 && v7.startsWith(v6.slice(0, at + old.length - 1)), 'v6 verbatim up to the sentence it extends');
  const tail = v6.slice(at + old.length);
  assert.ok(v7.endsWith(tail), 'and verbatim after it');
  const added = v7.slice(at + old.length - 1, v7.length - tail.length);
  assert.match(added, /^ only within one market and\ntrading session\./, 'a restatement is bounded by market and session');
  assert.match(added, /another market, or in a later session, is a\nlater occurrence/, 'beyond them it is a later occurrence');
  assert.doesNotMatch(added, /korea|seoul|wall street|chip|\bAI\b/i, 'a rule and a general example, not the case that prompted it');
});

test('v8 files a reading by the news it leads with and keeps v7 whole', () => {
  // From 14 to 16 November nearly every reading led with one results preview
  // and added an item after "as"; v5 and v7 made each item a later
  // occurrence, so each opened a development and the timeline listed the
  // same sentence again and again. v7 is kept byte for byte and one
  // paragraph added.
  const v7 = renderJudgePrompt(7).text;
  const v8 = renderJudgePrompt(8).text;
  assert.ok(v8.startsWith(v7), 'v7 verbatim, then one paragraph');
  const added = v8.slice(v7.length);
  assert.match(added, /^\n\nA reading is filed by the news its sentence leads with\./, 'the rule, stated first');
  assert.match(added, /a\nclause added as context does not make a reading new/, 'a closing clause is context');
  assert.match(added, /still to come is not an occurrence/, 'a preview is not an occurrence');
  assert.doesNotMatch(added, /nvidia|huang|trump|chip|\bAI\b/i, 'a rule, not the case that prompted it');
  assert.equal(judgeVersion(), 8, 'and v8 is what new readings are judged by');
});

test('a development whose first report has left the window is shown as first reported', () => {
  // On 12 October a 147-hour-old root was offered by its re-reports alone:
  // "first seen" days after the event, with a later attack as its first
  // sentence, so the next attack matched it. The root comes back by id.
  const priors = [
    row(10, 'Houthis strike Riyadh airport again, killing three', { development_of: 1 }),
    row(11, 'Saudi-led forces hit Houthi targets', { development_of: null, story: 'iran-war' }),
  ];
  const roots = new Map([[1, { id: 1, explanation: 'Houthis say they struck Riyadh airport',
    created_at: '2026-10-06T01:04:30.000Z', story: 'iran-war' }]]);
  const [old] = groupDevelopments(priors, roots);
  assert.equal(old.id, 1);
  assert.equal(old.first, 'Houthis say they struck Riyadh airport', 'the root, not its earliest re-report');
  assert.equal(old.first_at, '2026-10-06T01:04:30.000Z', 'dated when it was first reported');
  assert.equal(old.latest, 'Houthis strike Riyadh airport again, killing three');
  const { text } = judgeRecord({ priors, roots });
  assert.match(text, /\[1\] iran-war · first seen 2026-10-06T01:04:30\.000Z/);
  assert.match(text, /first: Houthis say they struck Riyadh airport\n {4}latest \(/, 'both sentences shown');
  // Without the root, the old shape: the re-report stands in for the event.
  assert.equal(groupDevelopments(priors)[0].first, 'Houthis strike Riyadh airport again, killing three');
});

test('a new development still takes an existing story name', () => {
  // The failure this fixes is not about which development a reading reports: it
  // is a genuinely new development handed a brand-new name for a story already
  // on record.
  const answer = mockJudgement({
    explanation: 'Iran strikes in Kuwait widen the Iran conflict',
    priors: [],
    stories: [{ story: 'iran-war', latest: 'US strikes Larak Island in Iran' }],
  });
  assert.equal(answer.development_of, null, 'a new development');
  assert.equal(answer.story, 'iran-war', 'under the name already in use');
  assert.match(answer.note, /iran-war/);
});

test('the mock judge groups by shared words, and says so', async () => {
  const priors = [
    row(1, 'Strikes resume on Larak Island in Iran', { development_of: null, story: 'iran-war' }),
  ];
  const same = mockJudgement({ explanation: 'Larak Island strikes in Iran resume overnight', priors });
  assert.equal(same.development_of, 1);
  assert.match(same.note, /overlap/);

  const fresh = mockJudgement({ explanation: 'A volcano erupted in Iceland', priors });
  assert.equal(fresh.development_of, null, 'nothing in common is a new development');
});

test('a judgement is stored with its version, or the reading is stored unjudged', async () => {
  const judged = await judgeReading({
    score: 5, explanation: 'Larak Island strikes resume', created_at: at(0), mock: true,
    priors: [row(1, 'Strikes on Larak Island', { development_of: null, story: 'iran-war' })],
  });
  assert.equal(judged.development_of, 1);
  assert.equal(judged.judge_version, judgeVersion());
  assert.equal(judged.judge_model, 'mock-judge');

  // No API key and no mock: the call fails, and the reading is still storable.
  // A judge outage is never a rejection and never a lost reading.
  const failed = await judgeReading({
    score: 5, explanation: 'Something happened', created_at: at(0), priors: [],
    mock: false, model: 'claude-opus-5',
  });
  assert.equal(failed.judge_version, null, 'unjudged, not guessed');
  assert.equal(failed.development_of, null);
  assert.match(failed.judge_note, /judge/);
});

test('a judge reply cut off or refused is stored unjudged, saying why', () => {
  // Adaptive thinking counts toward max_tokens: the limit is a backstop, not a squeeze.
  assert.ok(JUDGE_MAX_TOKENS >= 16000);
  const priors = [row(1, 'Strikes on Larak Island', { development_of: null, story: 'iran-war' })];
  const reply = (stop_reason, text, extra = {}) => ({
    stop_reason, model: 'claude-opus-5', usage: { input_tokens: 100, output_tokens: 20 },
    content: [{ type: 'text', text }], ...extra,
  });
  const answer = '{"development_of": 1, "story": "iran-war", "note": "same strikes"}';

  const judged = judgementFromReply(reply('end_turn', answer), { priors, model: 'claude-opus-5' });
  assert.equal(judged.development_of, 1);
  assert.equal(judged.judge_version, judgeVersion());

  // Even a parseable answer is not taken from a cut-off reply.
  const cut = judgementFromReply(reply('max_tokens', answer), { priors, model: 'claude-opus-5' });
  assert.equal(cut.judge_version, null);
  assert.equal(cut.development_of, null);
  assert.match(cut.judge_note, /cut off at max_tokens/);

  const refused = judgementFromReply(reply('refusal', '', { stop_details: { category: 'cyber' } }),
    { priors, model: 'claude-opus-5' });
  assert.equal(refused.judge_version, null);
  assert.match(refused.judge_note, /judge refused: cyber/);
});

test('similarity is symmetric and bounded', () => {
  assert.equal(similarity('a flood in nepal', 'a flood in nepal'), 1);
  assert.equal(similarity('flood in nepal', 'tariffs on steel'), 0);
  assert.equal(similarity('flood in nepal', 'nepal flood toll rises'),
    similarity('nepal flood toll rises', 'flood in nepal'));
});

test('the caller fetches the record, and its answer travels with the reading', async () => {
  await withServer({ port: PORTS.storyIngest }, async (base) => {
    const submit = caller(base);
    const first = await submit(5, 'Tariff round opens on steel imports', { story: 'tariff-round' });
    assert.equal(first.status, 201);
    assert.equal(first.body.development, 'new', 'stored already judged');
    assert.equal(first.body.story, 'tariff-round');
    assert.match(first.record, /^Stories on record:/m);
    assert.doesNotMatch(first.record, /A news rating service/, 'data only: the judge prompt is in the instructions');

    const same = await submit(5, 'Tariff round on steel imports widens', { answer: 'same', story: 'tariff-round' });
    assert.equal(same.body.development, 'same');
    assert.match(same.record, new RegExp(`^\\[${first.body.id}\\] tariff-round`, 'm'),
      'the recorded development is listed by id, with its story');

    // The record is read-only and gated like the rest of the caller API.
    assert.equal((await fetch(`${base}/api/developments`)).status, 401);

    // Every refusal stores the reading unjudged and says why; none is a rejection.
    const post = (body) => fetch(`${base}/api/readings`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-newsworthy-token': CALLER_TOKEN },
      body: JSON.stringify(body),
    }).then(async (r) => ({ status: r.status, body: await r.json() }));
    const version = judgeVersion();
    for (const [judgement, why] of [
      [{ judge_version: version, development_of: 99999 }, 'an id the task did not list'],
      [{ judge_version: version - 1, development_of: null }, 'an answer to a retired version'],
      [undefined, 'no answer at all'],
    ]) {
      const out = await post({ score: 5, explanation: 'Tariff talks stall.', judgement });
      assert.equal(out.status, 201, why);
      assert.equal(out.body.development, 'unjudged', why);
      assert.ok(out.body.judge_note, `${why} says so`);
    }

  });
});

test('the backfill judges stored readings oldest first, and stops when done', async () => {
  await withServer({ port: PORTS.storyBackfill, env: { ADMIN_TOKEN } }, async (base) => {
    const admin = (path, init = {}) =>
      fetch(`${base}${path}`, { ...init, headers: { 'x-admin-token': ADMIN_TOKEN } });

    // The server seeds one mock reading at startup, so there is always at least
    // one row to judge even before these.
    for (const [score, text] of [[4, 'Ferry+strike+halts+crossings'], [5, 'Ferry+strike+enters+day+two']]) {
      await fetch(`${base}/api/readings`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-newsworthy-token': CALLER_TOKEN },
        body: JSON.stringify({ score, explanation: text.replaceAll('+', ' ') }),
      });
    }

    let guard = 0;
    let body;
    do {
      body = await (await admin('/api/admin/judge?limit=50', { method: 'POST' })).json();
      guard += 1;
    } while (body.remaining && guard < 10);
    assert.equal(body.remaining, false, 'every stored reading has a judgement');

    const again = await (await admin('/api/admin/judge?limit=50', { method: 'POST' })).json();
    assert.equal(again.attempted, 0, 'and running it again judges nothing twice');
  });
});

test('the admin board carries the live stories, and the runs table their slugs', async () => {
  await withServer({ port: PORTS.storyBoard, env: { ADMIN_TOKEN, NEWSWORTHY_NO_SCHEDULER: '1' } }, async (base) => {
    const submit = caller(base);
    await submit(4, 'Tariff round opens on steel imports', { story: 'tariff' });
    await submit(4, 'Tariff round on steel widens again', { answer: 'same', story: 'tariff' });
    await submit(8, 'Volcano erupts in Iceland closing airspace', { story: 'volcano' });
    const body = await (await fetch(`${base}/api/admin/history?hours=24`, {
      headers: { 'x-admin-token': ADMIN_TOKEN },
    })).json();

    assert.equal(body.stories.length, 2, 'two stories are live');
    const [loudest] = body.stories;
    assert.equal(loudest.displayed, 8);
    assert.equal(loudest.leading, true, 'and the loudest is the one on the front page');
    assert.equal(loudest.developments[0].readings, 1);
    assert.match(loudest.developments[0].latest, /Volcano/);
    assert.ok(loudest.developments[0].since, 'each development is dated');

    // The runs table reads its story from the reading's own row. It showed an
    // empty column until recentAttempts() selected the judge's columns.
    const row = body.attempts.find((r) => /Volcano/.test(r.explanation ?? ''));
    assert.ok('story' in row, 'the row carries its own slug');
    assert.equal(row.judge_version, judgeVersion(), 'judged by the live version');
    assert.equal(row.development_of, null, 'and says it opened a development');
  });
});

test('the half-life is a setting, and the chart replays whichever is set', async () => {
  await withServer({ port: PORTS.storySettings, env: { ADMIN_TOKEN } }, async (base) => {
    const admin = (path, init = {}) =>
      fetch(`${base}${path}`, {
        ...init,
        headers: { 'x-admin-token': ADMIN_TOKEN, 'content-type': 'application/json' },
      });

    const before = await (await admin('/api/admin/settings')).json();
    assert.equal(before.half_life_hours, 48, 'two days by default');
    assert.ok(before.half_lives.some((h) => h.hours === 24));
    assert.equal(before.half_lives.find((h) => h.hours === 48).label, 'two days');
    assert.ok(before.judge_model);
    assert.equal(before.cron_tick_minutes, 60, 'the tick vercel.json schedules, not the old 15');
    assert.equal(before.cron_tick_offset_minutes, 8);

    assert.equal(before.story_half_life_days, 90, 'stories fade over three months by default');
    assert.ok(before.story_half_lives.some((d) => d.days === 30));
    assert.equal(before.story_half_lives.find((d) => d.days === 90).label, 'three months');

    const saved = await (await admin('/api/admin/settings', {
      method: 'POST',
      body: JSON.stringify({ halfLifeHours: 24, storyHalfLifeDays: 30, judgeModel: 'claude-sonnet-5' }),
    })).json();
    assert.equal(saved.half_life_hours, 24);
    assert.equal(saved.story_half_life_days, 30);
    assert.equal(saved.judge_model, 'claude-sonnet-5');

    const history = await (await admin('/api/admin/history?hours=24')).json();
    assert.equal(history.half_life_hours, 24, 'the chart draws what is set, not a constant');
    assert.equal(history.story_half_life_days, 30);

    const badStory = await admin('/api/admin/settings', {
      method: 'POST', body: JSON.stringify({ storyHalfLifeDays: 5 }),
    });
    assert.equal(badStory.status, 400);
    assert.match((await badStory.json()).error, /Story half-life must be one of/);

    const bad = await admin('/api/admin/settings', {
      method: 'POST', body: JSON.stringify({ halfLifeHours: 5 }),
    });
    assert.equal(bad.status, 400);
    assert.match((await bad.json()).error, /Half-life must be one of/);
  });
});

test('the judge message is the judge prompt, then the record the caller fetches, then the reading', () => {
  const priors = [
    row(1, 'Strikes hit Larak Island', { story: 'iran-war' }),
    row(2, 'Strikes on Larak continue', { development_of: 1, story: 'iran-war' }),
  ];
  const record = judgeRecord({ priors, stories: [] });
  const full = judgeMessage({ score: 5, explanation: 'Larak strikes resume.', created_at: at(0), priors, stories: [] });
  assert.equal(full.slice(0, full.lastIndexOf('\n\nNew reading (')), `${renderJudgePrompt().text}\n\n${record.text}`,
    'the caller answers with what the server-side judge would see');
  assert.deepEqual(record.roots, [1]);
});

test("a caller's answer is checked against the record, and the version stamped is the server's", () => {
  const task = { version: 2, roots: [1, 7] };
  const same = callerJudgement({ judge_version: 2, development_of: '7', story: 'Iran War', note: 'same strikes' }, task);
  assert.deepEqual(same, {
    story: 'iran-war', development_of: 7, judge_version: 2, judge_model: 'caller',
    judge_note: 'same strikes', judge_cost_usd: null,
  });
  assert.equal(callerJudgement({ judge_version: '2', development_of: 'new', story: 'x' }, task).development_of, null, '"new" is null');
  assert.equal(callerJudgement({ judge_version: 2, development_of: null, story: 'x' }, task).judge_version, 2, 'a new development is judged');
  for (const [answer, why] of [
    [{ judge_version: 2, development_of: 3 }, 'an id the task did not offer'],
    [{ judge_version: 2, development_of: 'seven' }, 'an id that is not one'],
    [{ judge_version: 1, development_of: 7 }, 'a task from a retired version'],
    [{ development_of: 7 }, 'no version: the task it answers is unknown'],
    [{ judge_version: 2, story: 'x' }, 'no development_of: silence is not "new"'],
    ['not json', 'an unparseable answer'],
    [undefined, 'no answer'],
    [null, 'a null answer'],
  ]) {
    const out = callerJudgement(answer, task);
    assert.equal(out.judge_version, null, why);
    assert.ok(out.judge_note, `${why} says so`);
  }
});

test('the judge sees every development that can still lead the page', () => {
  // On 2026-10-05 a Monday reading of Asian stocks rising on Friday's US jobs
  // report could not name the 67-hour-old jobs development, which had fallen
  // out of a 48-hour record, so it was filed as new and labelled "New:".
  assert.equal(PRIOR_HOURS, LOOKBACK_HOURS);
  const HOUR = 3600_000;
  const at = (h) => new Date(h * HOUR).toISOString();
  const rows = [
    { id: 920, created_at: at(0), explanation: 'The US added far fewer jobs than expected.', judge_version: 4, development_of: null, story: 'bond-selloff' },
    { id: 1000, created_at: at(67), explanation: 'Weak US hiring led traders to cut Fed hike bets.', judge_version: 4, development_of: null, story: 'bond-selloff' },
  ];
  const record = judgeRecord({ priors: priorsBefore(rows, rows[1]) });
  assert.ok(record.roots.includes(920), 'a 67-hour-old development is on the record');
});

test('no development an hourly caller opened in the window is left off the record', () => {
  // One new development every hour for six days, the most an hourly caller can
  // open: every one stays listed, so a re-report of the oldest can name it.
  const HOUR = 3600_000;
  const rows = Array.from({ length: PRIOR_HOURS }, (_, i) => ({
    id: i + 1, created_at: new Date(i * HOUR).toISOString(), explanation: `event ${i}`,
    judge_version: 4, development_of: null, story: 'busy',
  }));
  const record = judgeRecord({ priors: rows });
  assert.equal(record.roots.length, PRIOR_HOURS);
  assert.ok(record.roots.includes(1), 'the oldest development is still listed');
});
