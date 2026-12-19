'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../plugin.js');

const DAY = 86400000;
const result = (id, overrides) => Object.assign({
  kind: 'chapter',
  meta: { id, name: id + '.json', treePath: 'Book/' + id },
  current: { chars: 100, source: 'disk', unsavedChanges: false },
  historyCount: 2,
  severity: 'ok',
  status: 'ok',
}, overrides);

test('a chapter with text but no history and no word count has no safety net', () => {
  const safety = core.safetyNet([
    result('covered'),
    result('bare', { historyCount: 0 }),
    result('counted', { historyCount: 0, meta: { id: 'counted', wordNumber: 900 } }),
    result('blank', { historyCount: 0, current: { chars: 0 } }),
    result('unknown', { historyCount: undefined }),
  ]);
  assert.deepEqual(safety.unprotected.map((item) => item.meta.id), ['bare']);
  assert.deepEqual(safety.noHistory.map((item) => item.meta.id), ['bare', 'counted']);
});

test('changes since the last backup count what was touched after it', () => {
  const now = Date.UTC(2026, 11, 18);
  const backups = [{ timestamp: now - 10 * DAY, type: 'manual' }, { timestamp: now - 3 * DAY, type: 'automatic' }];
  const metas = [
    { id: 'old', lastModified: now - 20 * DAY },
    { id: 'new', lastModified: now - DAY },
    { id: 'newer', lastModified: now - 1000 },
  ];
  const gap = core.backupGap(metas, backups, now);
  assert.equal(gap.latest.timestamp, now - 3 * DAY);
  assert.equal(gap.ageDays, 3);
  assert.deepEqual(gap.changed.map((meta) => meta.id), ['newer', 'new']);
  assert.equal(gap.stale, false);
});

test('a backup a week old with changes after it is stale, and no backup at all is too', () => {
  const now = Date.UTC(2026, 11, 18);
  const metas = [{ id: 'a', lastModified: now - DAY }];
  assert.equal(core.backupGap(metas, [{ timestamp: now - 8 * DAY }], now).stale, true);
  assert.equal(core.backupGap([{ id: 'a', lastModified: now - 9 * DAY }], [{ timestamp: now - 8 * DAY }], now).stale, false);
  const none = core.backupGap(metas, [], now);
  assert.equal(none.latest, null);
  assert.equal(none.stale, true);
  assert.equal(none.changed.length, 1);
});

test('unsaved tabs are the items whose open tab differs from the file', () => {
  const unsaved = core.unsavedItems([result('a'), result('b', { current: { chars: 5, unsavedChanges: true } }), result('c', { current: { error: 'x' } })]);
  assert.deepEqual(unsaved.map((item) => item.meta.id), ['b']);
});

test('progress by status groups chapters and keeps those without status last', () => {
  const breakdown = core.statusBreakdown([
    { status: 'Draft', wordNumber: 100 },
    { status: 'Draft' },
    { status: 'Final', wordNumber: 50 },
    { status: null, wordNumber: 7 },
    {},
    { status: 'Draft', wordNumber: 20 },
  ]);
  assert.deepEqual(breakdown, [
    { status: 'Draft', count: 3, words: 120, wordsKnown: 2 },
    { status: 'Final', count: 1, words: 50, wordsKnown: 1 },
    { status: null, count: 2, words: 7, wordsKnown: 1 },
  ]);
});

test('the app log summary counts errors and warnings and lists the newest first', () => {
  const entries = [
    { level: 'log', args: ['hello'], source: 'app', timestamp: 1 },
    { level: 'error', args: ['save failed', 'EACCES'], source: 'app', timestamp: 2 },
    { level: 'warn', args: ['slow'], source: 'com.other', timestamp: 3 },
    { level: 'error', args: ['boom'], source: 'app', timestamp: 4 },
  ];
  const summary = core.logSummary(entries);
  assert.equal(summary.total, 4);
  assert.equal(summary.errors, 2);
  assert.equal(summary.warnings, 1);
  assert.deepEqual(summary.recent.map((entry) => entry.timestamp), [4, 3, 2]);
  assert.equal(summary.latestError.timestamp, 4);
  assert.equal(core.logText({ args: ['save failed', 'EACCES'] }), 'save failed EACCES');
  assert.equal(core.clipText('x'.repeat(10), 4), 'xxx…');
  assert.deepEqual(core.logSummary(undefined), { total: 0, errors: 0, warnings: 0, recent: [], latestError: null });
});

