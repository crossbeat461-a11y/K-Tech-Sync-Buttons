import { type App, Modal, Setting } from "obsidian";
import { t } from "./i18n";

class ConfirmModal extends Modal {
  private confirmed = false;

  constructor(
    app: App,
    private readonly heading: string,
    private readonly lines: string[],
    private readonly done: (confirmed: boolean) => void
  ) {
    super(app);
  }

  onOpen(): void {
    this.setTitle(this.heading);
    for (const line of this.lines) this.contentEl.createEl("p", { text: line });
    new Setting(this.contentEl)
      .addButton((button) => button.setButtonText(t("cancel")).onClick(() => this.close()))
      .addButton((button) =>
        button
          .setButtonText(t("proceed"))
          .setCta()
          .onClick(() => {
            this.confirmed = true;
            this.close();
          })
      );
  }

  onClose(): void {
    this.contentEl.empty();
    this.done(this.confirmed);
  }
}

export function confirm(app: App, heading: string, lines: string[]): Promise<boolean> {
  return new Promise((resolve) => new ConfirmModal(app, heading, lines, resolve).open());
}
