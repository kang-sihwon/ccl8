'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { checkAll, main } = require('../lore.cjs');

const PREFIXES = { EVT: '사건', ERA: '시대', PER: '인물', PLC: '장소', TRM: '용어', TAL: '재능 갈래' };
const file = (name, items, extra = {}) => ({ path: `Docs/Narrative/World/Data/${name}.json`, data: { schema: 1, items, ...extra } });

/** Builds an in-memory data set; each argument fills one file. */
function loaded({ registry = [], timeline = [], lineages = [], creatures = [], powers = [], prefixes = [], continuity = null, collisions = [] } = {}) {
  return {
    files: {
      registry: file('registry', registry, { id_prefixes: PREFIXES }),
      timeline: file('timeline', timeline),
      lineages: file('lineages', lineages),
      creatures: file('creatures', creatures),
      powers: file('powers', powers),
      prefixes: file('prefixes', prefixes),
    },
    continuity,
    collisions,
  };
}
const rules = (data, options) => checkAll(data, options).findings.map(item => `${item.level} ${item.rule} ${item.id}`);

test('empty data passes', () => {
  assert.deepEqual(rules(loaded()), []);
});

test('id-format rejects bad shapes and unknown prefixes', () => {
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-12', name: 'a' }, { id: 'XYZ-0001', name: 'b' }] })), [
    'error id-format PER-12',
    'error id-format XYZ-0001',
  ]);
});

test('id-duplicate finds the same ID across files', () => {
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: 'a' }], lineages: [{ id: 'PER-0001', name: 'b' }] })), ['error id-duplicate PER-0001']);
});

test('ref-missing follows nested fields and the continuity ledger', () => {
  const data = loaded({
    registry: [{ id: 'PER-0001', name: 'a', relations: [{ type: '소속', target: 'PLC-0009' }], states: [{ era: 'ERA-0001' }] }],
    timeline: [{ id: 'ERA-0001', name: '첫 시대' }],
    continuity: { schema: 1, open: [{ id: 'open-1', refs: ['EVT-0404'] }], chapters: [] },
  });
  assert.deepEqual(rules(data), ['error ref-missing PER-0001', 'error ref-missing open-1']);
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: 'a', relations: [{ type: '적대', target: 'PER-0001', from_era: 'ERA-0002' }] }] })), ['error ref-missing PER-0001']);
});

test('name-duplicate respects aliases, temporary names and allow_homonym', () => {
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: '한별' }, { id: 'PER-0002', name: '다른', aliases: ['한별'] }] })), ['error name-duplicate PER-0002']);
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: '한별' }, { id: 'PER-0002', name: '한별', allow_homonym: true }] })), []);
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: '임시: 대장장이' }, { id: 'PER-0002', name: '임시: 대장장이' }] })), []);
});

test('name-blocked uses the collision list level', () => {
  const collisions = [{ form: '나쁜말', category: 'vulgar', level: 'block' }, { form: '애매말', category: 'slang', level: 'caution' }];
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: '나쁜말' }, { id: 'PER-0002', name: '애매말' }], collisions })), [
    'error name-blocked PER-0001',
    'warning name-blocked PER-0002',
  ]);
  assert.deepEqual(rules(loaded({ registry: [{ id: 'PER-0001', name: '큰나쁜말산' }], collisions })), ['warning name-blocked PER-0001']);
});

test('age-year compares event years with participants', () => {
  const data = loaded({
    lineages: [{ id: 'PER-0001', name: 'a', born: 100, died: 150 }, { id: 'PER-0002', name: 'b', born: 200, died: 190 }],
    timeline: [{ id: 'EVT-0001', name: '이른 사건', year: 90, participants: ['PER-0001'] }, { id: 'EVT-0002', name: '늦은 사건', year: 160, participants: ['PER-0001'] }],
  });
  assert.deepEqual(rules(data), ['error age-year EVT-0001', 'error age-year EVT-0002', 'error age-year PER-0002']);
});

