#!/usr/bin/env node
'use strict';

// Checks the world bible data (Docs/Narrative/World/Data/*.json) and the novel continuity ledger for consistency.
// Usage: node Tools/Agent/lore.cjs check [--summary] [--root <dir>] [--no-git]
// Exit code 0 clean (warnings allowed), 1 errors, 2 usage or unreadable input. Owner: Docs/Narrative/World/Data/README.html.

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA_DIR = 'Docs/Narrative/World/Data';
const ITEM_FILES = ['registry', 'timeline', 'lineages', 'creatures', 'powers'];
const PREFIX_FILE = 'prefixes';
const CONTINUITY = 'Docs/Narrative/Novel/Data/continuity.json';
const COLLISIONS = 'Docs/Narrative/Research/data/korean-name-collisions.json';
const SCHEMA = 1;
const ID = /^([A-Z]{2,4})-(\d{4})$/;
// 다른 항목의 ID를 담는 칸. 문자열 하나이거나 문자열 목록이다.
const REF_FIELDS = ['era', 'from_era', 'to_era', 'household', 'species', 'branch', 'boundary_event', 'language_layer', 'region', 'member_of', 'cause', 'target', 'parents', 'causes', 'participants', 'regions', 'refs'];
// 잠금 비교에서 뺄 칸. 결정 번호 자체는 바뀌어야 하는 칸이다.
const LOCK_META = new Set(['lock_decision']);

class InputError extends Error {}

const posix = file => file.split(path.sep).join('/');

/** Reads one JSON file and checks its schema version. */
function readJson(root, rel, { optional = false } = {}) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) {
    if (optional) return null;
    throw new InputError(`${rel}: file not found`);
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(abs, 'utf8'));
  } catch (error) {
    throw new InputError(`${rel}: ${error.message}`);
  }
  return data;
}

/** Checks the schema field shared by the bible data files. */
function requireSchema(rel, data) {
  if (!data || data.schema !== SCHEMA) throw new InputError(`${rel}: schema must be ${SCHEMA}`);
}

/** Loads every data file under root. Throws InputError when a file cannot be used. */
function loadAll(root = ROOT) {
  const files = {};
  for (const name of [...ITEM_FILES, PREFIX_FILE]) {
    const rel = `${DATA_DIR}/${name}.json`;
    const data = readJson(root, rel);
    requireSchema(rel, data);
    if (!Array.isArray(data.items)) throw new InputError(`${rel}: items must be an array`);
    files[name] = { path: rel, data };
  }
  const continuity = readJson(root, CONTINUITY, { optional: true });
  if (continuity) requireSchema(CONTINUITY, continuity);
  const collisions = readJson(root, COLLISIONS, { optional: true });
  return { files, continuity, collisions: collisions?.entries ?? [] };
}

/** Reads the HEAD version of the item files for the lock check. Returns null when git cannot answer. */
function loadPrevious(root = ROOT) {
  const previous = new Map();
  const git = args => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    git(['rev-parse', '--verify', 'HEAD']);
  } catch {
    return null; // git이 없거나 저장소 밖이거나 커밋이 없다.
  }
  try {
    for (const name of ITEM_FILES) {
      const rel = `${DATA_DIR}/${name}.json`;
      const listed = git(['ls-tree', '--name-only', 'HEAD', '--', rel]).trim();
      if (!listed) continue; // HEAD에 아직 없는 파일은 비교할 과거가 없다.
      for (const item of JSON.parse(git(['show', `HEAD:${rel}`])).items ?? []) if (item?.id) previous.set(item.id, item);
    }
  } catch {
    return null;
  }
  return previous;
}

/** Collects every ID-like reference in an item, including nested objects and lists. */
function collectRefs(value, out = []) {
  if (Array.isArray(value)) {
    for (const entry of value) collectRefs(entry, out);
  } else if (value && typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) {
      if (REF_FIELDS.includes(key)) {
        for (const ref of [inner].flat()) if (typeof ref === 'string' && ref) out.push(ref);
      }
      if (inner && typeof inner === 'object') collectRefs(inner, out);
    }
  }
  return out;
}

