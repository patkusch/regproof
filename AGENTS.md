# Working in regproof

Regulatory-change remediation copilot for financial services — the agent maps, groups and drafts; a human approves every cohort; every action is proven and audited. DORA demo.

## Run the tests

You need Node 24 or newer.

```bash
npm ci
npm run lint
npm test
```

Every test should pass before you start and after you finish.

## Where things are

- `src/`: the code
- `public/`: files served as they are
- `tests/`: the tests
- `docs/`: written documentation

## Before you commit

- Make sure the tests pass.
- Put changes people will notice in `CHANGELOG.md`.
- Do not put real passwords, keys or private data in test files or examples. Use made-up ones.
