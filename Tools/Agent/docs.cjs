#!/usr/bin/env node
'use strict';

// Checks relative links and heading anchors in Markdown and HTML documents, and that every document is reachable from the document map.
// Checks first mentions of "결정 N" for a link to the decision file: errors in changed files, warnings elsewhere.
// Usage: node Tools/Agent/docs.cjs check [--summary] [--warnings]

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
// 결정 79의 전환 뒤에는 HTML 지도가 우선한다. 전환 전까지는 Markdown 지도를 쓴다.
const MAP_FILES = ['Docs/README.html', 'Docs/README.md'];
const SCANNED = /^(Docs\/|AGENTS\.md$|README\.md$|GLOSSARY\.md$|\.agents\/skills\/)/;
// Third-party reference guides keep their upstream links; skills.cjs checks the paths skills rely on.
const NOT_SCANNED = /^\.agents\/skills\/[^/]+\/references\//;
// Records that Docs/Narrative/Workflow.html names by folder and file pattern instead of one link each.
const UNLISTED = /^Docs\/Narrative\/(Research|Drafts|Reviews)\//;
// Links that are known to be broken, listed until their documents are rewritten (결정 28).
const KNOWN_BROKEN = new Set([
]);
const DOCUMENT = /\.(md|html)$/;
const INDEX_NAMES = ['README.html', 'README.md', 'index.html'];
const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const HEADING = /^ {0,3}#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$/;
const LINK = /\]\(([^)\s]+)(?:[ \t]+"[^"]*")?\)/g;
const SCHEME = /^[a-z][a-z0-9+.-]*:/i;
const INLINE_CODE = /`[^`]*`/g;
// 스크립트·스타일·주석은 정적 링크가 아니다. 줄 번호를 지키려고 줄바꿈만 남기고 지운다.
const HTML_HIDDEN = /<script\b[\s\S]*?<\/script\s*>|<style\b[\s\S]*?<\/style\s*>|<!--[\s\S]*?-->/gi;
const HTML_LINK = /\s(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
const HTML_ANCHOR = /\s(?:id|name)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
// 스크립트가 조립하는 주소는 정적으로 검사할 수 없다.
const TEMPLATE = /\$\{|\{\{|['"+]/;
// "결정 N" 참조. 앞의 한글(의사결정)과 뒤의 단위(결정 3개)는 결정 번호가 아니다.
const DECISION_MENTION = /(?<![가-힣])결정 ?(\d+)(?![\d.]|\s*(?:개|가지|건|번째|차례|명|회|일|월|년|시|분|%))/g;
// 생성한 색인과 보관 문서는 결정 참조 검사에서 뺀다.
const DECISION_REF_EXEMPT = /^(Docs\/Decisions\.html$|Docs\/Narrative\/Archive\/|\.agents\/skills\/[^/]+\/references\/)/;
const DECISION_FILE = /(?:^|\/)(\d{4})-[^/]*\.(?:md|html)$/;

/** Lists tracked and untracked Markdown and HTML documents that the checker scans. */
function documentFiles(root) {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '*.md', '*.html'], { cwd: root, encoding: 'utf8' });
  return output.split(/\r?\n/).filter(file => file && SCANNED.test(file) && !NOT_SCANNED.test(file) && fs.existsSync(path.join(root, file)));
}

/** Blanks fenced blocks so line numbers survive and code samples never count as headings or links. */
function proseLines(text) {
  let fence = null;
  return text.split(/\r?\n/).map(line => {
    const marker = line.match(FENCE);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      return '';
    }
    if (marker) {
      fence = marker[1];
      return '';
    }
    return line;
  });
}

/** Blanks scripts, styles, and comments of an HTML document while keeping its line count. */
function htmlLines(text) {
  return text.replace(HTML_HIDDEN, block => block.replace(/[^\n]/g, '')).split(/\r?\n/);
}

/** Decodes the HTML entities that appear in attribute values. */
function decodeEntities(value) {
  return value.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, name) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'" })[name]);
}

/** Turns a heading into the anchor GitHub generates for it. */
function slug(heading) {
  const plain = heading.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/`/g, '');
  return plain.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');
}

