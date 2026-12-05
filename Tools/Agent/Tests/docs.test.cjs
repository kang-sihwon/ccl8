'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { anchors, htmlAnchors, slug, decisionMentions, checkRepository, main } = require('../docs.cjs');

function repository(t, files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ccl8-docs-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  }
  execFileSync('git', ['init', '-q'], { cwd: root });
  return root;
}

const kinds = root => checkRepository(root).findings.map(finding => finding.kind);

test('slugs follow GitHub for Korean headings, punctuation, and code', () => {
  assert.equal(slug('단계 4 구현과 검증'), '단계-4-구현과-검증');
  assert.equal(slug('스킬 묶음 통합 검토 (2026-10-25)'), '스킬-묶음-통합-검토-2026-10-25');
  assert.equal(slug('눈·물·날씨'), '눈물날씨');
  assert.equal(slug('`Docs` Map'), 'docs-map');
});

test('repeated headings get numbered anchors and fenced headings are ignored', () => {
  const found = anchors('# 제목\n\n## 결과\n\n```text\n## 코드\n```\n\n## 결과\n');
  assert.deepEqual([...found], ['제목', '결과', '결과-1']);
});

test('a clean tree passes through a folder index', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[하위](Sub/README.md)\n',
    'Docs/Sub/README.md': '# 하위\n\n[잎](Leaf.md#절)\n',
    'Docs/Sub/Leaf.md': '# 잎\n\n## 절\n',
  });
  assert.deepEqual(kinds(root), []);
});

test('missing files, anchors, and unreachable documents are reported', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[없음](Gone.md) [앵커](Leaf.md#없음)\n',
    'Docs/Leaf.md': '# 잎\n',
    'Docs/Orphan.md': '# 고아\n',
  });
  assert.deepEqual(kinds(root).sort(), ['anchor', 'file', 'map']);
});

test('a directory link reaches its README or its direct documents', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[결정](decisions/) [QA](QA/)\n',
    'Docs/decisions/0001-a.md': '# 결정\n',
    'Docs/QA/README.md': '# QA\n\n[보고서](Report.md)\n',
    'Docs/QA/Report.md': '# 보고서\n',
  });
  assert.deepEqual(kinds(root), []);
});

test('links inside code are ignored', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n`[없음](Gone.md)`\n\n```md\n[없음](Gone.md)\n```\n',
  });
  assert.deepEqual(kinds(root), []);
});

test('known broken links pass until they resolve', t => {
  const root = repository(t, { 'Docs/README.md': '# 지도\n\n[없음](Gone.md)\n' });
  const known = new Set(['Docs/README.md Gone.md']);
  assert.deepEqual(checkRepository(root, known).findings, []);
  fs.writeFileSync(path.join(root, 'Docs/Gone.md'), '# 있음\n');
  assert.deepEqual(checkRepository(root, known).findings.map(finding => finding.kind), ['known']);
});

test('HTML documents are checked for links, ids, and reachability', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[가이드](Guide.html#모바일-원격-열람)\n',
    'Docs/Guide.html': '<main><h2 id="모바일-원격-열람">열람</h2><a href="Leaf.md#절">잎</a> <a href="Gone.html">없음</a> <a href="#없는-앵커">자기</a></main>\n',
    'Docs/Leaf.md': '# 잎\n\n## 절\n',
    'Docs/Orphan.html': '<main></main>\n',
  });
  assert.deepEqual(kinds(root).sort(), ['anchor', 'file', 'map']);
});

test('HTML scripts, styles, comments, and assembled URLs are not static links', t => {
  const root = repository(t, {
    'Docs/README.html': [
      '<!-- <a href="Gone1.html"> -->',
      '<style>.a{background:url("Gone2.png")}</style>',
      '<script>const x = "<a href=\\"Gone3.html\\">";</script>',
      '<img src="data:image/png;base64,AAAA"> <a href="https://example.com/x">외부</a>',
      '<a href="${base}/Gone4.html">조립</a> <a href="Sub/?v=2">하위</a>',
    ].join('\n'),
    'Docs/Sub/index.html': '<main>하위</main>\n',
  });
  assert.deepEqual(kinds(root), []);
});

test('anchors into scripted HTML are not judged statically', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[사례](App.html#case-x) [정적](Static.html#case-x)\n',
    'Docs/App.html': '<main id="app"></main><script>app.id = "case-x";</script>\n',
    'Docs/Static.html': '<main></main>\n',
  });
  assert.deepEqual(checkRepository(root).findings.map(finding => finding.text), ['Docs/README.md:3: missing anchor Static.html#case-x']);
});

test('the HTML map wins over the Markdown map once it exists', t => {
  const root = repository(t, {
    'Docs/README.md': '# 옛 지도\n',
    'Docs/README.html': '<main><a href="Leaf.html">잎</a></main>\n',
    'Docs/Leaf.html': '<main>잎</main>\n',
  });
  assert.deepEqual(checkRepository(root).findings.map(finding => finding.text), ['Docs/README.md: not reachable from Docs/README.html']);
});

test('HTML anchors are read from id and name attributes', () => {
  assert.deepEqual([...htmlAnchors('<h2 id="절-A">x</h2><a name=\'b&amp;c\'></a><script>x.id="dyn"</script>')], ['절-a', 'b&c']);
});

test('the command exits by outcome and rejects unknown modes', t => {
  const root = repository(t, { 'Docs/README.md': '# 지도\n\n[없음](Gone.md)\n' });
  const write = process.stdout.write;
  process.stdout.write = () => true;
  try {
    assert.equal(main(['check'], root), 1);
  } finally {
    process.stdout.write = write;
  }
  const stderr = process.stderr.write;
  process.stderr.write = () => true;
  try {
    assert.equal(main(['bogus'], root), 2);
  } finally {
    process.stderr.write = stderr;
  }
});

test('the first unlinked decision mention fails in an uncommitted document', t => {
  const root = repository(t, {
    'Docs/README.md': '# 지도\n\n[결정](decisions/) [잎](Leaf.html)\n',
    'Docs/decisions/0001-a.md': '# 결정\n',
    'Docs/decisions/0002-b.md': '# 결정\n',
    'Docs/Leaf.html': '<main><p><a href="decisions/0001-a.md">결정 1</a>(요지)과 결정 2, 결정 3개, <code>결정 2</code></p></main>\n',
  });
  const found = checkRepository(root).findings.filter(finding => finding.kind === 'decision-ref');
  assert.deepEqual(found.map(finding => finding.text), ['Docs/Leaf.html:1: first mention of 결정 2 has no link']);
});

test('decision mentions skip code, units, and know their link', () => {
  const mentions = decisionMentions('a.md', '[결정 4](decisions/0004-x.md), 결정 5, `결정 6`, 결정 7개\n');
  assert.deepEqual(mentions.map(m => [m.number, m.linked]), [[4, true], [5, false]]);
});
