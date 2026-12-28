# K-Tech Sync Buttons

**[English](#english)** · **[日本語](#日本語)**

![Settings screen](./images/screenshot.png)

## English

Sync your vault with GitHub from one button. Enter the repository URL, your name and your email once in the settings, then select the button whenever you want to sync.

**[How to use](help/en.md)**: setup steps for computers and phones, and what to do when something goes wrong. You can also open it from the plugin's settings.

### What you need

- A GitHub account
- On a computer: [Git](https://git-scm.com/) 2.37 or later, and the [Git](https://github.com/Vinzent03/obsidian-git) community plugin (by Vinzent)
- On a phone: the [GitSync](https://gitsync.viscouspotenti.al/) app. It is the only phone app we recommend for now, and its free version is enough.

Keep videos and large PDFs out of the vault. GitHub warns about files over 50 MB and refuses files over 100 MB.

This plugin has no Git of its own. On a computer it hands your settings and the sync to the Git plugin. On iPhone and iPad it starts GitSync through a shortcut.

### Buttons

| Button | What it does | Where |
| --- | --- | --- |
| Sync now | Sends your changes and receives changes from other devices | Computers, iPhone and iPad |
| Sync and close | Syncs, then closes the app | Computers |

Both are also commands, so you can assign hotkeys. On Android, sync from the GitSync app itself.

### Privacy

- This plugin makes no network requests. The Git plugin or GitSync communicates with GitHub.
- It never asks for or stores a password or token, and refuses URLs that contain one.
- The URL, name and email are saved in the vault's Git settings on that computer. Your name and email are recorded with each sync, as usual with Git.
- Only the shortcut name is saved in this plugin's settings.

### Support

<a href="https://buymeacoffee.com/k_tech_lab"><img src="./images/bmc-button.svg" alt="Buy Me a Coffee" height="48"></a>

This plugin is not affiliated with GitHub, the Git plugin or GitSync. It is provided as is, without warranty. [MIT License](LICENSE).

## 日本語

ボタンを押すだけで、保管庫を GitHub と同期します。最初に設定画面でリポジトリの URL、名前、メールアドレスを入力すれば、あとはボタンを押すだけです。

**[使い方](help/ja.md)**: パソコンとスマホの設定手順と、うまくいかないときの直し方です。プラグインの設定画面からも開けます。

### 必要なもの

- GitHub のアカウント
- パソコン: [Git](https://git-scm.com/) 2.37 以降と、コミュニティプラグインの [Git](https://github.com/Vinzent03/obsidian-git)（作者 Vinzent）
- スマホ: [GitSync](https://gitsync.viscouspotenti.al/) アプリ。今のところ、おすすめするスマホアプリは GitSync だけです。無料版で同期できます。

動画や大きな PDF は、保管庫に入れないでください。GitHub では、1つのファイルが 50MB を超えると警告が出て、100MB を超えると送れません。

Git の機能は、このプラグインには入っていません。パソコンでは、設定の保存と同期を Git プラグインに任せます。iPhone と iPad では、ショートカットを通して GitSync を動かします。

### ボタン

| ボタン | 動作 | 使える端末 |
| --- | --- | --- |
| 今すぐ同期 | 変更を送り、ほかの端末の変更を受け取る | パソコン、iPhone、iPad |
| 同期して閉じる | 同期してからアプリを閉じる | パソコン |

どちらもコマンドとして登録されるので、ホットキーを割り当てられます。Android では、GitSync アプリの同期ボタンを使ってください。

### データの扱い

- このプラグイン自体は通信しません。GitHub との通信は、Git プラグインか GitSync が行います。
- パスワードやトークンの入力は求めず、保存もしません。トークンを含む URL は受け付けません。
- URL、名前、メールアドレスは、そのパソコンにある保管庫の Git 設定に保存します。名前とメールアドレスは、Git の仕組みとして同期の記録に残ります。
- このプラグインの設定に残るのは、ショートカットの名前だけです。

### サポート

<a href="https://buymeacoffee.com/k_tech_lab"><img src="./images/bmc-button.svg" alt="Buy Me a Coffee" height="48"></a>

GitHub、Git プラグイン、GitSync の公式製品ではありません。現状のまま、無保証で提供します。[MIT ライセンス](LICENSE)。