/** Compares two items without the lock metadata. */
function lockedContentChanged(before, after) {
  const strip = item => JSON.stringify(Object.fromEntries(Object.entries(item).filter(([key]) => !LOCK_META.has(key)).sort(([a], [b]) => a.localeCompare(b))));
  return strip(before) !== strip(after);
}

/** Runs every rule and returns findings: { level, rule, file, id, message }. */
function checkAll(loaded, { previous = null } = {}) {
  const findings = [];
  const add = (level, rule, file, id, message) => findings.push({ level, rule, file, id: id ?? '-', message });
  const prefixes = loaded.files.registry.data.id_prefixes ?? {};
  const items = [];
  for (const { path: file, data } of ITEM_FILES.map(name => loaded.files[name])) {
    for (const item of data.items) items.push({ file, item });
  }

  // id-format, id-duplicate
  const byId = new Map();
  for (const { file, item } of items) {
    const match = typeof item?.id === 'string' ? item.id.match(ID) : null;
    if (!match) {
      add('error', 'id-format', file, item?.id, 'ID must look like PREFIX-0001');
      continue;
    }
    if (!Object.hasOwn(prefixes, match[1])) add('error', 'id-format', file, item.id, `prefix ${match[1]} is not in registry.json id_prefixes`);
    if (byId.has(item.id)) add('error', 'id-duplicate', file, item.id, `also defined in ${byId.get(item.id).file}`);
    else byId.set(item.id, { file, item });
  }

  // ref-missing
  for (const { file, item } of items) {
    for (const ref of collectRefs(item)) if (!byId.has(ref)) add('error', 'ref-missing', file, item.id, `refers to missing ID ${ref}`);
  }
  if (loaded.continuity) {
    for (const entry of [...(loaded.continuity.open ?? []), ...(loaded.continuity.chapters ?? [])]) {
      for (const ref of collectRefs(entry)) if (!byId.has(ref)) add('error', 'ref-missing', CONTINUITY, entry.id ?? entry.chapter, `refers to missing ID ${ref}`);
    }
  }

  // name-duplicate, name-blocked
  const names = new Map();
  const collisions = new Map(loaded.collisions.map(entry => [entry.form, entry]));
  for (const { file, item } of byId.values()) {
    for (const raw of [item.name, ...(item.aliases ?? [])]) {
      if (typeof raw !== 'string') continue;
      const name = raw.trim();
      if (!name || name.startsWith('임시:')) continue;
      const seen = names.get(name);
      if (seen && seen.item.id !== item.id && !(seen.item.allow_homonym || item.allow_homonym)) {
        add('error', 'name-duplicate', file, item.id, `name "${name}" is also used by ${seen.item.id}`);
      } else if (!seen) names.set(name, { file, item });
      const hit = collisions.get(name);
      if (hit) {
        add(hit.level === 'block' ? 'error' : 'warning', 'name-blocked', file, item.id, `name "${name}" collides with a ${hit.category} word (${hit.level})`);
      } else {
        // 이름 안에 든 두 글자 이상의 단어는 사람이 판단하도록 경고만 한다.
        const inside = loaded.collisions.find(entry => entry.form?.length >= 2 && name.includes(entry.form));
        if (inside) add('warning', 'name-blocked', file, item.id, `name "${name}" contains the ${inside.category} word "${inside.form}"`);
      }
    }
  }

  // age-year
  const inRange = (year, from, to) => (!Number.isFinite(from) || year >= from) && (!Number.isFinite(to) || year <= to);
  for (const { file, item } of byId.values()) {
    if (Number.isFinite(item.born) && Number.isFinite(item.died) && item.died < item.born) add('error', 'age-year', file, item.id, `died ${item.died} before born ${item.born}`);
    for (const ref of [item.parents ?? []].flat()) {
      const parent = byId.get(ref)?.item;
      if (parent && Number.isFinite(parent.born) && Number.isFinite(item.born) && parent.born >= item.born) add('error', 'age-year', file, item.id, `parent ${ref} is born ${parent.born}, not before ${item.born}`);
    }
    for (const state of [item.states ?? []].flat()) {
      if (Number.isFinite(state?.year) && !inRange(state.year, item.born, item.died)) add('error', 'age-year', file, item.id, `state year ${state.year} is outside born-died`);
    }
    if (!Number.isFinite(item.year)) continue;
    const era = typeof item.era === 'string' ? byId.get(item.era)?.item : null;
    if (era && !inRange(item.year, era.start_year, era.end_year)) add('error', 'age-year', file, item.id, `year ${item.year} is outside era ${item.era}`);
    for (const ref of [item.participants ?? []].flat()) {
      const person = byId.get(ref)?.item;
      if (!person) continue;
      if (Number.isFinite(person.born) && item.year < person.born) add('error', 'age-year', file, item.id, `${ref} is born ${person.born}, after the event year ${item.year}`);
      if (Number.isFinite(person.died) && item.year > person.died) add('error', 'age-year', file, item.id, `${ref} died ${person.died}, before the event year ${item.year}`);
    }
  }

  // lock-change
  for (const { file, item } of byId.values()) {
    if (item.locked && !Number.isInteger(item.lock_decision)) add('error', 'lock-change', file, item.id, 'locked item needs lock_decision (a decision number)');
  }
  if (previous) {
    for (const [id, before] of previous) {
      if (!before.locked) continue;
      const now = byId.get(id);
      if (!now) {
        add('error', 'lock-change', '-', id, 'locked item was removed');
        continue;
      }
      // 내용을 바꾸거나 잠금을 풀려면 이전보다 큰 새 결정 번호가 있어야 한다.
      const decided = Number.isInteger(now.item.lock_decision) && (!Number.isInteger(before.lock_decision) || now.item.lock_decision > before.lock_decision);
      if (lockedContentChanged(before, now.item) && !decided) {
        add('error', 'lock-change', now.file, id, `locked item changed without a newer lock_decision than ${before.lock_decision}`);
      }
    }
  }

  // prefix-collision
  const choice = new Map();
  for (const entry of loaded.files[PREFIX_FILE].data.items) {
    const prefix = entry?.prefix;
    if (typeof prefix !== 'string' || !prefix) {
      add('error', 'prefix-collision', loaded.files[PREFIX_FILE].path, null, 'choice prefix entry without prefix');
      continue;
    }
    if (choice.has(prefix)) add('error', 'prefix-collision', loaded.files[PREFIX_FILE].path, prefix, 'choice prefix registered twice');
    if (Object.hasOwn(prefixes, prefix)) add('error', 'prefix-collision', loaded.files[PREFIX_FILE].path, prefix, 'choice prefix equals an ID prefix');
    choice.set(prefix, entry);
  }

  return { findings, count: byId.size };
}

