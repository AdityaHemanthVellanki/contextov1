# Contexto MCP Skeleton

Minimal monorepo scaffold for the MCP subsystem. This repo intentionally contains no features beyond placeholders.

## Quickstart

- **Install**
  pnpm install

- **Run backend placeholder**
  pnpm start:backend
  Open http://localhost:4000 to see:
  {"status":"Contexto MCP backend placeholder"}

- **Run CLI placeholder**
  pnpm start:mcp-cli -- init
  Or directly:
  node mcp-cli/bin/cli.js init

## Notes
- This is a skeleton for MCP work. No WebSocket, memory, ingestion, or execute flows are implemented.
- Node 20+ required. Uses pnpm workspaces.
