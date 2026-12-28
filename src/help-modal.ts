import { type App, Component, getLanguage, MarkdownRenderer, Modal } from "obsidian";
import helpEn from "../help/en.md";
import helpJa from "../help/ja.md";

export class HelpModal extends Modal {
  private readonly renderer = new Component();

  constructor(app: App) {
    super(app);
    this.modalEl.addClass("ktech-sync-help");
  }

  onOpen(): void {
    const text = getLanguage().startsWith("ja") ? helpJa : helpEn;
    this.renderer.load();
    const body = this.contentEl.createDiv({ cls: "markdown-rendered" });
    void MarkdownRenderer.render(this.app, text, body, "", this.renderer);
  }

  onClose(): void {
    this.renderer.unload();
    this.contentEl.empty();
  }
}
