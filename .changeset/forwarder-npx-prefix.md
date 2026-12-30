---
"cyber-asana": patch
---

Regenerate the skill forwarders with universal-plugin 0.28.0. Their `npx` fallback now passes `--prefix`, so the CLI is found when run from the root of a pnpm workspace that depends on the package only in a nested project.
