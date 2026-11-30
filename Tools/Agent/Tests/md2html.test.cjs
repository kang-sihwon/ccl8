'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { convert, renameLink, run } = require('../md2html.cjs');
const { anchors, htmlAnchors } = require('../docs.cjs');
const { compare } = require('../preserve.cjs');

test('headings keep the anchors docs.cjs computes, repeats included', () => {
  const text = '# 제목\n\n## 모바일 원격 열람\n\n```md\n## 코드 안\n```\n\n## 결과\n\n## 결과\n\n밑줄 제목\n---\n';
  const { html } = convert('Docs/A.md', text, new Set());
  for (const id of anchors(text)) assert.ok(htmlAnchors(html).has(id), id);
  assert.match(html, /<h2 id="결과-1">결과<\/h2>/);
  assert.match(html, /<h2 id="밑줄-제목">밑줄 제목<\/h2>/);
  assert.match(html, /<title>제목<\/title>/);
});

test('only links into the converted set move to .html', () => {
  const set = new Set(['Docs/B.md', 'Docs/Sub/C.md']);
  assert.equal(renameLink('Docs/A.md', 'B.md#절', set), 'B.html#절');
  assert.equal(renameLink('Docs/A.md', 'Sub/C.md', set), 'Sub/C.html');
  assert.equal(renameLink('Docs/A.md', '../AGENTS.md', set), '../AGENTS.md');
  assert.equal(renameLink('Docs/A.md', 'https://x.test/B.md', set), 'https://x.test/B.md');
  const { html, renamed } = convert('Docs/A.md', '[B](B.md#절) [밖](../AGENTS.md) ![그림](img.png)\n', set);
  assert.equal(renamed, 1);
  assert.match(html, /<a href="B.html#절">B<\/a> <a href="..\/AGENTS.md">밖<\/a> <img src="img.png" alt="그림">/);
});

test('frontmatter moves into a comment the decision checker can read', () => {
  const text = '---\nnumber: 7\ntitle: "제목"\n---\n\n# 2026-10-07 — 결정 7: 제목\n\n### 배경\n\n본문.\n';
  const { html } = convert('Docs/decisions/0007-x.md', text, new Set());
  assert.match(html, /<!--\n---\nnumber: 7\ntitle: "제목"\n---\n-->/);
  assert.match(html, /<h1 id="2026-10-07--결정-7-제목">2026-10-07 — 결정 7: 제목<\/h1>/);
  assert.match(html, /<h3 id="배경">배경<\/h3>/);
});

test('tables, code, and raw anchors survive and preserve.cjs finds nothing lost', () => {
  const text = '# 표\n\n<a id="고정"></a>\n\n| 항목 | 값 |\n|---|---|\n| 폭 | 120ms |\n\n근거는 결정 12다. `Tools/Agent/docs.cjs`를 쓴다. [B](B.md#절)\n\n```text\n크기 1280x720\n```\n';
  const set = new Set(['Docs/A.md', 'Docs/B.md']);
  const { html } = convert('Docs/A.md', text, set);
  assert.match(html, /<table>[\s\S]*<td>120ms<\/td>/);
  assert.match(html, /<a id="고정"><\/a>/);
  assert.deepEqual(compare([{ path: 'Docs/A.md', text }], [{ path: 'Docs/A.html', text: html }]), []);
});

test('run writes siblings or under --out and refuses to overwrite', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ccl8-md2html-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, 'Docs'));
  fs.writeFileSync(path.join(root, 'Docs/A.md'), '# A\n');
  const out = path.join(root, 'out');
  run(root, ['Docs/A.md'], { out });
  assert.ok(fs.existsSync(path.join(out, 'Docs/A.html')));
  run(root, ['Docs/A.md']);
  assert.ok(fs.existsSync(path.join(root, 'Docs/A.html')));
  assert.throws(() => run(root, ['Docs/A.md']), /already exists/);
});
