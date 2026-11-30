#!/bin/bash
# Cloud sessions only: bring the session's branch up to date with the remote, then install what's missing.
# A new session's checkout can start days behind its branch on GitHub, so this fetches the branch and
# fast-forwards to it when that's safe. It never merges, rebases or touches local changes; if the branch
# has diverged it only says so.
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"

# Which event started the hook: startup, resume, clear or compact. Only a new or resumed container can be stale.
input="$(timeout 2 cat 2>/dev/null || true)"
source_event="$(printf '%s' "$input" | sed -n 's/.*"source"[[:space:]]*:[[:space:]]*"\([a-z]*\)".*/\1/p' | head -n1)"

# ── Bring the branch up to date ──
branch="$(git symbolic-ref --short -q HEAD || true)"
if [ -n "$branch" ] && { [ -z "$source_event" ] || [ "$source_event" = startup ] || [ "$source_event" = resume ]; }; then
  if timeout 60 git fetch -q origin "$branch" 2>/dev/null; then
    remote="$(git rev-parse FETCH_HEAD)"
    local_head="$(git rev-parse HEAD)"
    behind="$(git rev-list --count HEAD.."$remote")"
    ahead="$(git rev-list --count "$remote"..HEAD)"
    if [ "$behind" -eq 0 ] && [ "$ahead" -eq 0 ]; then
      echo "Branch $branch is up to date with origin."
    elif [ "$behind" -eq 0 ]; then
      echo "Branch $branch has everything on origin, plus $ahead local commit(s) not pushed yet."
    elif [ "$ahead" -eq 0 ] && [ -z "$(git status --porcelain --untracked-files=no)" ]; then
      if git merge -q --ff-only "$remote" 2>/dev/null; then
        echo "Branch $branch was $behind commit(s) behind origin; fast-forwarded from ${local_head:0:7} to ${remote:0:7}."
      else
        echo "Branch $branch is $behind commit(s) behind origin, but untracked files are in the way, so it was left as is."
      fi
    elif [ "$ahead" -eq 0 ]; then
      echo "Branch $branch is $behind commit(s) behind origin, but the working tree has changes, so it was left as is. Commit or stash, then: git merge --ff-only FETCH_HEAD"
    else
      echo "Branch $branch has diverged from origin ($ahead local commit(s), $behind on origin). It was left as is; merge origin/$branch before pushing."
    fi
  else
    echo "Couldn't fetch $branch from origin (new branch, or no network); left as is."
  fi
  timeout 60 git fetch -q origin main 2>/dev/null || true
fi

# ── Node dependencies (pnpm workspace) ──
hashes=node_modules/.session-start.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  pnpm install --frozen-lockfile >/dev/null
  sha256sum .claude/hooks/session-start.sh package.json pnpm-lock.yaml pnpm-workspace.yaml packages/*/package.json apps/*/package.json > "$hashes" || rm -f "$hashes"
fi

# ── SymPy and PyYAML for pnpm verify and the question generator (system Python) ──
pyhashes="$(python3 -I -c 'import sysconfig; print(sysconfig.get_path("purelib"))')/.session-start.sha256"
pywant="$(sha256sum < .claude/hooks/session-start.sh)"
if [ "$(cat "$pyhashes" 2>/dev/null || true)" != "$pywant" ]; then
  rm -f "$pyhashes"
  python3 -m pip install -q --root-user-action=ignore sympy pyyaml
  echo "$pywant" > "$pyhashes"
fi
