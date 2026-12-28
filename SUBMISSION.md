# Release checklist

1. Update the version in `manifest.json`, `package.json`, `versions.json` and the first line of `styles.css`. Add an entry to `CHANGELOG.md`.
2. Run `npm run lint` and `npm run build`.
3. Make sure the repository is **public** before creating the tag. Attestations fail on a private repository, and rerunning the job does not fix them.
4. Commit and push `main`, then push a tag that matches the version (no `v`): `git tag 1.0.0` and `git push origin 1.0.0`.
5. Check that the release has `main.js`, `manifest.json` and `styles.css`, each with one attestation.
6. Submit the plugin on community.obsidian.md (first release), or select **Check for new releases** (updates). Paste the text from `LISTING.md`.
