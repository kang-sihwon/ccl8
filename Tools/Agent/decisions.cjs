#!/usr/bin/env node
'use strict';

// Generates the decision index (Docs/Decisions.html; .md before the 결정 79 conversion) from Markdown and HTML decision records under Docs/decisions/ and checks decision links.
// Usage: node Tools/Agent/decisions.cjs check | generate [--write] | next

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parseFrontmatter } = require('./skills.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const DECISIONS_DIR = 'Docs/decisions';
// 결정 79의 일괄 변환 커밋에서 'Docs/Decisions.html'로 바꾼다. 확장자가 색인 형식을 정한다.
const INDEX_FILE = 'Docs/Decisions.html';
const FILE_NAME = /^(\d{4})-([a-z0-9]+(?:-[a-z0-9]+)*)\.(?:md|html)$/;
const STATUSES = new Set(['유효', '유효(부분)', '번복', '완료', '미확인']);
const REQUIRED = ['number', 'date', 'title', 'topic', 'status', 'summary', 'owners'];
// Relation key, wording on the newer decision, wording on the older decision it points at.
const RELATIONS = [
  ['refines', '구체화', '에서 구체화'],
  ['amends', '보완', '에서 보완'],
  ['supersedes_part', '일부 대체', '에서 일부 대체'],
  ['supersedes', '대체', '에서 대체'],
  ['lifts_hold', '보류 해제', '에서 보류 해제'],
];
const DECISION_LINK = /\[([^\]]*결정 \d+[^\]]*)\]\(([^)\s]+)\)/g;
const ANY_LINK = /\]\(([^)\s#]+)(?:#[^)]*)?\)/g;
const HTML_DECISION_LINK = /<a\s[^>]*?href="([^"]+)"[^>]*>([^<]*결정 \d+[^<]*)<\/a>/g;
const HTML_ANY_LINK = /\shref="([^"#]+)(?:#[^"]*)?"/g;
// 스크립트·스타일·주석 안의 문자열은 링크가 아니다. 줄 번호를 지키려고 줄바꿈만 남긴다.
const HTML_HIDDEN = /<script\b[\s\S]*?<\/script\s*>|<style\b[\s\S]*?<\/style\s*>|<!--[\s\S]*?-->/gi;

const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Turns the Markdown links and code spans of a frontmatter value into HTML and escapes the rest. */
function inlineHtml(text) {
  return text.split(/(\[[^\]]*\]\([^)\s]+\))/).map(part => {
    const link = part.match(/^\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (link) return `<a href="${escapeHtml(link[2])}">${escapeHtml(link[1])}</a>`;
    return escapeHtml(part).replace(/`([^`]+)`/g, '<code>$1</code>');
  }).join('');
}

const numberList = value => (value ? value.replace(/^\[|\]$/g, '').split(',').map(item => item.trim()).filter(Boolean).map(Number) : []);

/** Reads every decision record and reports frontmatter, numbering, and relation errors. */
function loadDecisions(root) {
  const dir = path.join(root, DECISIONS_DIR);
  const findings = [];
  const decisions = [];
  for (const name of fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []) {
    if (!/\.(md|html)$/.test(name)) continue;
    const file = `${DECISIONS_DIR}/${name}`;
    const match = name.match(FILE_NAME);
    if (!match) {
      findings.push(`${file}: file name is not NNNN-english-kebab.md or .html`);
      continue;
    }
    const text = fs.readFileSync(path.join(dir, name), 'utf8');
    const isHtml = name.endsWith('.html');
    const metadata = isHtml ? text.match(/<!--\s*(---\r?\n[\s\S]*?\r?\n---\r?\n)\s*-->/)?.[1] : text;
    const fields = parseFrontmatter(metadata ?? '');
    if (!fields) {
      findings.push(`${file}: frontmatter block is missing`);
      continue;
    }
    for (const key of REQUIRED) {
      if (!fields[key]) findings.push(`${file}: frontmatter "${key}" is missing`);
    }
    const number = Number(fields.number);
    if (number !== Number(match[1])) findings.push(`${file}: number ${fields.number} does not match the file name`);
    if (fields.status && !STATUSES.has(fields.status)) findings.push(`${file}: status "${fields.status}" is not one of ${[...STATUSES].join(', ')}`);
    const title = `${fields.date} — 결정 ${number}: ${fields.title}`;
    const heading = isHtml ? `<h1>${title}</h1>` : `# ${title}`;
    // 변환한 결정의 <h1>에는 앵커 id가 붙고 제목의 `코드`는 <code>가 된다. 속성은 허용하고 두 표기 모두 맞춘다.
    const quote = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const htmlHeading = new RegExp(`<h1(?:\\s[^>]*)?>(?:${quote(escapeHtml(title))}|${quote(inlineHtml(title))})</h1>`);
    if (!(isHtml ? htmlHeading.test(text) : text.split(/\r?\n/).includes(heading))) findings.push(`${file}: heading "${heading}" is missing`);
    const relations = Object.fromEntries(RELATIONS.map(([key]) => [key, numberList(fields[key])]));
    decisions.push({ ...fields, number, file: name, relations });
  }
  const numbers = new Set(decisions.map(decision => decision.number));
  decisions.forEach((decision, index) => {
    if (decision.number !== index + 1) findings.push(`${DECISIONS_DIR}/${decision.file}: expected decision ${index + 1} at this position`);
    for (const [key, targets] of Object.entries(decision.relations)) {
      for (const target of targets) {
        if (!numbers.has(target) || target >= decision.number) findings.push(`${DECISIONS_DIR}/${decision.file}: ${key} names decision ${target}, which is not an earlier decision`);
      }
    }
  });
  return { decisions, findings };
}

