---
description: Commit all latest changes and push them to github.com/preetisoreng-ai/portfolio
argument-hint: "[optional commit message]"
allowed-tools: Bash(git:*)
---

Update the GitHub repo https://github.com/preetisoreng-ai/portfolio with the latest local files.

1. Run `git status --short` and `git diff --stat` to see what changed.
2. Make sure the `origin` remote points to https://github.com/preetisoreng-ai/portfolio.git (add it if missing).
3. Before staging, check the changes for secrets (.env files, API keys, credentials, tokens). If any are found, leave them out, add them to .gitignore, and tell me.
4. Stage everything else: `git add -A`.
5. Commit. If I gave a message ($ARGUMENTS), use it. Otherwise write a short, plain message describing what changed, based on the diff.
6. Run `git pull --rebase origin main`. If there are conflicts, stop and tell me — do not force-push.
7. Run `git push origin main`.
8. Report in a couple of lines: the commit hash, its message, and the number of files changed. If nothing changed, just say the repo is already up to date.
