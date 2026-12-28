import { Notice, Platform, Plugin } from "obsidian";
import { CMD_SYNC, CMD_SYNC_AND_CLOSE, runGitCommand } from "./git-bridge";
import { t } from "./i18n";
import { parseSettings, type SyncButtonsSettings, SyncButtonsSettingTab } from "./settings";

export default class SyncButtonsPlugin extends Plugin {
  settings: SyncButtonsSettings = { iosShortcutName: "" };

  async onload(): Promise<void> {
    this.settings = parseSettings(await this.loadData());
    this.addSettingTab(new SyncButtonsSettingTab(this));

    this.addButton("sync-now", "upload", t("syncNow"), () => this.syncNow());
    if (Platform.isDesktopApp) {
      this.addButton("sync-and-close", "door-closed", t("syncAndClose"), () =>
        this.runGit(CMD_SYNC_AND_CLOSE)
      );
    }
  }

  /** Reloads the settings when another device changed data.json. */
  async onExternalSettingsChange(): Promise<void> {
    this.settings = parseSettings(await this.loadData());
  }

  private addButton(id: string, icon: string, name: string, callback: () => void): void {
    this.addRibbonIcon(icon, name, callback);
    this.addCommand({ id, name, icon, callback });
  }

  private syncNow(): void {
    const shortcut = this.settings.iosShortcutName;
    if (Platform.isIosApp && shortcut) {
      window.open(`shortcuts://run-shortcut?name=${encodeURIComponent(shortcut)}`);
      return;
    }
    this.runGit(CMD_SYNC);
  }

  private runGit(commandId: string): void {
    const problem = runGitCommand(this.app, commandId);
    if (problem) new Notice(t(Platform.isMobile ? "phoneSetup" : `state.${problem}`));
  }
}
