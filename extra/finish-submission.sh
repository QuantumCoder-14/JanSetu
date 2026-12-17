#!/usr/bin/env bash
# Finish the JanSetu submission from your own machine.
#
#   1. Create an empty public repo named "jansetu" at https://github.com/new
#   2. Unzip this folder, cd into it
#   3. bash extra/finish-submission.sh
#
# It pushes the repo, runs the Param 2 benchmark with your key, and commits the
# results. Safe to run twice: every step checks before it acts.

set -euo pipefail

REPO_URL="${1:-https://github.com/QuantumCoder-14/jansetu.git}"

if [ ! -f package.json ] || [ ! -d src ]; then
  echo "Run this from the root of the JanSetu folder (the one with package.json)." >&2
  exit 1
fi

if [ ! -d .git ]; then
  echo "No git repository here. Use the submission zip that includes .git, or run git init." >&2
  exit 1
fi

echo "==> Remote: $REPO_URL"
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

echo "==> Pushing main"
git push -u origin main

if [ ! -f .env ]; then
  echo
  echo "==> No .env found. Create one with your key, then re-run this script:"
  echo "    cp .env.example .env   # then paste PARAM_API_KEY"
  exit 0
fi

echo "==> Installing dependencies"
npm install --no-audit --no-fund

echo "==> Running the Param 2 benchmark"
if npm run eval; then
  if [ -f evaluation/results.md ]; then
    git add evaluation/results.md
    if git diff --cached --quiet; then
      echo "==> results.md unchanged"
    else
      git commit -m "Add Param 2 evaluation results"
      git push
      echo "==> Pushed evaluation/results.md"
    fi
  fi
else
  echo
  echo "The benchmark did not complete against the live endpoint."
  echo "Check PARAM_API_KEY in .env and that this machine can reach"
  echo "https://api-3cf4b59f.bharatgen.com — no results file was written."
  exit 1
fi

echo
echo "Done. Repo: $REPO_URL"
echo "Remaining for the form: Team ID, member names, lead email/phone, optional demo + slides links."