test('a ring of events keeps the newest first and drops the oldest', () => {
  let ring = [];
  for (let index = 0; index < 5; index++) ring = core.pushLimited(ring, index, 3);
  assert.deepEqual(ring, [4, 3, 2]);
});

test('comparing two checks tells what went empty, what disappeared and what is new', () => {
  const before = core.checkSnapshot([
    result('stays'),
    result('empties', { meta: { id: 'empties', treePath: 'Book/empties', wordNumber: 300 } }),
    result('goes'),
  ], 1000);
  const after = core.checkSnapshot([
    result('stays'),
    result('empties', { current: { chars: 0 }, severity: 'problem', status: 'lostText' }),
    result('arrives'),
  ], 2000);
  assert.equal(after.problems, 1);
  assert.equal(after.items['chapter:empties'].chars, 0);
  const diff = core.compareChecks(before, after);
  assert.deepEqual(diff.wentEmpty, ['Book/empties']);
  assert.deepEqual(diff.disappeared, ['Book/goes']);
  assert.equal(diff.added, 1);
  assert.equal(core.compareChecks(null, after), null);
});

test('the stored history keeps the last check whole and a short log of the others', () => {
  let store = null;
  for (let index = 1; index <= 4; index++) {
    store = core.recordCheck(store, core.checkSnapshot([result('a')], index * 1000), 3);
  }
  assert.equal(store.last.at, 4000);
  assert.equal(store.log.length, 3);
  assert.deepEqual(store.log.map((entry) => entry.at), [4000, 3000, 2000]);
  assert.equal(store.log[0].items, undefined, 'the log keeps only the totals');
});

test('cloud changes not uploaded yet are counted', () => {
  const comparison = {
    totals: { changed: 3, onlyBackup: 0, onlyCurrent: 1 },
    families: [
      { family: 'files', items: [{ reason: 'pending' }, { reason: 'content' }, { reason: 'pending' }] },
      { family: 'notes', items: [{ reason: null }] },
    ],
  };
  assert.equal(core.cloudPending(comparison), 2);
  assert.equal(core.cloudPending(null), 0);
});

test('the report carries the safety net, the backup gap, the app errors and the change since the previous check', () => {
  const now = Date.UTC(2026, 11, 18);
  const results = [result('bare', { historyCount: 0 }), result('open', { current: { chars: 9, unsavedChanges: true } })];
  const report = core.buildReport({
    pluginVersion: '1',
    platform: 'macos',
    generatedAt: now,
    metadata: { name: 'N', path: 'cloud' },
    results,
    backups: [{ timestamp: now - 2 * DAY, type: 'automatic' }],
    files: [{ id: 'x', lastModified: now - DAY }],
    logs: [{ level: 'error', args: ['save failed'], source: 'app', timestamp: now - 5000 }],
    previousCheck: core.checkSnapshot([result('bare'), result('gone')], now - DAY),
  });
  assert.match(report, /No history and no word count: 1/);
  assert.match(report, /Unsaved tabs: 1/);
  assert.match(report, /- chapter: Book\/open/);
  assert.match(report, /Last local backup: 2026-12-16 00:00 UTC \(automatic\), 1 item changed since/);
  assert.match(report, /App log: 1 error, 0 warnings/);
  assert.match(report, /\[error\] .*save failed/);
  assert.match(report, /Disappeared since previous check: Book\/gone/);
});

test('host errors lose the wrapper prefix and keep the reason', () => {
  assert.equal(core.cleanError('[_BackupWrapper] Error executing "listCloud": Cloud backups are not available.'), 'Cloud backups are not available.');
  assert.equal(core.cleanError('plain reason'), 'plain reason');
});