/** Describes a decision's relations in both directions, its own relations first. */
function relationText(decision, decisions) {
  const parts = [];
  for (const [key, forward] of RELATIONS) {
    for (const target of decision.relations[key]) parts.push(`결정 ${target} ${forward}`);
  }
  for (const [key, , backward] of RELATIONS) {
    for (const other of decisions) {
      if (other.relations[key].includes(decision.number)) parts.push(`결정 ${other.number}${backward}`);
    }
  }
  return parts.join(', ');
}

/** Renders the decision index in the format the index file's extension names. */
function render(decisions, indexFile = INDEX_FILE) {
  return indexFile.endsWith('.html') ? renderHtml(decisions) : renderMarkdown(decisions);
}

/** Renders the decision index as an HTML table. */
function renderHtml(decisions) {
  const rows = decisions.map(decision => {
    const status = decision.progress ? `${decision.status}, ${decision.progress}` : decision.status;
    const owners = inlineHtml(decision.owners.replace(/\]\(\.\.\//g, ']('));
    return `<tr><td><a href="decisions/${decision.file}">결정 ${decision.number}</a></td><td>${escapeHtml(decision.topic)}</td><td>${inlineHtml(decision.summary)}</td><td>${escapeHtml(status)}</td><td>${relationText(decision, decisions)}</td><td>${owners}</td></tr>`;
  });
  return [
    '<!doctype html>',
    '<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '<!-- Generated by `node Tools/Agent/decisions.cjs generate --write` from Docs/decisions/. Edit the decision files, not this table. -->',
    '<title>현재 설계 결정</title>',
    '<style>body{font-family:system-ui,sans-serif;margin:2rem auto;max-width:90rem;padding:0 1rem;line-height:1.5}table{border-collapse:collapse}td,th{border:1px solid #bbb;padding:.3rem .5rem;vertical-align:top}code{background:#f2f2f2;padding:0 .2rem}</style>',
    '</head><body><main>',
    '<h1 id="현재-설계-결정">현재 설계 결정</h1>',
    '<p>결정 하나의 배경, 결정, 트레이드오프는 <code>Docs/decisions/</code>의 파일이 소유한다. 이 표는 각 파일의 머리말에서 만든다. 결정의 추가·번복 절차는 <a href="WritingGuide/DecisionRecords.html#결정을-기록하는-방법">결정 기록</a>을 따른다. 현재 개발 환경과 설정은 <a href="AgentContextTools.html">AgentContextTools</a>가 소유한다.</p>',
    '<table>',
    '<thead><tr><th>결정</th><th>주제</th><th>현재 내용</th><th>상태</th><th>관계</th><th>소유 문서</th></tr></thead>',
    '<tbody>',
    ...rows,
    '</tbody></table>',
    '<p>위 결정으로 확정한 범위 밖의 <a href="Narrative/Archive/GameDesign.html">옛 GameDesign</a>, <a href="ArtDirection.html">ArtDirection</a> 세부 제안과 <a href="StudyRoadmap.html">StudyRoadmap</a>의 월별 배분은 후보로 유지한다.</p>',
    '</main></body></html>',
    '',
  ].join('\n');
}

/** Renders the decision index as a Markdown table. */
function renderMarkdown(decisions) {
  const cell = text => text.replace(/\|/g, '\\|');
  const rows = decisions.map(decision => {
    const status = decision.progress ? `${decision.status}, ${decision.progress}` : decision.status;
    const owners = decision.owners.replace(/\]\(\.\.\//g, '](');
    return `| [결정 ${decision.number}](decisions/${decision.file}) | ${cell(decision.topic)} | ${cell(decision.summary)} | ${cell(status)} | ${relationText(decision, decisions)} | ${owners} |`;
  });
  return [
    '# 현재 설계 결정',
    '',
    '<!-- Generated by `node Tools/Agent/decisions.cjs generate --write` from Docs/decisions/. Edit the decision files, not this table. -->',
    '',
    '결정 하나의 배경, 결정, 트레이드오프는 `Docs/decisions/`의 파일이 소유한다. 이 표는 각 파일의 머리말에서 만든다. 결정의 추가·번복 절차는 [결정 기록](WritingGuide/DecisionRecords.md#결정을-기록하는-방법)를 따른다. 현재 개발 환경과 설정은 [AgentContextTools](AgentContextTools.md)가 소유한다.',
    '',
    '| 결정 | 주제 | 현재 내용 | 상태 | 관계 | 소유 문서 |',
    '|---|---|---|---|---|---|',
    ...rows,
    '',
    '위 결정으로 확정한 범위 밖의 [GameDesign](GameDesign.md), [ArtDirection](ArtDirection.md) 세부 제안과 [StudyRoadmap](StudyRoadmap.md)의 월별 배분은 후보로 유지한다.',
    '',
  ].join('\n');
}

/** Lists tracked and untracked Markdown and HTML files outside graft/. */
function trackedDocuments(root) {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '*.md', '*.html'], { cwd: root, encoding: 'utf8' });
  return output.split(/\r?\n/).filter(file => file && !file.startsWith('graft/'));
}

/** Checks that every "결정 N" link names the decision file it points at, and that nothing links the retired DesignLog. */
function checkLinks(root, decisions) {
  const findings = [];
  const byFile = new Map(decisions.map(decision => [decision.file, decision.number]));
  const designLog = path.join(root, 'Docs', 'DesignLog.md');
  for (const file of trackedDocuments(root)) {
    const full = path.join(root, file);
    if (!fs.existsSync(full)) continue;
    const isHtml = file.endsWith('.html');
    let text = fs.readFileSync(full, 'utf8');
    if (isHtml) text = text.replace(HTML_HIDDEN, block => block.replace(/[^\n]/g, ''));
    const lines = text.split(/\r?\n/);
    lines.forEach((line, index) => {
      const where = `${file}:${index + 1}`;
      for (const [, target] of line.matchAll(isHtml ? HTML_ANY_LINK : ANY_LINK)) {
        if (/^[a-z]+:/i.test(target)) continue;
        if (path.resolve(path.dirname(full), decodeURIComponent(target)) === designLog) findings.push(`${where}: links to the retired Docs/DesignLog.md`);
      }
      const decisionLinks = isHtml ? [...line.matchAll(HTML_DECISION_LINK)].map(([, target, text]) => [, text, target]) : line.matchAll(DECISION_LINK);
      for (const [, text, target] of decisionLinks) {
        const numbers = [...text.matchAll(/결정 (\d+)/g)].map(match => Number(match[1]));
        const resolved = path.resolve(path.dirname(full), decodeURIComponent(target.split('#')[0]));
        if (path.dirname(resolved) !== path.join(root, ...DECISIONS_DIR.split('/'))) continue;
        const number = byFile.get(path.basename(resolved));
        if (number === undefined) findings.push(`${where}: "${text}" links to a missing decision file ${target}`);
        else if (numbers.length !== 1 || numbers[0] !== number) findings.push(`${where}: "${text}" links to decision ${number}`);
      }
    });
  }
  return findings;
}

/** Runs the command line and returns the exit code. */
function main(argv, root) {
  const [mode, ...flags] = argv;
  const { decisions, findings } = loadDecisions(root);
  const indexPath = path.join(root, INDEX_FILE);
  const expected = render(decisions);
  if (mode === 'next') {
    const next = decisions.length + 1;
    process.stdout.write(`${DECISIONS_DIR}/${String(next).padStart(4, '0')}-<english-kebab-slug>.html (결정 ${next})\n`);
    return 0;
  }
  if (mode === 'generate') {
    if (findings.length) {
      for (const finding of findings) process.stdout.write(`ERROR ${finding}\n`);
      return 1;
    }
    if (flags.includes('--write')) fs.writeFileSync(indexPath, expected);
    else process.stdout.write(expected);
    return 0;
  }
  if (mode === 'check') {
    const actual = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n') : '';
    if (actual !== expected) findings.push(`${INDEX_FILE} differs from the generated table; run generate --write`);
    findings.push(...checkLinks(root, decisions));
    for (const finding of findings) process.stdout.write(`ERROR ${finding}\n`);
    process.stdout.write(`${decisions.length} decision(s), ${findings.length} error(s)\n`);
    return findings.length ? 1 : 0;
  }
  process.stderr.write('Usage: node Tools/Agent/decisions.cjs check | generate [--write] | next\n');
  return 2;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2), ROOT);
}

module.exports = { loadDecisions, render, renderHtml, checkLinks, main };
