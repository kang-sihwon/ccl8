#!/usr/bin/env node
'use strict';

// im-not-ai 낱말 목록(lexicon.json)으로 글에서 읽다가 걸리는 낱말 후보를 찾는다. 고치지 않고 후보만 보여 준다.
// 판정은 항목의 "바꿀 때/둘 때"를 보고 사람이나 에이전트가 문맥으로 한다.
// Usage: node .agents/skills/ccl8-writing/scripts/lexicon-hints.cjs <file>... [--genre 일반|보고서|논문]

const fs = require('node:fs');
const path = require('node:path');

const LEXICON = path.join(__dirname, '..', 'references', 'im-not-ai', 'upstream', 'lexicon.json');
// 원본 lexical_layer.py와 같은 규약: 제외 정규식은 매치 앞뒤 12자 안에서 찾는다.
const EXCLUDE_WINDOW = 12;
// 원본과 같은 인용 구간. 인용 안의 낱말은 예문일 수 있어 세지 않는다.
const QUOTE = /"[^"\n]{1,200}"|“[^”\n]{1,200}”|‘[^’\n]{1,200}’|「[^」\n]{1,200}」|『[^』\n]{1,200}』|(?<![A-Za-z0-9])'[^'\n]{1,200}'(?![A-Za-z0-9])/g;
const GENRES = new Set(['일반', '보고서', '논문']);

/**
 * 코드와 마크업을 걷어 낸 본문을 돌려준다. 줄 수는 유지해 줄 번호가 원문과 맞게 한다.
 * @param {string} file 파일 경로(확장자로 HTML과 Markdown을 가른다)
 * @param {string} text 파일 내용
 * @returns {string} 검사할 본문
 */
function proseOf(file, text) {
  const blank = match => match.replace(/[^\n]/g, ' ');
  if (/\.html?$/i.test(file)) {
    return text
      .replace(/<!--[\s\S]*?-->/g, blank)
      .replace(/<(pre|code|style|script)\b[\s\S]*?<\/\1>/gi, blank)
      .replace(/<[^>]*>/g, match => (match.includes('\n') ? blank(match) : ' '))
      .replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
  }
  return text.replace(/^ {0,3}(`{3,}|~{3,})[\s\S]*?^ {0,3}\1/gm, blank).replace(/`[^`\n]*`/g, blank);
}

/**
 * 낱말 목록을 읽고 정규식을 만든다. 원본 일부는 Python 문법이라 유니코드 플래그 없이 만든다.
 * @returns {Array<object>} 정규식이 붙은 항목
 */
function loadEntries() {
  const { entries } = JSON.parse(fs.readFileSync(LEXICON, 'utf8'));
  return entries.map(entry => {
    const detect = entry.regex_detect ?? entry.regex;
    const exclude = entry.regex_detect ? entry.regex_detect_exclude : entry.regex_exclude;
    return { ...entry, detect: new RegExp(detect, 'g'), exclude: exclude ? new RegExp(exclude) : null };
  });
}

/**
 * 한 본문에서 항목별 발견 위치를 찾는다.
 * @param {string} prose 검사할 본문
 * @param {Array<object>} entries 낱말 항목
 * @param {string} genre 장르 키
 * @returns {Array<object>} 발견 목록(우선 항목, 많이 나온 순)
 */
function findHits(prose, entries, genre) {
  const quotes = [...prose.matchAll(QUOTE)].map(match => [match.index, match.index + match[0].length]);
  const hits = [];
  for (const entry of entries) {
    if ((entry.skip_genres ?? []).includes(genre)) continue;
    const found = [];
    for (const match of prose.matchAll(entry.detect)) {
      if (!match[0]) continue;
      const start = match.index;
      const end = start + match[0].length;
      if (entry.exclude && entry.exclude.test(prose.slice(Math.max(0, start - EXCLUDE_WINDOW), end + EXCLUDE_WINDOW))) continue;
      if (quotes.some(([a, b]) => a <= start && start < b)) continue;
      found.push({ line: prose.slice(0, start).split('\n').length, text: match[0] });
    }
    if (found.length) hits.push({ entry, found });
  }
  return hits.sort((a, b) => (a.entry.tier !== 'change') - (b.entry.tier !== 'change') || b.found.length - a.found.length);
}

/**
 * 명령줄을 읽어 파일마다 후보를 출력한다.
 * @returns {number} 종료 코드(인자 오류만 1)
 */
function main() {
  const args = process.argv.slice(2);
  const genreAt = args.indexOf('--genre');
  const genre = genreAt >= 0 ? args.splice(genreAt, 2)[1] : '일반';
  if (!args.length || !GENRES.has(genre)) {
    process.stderr.write('Usage: node lexicon-hints.cjs <file>... [--genre 일반|보고서|논문]\n');
    return 1;
  }
  const entries = loadEntries();
  const out = [];
  for (const file of args) {
    const hits = findHits(proseOf(file, fs.readFileSync(file, 'utf8')), entries, genre);
    out.push(`# ${file}: ${hits.length}개 항목`);
    for (const { entry, found } of hits) {
      const where = found.slice(0, 5).map(hit => `${hit.line}행 "${hit.text}"`).join(', ');
      out.push(`- [${entry.tier === 'change' ? '우선' : '조건부'}] ${entry.id} ${entry.headword} ×${found.length}: ${where}`);
      out.push(`  바꿀 때: ${entry.change_when?.[genre] ?? ''}`);
      out.push(`  둘 때: ${entry.keep_when?.[genre] ?? ''}`);
      out.push(`  방식: ${entry.how?.[genre] ?? ''}`);
    }
  }
  process.stdout.write(`${out.join('\n')}\n`);
  return 0;
}

if (require.main === module) process.exitCode = main();

module.exports = { proseOf, loadEntries, findHits };