/** Maps each ATX heading's zero-based line to the anchor GitHub gives it, numbering repeats. */
function headingIds(text) {
  const seen = new Map();
  const result = new Map();
  proseLines(text).forEach((line, index) => {
    const match = line.match(HEADING);
    if (!match) return;
    const base = slug(match[1]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    result.set(index, count ? `${base}-${count}` : base);
  });
  return result;
}

/** Collects the anchors of a Markdown document: heading slugs and explicit `<a id>` targets. */
function anchors(text) {
  const result = new Set();
  for (const line of proseLines(text)) {
    for (const [, id] of line.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) result.add(id);
  }
  for (const id of headingIds(text).values()) result.add(id);
  return result;
}

/** Collects the `id` and `name` anchors of an HTML document, lowercased like Markdown anchors. */
function htmlAnchors(text) {
  const result = new Set();
  for (const line of htmlLines(text)) {
    for (const [, double, single] of line.matchAll(HTML_ANCHOR)) result.add(decodeEntities(double ?? single).toLowerCase());
  }
  return result;
}

/** Lists the static links of one document as `{ line, target }`, skipping code and scripts. */
function linksOf(file, text) {
  const links = [];
  if (file.endsWith('.html')) {
    htmlLines(text).forEach((line, index) => {
      for (const [, double, single] of line.matchAll(HTML_LINK)) {
        const target = decodeEntities(double ?? single).trim();
        if (target && !TEMPLATE.test(target)) links.push({ line: index + 1, target: target.replace(/\?[^#]*/, '') });
      }
    });
    return links;
  }
  proseLines(text).forEach((line, index) => {
    for (const [, target] of line.replace(INLINE_CODE, '').matchAll(LINK)) links.push({ line: index + 1, target });
  });
  return links;
}

/** Lists every "결정 N" mention of a document with its offset in the original text and whether a link to that decision file wraps it. */
function decisionMentions(file, text) {
  const mentions = [];
  const lineOf = index => text.slice(0, index).split('\n').length;
  const scan = (segment, offset, linkedNumber) => {
    for (const match of segment.matchAll(DECISION_MENTION)) {
      const number = Number(match[1]);
      const index = offset + match.index;
      mentions.push({ number, index, end: index + match[0].length, line: lineOf(index), linked: linkedNumber === number });
    }
  };
  if (file.endsWith('.html')) {
    // 숨김 블록은 같은 길이의 공백으로 지워 원문 위치를 지킨다.
    const visible = text.replace(HTML_HIDDEN, block => block.replace(/[^\n]/g, ' '));
    const TAG = /<(\/?)([a-zA-Z][\w-]*)([^>]*)>/g;
    let cursor = 0;
    let linkedNumber = null;
    let codeDepth = 0;
    for (const tag of visible.matchAll(TAG)) {
      if (!codeDepth) scan(visible.slice(cursor, tag.index), cursor, linkedNumber);
      cursor = tag.index + tag[0].length;
      const [, closing, rawName, attributes] = tag;
      const name = rawName.toLowerCase();
      if (name === 'code' || name === 'pre') codeDepth = Math.max(0, codeDepth + (closing ? -1 : 1));
      if (name === 'a') {
        const href = closing ? null : attributes.match(/\shref\s*=\s*"([^"]*)"/i)?.[1];
        const target = href?.split('#')[0].match(DECISION_FILE);
        linkedNumber = target ? Number(target[1]) : null;
      }
    }
    if (!codeDepth) scan(visible.slice(cursor), cursor, linkedNumber);
    return mentions;
  }
  let fence = null;
  const visible = text.split('\n').map(line => {
    const marker = line.match(FENCE);
    const hidden = fence || marker;
    if (fence && marker && marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
    else if (!fence && marker) fence = marker[1];
    return hidden ? line.replace(/[^\r]/g, ' ') : line.replace(INLINE_CODE, code => ' '.repeat(code.length));
  }).join('\n');
  const links = [...visible.matchAll(/\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)].map(link => ({
    start: link.index + 1,
    end: link.index + 1 + link[1].length,
    number: Number(link[2].split('#')[0].match(DECISION_FILE)?.[1] ?? NaN),
  }));
  scan(visible, 0, null);
  for (const mention of mentions) {
    mention.linked = links.some(link => link.number === mention.number && mention.index >= link.start && mention.end <= link.end);
  }
  return mentions;
}

/** Lists files changed against HEAD plus untracked files, or null when the repository has no commit. */
function changedFiles(root) {
  try {
    const diff = execFileSync('git', ['diff', '--name-only', 'HEAD'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const untracked = execFileSync('git', ['ls-files', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' });
    return new Set(`${diff}\n${untracked}`.split(/\r?\n/).filter(Boolean));
  } catch {
    return null;
  }
}

/** Reports a decision whose first mention in a document has no link to its file. Changed files fail; the rest warn. */
function checkDecisionRefs(root, files, texts) {
  const numbers = new Set(files.map(file => file.match(/^Docs\/decisions\/(\d{4})-/)?.[1]).filter(Boolean).map(Number));
  const changed = changedFiles(root);
  const findings = [];
  const warnings = [];
  for (const file of files) {
    if (DECISION_REF_EXEMPT.test(file)) continue;
    const own = Number(file.match(/^Docs\/decisions\/(\d{4})-/)?.[1] ?? NaN);
    const seen = new Set();
    for (const mention of decisionMentions(file, texts.get(file))) {
      if (seen.has(mention.number) || mention.number === own || !numbers.has(mention.number)) continue;
      seen.add(mention.number);
      if (mention.linked) continue;
      const text = `${file}:${mention.line}: first mention of 결정 ${mention.number} has no link`;
      if (!changed || changed.has(file)) findings.push({ kind: 'decision-ref', text });
      else warnings.push(text);
    }
  }
  return { findings, warnings };
}

/** Converts an absolute path under the root to a forward-slash relative path. */
function relative(root, full) {
  return path.relative(root, full).split(path.sep).join('/');
}

/** Checks every scanned document's links and anchors, and reachability from the document map. */
function checkRepository(root, known_broken = KNOWN_BROKEN) {
  const files = documentFiles(root);
  const used = new Set();
  const known = new Map();
  const texts = new Map(files.map(file => [file, fs.readFileSync(path.join(root, file), 'utf8')]));
  const anchorsOf = file => {
    if (!known.has(file)) {
      const text = texts.get(file) ?? fs.readFileSync(path.join(root, file), 'utf8');
      known.set(file, file.endsWith('.html') ? htmlAnchors(text) : anchors(text));
    }
    return known.get(file);
  };
  const findings = [];
  const edges = new Map(files.map(file => [file, new Set()]));
  for (const file of files) {
    for (const { line, target } of linksOf(file, texts.get(file))) {
      if (SCHEME.test(target) || target.startsWith('//')) continue;
      const where = `${file}:${line}`;
      const report = (kind, text) => {
        const key = `${file} ${target}`;
        if (known_broken.has(key)) used.add(key);
        else findings.push({ kind, text });
      };
      const [rawPath, rawAnchor] = target.split('#');
      let decoded;
      try {
        decoded = decodeURIComponent(rawPath);
      } catch {
        decoded = rawPath;
      }
      const full = decoded ? path.resolve(root, path.dirname(file), decoded) : path.join(root, file);
      if (!fs.existsSync(full)) {
        report('file', `${where}: missing target ${target}`);
        continue;
      }
      const resolved = relative(root, full);
      if (fs.statSync(full).isDirectory()) {
        const index = INDEX_NAMES.map(name => `${resolved}/${name}`).find(item => texts.has(item));
        const listed = index ? [index] : files.filter(item => path.posix.dirname(item) === resolved);
        for (const item of listed) edges.get(file).add(item);
        continue;
      }
      if (!DOCUMENT.test(resolved)) continue;
      if (texts.has(resolved)) edges.get(file).add(resolved);
      if (rawAnchor) {
        let anchor;
        try {
          anchor = decodeURIComponent(rawAnchor).toLowerCase();
        } catch {
          anchor = rawAnchor.toLowerCase();
        }
        // 스크립트가 있는 HTML은 실행 중에 id를 만들 수 있어 정적으로 판정하지 않는다.
        const scripted = resolved.endsWith('.html') && /<script\b/i.test(texts.get(resolved) ?? fs.readFileSync(full, 'utf8'));
        if (!scripted && !anchorsOf(resolved).has(anchor)) report('anchor', `${where}: missing anchor ${target}`);
      }
    }
  }
  for (const key of known_broken) {
    if (texts.has(key.slice(0, key.indexOf(' '))) && !used.has(key)) findings.push({ kind: 'known', text: `${key}: no longer broken, remove it from KNOWN_BROKEN` });
  }
  const mapFile = MAP_FILES.find(file => texts.has(file));
  const reached = new Set();
  const pending = mapFile ? [mapFile] : [];
  while (pending.length) {
    const file = pending.pop();
    if (reached.has(file)) continue;
    reached.add(file);
    pending.push(...edges.get(file));
  }
  for (const file of files) {
    if (file.startsWith('Docs/') && !UNLISTED.test(file) && !reached.has(file)) findings.push({ kind: 'map', text: `${file}: not reachable from ${mapFile ?? MAP_FILES.at(-1)}` });
  }
  const decisionRefs = checkDecisionRefs(root, files, texts);
  findings.push(...decisionRefs.findings);
  return { files, findings, warnings: decisionRefs.warnings };
}

/** Runs the command line and returns the exit code. */
function main(argv, root) {
  const [mode, ...flags] = argv;
  if (mode !== 'check') {
    process.stderr.write('Usage: node Tools/Agent/docs.cjs check [--summary] [--warnings]\n');
    return 2;
  }
  const { files, findings, warnings } = checkRepository(root);
  if (flags.includes('--summary')) {
    const counts = {};
    for (const { kind } of findings) counts[kind] = (counts[kind] ?? 0) + 1;
    for (const [kind, count] of Object.entries(counts)) process.stdout.write(`${kind}: ${count}\n`);
  } else {
    for (const { text } of findings) process.stdout.write(`ERROR ${text}\n`);
    if (flags.includes('--warnings')) for (const text of warnings) process.stdout.write(`WARN ${text}\n`);
  }
  // 경고는 바꾸지 않은 문서의 링크 없는 결정 참조다. 실패로 세지 않고 수만 알린다.
  process.stdout.write(`${files.length} document(s), ${findings.length} error(s), ${warnings.length} warning(s)\n`);
  return findings.length ? 1 : 0;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2), ROOT);
}

module.exports = { anchors, headingIds, htmlAnchors, linksOf, slug, decisionMentions, checkRepository, main };
