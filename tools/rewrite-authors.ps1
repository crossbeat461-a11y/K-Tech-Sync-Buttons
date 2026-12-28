# Rewrite commit author/committer: chuyo6245 -> K-Tech Lab (GitHub noreply).
# Run from an elevated or normal PowerShell in the repo root after reading the steps in SUBMISSION.md.
$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)

$repo = "crossbeat461-a11y/K-Tech-Sync-Buttons"
$newName = "K-Tech Lab"
$newEmail = "crossbeat461-a11y@users.noreply.github.com"

Write-Host "Before:"
git log --format="%h %an <%ae> | %cn <%ce> %s" -5

git filter-branch -f --env-filter @"
if test `"`$GIT_AUTHOR_NAME`" = chuyo6245; then
  GIT_AUTHOR_NAME='$newName'
  GIT_AUTHOR_EMAIL='$newEmail'
fi
if test `"`$GIT_COMMITTER_NAME`" = chuyo6245; then
  GIT_COMMITTER_NAME='$newName'
  GIT_COMMITTER_EMAIL='$newEmail'
fi
"@ --tag-name-filter cat -- --all

if (Test-Path .git/refs/original) {
  Remove-Item .git/refs/original -Recurse -Force
}
git reflog expire --expire=now --all
git gc --prune=now

Write-Host "`nAfter:"
git log --format="%h %an <%ae> | %cn <%ce> %s" -5
if (git log --format="%an %cn" | Select-String -Pattern "chuyo6245") {
  Write-Error "chuyo6245 is still in history."
}

Write-Host "`nPushing rewritten main..."
git push --force origin main

Write-Host "`nRecreating tag 1.0.0 and release..."
git push origin :refs/tags/1.0.0 2>$null
git tag -d 1.0.0 2>$null
gh release delete 1.0.0 --repo $repo --yes 2>$null
git tag 1.0.0
git push origin 1.0.0

Write-Host "`nDone. Check: https://github.com/$repo/commits/main"