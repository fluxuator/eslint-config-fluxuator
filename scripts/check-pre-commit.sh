#!/bin/sh
set -eu

repo_dir=$(git rev-parse --show-toplevel)
# Keep the check under the project so ESLint and Prettier discover the real configs.
check_dir=$(mktemp -d "$repo_dir/pre-commit-check.XXXXXX")
trap 'rm -rf -- "$check_dir"' EXIT

cd "$check_dir"
git init -q
git -c core.hooksPath=/dev/null -c commit.gpgsign=false -c user.name=CI -c user.email=ci@example.invalid \
  commit --allow-empty --quiet -m 'test: initialize pre-commit check'
cp "$repo_dir/.lintstagedrc" .
printf 'export const hookCheck = true;\n' > hook-check.js
printf '{"ready":true}\n' > hook-check.json
git add -- hook-check.js hook-check.json

sh "$repo_dir/.husky/pre-commit"

test "$(git show :hook-check.js)" = 'export const hookCheck = true'
test "$(git show :hook-check.json)" = '{ "ready": true }'
