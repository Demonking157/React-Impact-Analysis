# React Impact Analysis Demo

A complete Vite + React sample repository for demonstrating UC05 change impact analysis.

## Run locally

```bash
npm install
npm run dev
```

## Run tests and build

```bash
npm test
npm run build
```

## GitHub setup

Create repository secrets:

- `LLM_API_KEY`
- `UC05_AGENT_TOKEN` only when the reusable workflow repository is private

Feature-branch pushes run impact analysis. Pushes to `main` run metadata refresh and documentation refresh according to their path filters.

The metadata files are under `metadata/` and map the React pages, components, services, dependencies, and tests.
