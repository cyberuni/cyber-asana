---
"cyber-asana": patch
---

Ship `bin/cyber-asana` so the plugin puts the CLI on PATH in Claude Code, which unpacks an npm-sourced plugin without running npm's install and so never creates the `package.json` `bin` link.