/** Parses command line options. */
function parseArgs(argv) {
  const [command, ...rest] = argv;
  if (command !== 'check') throw new Error('unknown command');
  const options = { summary: false, root: ROOT, git: true };
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--summary') options.summary = true;
    else if (rest[i] === '--no-git') options.git = false;
    else if (rest[i] === '--root' && rest[i + 1]) options.root = path.resolve(rest[++i]);
    else throw new Error(`unknown option ${rest[i]}`);
  }
  return options;
}

/** Runs the command line and returns the exit code. */
function main(argv, out = process.stdout, err = process.stderr) {
  let options;
  try {
    options = parseArgs(argv);
  } catch (error) {
    err.write(`${error.message}\nUsage: node Tools/Agent/lore.cjs check [--summary] [--root <dir>] [--no-git]\n`);
    return 2;
  }
  let result;
  let previous = null;
  try {
    const loaded = loadAll(options.root);
    if (options.git) previous = loadPrevious(options.root);
    result = checkAll(loaded, { previous });
  } catch (error) {
    if (!(error instanceof InputError)) throw error;
    err.write(`lore: ${error.message}\n`);
    return 2;
  }
  const errors = result.findings.filter(item => item.level === 'error');
  const warnings = result.findings.filter(item => item.level === 'warning');
  if (!options.summary) {
    for (const item of result.findings) out.write(`${item.level.toUpperCase()} ${posix(item.file)}:${item.id} ${item.rule} ${item.message}\n`);
  }
  if (options.git && previous === null) out.write('lore: git HEAD unavailable, lock-change history skipped\n');
  out.write(`lore: ${result.count} item(s), ${errors.length} error(s), ${warnings.length} warning(s)\n`);
  return errors.length ? 1 : 0;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { loadAll, checkAll, collectRefs, main, InputError };
