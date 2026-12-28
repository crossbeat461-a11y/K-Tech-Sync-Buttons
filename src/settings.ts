import {
  type ButtonComponent,
  Notice,
  Platform,
  PluginSettingTab,
  type Setting,
  type SettingDefinitionItem,
  type TextComponent,
} from "obsidian";
import bmcButton from "../images/bmc-button.svg";
import bmcLogo from "../images/bmc-logo.svg";
import { confirm } from "./confirm-modal";
import {
  applyConnection,
  type Connection,
  type ConnectionInput,
  normalizeRepoUrl,
  readConnection,
} from "./git-bridge";
import { HelpModal } from "./help-modal";
import { t, type TextKey } from "./i18n";
import type SyncButtonsPlugin from "./main";

const SUPPORT_URL = "https://buymeacoffee.com/k_tech_lab";

export interface SyncButtonsSettings {
  iosShortcutName: string;
}

export function parseSettings(saved: unknown): SyncButtonsSettings {
  const name =
    typeof saved === "object" && saved !== null && "iosShortcutName" in saved
      ? saved.iosShortcutName
      : "";
  return { iosShortcutName: typeof name === "string" ? name : "" };
}

type Field = keyof ConnectionInput;

export class SyncButtonsSettingTab extends PluginSettingTab {
  private readonly fields: Partial<Record<Field, TextComponent>> = {};
  private statusRow: Setting | null = null;
  private connectButton: ButtonComponent | null = null;

  constructor(private readonly host: SyncButtonsPlugin) {
    super(host.app, host);
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      {
        name: t("help"),
        desc: t("helpDesc"),
        render: (setting) => {
          setting.addButton((button) =>
            button.setButtonText(t("openHelp")).onClick(() => new HelpModal(this.app).open())
          );
        },
      },
      {
        type: "group",
        heading: t("connectionHeading"),
        items: [
          {
            name: t("status"),
            render: (setting) => {
              this.statusRow = setting;
              setting.addButton((button) =>
                button.setButtonText(t("recheck")).onClick(() => void this.refresh())
              );
              // The other rows are created in the same pass, so wait until they exist.
              window.setTimeout(() => void this.refresh(), 0);
            },
          },
          this.textRow("url", "repoUrl", "repoUrlDesc", "https://github.com/name/repository"),
          this.textRow("name", "userName", "userNameDesc", ""),
          this.textRow("email", "userEmail", "userEmailDesc", "name@example.com"),
          {
            name: t("connect"),
            desc: t("connectDesc"),
            render: (setting) => {
              setting.addButton((button) => {
                this.connectButton = button;
                button
                  .setButtonText(t("connect"))
                  .setCta()
                  .onClick(() => void this.connect());
              });
            },
          },
        ],
      },
      {
        type: "group",
        heading: t("iosHeading"),
        items: [
          {
            name: t("shortcutName"),
            desc: t("shortcutNameDesc"),
            control: { type: "text", key: "iosShortcutName", placeholder: "GitSync" },
          },
        ],
      },
      {
        type: "group",
        heading: t("supportHeading"),
        items: [
          {
            name: t("support"),
            desc: t("supportDesc"),
            render: (setting) => {
              setting.settingEl.addClass("ktech-sync-support");
              const badge = createSpan({ cls: "ktech-sync-support-logo" });
              badge.createEl("img", { attr: { src: bmcLogo, alt: "" } });
              setting.settingEl.prepend(badge);
              setting.controlEl
                .createEl("a", { cls: "ktech-sync-support-button", href: SUPPORT_URL })
                .createEl("img", { attr: { src: bmcButton, alt: "Buy Me a Coffee" } });
            },
          },
        ],
      },
    ];
  }

  getControlValue(key: string): unknown {
    return key === "iosShortcutName" ? this.host.settings.iosShortcutName : undefined;
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    if (key !== "iosShortcutName" || typeof value !== "string") return;
    this.host.settings.iosShortcutName = value.trim();
    await this.host.saveData(this.host.settings);
  }

  private textRow(field: Field, name: TextKey, desc: TextKey, placeholder: string): SettingDefinitionItem & { type?: never } {
    return {
      name: t(name),
      desc: t(desc),
      render: (setting: Setting) => {
        setting.addText((text) => {
          this.fields[field] = text;
          text.setPlaceholder(placeholder);
        });
      },
    };
  }

  private async refresh(): Promise<Connection> {
    this.statusRow?.setDesc(t("checking"));
    const connection = await readConnection(this.app);
    const usable = ["no-repo", "no-remote", "connected"].includes(connection.state);

    const offOnPhone = Platform.isMobile && connection.state === "git-off-here";
    this.statusRow?.setDesc(t(offOnPhone ? "phoneStatus" : `state.${connection.state}`));
    this.statusRow?.settingEl.toggleClass("ktech-sync-ok", connection.state === "connected");
    for (const field of ["url", "name", "email"] as const) {
      const text = this.fields[field];
      // Keep what the user has typed when the vault has no value yet.
      if (connection[field]) text?.setValue(connection[field]);
      text?.setDisabled(!usable);
    }
    this.connectButton?.setDisabled(!usable);
    return connection;
  }

  private value(field: Field): string {
    return this.fields[field]?.getValue().trim() ?? "";
  }

  private async connect(): Promise<void> {
    const url = normalizeRepoUrl(this.value("url"));
    const name = this.value("name");
    const email = this.value("email");
    if (!url) {
      new Notice(t("invalidUrl"));
      return;
    }
    if (!name || !email) {
      new Notice(t("missingIdentity"));
      return;
    }

    const current = await readConnection(this.app);
    if (current.state === "no-repo") {
      if (!(await confirm(this.app, t("confirmCreateTitle"), [t("confirmCreate")]))) return;
    } else if (current.url && normalizeRepoUrl(current.url) !== url) {
      const lines = [t("confirmChange"), t("confirmFrom") + current.url, t("confirmTo") + url];
      if (!(await confirm(this.app, t("confirmChangeTitle"), lines))) return;
    }

    this.connectButton?.setDisabled(true);
    try {
      await applyConnection(this.app, { url, name, email });
      new Notice(t("connected"));
    } catch (error) {
      new Notice(t("connectFailed") + (error instanceof Error ? error.message : String(error)));
    }
    await this.refresh();
  }
}
