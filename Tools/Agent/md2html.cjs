#!/usr/bin/env node
'use strict';

// Converts Markdown documents to sibling HTML pages for the 결정 79 Docs conversion. Text is kept as written;
// heading ids reuse docs.cjs so existing Korean anchors keep working, and links to converted documents move to .html.
// Usage: node Tools/Agent/md2html.cjs [--set <list>] [--out <dir>] [--dry-run] <file.md>...
//   --set   list of every Markdown file converted together (default: the inputs); only links into it are renamed
//   --out   write under <dir>/<repository path> instead of next to the source

const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('markdown-it');
const { headingIds, slug } = require('./docs.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;
const STYLE = 'body{font-family:system-ui,sans-serif;max-width:60rem;margin:2rem auto;padding:0 1rem;line-height:1.6}'
  + 'table{border-collapse:collapse}td,th{border:1px solid #bbb;padding:.3rem .5rem;vertical-align:top}'
  + 'code{background:#f2f2f2;padding:0 .2rem}pre{background:#f6f6f6;padding:.6rem;overflow:auto}pre code{background:none;padding:0}'
  + 'img{max-width:100%}blockquote{margin-left:0;padding-left:1rem;border-left:3px solid #ccc;color:#444}';

const posix = file => file.split(path.sep).join('/');
const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Returns the .html path a converted Markdown file is written to. */
function htmlPath(file) {
  return file.replace(/\.md$/i, '.html');
}

/** Renames a relative link to a converted Markdown file; other links come back unchanged. */
function renameLink(file, href, set) {
  if (!href || /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('/')) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  if (!/\.md$/i.test(match[1])) return href;
  let decoded;
  try {
    decoded = decodeURIComponent(match[1]);
  } catch {
    decoded = match[1];
  }
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), decoded));
  return set.has(resolved) ? `${match[1].replace(/\.md$/i, '.html')}${match[2]}` : href;
}

/** Converts one Markdown document. Returns { html, renamed } where renamed counts links moved to .html. */
function convert(file, text, set) {
  const frontmatter = text.match(FRONTMATTER);
  const body = frontmatter ? text.slice(frontmatter[0].length) : text;
  const offset = frontmatter ? frontmatter[0].split(/\r?\n/).length - 1 : 0;
  const ids = headingIds(text);
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
  // 한글 앵커와 경로를 퍼센트 인코딩하지 않고 원문 그대로 둔다. 속성 값의 이스케이프는 렌더러가 한다.
  md.normalizeLink = url => url;
  let renamed = 0;
  let title = null;
  const used = new Set(ids.values());
  md.core.ruler.push('ccl8_ids_links', state => {
    state.tokens.forEach((token, index) => {
      if (token.type === 'heading_open') {
        const inline = state.tokens[index + 1];
        // ATX 제목은 docs.cjs와 같은 id를 쓴다. 밑줄 제목만 내용으로 만든다.
        let id = token.map ? ids.get(token.map[0] + offset) : undefined;
        if (!id) {
          const base = slug(inline.content);
          id = base;
          for (let count = 1; used.has(id); count++) id = `${base}-${count}`;
          used.add(id);
        }
        token.attrSet('id', id);
        if (token.tag === 'h1' && title === null) title = inline.children.filter(child => child.type === 'text' || child.type === 'code_inline').map(child => child.content).join('');
      }
      for (const child of token.children ?? []) {
        if (child.type !== 'link_open') continue;
        const href = child.attrGet('href');
        const next = renameLink(file, href, set);
        if (next !== href) {
          child.attrSet('href', next);
          renamed++;
        }
      }
    });
  });
  const content = md.render(body);
  const pageTitle = title ?? path.posix.basename(file, '.md');
  const head = [
    '<!doctype html>',
    '<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
  ];
  // 결정 파일의 머리말은 0073-0078처럼 HTML 주석 안에 그대로 둔다.
  if (frontmatter) head.push(`<!--\n---\n${frontmatter[1].replace(/--/g, '&#45;&#45;').replace(/\r\n/g, '\n')}\n---\n-->`);
  head.push(`<title>${escapeHtml(pageTitle)}</title>`, `<style>${STYLE}</style>`, '</head><body><main>');
  return { html: `${head.join('\n')}\n${content}</main></body></html>\n`, renamed };
}

/** Reads a list file of repository paths, one per line. */
function readList(file) {
  return fs.readFileSync(file, 'utf8').split(/\r?\n/).map(line => posix(line.trim())).filter(Boolean);
}

/** Converts the given files and writes them unless dryRun; refuses to overwrite existing pages. */
function run(root, files, { set = new Set(files), out = null, dryRun = false } = {}) {
  const results = [];
  for (const file of files) {
    const target = htmlPath(file);
    const destination = out ? path.join(out, target) : path.join(root, target);
    if (fs.existsSync(destination)) throw new Error(`${posix(path.relative(root, destination))} already exists`);
    const { html, renamed } = convert(file, fs.readFileSync(path.join(root, file), 'utf8'), set);
    if (!dryRun) {
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, html);
    }
    results.push({ file, target, renamed });
  }
  return results;
}

/** Runs the command line and returns the exit code. */
function main(argv, root = ROOT) {
  const options = { dryRun: false, out: null, set: null };
  const files = [];
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--out') options.out = path.resolve(argv[++index]);
    else if (arg === '--set') options.set = new Set(readList(argv[++index]));
    else if (arg === '--list') files.push(...readList(argv[++index]));
    else files.push(posix(arg));
  }
  if (!files.length || files.some(file => !/\.md$/i.test(file))) {
    process.stderr.write('Usage: node Tools/Agent/md2html.cjs [--set <list>] [--out <dir>] [--dry-run] (<file.md>... | --list <list>)\n');
    return 2;
  }
  try {
    const results = run(root, files, { set: options.set ?? new Set(files), out: options.out, dryRun: options.dryRun });
    let total = 0;
    for (const { target, renamed } of results) {
      total += renamed;
      if (options.dryRun) process.stdout.write(`${renamed}\t${target}\n`);
    }
    process.stdout.write(`${results.length} document(s), ${total} link(s) renamed${options.dryRun ? ' (dry run)' : ''}\n`);
    return 0;
  } catch (error) {
    process.stderr.write(`md2html: ${error.message}\n`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { convert, renameLink, htmlPath, run, main };
