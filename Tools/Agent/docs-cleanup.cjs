#!/usr/bin/env node
'use strict';

// Helpers for the 결정 79 Docs cleanup: find what viewers still load, move files and relink them,
// replace links to removed files with baseline permalinks, and append removed files to Docs/RemovedFiles.html.
// Usage:
//   node Tools/Agent/docs-cleanup.cjs closure <out-prefix> <dir>...
//   node Tools/Agent/docs-cleanup.cjs relink <moves.tsv> [--write]
//   node Tools/Agent/docs-cleanup.cjs permalink <list> [--write]
//   node Tools/Agent/docs-cleanup.cjs index <list.tsv> <groups.json>

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const BASE_COMMIT = '26b20a58d0b2385b83cae9cd6f4babe950d3a949';
const PERMALINK_BASE = `https://github.com/kang-sihwon/ccl8/blob/${BASE_COMMIT}/`;
const INDEX_FILE = 'Docs/RemovedFiles.html';
// 큰 HTML은 그림을 품은 뷰어라서 링크 재작성 대상에서 뺀다.
const MAX_TEXT_BYTES = 4e6;
const CODE = /\.(html|js|mjs|css)$/;
// 뷰어가 불러오는 자원이다. .html은 이동 링크라서 의존으로 세지 않는다.
const RESOURCE = /["'`(]((?:\.{1,2}\/|[A-Za-z0-9_])[A-Za-z0-9_./ -]*\.(?:png|jpe?g|webp|svg|json|js|css|gif|txt|csv|bin|zip))(?=["'`)?#])/g;
// 경로 이동 때 다시 쓸 문자열이다. 따옴표, 괄호, =, 태그 끝(>) 뒤에 오는 경로를 찾는다.
const PATH_TOKEN = /(["'`(=>])((?:\.{1,2}\/|[A-Za-z0-9_])[A-Za-z0-9_./-]*\.(?:png|jpe?g|webp|svg|json|js|css|html|md))(?=["'`)?#\s<])/g;

const posix = file => file.split(path.sep).join('/');

/** Lists tracked files under a prefix, relative to the root. */
function tracked(root, ...prefixes) {
  return execFileSync('git', ['ls-files', '--', ...prefixes], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 }).split(/\r?\n/).filter(Boolean);
}

/** Reads a list file of paths, one per line, optionally prefixed by "key<TAB>". */
function readList(file) {
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).filter(Boolean).map(line => line.split('\t'));
}

/** Returns the files under the target folders that remaining viewers load, and the ones they do not. */
function closure(root, targets) {
  const files = tracked(root, 'Docs');
  const known = new Set(files);
  const inTarget = file => targets.some(dir => file.startsWith(`${dir}/`));
  // 스크립트가 없는 HTML은 문서다. 문서의 링크는 고정 링크로 바꾸므로 출발점에서 뺀다.
  const isViewer = file => !file.endsWith('.html') || /<script\b/i.test(fs.readFileSync(path.join(root, file), 'utf8'));
  const queue = files.filter(file => CODE.test(file) && !inTarget(file) && isViewer(file)).map(file => ({ file, pages: [path.posix.dirname(file)] }));
  const keep = new Set();
  const seen = new Set();
  while (queue.length) {
    const { file, pages } = queue.pop();
    const key = `${file}|${pages.join(',')}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    // 스크립트의 상대 경로는 불러온 페이지 기준이므로 페이지와 파일 위치 둘 다로 풀어 본다.
    const bases = [...new Set([path.posix.dirname(file), ...pages])];
    for (const [, ref] of text.matchAll(RESOURCE)) {
      for (const base of bases) {
        const resolved = path.posix.normalize(path.posix.join(base, ref));
        if (!known.has(resolved)) continue;
        if (inTarget(resolved)) keep.add(resolved);
        if (/\.(js|mjs|css|json)$/.test(resolved)) queue.push({ file: resolved, pages: bases });
      }
    }
  }
  const candidates = files.filter(inTarget);
  return { keep: candidates.filter(file => keep.has(file)), remove: candidates.filter(file => !keep.has(file)) };
}

/** Lists the Markdown, HTML, and script files whose links may need rewriting. */
function linkSources(root, skip = new Set()) {
  return tracked(root, 'Docs', '*.md').filter(file => /\.(md|html|js|mjs|css)$/.test(file) && !skip.has(file)
    && fs.existsSync(path.join(root, file)) && fs.statSync(path.join(root, file)).size < MAX_TEXT_BYTES);
}

/** Resolves a relative link target against a document, without its anchor and query. */
function resolveTarget(file, target) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('#') || target.startsWith('/')) return null;
  const raw = target.split(/[#?]/)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  return path.posix.normalize(path.posix.join(path.posix.dirname(file), decoded));
}

/** Rewrites relative paths that point at moved files so they point at the new location. Returns the change count per file. */
function relink(root, moves, write) {
  const changes = new Map();
  for (const file of linkSources(root)) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    let count = 0;
    const out = text.replace(PATH_TOKEN, (all, lead, token) => {
      // 저장소 루트 기준으로 쓴 `Docs/…` 경로는 루트 기준 그대로 고친다.
      const rooted = token.startsWith('Docs/') && moves.has(path.posix.normalize(token));
      const resolved = rooted ? path.posix.normalize(token) : resolveTarget(file, token);
      if (!resolved || !moves.has(resolved)) return all;
      count++;
      if (rooted) return `${lead}${moves.get(resolved)}`;
      let next = path.posix.relative(path.posix.dirname(file), moves.get(resolved));
      if (token.startsWith('./') && !next.startsWith('.')) next = `./${next}`;
      return `${lead}${next}`;
    });
    if (count) {
      changes.set(file, count);
      if (write) fs.writeFileSync(path.join(root, file), out);
    }
  }
  return changes;
}

/** Builds the baseline permalink of a removed file; images get ?raw=true so GitHub shows them. */
function permalinkOf(file, image) {
  return `${PERMALINK_BASE}${encodeURI(file)}${image ? '?raw=true' : ''}`;
}

/** Rewrites links to removed files as baseline permalinks. Returns the change count per file. */
function permalink(root, removed, write) {
  const changes = new Map();
  for (const file of linkSources(root, removed)) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    let count = 0;
    const swap = (all, target, rebuild, image) => {
      const resolved = resolveTarget(file, target);
      if (!resolved || !removed.has(resolved)) return all;
      count++;
      const anchor = target.includes('#') ? `#${target.split('#')[1]}` : '';
      return rebuild(permalinkOf(resolved, image) + anchor);
    };
    const out = file.endsWith('.html')
      ? text.replace(/(\s(href|src)\s*=\s*")([^"]*)"/g, (all, head, attr, target) => swap(all, target, link => `${head}${link}"`, attr === 'src'))
      : text.replace(/(!?)\[([^\]\n]*)\]\(([^)\s]+)\)/g, (all, bang, label, target) => swap(all, target, link => `${bang}[${label}](${link})`, Boolean(bang)));
    if (count) {
      changes.set(file, count);
      if (write) fs.writeFileSync(path.join(root, file), out);
    }
  }
  return changes;
}

const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const INDEX_HEAD = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>지운 파일 색인</title>
<style>body{font-family:system-ui,sans-serif;max-width:64rem;margin:2rem auto;padding:0 1rem;line-height:1.6}li{word-break:break-all}code{background:#f2f2f2;padding:0 .2rem}</style>
</head><body><main>
<h1 id="지운-파일-색인">지운 파일 색인</h1>
<p><a href="decisions/0079-docs-rewrite-and-cleanup.html">결정 79</a>의 정리로 작업 트리에서 지운 파일이다. 기준 커밋 <code>26b20a58</code>의 GitHub 고정 링크로 열거나 <code>git show 26b20a58:&lt;경로&gt;</code>로 꺼낸다. 진행은 <a href="Work/DocsRewrite.html">작업 지도</a>가 소유한다.</p>
<!-- groups -->
</main></body></html>
`;

/** Appends one section per group to the removed-files index. groups: [{ key, id, title, date, reason, replacement }]. */
function appendIndex(root, rows, groups) {
  const file = path.join(root, INDEX_FILE);
  let page = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : INDEX_HEAD;
  const sections = groups.map(group => {
    const files = rows.filter(([key]) => key === group.key).map(row => row[row.length - 1]);
    if (!files.length) throw new Error(`no files for group ${group.key}`);
    const items = files.map(item => `<li><a href="${permalinkOf(item, false)}">${escapeHtml(item)}</a></li>`).join('\n');
    return `<h2 id="${group.id}">${escapeHtml(group.title)}</h2>\n<p>${group.date} 삭제, 파일 ${files.length}개. ${group.reason} 대체: ${group.replacement}</p>\n<ul>\n${items}\n</ul>`;
  });
  page = page.replace('<!-- groups -->', `${sections.join('\n')}\n<!-- groups -->`);
  fs.writeFileSync(file, page);
  return rows.length;
}

/** Prints a per-file change report and the total. */
function report(changes) {
  let total = 0;
  for (const [file, count] of changes) {
    total += count;
    process.stdout.write(`${count}\t${file}\n`);
  }
  process.stdout.write(`total ${total}\n`);
}

/** Runs the command line and returns the exit code. */
function main(argv, root = ROOT) {
  const [mode, ...args] = argv;
  const write = args.includes('--write');
  const positional = args.filter(arg => arg !== '--write');
  if (mode === 'closure' && positional.length >= 2) {
    const [out, ...targets] = positional;
    const { keep, remove } = closure(root, targets.map(posix));
    fs.writeFileSync(`${out}-keep.txt`, keep.join('\n') + '\n');
    fs.writeFileSync(`${out}-remove.txt`, remove.join('\n') + '\n');
    process.stdout.write(`keep ${keep.length}, remove ${remove.length}\n`);
    return 0;
  }
  if (mode === 'relink' && positional.length === 1) {
    report(relink(root, new Map(readList(positional[0]).map(([from, to]) => [posix(from), posix(to)])), write));
    return 0;
  }
  if (mode === 'permalink' && positional.length === 1) {
    report(permalink(root, new Set(readList(positional[0]).map(row => posix(row[row.length - 1]))), write));
    return 0;
  }
  if (mode === 'index' && positional.length === 2) {
    const count = appendIndex(root, readList(positional[0]), JSON.parse(fs.readFileSync(positional[1], 'utf8')));
    process.stdout.write(`${INDEX_FILE}: ${count} file(s)\n`);
    return 0;
  }
  process.stderr.write('Usage: node Tools/Agent/docs-cleanup.cjs closure <out-prefix> <dir>... | relink <moves.tsv> [--write] | permalink <list> [--write] | index <list.tsv> <groups.json>\n');
  return 2;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { closure, relink, permalink, permalinkOf, appendIndex, resolveTarget, main };
