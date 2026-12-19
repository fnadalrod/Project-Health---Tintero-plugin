'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../plugin.js');

const paragraph = (text) => ({ type: 'paragraph', content: text ? [{ type: 'text', text }] : undefined });
const docOf = (...texts) => JSON.stringify({ type: 'doc', content: texts.map(paragraph) });

test('cloud folders are recognised on every system', () => {
  const cases = [
    ['/Users/ana/Library/Mobile Documents/com~apple~CloudDocs/Novela', 'iCloud Drive'],
    ['C:\\Users\\Ana\\OneDrive\\Documents\\Novela', 'OneDrive'],
    ['C:\\Users\\Ana\\OneDrive - Acme\\Novela', 'OneDrive'],
    ['/Users/ana/Library/CloudStorage/OneDrive-Personal/Novela', 'OneDrive'],
    ['/Users/ana/Dropbox/Novela', 'Dropbox'],
    ['/Users/ana/Library/CloudStorage/GoogleDrive-ana@example.com/My Drive/Novela', 'Google Drive'],
    ['G:\\Mi unidad\\Novela', 'Google Drive'],
    ['/home/ana/Nextcloud/Novela', 'Nextcloud'],
  ];
  for (const [path, provider] of cases) {
    assert.equal(core.detectCloudProvider(path), provider, path);
  }
});

test('a plain local folder is not taken for a cloud folder', () => {
  assert.equal(core.detectCloudProvider('/Users/ana/Documents/Boxing novel'), null);
  assert.equal(core.detectCloudProvider('C:\\Users\\Ana\\Documents\\Novela'), null);
  assert.equal(core.detectCloudProvider(''), null);
});

test('external, network and other drives are told apart from the system disk', () => {
  assert.equal(core.detectDriveKind('/Volumes/USB/Novela'), 'external');
  assert.equal(core.detectDriveKind('/media/ana/USB/Novela'), 'external');
  assert.equal(core.detectDriveKind('/run/media/ana/USB/Novela'), 'external');
  assert.equal(core.detectDriveKind('\\\\server\\share\\Novela'), 'network');
  assert.equal(core.detectDriveKind('E:\\Novela'), 'otherDrive');
  assert.equal(core.detectDriveKind('C:\\Users\\Ana\\Novela'), null);
  assert.equal(core.detectDriveKind('/Users/ana/Novela'), null);
});

test('text is counted from a ProseMirror document, also with marks splitting a word', () => {
  const marked = JSON.stringify({
    type: 'doc',
    content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Hel' }, { type: 'text', text: 'lo', marks: [{ type: 'bold' }] }, { type: 'text', text: ' world' }] }],
  });
  assert.equal(core.countWords(marked), 2);
  assert.equal(core.countWords(docOf('One two', 'three')), 3);
  assert.equal(core.countWords(docOf()), 0);
  assert.equal(core.countWords(null), 0);
  assert.equal(core.countWords('plain markdown text'), 3);
});

test('a chapter with text is fine', () => {
  const result = core.assessItem({ kind: 'chapter', meta: { wordNumber: 1500 }, current: { chars: 9000 } });
  assert.equal(result.status, 'ok');
  assert.equal(result.severity, 'ok');
});

test('a chapter recorded with words that now reads empty is a problem, with the version to restore', () => {
  const result = core.assessItem({
    kind: 'chapter',
    meta: { wordNumber: 1500 },
    current: { chars: 0, source: 'editor' },
    disk: { missing: true },
    history: {
      entries: [
        { timestamp: 1, words: 1200, by: 'author' },
        { timestamp: 2, words: 1500, by: 'author' },
        { timestamp: 3, words: 0, by: 'app' },
      ],
    },
  });
  assert.equal(result.status, 'lostText');
  assert.equal(result.severity, 'problem');
  assert.deepEqual(result.restorable, { timestamp: 2, words: 1500, by: 'author' });
});

