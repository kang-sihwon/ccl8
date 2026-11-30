'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { closure, relink, permalink, permalinkOf, appendIndex } = require('../docs-cleanup.cjs');

function repository(t, files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ccl8-cleanup-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  }
  execFileSync('git', ['init', '-q'], { cwd: root });
  execFileSync('git', ['add', '-A'], { cwd: root });
  return root;
}

const read = (root, file) => fs.readFileSync(path.join(root, file), 'utf8');

test('closure keeps what remaining viewers load and drops the rest', t => {
  const root = repository(t, {
    'Docs/Map/v5/index.html': '<script src="art.js"></script>',
    'Docs/Map/v5/art.js': 'const a = "../v4/assets/a.png";',
    'Docs/Map/v4/assets/a.png': 'x',
    'Docs/Map/v4/assets/b.png': 'x',
    'Docs/Map/v4/index.html': '<script>const b = "assets/b.png";</script>',
    'Docs/Note.html': '<img src="Map/v4/assets/b.png">',
  });
  const { keep, remove } = closure(root, ['Docs/Map/v4']);
  assert.deepEqual(keep, ['Docs/Map/v4/assets/a.png']);
  assert.deepEqual(remove, ['Docs/Map/v4/assets/b.png', 'Docs/Map/v4/index.html']);
});

test('relink points scripts, pages, and Markdown at moved files', t => {
  const root = repository(t, {
    'Docs/Map/v5/art.js': 'const a = "../v4/../v4/assets/a.png"; const keep = "../v3/c.png";',
    'Docs/Map/Guide.md': '[그림](v4/assets/a.png#x) [고정](https://example.com/v4/assets/a.png)\n',
    'Docs/Map/view.html': '<img src="./v4/assets/a.png">',
  });
  const moves = new Map([['Docs/Map/v4/assets/a.png', 'Docs/Map/v5/assets/legacy-v4/a.png']]);
  const changes = relink(root, moves, true);
  assert.equal([...changes.values()].reduce((a, b) => a + b, 0), 3);
  assert.equal(read(root, 'Docs/Map/v5/art.js'), 'const a = "assets/legacy-v4/a.png"; const keep = "../v3/c.png";');
  assert.equal(read(root, 'Docs/Map/Guide.md'), '[그림](v5/assets/legacy-v4/a.png#x) [고정](https://example.com/v4/assets/a.png)\n');
  assert.equal(read(root, 'Docs/Map/view.html'), '<img src="./v5/assets/legacy-v4/a.png">');
});

test('permalink replaces links to removed files and marks images raw', t => {
  const root = repository(t, {
    'Docs/A.md': '[문서](Old.md#절) ![그림](img/x.png) [남음](Keep.md)\n',
    'Docs/B.html': '<a href="Old.md">옛</a><img src="img/x.png">',
    'Docs/Old.md': '# 옛\n',
  });
  const removed = new Set(['Docs/Old.md', 'Docs/img/x.png']);
  permalink(root, removed, true);
  assert.equal(read(root, 'Docs/A.md'), `[문서](${permalinkOf('Docs/Old.md')}#절) ![그림](${permalinkOf('Docs/img/x.png', true)}) [남음](Keep.md)\n`);
  assert.equal(read(root, 'Docs/B.html'), `<a href="${permalinkOf('Docs/Old.md')}">옛</a><img src="${permalinkOf('Docs/img/x.png', true)}">`);
  assert.equal(read(root, 'Docs/Old.md'), '# 옛\n');
});

test('the removed-files index gains one section per group', t => {
  const root = repository(t, { 'Docs/README.md': '# 지도\n' });
  appendIndex(root, [['G1', 'Docs/a b.png'], ['G1', 'Docs/c.md']], [{ key: 'G1', id: 'g1', title: 'G1 <묶음>', date: '2026-11-30', reason: '이유.', replacement: '없음' }]);
  const page = read(root, 'Docs/RemovedFiles.html');
  assert.match(page, /<h2 id="g1">G1 &lt;묶음&gt;<\/h2>\n<p>2026-11-30 삭제, 파일 2개\. 이유\. 대체: 없음<\/p>/);
  assert.match(page, /Docs\/a%20b\.png">Docs\/a b\.png<\/a>/);
  assert.throws(() => appendIndex(root, [], [{ key: 'G2' }]), /no files for group G2/);
});

test('relink also fixes repository-rooted Docs paths and HTML code text', t => {
  const root = repository(t, {
    'AGENTS.md': '규칙은 `Docs/Coding.md`와 [지도](Docs/README.md#절)에 있다.\n',
    'Docs/Page.html': '<p><code>Docs/Coding.md</code>와 <a href="Coding.md">코딩</a></p>',
  });
  const moves = new Map([['Docs/Coding.md', 'Docs/Coding.html'], ['Docs/README.md', 'Docs/README.html']]);
  relink(root, moves, true);
  assert.equal(read(root, 'AGENTS.md'), '규칙은 `Docs/Coding.html`와 [지도](Docs/README.html#절)에 있다.\n');
  assert.equal(read(root, 'Docs/Page.html'), '<p><code>Docs/Coding.html</code>와 <a href="Coding.html">코딩</a></p>');
});
