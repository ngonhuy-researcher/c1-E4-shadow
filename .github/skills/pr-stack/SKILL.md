---
name: pr-stack
description: Manage GitHub pull request stacks. Use before merging or landing a PR and its dependencies (including partial merges), or creating, splitting, extending, restacking, or rebasing dependent PRs. Uses Git branches/worktrees and native GitHub Stack linking; not for independent PRs.
allowed-tools: shell(npm:*)
---

# PR stacks

Use this skill to create and manage a chain of small dependent PRs:

- The bottom PR targets the stack's ultimate base, which need not be `main`.
- Each higher PR targets the branch immediately below it.
- Before analysing or landing a stack, first run the test suite with `npm test` to make sure the stack is green.