test('an empty tab whose saved file still has text is reported as such', () => {
  const result = core.assessItem({ kind: 'chapter', meta: { wordNumber: 0 }, current: { chars: 0, source: 'editor' }, disk: { words: 800 } });
  assert.equal(result.status, 'editorBlank');
  assert.equal(result.severity, 'problem');
});

test('a chapter that cannot be read at all is a problem', () => {
  const result = core.assessItem({ kind: 'chapter', meta: {}, current: { error: 'boom' } });
  assert.equal(result.status, 'unreadable');
  assert.equal(result.severity, 'problem');
});

test('an empty document with an earlier version that had text is a warning', () => {
  const result = core.assessItem({ kind: 'doc', meta: {}, current: { chars: 0 }, disk: { words: 0 }, history: { entries: [{ timestamp: 5, words: 40, by: 'author' }] } });
  assert.equal(result.status, 'emptiedWithHistory');
  assert.equal(result.severity, 'warning');
  assert.equal(result.restorable.words, 40);
});

test('a new empty chapter with no history is not flagged', () => {
  const result = core.assessItem({ kind: 'chapter', meta: { wordNumber: 0 }, current: { chars: 0 }, disk: { words: 0 }, history: { entries: [] } });
  assert.equal(result.status, 'empty');
  assert.equal(result.severity, 'ok');
});

