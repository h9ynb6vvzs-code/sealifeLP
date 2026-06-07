# SEA-LIFE TSURIGASAKI 公式サイト

千葉・一宮の一棟貸切プライベートヴィラ「SEA-LIFE TSURIGASAKI」の静的サイトです。  
自社予約につながるように、「空室・料金を確認する」ボタンを目立たせた構成にしています。

## 1. ファイル構成

```text
index.html      サイトの文章とページ構成
style.css       色、文字サイズ、余白、レイアウトなどの見た目
script.js       メニュー、FAQ、予約リンク、ふわっと表示の動き
README.md       この説明ファイル
images/         写真を入れるフォルダ
```

## 2. プレビュー方法

方法1: `index.html` をダブルクリックするとブラウザで確認できます。

方法2: ローカルサーバーで確認する場合は、このフォルダを開いた状態で以下を実行します。

```bash
python -m http.server 8000
```

その後、ブラウザで `http://localhost:8000` を開きます。

## 3. 文章の変更方法

文章は主に `index.html` に入っています。  
たとえばトップの大きな見出しを変える場合は、以下の近くを探してください。

```html
<h1>遊ぶも、寛ぐも、自由に。</h1>
```

HTML内には「ここからメイン画像エリアです」「ここからFAQです」のような日本語コメントを入れています。編集したい場所をコメント名で探すと見つけやすいです。

## 4. 写真の差し替え方法

写真は `images` フォルダに入っています。  
同じファイル名で新しい写真を上書きすると、HTMLを編集しなくても写真が差し替わります。

例:

```text
images/hero-pool-night.jpg
images/pool-main.jpg
images/family-stay.jpg
```

写真の名前を変えたい場合は、`index.html` の `src="images/..."` の部分も同じ名前に変更してください。

## 5. 予約ボタンのリンク変更方法

予約ボタンのリンクは `script.js` の一番上でまとめて管理しています。

```js
const RESERVATION_URL = "#reservation";
```

予約サイトのURLが決まったら、以下のように変更してください。

```js
const RESERVATION_URL = "https://example.com/reservation";
```

これで「空室・料金を確認する」ボタンすべてに反映されます。

## 6. ギャラリー写真の追加方法

`index.html` の「ここにギャラリー写真を追加できます」というコメント付近を探します。  
写真を増やす場合は、以下の `figure` ブロックをコピーして、画像名と説明文を変えてください。

```html
<figure class="reveal">
  <img src="images/gallery-13.jpg" alt="写真の説明">
  <figcaption>Category</figcaption>
</figure>
```

新しい写真ファイルは `images/gallery-13.jpg` のような名前で `images` フォルダに入れます。

## 7. FAQの追加方法

`index.html` の「ここからFAQです」というコメント付近を探します。  
質問を増やす場合は、以下のブロックをコピーして、質問と回答を変更してください。

```html
<div class="faq-item">
  <button type="button">質問文を入れます<span>+</span></button>
  <div class="faq-answer">
    <p>回答文を入れます。</p>
  </div>
</div>
```

## 8. 口コミの追加方法

`index.html` の「ここから口コミです」というコメント付近を探します。  
口コミを増やす場合は、以下の `article` ブロックをコピーしてください。

```html
<article class="review-card reveal">
  <p class="stars" aria-label="5つ星">★★★★★</p>
  <p>「口コミ本文を入れます。」</p>
  <span>Guest Name</span>
</article>
```

## 9. 色の変更方法

色は `style.css` の一番上にまとめています。

```css
:root {
  --color-base: #FFFFFF;
  --color-main: #222222;
  --color-sand: #D8C8B8;
  --color-warm: #F5F2EE;
  --color-accent: #6F8FA3;
}
```

たとえば予約ボタンの色を変えたい場合は、`--color-accent` の色番号を変更します。

## 10. フォントの変更方法

現在は以下のGoogle Fontsを使っています。

```text
英字見出し: Montserrat
日本語: Noto Sans JP
```

変更する場合は、`index.html` のGoogle Fontsの読み込み部分と、`style.css` の以下を変更します。

```css
--font-en: "Montserrat", sans-serif;
--font-ja: "Noto Sans JP", sans-serif;
```

## 11. スマホ表示の確認方法

ブラウザでサイトを開いたあと、画面幅を狭くするとスマホ表示を確認できます。  
Chromeの場合は、右クリックして「検証」を選び、スマホの形のアイコンを押すとスマホサイズで確認できます。

確認ポイント:

- ハンバーガーメニューが開くか
- 下部の固定ボタンが押しやすいか
- 文字がはみ出していないか
- 写真が大きく見えているか

## 12. VercelでプレビューURLを作る方法

1. Vercelにログインします。
2. 新しいプロジェクトを作ります。
3. このフォルダをアップロード、またはGitHubに入れたリポジトリを選びます。
4. Framework Presetは「Other」のままで大丈夫です。
5. Deployを押します。

公開後にプレビューURLが発行されます。スマホでそのURLを開くと、本番公開前に表示確認できます。

## 13. 公開前チェックリスト

- 予約リンクが本物のURLになっている
- 写真がすべて本物の写真に差し替わっている
- 住所やアクセス情報が正しい
- Googleマップの埋め込みが入っている
- Instagram、LINEのリンクが正しい
- プライバシーポリシーなどのリンク先が入っている
- スマホで表示確認した
- FAQの内容が実際の運用と合っている
- 料金や人数などの情報が最新

## WordPressに入れる場合の注意点

このサイトはセクションごとに分かれているので、WordPress化する場合は各セクションをブロックやテンプレートパーツに分けると管理しやすいです。  
予約リンク、FAQ、口コミ、ギャラリーは管理画面から編集できるようにすると、公開後の更新が楽になります。
