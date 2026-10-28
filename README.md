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

The impact-analysis workflow uses Google's Gemini OpenAI-compatible endpoint by default.
Set the `LLM_API_KEY` repository Actions secret to a valid Gemini API key created in
[Google AI Studio](https://aistudio.google.com/apikey). Do not use an OAuth access token
or an API key from another provider. Store only the key value; the workflow formats the
authorization header. Replace the secret under **Settings → Secrets and variables →
Actions** if the LLM reports an authentication error.

Create repository secrets:

- `LLM_API_KEY`
- `UC05_AGENT_TOKEN` only when the reusable workflow repository is private

Feature-branch pushes run impact analysis. Pushes to `main` run metadata refresh and documentation refresh according to their path filters.

The metadata files are under `metadata/` and map the React pages, components, services, dependencies, and tests.
