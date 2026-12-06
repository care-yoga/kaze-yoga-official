# 風ヨガサークル 公式ホームページ（Cloudflare Workers 対応）

北海道・東神楽町ふれあい交流館で開催している「風ヨガサークル 〜こころとからだの癒しの時間〜」の公式ホームページ用リポジトリです。  
**純粋な静的サイト（HTML / CSS / JS）＋ Cloudflare Workers Static Assets** で構成されており、無料枠・高セキュリティ・ビルド不要で運用できます。

## ディレクトリ構成

```text
.
├── wrangler.jsonc          # Cloudflare Workers 静的配信設定
├── README.md               # 運用・公開手順（本ファイル）
└── public/
    ├── index.html          # トップページ
    ├── style.css           # デザイン定義
    ├── script.js           # 予約フォームURL等の設定（SITE_CONFIG）とUI動作
    ├── _headers            # Cloudflare セキュリティヘッダー（HSTS / CSP / クリックジャッキング対策等）
    ├── 404.html            # 404ページ
    ├── robots.txt
    └── images/             # ロゴ・背景・講師写真（すべてリポジトリ内完結）
```

## 3か月ごとの予約フォームURL更新方法

`public/script.js` 先頭の `SITE_CONFIG.googleFormUrl`（および `public/index.html` 内のフォールバックリンク）を更新して `production` ブランチへ反映すると、Cloudflare Workers に自動で最新化されます。  
Antigravity のチャット上で「予約フォームのURLを `https://forms.gle/...` に変更して更新して」と伝えるだけで更新可能です。

## Cloudflare Workers（無料プラン）への初回公開手順

1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/) に無料アカウントでログイン。
2. 左メニュー **「Compute (Workers)」→「Workers & Pages」** を開き、**「Create」** をクリック。
3. **「Import a repository（GitHub連携）」** を選び、GitHubアカウント（`care-yoga`）を連携してリポジトリ **`kaze-yoga-official`** を選択。
4. 設定画面はそのままで問題ありません（`wrangler.jsonc` を自動認識し、ビルドコマンドは空、デプロイコマンドは `npx wrangler deploy` が自動設定されます）。
5. **「Deploy」** をクリックすると、数十秒で無料の HTTPS URL（`https://kaze-yoga-official.〇〇.workers.dev`）で公開されます。

以降は `production` ブランチへプッシュするたびに自動で再デプロイされます。
