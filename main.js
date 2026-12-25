"use strict";

const { Plugin, Notice, Platform } = require("obsidian");

const OBSIDIAN_GIT_ID = "obsidian-git";
const CMD_PUSH = "obsidian-git:push";
const CMD_BACKUP_AND_CLOSE = "obsidian-git:backup-and-close";

// iPhone の「ショートカット」アプリに作るショートカットの名前。中身は GitSync の Sync Now。
const IOS_SHORTCUT_NAME = "Mybox同期";

const NOTICE_GIT_DISABLED =
  "Git プラグインが無効です。設定 → コミュニティプラグインで有効にしてください。";
const NOTICE_COMMAND_FAILED =
  "Git のコマンドを実行できませんでした。Git プラグインの設定で「Disable on this device」がオンになっていないか確認してください。";

function runObsidianGitCommand(app, commandId) {
  if (!app.plugins.enabledPlugins.has(OBSIDIAN_GIT_ID)) {
    new Notice(NOTICE_GIT_DISABLED);
    return;
  }
  if (!app.commands.executeCommandById(commandId)) {
    new Notice(NOTICE_COMMAND_FAILED);
  }
}

function runIosShortcut() {
  window.open(
    "shortcuts://run-shortcut?name=" + encodeURIComponent(IOS_SHORTCUT_NAME)
  );
}

module.exports = class KTechSyncButtonsPlugin extends Plugin {
  onload() {
    if (Platform.isIosApp) {
      // iPhone / iPad の同期は GitSync アプリが担当する。
      this.addButton("sync-now", "upload", "今すぐ同期", runIosShortcut);
      return;
    }

    this.addButton("sync-now", "upload", "今すぐ同期", () =>
      runObsidianGitCommand(this.app, CMD_PUSH)
    );
    this.addButton("sync-and-close", "door-closed", "同期して閉じる", () =>
      runObsidianGitCommand(this.app, CMD_BACKUP_AND_CLOSE)
    );
  }

  addButton(id, icon, name, callback) {
    this.addRibbonIcon(icon, name, callback);
    this.addCommand({ id, name, icon, callback });
  }
};
