import { getLanguage } from "obsidian";

const en = {
  syncNow: "Sync now",
  syncAndClose: "Sync and close",

  help: "How to use",
  helpDesc: "Setup steps for computers and phones, and what to do when something goes wrong.",
  openHelp: "Open",

  connectionHeading: "GitHub connection",
  status: "Status",
  recheck: "Check again",
  checking: "Checking…",
  "state.git-disabled": "The Git plugin is not enabled. Install and enable Git (by Vinzent) in Community plugins.",
  "state.git-off-here": "The Git plugin is turned off on this device (Git settings → Advanced → Disable on this device).",
  "state.not-ready": "The Git plugin is not ready. Check that Git is installed on this computer, then check again.",
  "state.no-repo": "This vault is not a Git repository yet. Fill in the fields below and select Connect.",
  "state.no-remote": "No GitHub repository is set. Fill in the fields below and select Connect.",
  "state.connected": "A repository is set. Use the sync button to send and receive changes.",

  repoUrl: "Repository URL",
  repoUrlDesc: "Create an empty private repository on GitHub and paste its URL. Do not include a token.",
  userName: "Name",
  userNameDesc: "Recorded as the author of each sync.",
  userEmail: "Email",
  userEmailDesc: "Recorded with each sync. GitHub's noreply address also works.",
  connect: "Connect",
  connectDesc: "Saves these values in this vault's Git settings. Nothing is sent until you sync.",

  invalidUrl: "Check the repository URL. Example: https://github.com/name/repository",
  missingIdentity: "Enter your name and email.",
  confirmCreateTitle: "Create a Git repository?",
  confirmCreate: "A Git repository will be created in this vault. Your notes are not changed.",
  confirmChangeTitle: "Change the repository?",
  confirmChange: "This vault will sync with a different repository.",
  confirmFrom: "Current: ",
  confirmTo: "New: ",
  cancel: "Cancel",
  proceed: "Continue",
  connected: "Connection settings saved. Select the sync button to start.",
  connectFailed: "Could not save the connection settings: ",

  phoneStatus: "The Git plugin is turned off on this device. Sync with the GitSync app.",
  phoneSetup: "On phones, sync with the GitSync app. See How to use in this plugin's settings.",

  iosHeading: "iPhone and iPad (GitSync)",
  shortcutName: "Shortcut name",
  shortcutNameDesc:
    "Leave this empty if you only use a computer. To start GitSync from the button on iPhone or iPad, enter the name of your shortcut.",

  supportHeading: "Support",
  support: "Support development",
  supportDesc: "If this plugin helps you, you can buy the developer a coffee.",
};

export type TextKey = keyof typeof en;

const ja: Record<TextKey, string> = {
  syncNow: "今すぐ同期",
  syncAndClose: "同期して閉じる",

  help: "使い方",
  helpDesc: "パソコンとスマホの設定手順と、うまくいかないときの直し方です。",
  openHelp: "開く",

  connectionHeading: "GitHub との接続",
  status: "状態",
  recheck: "もう一度確認",
  checking: "確認しています…",
  "state.git-disabled": "Git プラグインが有効になっていません。コミュニティプラグインで Git（作者 Vinzent）を入れて、有効にしてください。",
  "state.git-off-here": "この端末では Git プラグインが止まっています（Git の設定 → Advanced → Disable on this device）。",
  "state.not-ready": "Git プラグインの準備ができていません。パソコンに Git が入っているか確かめて、もう一度確認してください。",
  "state.no-repo": "この保管庫では、まだ Git を使っていません。下の項目を入力して「接続する」を押してください。",
  "state.no-remote": "GitHub のリポジトリが設定されていません。下の項目を入力して「接続する」を押してください。",
  "state.connected": "リポジトリは設定済みです。同期ボタンで送受信できます。",

  repoUrl: "リポジトリの URL",
  repoUrlDesc: "GitHub で空の非公開リポジトリを作り、その URL を貼り付けます。トークンは含めないでください。",
  userName: "名前",
  userNameDesc: "同期の記録に、作成者として残ります。",
  userEmail: "メールアドレス",
  userEmailDesc: "同期の記録に残ります。GitHub の noreply アドレスも使えます。",
  connect: "接続する",
  connectDesc: "この保管庫の Git 設定に保存します。同期するまでは何も送信しません。",

  invalidUrl: "リポジトリの URL を確認してください。例: https://github.com/name/repository",
  missingIdentity: "名前とメールアドレスを入力してください。",
  confirmCreateTitle: "Git リポジトリを作りますか？",
  confirmCreate: "この保管庫に Git リポジトリを作ります。ノートの内容は変わりません。",
  confirmChangeTitle: "リポジトリを変更しますか？",
  confirmChange: "この保管庫の同期先が変わります。",
  confirmFrom: "今: ",
  confirmTo: "変更後: ",
  cancel: "キャンセル",
  proceed: "続ける",
  connected: "接続の設定を保存しました。同期ボタンを押すと始まります。",
  connectFailed: "接続の設定を保存できませんでした: ",

  phoneStatus: "この端末では Git プラグインを止めています。同期には GitSync アプリを使います。",
  phoneSetup: "スマホでは GitSync アプリで同期します。このプラグインの設定にある「使い方」を見てください。",

  iosHeading: "iPhone・iPad（GitSync）",
  shortcutName: "ショートカットの名前",
  shortcutNameDesc:
    "パソコンだけで使う場合は、空欄のままにしてください。iPhone・iPad のボタンで GitSync を動かすときに、ショートカットの名前を入力します。",

  supportHeading: "応援",
  support: "開発を応援する",
  supportDesc: "役に立ったら、コーヒー1杯分の応援をいただけるとうれしいです。",
};

export function t(key: TextKey): string {
  return (getLanguage().startsWith("ja") ? ja : en)[key];
}
