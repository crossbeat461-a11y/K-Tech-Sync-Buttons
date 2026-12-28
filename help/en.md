# How to use K-Tech Sync Buttons

Read only the parts you need.

- **Computer only**: 1 and 2
- **Phone as well**: 1 and 2, then 3
- **Something is wrong**: 4

## 1. Prepare your computer (once)

### Install Git

1. Download and install Git from [git-scm.com](https://git-scm.com/). The default choices are fine.
2. On a Mac, also install [Git Credential Manager](https://github.com/git-ecosystem/git-credential-manager), which signs you in to GitHub. On Windows it comes with Git.
3. Close Obsidian and open it again.

### Install the Git plugin

1. In Obsidian, open **Settings → Community plugins → Browse**.
2. Search for "Git", choose the one by **Vinzent**, then install and enable it.

### Create a place for your notes on GitHub

1. Sign in to [github.com](https://github.com/).
2. Open the [new repository page](https://github.com/new).
3. Choose a name and select **Private**.
4. Create it without a README or any other file.
5. Copy the URL of the new page. Example: `https://github.com/name/notes`

### Keep large files out of the vault

Do not put videos or large PDFs in the vault. GitHub limits the size of each file.

- **Over 50 MB**: you get a warning, but the file is sent.
- **Over 100 MB**: the file is refused and the sync fails.

> Once you have tried to sync a file over 100 MB, syncing may keep failing even after you delete the file. Check before the first sync.

## 2. Connect and sync

1. Open **Settings → K-Tech Sync Buttons**.
2. Enter the repository URL, your name and your email. The name can be anything you like.
3. Select **Connect**, then **Continue** in the confirmation.
4. When the status turns green, select **Sync now** in the ribbon on the left.
5. If GitHub asks you to sign in, use the account that owns the repository.

You are done when your notes appear on the GitHub page. From now on, just select **Sync now**.

- **Sync now** sends your changes and receives changes from other devices.
- **Sync and close** syncs, then closes Obsidian.

### When to sync

Sync once **before you start writing** and once **after you finish**. This helps you avoid editing the same note separately on your computer and phone.

### Before the first sync

> The first sync sends every file in the vault. If there is something you do not want to send, add it to a file named `.gitignore` in the vault first.

> Do not use these steps if your notes are already on GitHub. In an empty vault, use the Git plugin's **Clone an existing remote repo** command instead.

## 3. Use it on a phone

Use the **GitSync** app on phones. It is the only app we recommend for now. Sync once on your computer first.

**The free version of GitSync can sync.** If it offers Premium (the paid version) during setup, cancel the offer and carry on. Setup continues with the free version.

### Set up GitSync

1. In Obsidian on the phone, create an empty vault. Do not store it in iCloud.
2. Close Obsidian.
3. Install [GitSync](https://gitsync.viscouspotenti.al/) and sign in to GitHub.
4. Choose the same repository as on your computer, then choose **Direct clone**.
5. For the location, choose the folder of the vault you created in step 1.
6. In Obsidian on the phone, open **Settings → Git → Advanced** and turn on **Disable on this device**.

> Always choose the vault's own folder as the location. Choosing the "Obsidian" folder above it may delete your other vaults.

> Do not turn off Git in the plugin list on the phone. That setting reaches your computer and stops syncing there.

Sync in the GitSync app before and after you write. That is all you need.

### Sync with one tap on iPhone and iPad

1. In the Shortcuts app, select **+**.
2. Search for "GitSync" and add **Sync Now**.
3. Give the shortcut a clear name. Example: `Sync notes`

Then choose one of these.

- **Put it on the Home Screen (easier)**: touch and hold the shortcut, then select **Share → Add to Home Screen**.
- **Start it from Obsidian**: enter exactly the same name in **Settings → K-Tech Sync Buttons → Shortcut name**. Then add **Sync now** in **Settings → Interface → Navigation**.

### Android

This plugin's button cannot start GitSync on Android. Use the sync button in the GitSync app.

## 4. If something goes wrong

| Problem | What to do |
| --- | --- |
| "The Git plugin is not ready" | Install Git, then open Obsidian again |
| Syncing shows 403 or 404 | Check that you signed in to GitHub with the right account and that the URL is correct |
| A large file stops the sync | GitHub refuses files over 100 MB. See "Keep large files out of the vault" in part 1 |
| Changes do not reach the phone | Select **Sync now** on the computer first, then sync in GitSync |
| The iPhone button does not sync | Check that the shortcut has exactly the name you entered in the settings |
| "Merge conflict" | The same note was edited on two devices. Copy the text you want to keep somewhere else before you fix it |
| No ribbon icon on the phone | Add **Sync now** in **Settings → Interface → Navigation** |
