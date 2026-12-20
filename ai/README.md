# Jazz UI Kit — AI skill / command pack

Use the kit from **Claude Code, Codex, Cursor and VS Code** so every agent
builds with the same 172 components, 44 themes, tokens and rules.

| Tool | File | How it activates |
|---|---|---|
| Claude Code (skill) | `SKILL.md` → `.claude/skills/jazz-liquid-glass/SKILL.md` | Skill `jazz-liquid-glass`, auto when UI work is requested |
| Claude Code (command) | `.claude/commands/jazz-glass.md` | Type `/jazz-glass <what to build>` (alias `/jazz-ui`) |
| Codex | `AGENTS.md` (project root) | Read automatically by Codex |
| Cursor (rule) | `.cursor/rules/jazz-ui-kit.mdc` | Always applied to tsx/html/css |
| Cursor (command) | `.cursor/commands/use-jazz-glass.md` | Type `/use-jazz-glass` in chat (alias `/use-jazz-ui`) |
| VS Code (Copilot etc.) | `AGENTS.md` + `component-index.json` | Point the agent at these files |
| Any agent | `component-index.json` | Machine-readable catalogue: 172 components, 160 icons, 44 themes, tokens, rules |

## Install into a project

```bash
./ai/install.sh /path/to/your-project
```

Copies skill, commands, Cursor rule and component index; never overwrites an
existing `AGENTS.md` (merge manually). Then in your agent:

- Claude Code: `/jazz-glass dashboard with liquid glass` (alias `/jazz-ui`)
- Cursor: `/use-jazz-glass` then describe the page
- Codex: just ask — `AGENTS.md` carries the rules

**Theme rule:** every website built with the kit ships `<ThemePicker />`
(all 44 themes) so users can select their theme.

The kit itself installs as a normal dependency (`npm install ../jazz-ui-kit`
locally; see main README). This pack only teaches agents how to use it.
