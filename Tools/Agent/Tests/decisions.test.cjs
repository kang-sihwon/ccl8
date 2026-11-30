'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { loadDecisions, render, main } = require('../decisions.cjs');

function decision(number, extra = '') {
  return `---\nnumber: ${number}\ndate: 2026-10-0${number}\ntitle: "제목 ${number}"\ntopic: "주제"\nstatus: "유효"\nsummary: "요약 ${number}"\nowners: "[Coding](../Coding.md)"\n${extra}---\n\n# 2026-10-0${number} — 결정 ${number}: 제목 ${number}\n\n### 배경\n\n본문.\n`;
}

function repository(t, files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ccl8-decisions-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  }
  execFileSync('git', ['init', '-q'], { cwd: root });
  return root;
}

function check(root) {
  const lines = [];
  const write = process.stdout.write;
  process.stdout.write = chunk => lines.push(String(chunk));
  try {
    return { code: main(['check'], root), output: lines.join('') };
  } finally {
    process.stdout.write = write;
  }
}

test('relations render on both decisions and the index matches the generator', t => {
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1),
    'Docs/decisions/0002-second.md': decision(2, 'amends: [1]\n'),
  });
  const { decisions, findings } = loadDecisions(root);
  assert.deepEqual(findings, []);
  const table = render(decisions, 'Docs/Decisions.md');
  assert.match(table, /\[결정 1\]\(decisions\/0001-first\.md\).*결정 2에서 보완 \| \[Coding\]\(Coding\.md\)/);
  assert.match(table, /\[결정 2\]\(decisions\/0002-second\.md\).*결정 1 보완/);
  fs.writeFileSync(path.join(root, 'Docs/Decisions.html'), render(decisions));
  fs.writeFileSync(path.join(root, 'Docs/Coding.md'), '근거는 [결정 2](decisions/0002-second.md)다.\n');
  assert.equal(check(root).code, 0);
});

test('HTML decisions and legacy Markdown share one index and heading check', t => {
  const [metadata, body] = decision(2, 'refines: [1]\n').split('\n\n# ');
  const heading = body.split('\n')[0];
  const file = 'Docs/decisions/0002-second.html';
  const html = `<!doctype html>\n<!--\n${metadata}\n-->\n<h1>${heading}</h1>\n`;
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1),
    [file]: html,
  });
  const { decisions, findings } = loadDecisions(root);
  assert.deepEqual(findings, []);
  const table = render(decisions);
  assert.match(table, /0002-second\.html/);
  fs.writeFileSync(path.join(root, 'Docs/Decisions.html'), table);
  assert.equal(check(root).code, 0);
  fs.writeFileSync(path.join(root, file), html.replace('<h1>', '<p>'));
  assert.match(check(root).output, /heading .* is missing/);
});

test('bad numbering, relation targets, status and stale index are reported', t => {
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1, 'supersedes: [2]\n').replace('"유효"', '"보류"'),
    'Docs/decisions/0003-third.md': decision(3),
    'Docs/Decisions.md': 'old\n',
  });
  const { code, output } = check(root);
  assert.equal(code, 1);
  assert.match(output, /status "보류"/);
  assert.match(output, /not an earlier decision/);
  assert.match(output, /expected decision 2/);
  assert.match(output, /differs from the generated table/);
});

test('links to the retired log or to the wrong decision file are reported', t => {
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1),
    'Docs/decisions/0002-second.md': decision(2),
    'Docs/Plan.md': '[결정 1](decisions/0002-second.md), [결정 2](DesignLog.md), [결정 3](decisions/0003-none.md)\n',
  });
  const { decisions } = loadDecisions(root);
  fs.writeFileSync(path.join(root, 'Docs/Decisions.html'), render(decisions));
  const { output } = check(root);
  assert.match(output, /"결정 1" links to decision 2/);
  assert.match(output, /retired Docs\/DesignLog\.md/);
  assert.match(output, /missing decision file/);
});

test('the HTML index turns owner links into anchors and escapes text', t => {
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1).replace('요약 1', '`A<B` 요약'),
    'Docs/decisions/0002-second.md': decision(2, 'refines: [1]\n'),
  });
  const { decisions } = loadDecisions(root);
  const page = render(decisions, 'Docs/Decisions.html');
  assert.match(page, /<td><a href="decisions\/0001-first\.md">결정 1<\/a><\/td><td>주제<\/td><td><code>A&lt;B<\/code> 요약<\/td><td>유효<\/td><td>결정 2에서 구체화<\/td><td><a href="Coding\.md">Coding<\/a><\/td>/);
  assert.match(page, /^<!doctype html>/);
});

test('decision links inside HTML documents are checked, script text is not', t => {
  const root = repository(t, {
    'Docs/decisions/0001-first.md': decision(1),
    'Docs/decisions/0002-second.md': decision(2),
    'Docs/Page.html': '<p><a href="decisions/0001-first.md">결정 2</a></p>\n<script>"<a href=\\"decisions/0001-first.md\\">결정 9</a>"</script>\n<a href="DesignLog.md">옛</a>\n',
  });
  const { decisions } = loadDecisions(root);
  fs.writeFileSync(path.join(root, 'Docs/Decisions.html'), render(decisions));
  const { code, output } = check(root);
  assert.equal(code, 1);
  assert.match(output, /Docs\/Page\.html:1: "결정 2" links to decision 1/);
  assert.match(output, /Docs\/Page\.html:3: links to the retired Docs\/DesignLog\.md/);
  assert.doesNotMatch(output, /결정 9/);
});
