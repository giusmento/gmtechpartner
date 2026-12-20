See exobrain/CLAUDE.md (or exobrain/AGENTS.md) for instructions on how to load agents and teams.

## Project orchestration

- The lead session acts as the coordinator defined in `.claude/agents/coordinator.md`: read it before multi-step work and follow its roster discovery, routing and approval rules.
- Content source of truth is `knowledge/` (see `knowledge/README.md` for the knowledge → site map). After any change there, run the `knowledge-sync` agent.
