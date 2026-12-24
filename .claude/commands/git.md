---
description: Commit all latest changes and push them to github.com/preetisoreng-ai/portfolio
argument-hint: "[optional commit message]"
allowed-tools: Bash(git:*)
---

Update the GitHub repo https://github.com/preetisoreng-ai/portfolio (branch `main`) with the latest local files.

Ground rules. `main` serves the live site preetisoreng.com (GitHub Pages from the branch root):

- Never change or delete the live site's root files (index.html, CNAME, the *.html pages, artist/, assets/, motion.js, portal.js, password-request.js) unless I asked for that change in this conversation. If the diff touches them and I didn't ask, stop and ask me.
- Never commit a `.github/workflows/` deploy workflow. It would take over Pages and replace the live site.
- Never commit `final1/`. It's a separate clone of this repo and is in .gitignore.
- Never force-push.

Steps:

1. Run `git status --short` and `git diff --stat` to see what changed. If nothing changed, say the repo is already up to date and stop.
2. Make sure the `origin` remote points to https://github.com/preetisoreng-ai/portfolio.git (add it if missing).
3. Check the changes for secrets (.env files, API keys, credentials, tokens) and for any single file over 95 MB. Leave those out, add them to .gitignore, and tell me.
4. Stage everything else: `git add -A`.
5. Commit. If I gave a message ($ARGUMENTS), use it. Otherwise write a short, plain message describing what changed, based on the diff.
6. Run `git pull --rebase origin main`. If there are conflicts, stop and tell me.
7. Run `git push origin main`.
8. Report in a couple of lines: the commit hash, its message, and how many files changed.
