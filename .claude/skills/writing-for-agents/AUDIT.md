# Auditing instruction files

Run an audit before adding a line to an always-loaded file (`AGENTS.md`, `CLAUDE.md`, a skill description), and when the agent's behaviour contradicts a written instruction.

1. **Map the load.** List every instruction file that can reach the agent in this repository and the condition that loads it: always, on entering a directory, on a skill trigger, through an import line. Take each client's load rules from its current official documentation and record the URL and the date read. A load rule written from memory is unverified.
2. **Find contradictions.** For each rule, search the other files for the same subject. Two rules that prescribe different actions for one case resolve to a single source of truth; the other becomes a pointer to it.
3. **Find duplication.** The same meaning in two always-loaded files stays only in its owner.
4. **Check staleness.** Every file, command, flag, and hook a rule names still exists.
5. **Name client gaps.** A rule that depends on a hook or tool one client lacks says so beside the rule.

The audit is complete when every always-loaded line has one owner, no contradicting pair remains, and every named path resolves.