test('the report names the folder and the problems but carries no text of the book', () => {
  const report = core.buildReport({
    pluginVersion: '1.0.0',
    platform: 'darwin | Desktop',
    generatedAt: Date.UTC(2026, 11, 18, 10, 0),
    metadata: { name: 'Novela', path: '/Users/ana/Dropbox/Novela', lastModified: Date.UTC(2026, 10, 18, 10, 0) },
    results: [
      { kind: 'chapter', meta: { name: 'Chapter 3', treePath: 'Part 1/Chapter 3', wordNumber: 1500 }, status: 'lostText', severity: 'problem', current: { chars: 0, source: 'editor' }, disk: { missing: true }, historyCount: 3, restorable: { timestamp: Date.UTC(2026, 11, 1), words: 1500, by: 'author' } },
      { kind: 'chapter', meta: { name: 'Chapter 1' }, status: 'ok', severity: 'ok', current: { chars: 100 } },
    ],
  });
  assert.match(report, /Folder: \/Users\/ana\/Dropbox\/Novela/);
  assert.match(report, /Cloud folder: Dropbox/);
  assert.match(report, /Checked: 2 \(1 problem/);
  assert.match(report, /Part 1\/Chapter 3/);
  assert.match(report, /recorded words: 1500/);
  assert.match(report, /saved file: missing/);
  assert.match(report, /latest version with text: 2026-12-01.*1500 words/);
  assert.doesNotMatch(report, /Chapter 1/, 'items that are fine are not listed');
});

test('the report says when the project has no folder on this device', () => {
  const report = core.buildReport({ pluginVersion: '1.0.0', platform: 'unknown | Web', generatedAt: 0, metadata: { name: 'Novela', path: '' }, results: [] });
  assert.match(report, /Folder: none on this device/);
});

test('the interface speaks the app language and falls back to English', () => {
  assert.equal(core.translator('es')('tab.health'), 'Salud');
  assert.equal(core.translator('es-ES')('tab.health'), 'Salud');
  assert.equal(core.translator('fr')('tab.health'), 'Health');
  const english = core.translator('en');
  assert.equal(english('chapters.count', { count: 1 }), '1 chapter');
  assert.equal(english('chapters.count', { count: 3 }), '3 chapters');
  assert.equal(core.translator('es')('chapters.problems', { count: 1 }), '1 necesita tu atención.');
  assert.equal(core.translator('es')('chapters.problems', { count: 0 }), '0 necesitan tu atención.');
});

test('every Spanish string has its English original and the other way round', () => {
  const english = Object.keys(core.STRINGS.en).sort();
  const spanish = Object.keys(core.STRINGS.es).sort();
  assert.deepEqual(spanish, english);
});

test('no string uses an em or en dash', () => {
  for (const [language, table] of Object.entries(core.STRINGS)) {
    for (const [key, value] of Object.entries(table)) {
      assert.doesNotMatch(value, /[\u2013\u2014]/, `${language}:${key}`);
    }
  }
});

test('calls are retried when the host rate-limits them', async () => {
  let attempts = 0;
  const flaky = async () => {
    attempts++;
    if (attempts < 3) {
      const error = new Error('slow down');
      error.code = 'RATE_LIMITED';
      throw error;
    }
    return 'done';
  };
  const result = await core.withRetry(flaky, { waitMs: 1 });
  assert.equal(result, 'done');
  assert.equal(attempts, 3);
});

test('mapLimited keeps the order of the results and never runs more than the limit at once', async () => {
  let running = 0;
  let peak = 0;
  const results = await core.mapLimited([1, 2, 3, 4, 5, 6], 2, async (value) => {
    running++;
    peak = Math.max(peak, running);
    await new Promise((resolve) => setTimeout(resolve, 2));
    running--;
    return value * 10;
  });
  assert.deepEqual(results, [10, 20, 30, 40, 50, 60]);
  assert.ok(peak <= 2);
});

const at = (year, month, day, hour) => new Date(year, month - 1, day, hour === undefined ? 12 : hour).getTime();

test('project totals add the recorded words and find the first and last dates', () => {
  const files = [
    { id: 'a', wordNumber: 1200, createdAt: at(2026, 1, 5), lastModified: at(2026, 12, 1) },
    { id: 'b', wordNumber: 300, createdAt: at(2026, 3, 1), lastModified: at(2026, 12, 10) },
    { id: 'c', createdAt: at(2026, 12, 12), lastModified: at(2026, 12, 12) },
  ];
  const docs = [{ id: 'd', wordNumber: 40, createdAt: at(2025, 11, 2), lastModified: at(2026, 6, 1) }];
  assert.deepEqual(core.projectTotals(files, docs), {
    chapters: 3, docs: 1, chapterWords: 1500, chapterWordsKnown: 2, docWords: 40, docWordsKnown: 1,
    firstCreated: at(2025, 11, 2), lastChanged: at(2026, 12, 12),
  });
  assert.deepEqual(core.projectTotals(null, undefined), { chapters: 0, docs: 0, chapterWords: 0, chapterWordsKnown: 0, docWords: 0, docWordsKnown: 0, firstCreated: null, lastChanged: null });
});

test('activity covers the last days in order, with totals and the current streak', () => {
  const now = at(2026, 12, 18, 9);
  const wordLog = [
    { dayTimestamp: at(2026, 12, 18, 0), count: 0, objective: 500 },
    { dayTimestamp: at(2026, 12, 17, 0), count: 800, objective: 500 },
    { dayTimestamp: at(2026, 12, 16, 0), count: 300, objective: 500 },
    { dayTimestamp: at(2026, 12, 14, 0), count: 1000, objective: 500 },
    { dayTimestamp: at(2026, 10, 1, 0), count: 2000, objective: 0 },
  ];
  const minutesLog = [{ dayTimestamp: at(2026, 12, 17, 0), minutes: 45 }, { dayTimestamp: at(2026, 12, 17, 0), minutes: 15 }];
  const activity = core.activitySummary(wordLog, minutesLog, now, 7);
  assert.equal(activity.series.length, 7);
  assert.equal(activity.series[6].day, at(2026, 12, 18, 0));
  assert.equal(activity.series[0].day, at(2026, 12, 12, 0));
  assert.deepEqual(activity.series.map((point) => point.words), [0, 0, 1000, 0, 300, 800, 0]);
  assert.equal(activity.series[5].minutes, 60);
  assert.equal(activity.series[5].objective, 500);
  assert.equal(activity.maxWords, 1000);
  assert.equal(activity.totalWords, 4100);
  assert.equal(activity.activeDays, 4);
  assert.equal(activity.totalMinutes, 60);
  assert.equal(activity.streak, 2, 'today has no words yet, so the streak counts from yesterday');
});

test('activity with no log is all zeros', () => {
  const activity = core.activitySummary(undefined, [], at(2026, 12, 18), 14);
  assert.equal(activity.series.length, 14);
  assert.equal(activity.totalWords + activity.activeDays + activity.totalMinutes + activity.streak + activity.maxWords, 0);
});

test('activity days are calendar days across a daylight saving change', () => {
  const activity = core.activitySummary([], [], at(2026, 3, 31), 10);
  const days = activity.series.map((point) => new Date(point.day).getDate());
  assert.deepEqual(days, [22, 23, 24, 25, 26, 27, 28, 29, 30, 31]);
});

test('recent changes are the newest first and leave out items without a date', () => {
  const item = (id, lastModified) => ({ kind: 'chapter', meta: { id, lastModified } });
  const recent = core.recentChanges([item('a', 10), item('b', 30), item('c'), item('d', 20)], 2);
  assert.deepEqual(recent.map((entry) => entry.meta.id), ['b', 'd']);
});

test('isFolderPath: only absolute paths are a folder on this device', () => {
  assert.equal(core.isFolderPath('/Users/ana/Novela'), true);
  assert.equal(core.isFolderPath('C:\\Users\\ana\\Novela'), true);
  assert.equal(core.isFolderPath('D:/Novela'), true);
  assert.equal(core.isFolderPath('\\\\server\\share\\Novela'), true);
  assert.equal(core.isFolderPath('cloud'), false);
  assert.equal(core.isFolderPath(''), false);
  assert.equal(core.isFolderPath(null), false);
  const report = core.buildReport({ pluginVersion: '1', platform: 'macos', metadata: { name: 'N', path: 'cloud' }, results: [] });
  assert.match(report, /Folder: none on this device/);
});

test('dates kept in seconds are read as milliseconds', () => {
  assert.equal(core.toMillis(1765000000), 1765000000000);
  assert.equal(core.toMillis(1765000000000), 1765000000000);
  assert.equal(core.toMillis(undefined), undefined);
  const meta = core.normalizeTimes({ id: 'p', createdAt: 1765000000, lastModified: 1765000500000 });
  assert.equal(new Date(meta.createdAt).getUTCFullYear(), 2025);
  assert.equal(meta.lastModified, 1765000500000);
});

test('a word count the host does not send is not counted as zero', () => {
  const totals = core.projectTotals([{ wordNumber: 300 }, { wordNumber: 12 }], [{}, {}]);
  assert.equal(totals.chapterWords, 312);
  assert.equal(totals.chapterWordsKnown, 2);
  assert.equal(core.projectTotals([{ wordNumber: 5 }, {}], []).chapterWordsKnown, 1);
  assert.equal(totals.docWords, null);
  assert.equal(core.projectTotals([], []).docWords, 0);
});

test('the report counts problems and warnings in plural', () => {
  const report = core.buildReport({ pluginVersion: '1', platform: 'macos', metadata: { name: 'N' }, results: [] });
  assert.match(report, /0 problems, 0 warnings/);
});

test('createPacer keeps the calls under the host limit instead of waiting to be refused', async () => {
  const acquire = core.createPacer(3, 40);
  const startedAt = Date.now();
  const stamps = [];
  for (let call = 0; call < 7; call++) {
    await acquire();
    stamps.push(Date.now() - startedAt);
  }
  for (let index = 3; index < stamps.length; index++) {
    assert.ok(stamps[index] - stamps[index - 3] >= 40, 'call ' + index + ' came too soon: ' + stamps.join(','));
  }
});

test('hasCloudBackups tells a Tintero without the cloud backup calls (0.10.13) from one with them', () => {
  const older = { list() {}, create() {} };
  const newer = { list() {}, listCloud() {}, compareCloud() {} };
  assert.equal(core.hasCloudBackups(older), false);
  assert.equal(core.hasCloudBackups(newer), true);
  assert.equal(core.hasCloudBackups(undefined), false);
});
