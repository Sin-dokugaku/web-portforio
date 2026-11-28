# My Portfolio — HTML / CSS / JavaScript

大学の「Webページ制作」学習課題向けに作った、スマートフォン対応のポートフォリオサイトです。

## ファイル構成

- `index.html` — 自己紹介、スキル、作品紹介、診断フォーム
- `style.css` — レイアウト、配色、レスポンシブデザイン
- `script.js` — 診断機能、テーマ切り替え、年号更新

## 動作確認

`index.html`をブラウザで開き、以下を確認してください。

1. 「診断を試してみる」を押すと診断フォームに移動する
2. 好きな選択肢を選び、「診断する」を押すと結果が表示される
3. 「もう一度診断する」でフォームに戻れる
4. 右上の月アイコンでテーマが切り替わる
5. スマートフォンでも読めるレイアウトになっている

## GitHub Pagesへの公開手順

1. https://github.com/new にアクセスし、新しい **Public** リポジトリ（例：`web-portfolio`）を作成
2. リポジトリの **Add file → Upload files** から、`index.html`、`style.css`、`script.js` をアップロードしコミット
3. **Settings → Pages** で、**Deploy from a branch**、`main`、`/ (root)` を選んで保存
4. Pagesに実際の公開URLが表示され、サイトを開けることを確認

実際に公開できたあと、課題欄には以下のURLを貼り付けてください。

- WebページのURL：GitHub Pagesに表示されたURL
- GitHubのURL：作成したリポジトリのURL

※ リポジトリ名やGitHub PagesのURLは設定によって異なります。公開前の推測URLを提出しないでください。

## 編集しやすい部分

- `index.html` の About（自己紹介）欄
- `index.html` の Works（作品紹介）欄
- `style.css` の `:root`（色の設定）
- `script.js` の `messages`（診断結果の文章）