test('age-year checks parents, state years and era ranges', () => {
  const data = loaded({
    timeline: [{ id: 'ERA-0001', name: '시대', start_year: 0, end_year: 100 }, { id: 'EVT-0001', name: '밖 사건', era: 'ERA-0001', year: 150 }],
    lineages: [
      { id: 'PER-0001', name: '부모', born: 50 },
      { id: 'PER-0002', name: '자식', born: 40, parents: ['PER-0001'] },
      { id: 'PER-0003', name: '셋', born: 10, died: 30, states: [{ year: 5 }, { year: 20 }] },
    ],
  });
  assert.deepEqual(rules(data), ['error age-year EVT-0001', 'error age-year PER-0002', 'error age-year PER-0003']);
});

test('lock-change needs a decision and a new number for any change', () => {
  const locked = { id: 'TRM-0001', name: '전제', truth: '원래', locked: true, lock_decision: 84 };
  assert.deepEqual(rules(loaded({ registry: [{ ...locked, lock_decision: undefined }] })), ['error lock-change TRM-0001']);
  const previous = new Map([['TRM-0001', locked]]);
  assert.deepEqual(rules(loaded({ registry: [locked] }), { previous }), []);
  assert.deepEqual(rules(loaded({ registry: [{ ...locked, truth: '바뀜' }] }), { previous }), ['error lock-change TRM-0001']);
  assert.deepEqual(rules(loaded({ registry: [{ ...locked, truth: '바뀜', lock_decision: 90 }] }), { previous }), []);
  assert.deepEqual(rules(loaded({ registry: [] }), { previous }), ['error lock-change TRM-0001']);
  // 번호를 낮추거나 잠금과 번호를 함께 지워도 통과하지 않는다.
  assert.deepEqual(rules(loaded({ registry: [{ ...locked, truth: '바뀜', lock_decision: 12 }] }), { previous }), ['error lock-change TRM-0001']);
  assert.deepEqual(rules(loaded({ registry: [{ id: 'TRM-0001', name: '전제', truth: '바뀜' }] }), { previous }), ['error lock-change TRM-0001']);
  assert.deepEqual(rules(loaded({ registry: [{ ...locked, locked: false }] }), { previous }), ['error lock-change TRM-0001']);
});

test('prefix-collision catches duplicates and ID prefixes', () => {
  assert.deepEqual(rules(loaded({ prefixes: [{ prefix: 'VS' }, { prefix: 'VS' }, { prefix: 'PER' }] })), [
    'error prefix-collision VS',
    'error prefix-collision PER',
  ]);
});

test('command line: clean tree exits 0, broken JSON exits 2, findings exit 1', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'lore-'));
  const dir = path.join(root, 'Docs/Narrative/World/Data');
  fs.mkdirSync(dir, { recursive: true });
  const write = (name, value) => fs.writeFileSync(path.join(dir, `${name}.json`), typeof value === 'string' ? value : JSON.stringify(value));
  for (const name of ['timeline', 'lineages', 'creatures', 'powers', 'prefixes']) write(name, { schema: 1, items: [] });
  write('registry', { schema: 1, id_prefixes: PREFIXES, items: [] });
  const sink = { text: '', write(chunk) { this.text += chunk; } };
  try {
    assert.equal(main(['check', '--root', root, '--no-git'], sink, sink), 0);
    write('registry', { schema: 1, id_prefixes: PREFIXES, items: [{ id: 'BAD', name: 'x' }] });
    assert.equal(main(['check', '--root', root, '--no-git'], sink, sink), 1);
    write('powers', '{ not json');
    assert.equal(main(['check', '--root', root, '--no-git'], sink, sink), 2);
    assert.equal(main(['bogus'], sink, sink), 2);
    write('powers', { schema: 1, items: [] });
    sink.text = '';
    assert.equal(main(['check', '--root', root], sink, sink), 1);
    assert.match(sink.text, /git HEAD unavailable/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
