# テーマ切り替えトグル / Theme Toggle

> フロント表現力カリキュラム **1F-1（1階・Step 1-1）** — CSS カスタムプロパティと `transition` の基礎を、ライト⇄ダークのトグルで学ぶ実装プロジェクト。
> Frontend Expression Curriculum **1F-1 (Layer 1 · Step 1-1)** — a hands-on project learning CSS custom properties and `transition` through a light⇄dark theme toggle.

---

## 概要 / Overview

| | 日本語 | English |
| :-- | :-- | :-- |
| **目的** | クリックで画面全体のテーマが切り替わり、背景色・文字色・トグルのつまみが滑らかに遷移する | On click, the whole page switches theme; background, text, and the toggle knob all transition smoothly |
| **技術** | 素の HTML / CSS / JavaScript（フレームワークなし） | Plain HTML / CSS / JavaScript (no frameworks) |
| **状態** | 完成済み | Complete |

---

## 動かし方 / How to Run

1. `index.html` をブラウザで開く（ビルド・サーバー不要）
2. トグルをクリックしてライト⇄ダークを切り替える
3. 背景・文字・つまみが同時にアニメーションすることを確認する

1. Open `index.html` in a browser (no build step or server required)
2. Click the toggle to switch between light and dark
3. Confirm that background, text, and knob animate together

---

## ファイル構成 / Project Structure

```
Theme_Toggle/
├── index.html      # マークアップ（部品の骨組み）/ markup (structure)
├── style.css       # テーマ変数・見た目・遷移 / theme tokens, layout, transitions
├── script.js       # body への dark クラス付け外し / toggles dark class on body
├── README.md       # 本ドキュメント / this document
└── LEARNING_LOG.md # 学習振り返り記録 / learning retrospective
```

---

## アーキテクチャ / Architecture

HTML・CSS・JavaScript の役割分担は次のとおり。

| 層 / Layer | 担当 / Responsibility | このプロジェクトでの具体例 / In this project |
| :-- | :-- | :-- |
| **HTML** | 部品の用意 / structure | 見出し・本文・非表示 `checkbox`・トラック（`label`）・つまみ（`span`） |
| **JS** | DOM の状態を最小限だけ変更 / minimal state changes | `checkbox` の `checked` に応じて `body` に `dark` クラスを付け外し |
| **CSS** | 状態ごとの見た目と遷移の定義 / presentation & transitions | `:root` / `.dark` で変数を切り替え、`transition` で滑らかに描画 |
| **ブラウザ** | スタイルの再計算と描画 / style recalc & paint | DOM の変化をもとに CSS を適用し、必要なら補間する |

### データの流れ / Data Flow

```
[クリック / click]
    → checkbox の checked が変わる / checked state changes
    → JS: body.classList に dark を付け外し / add or remove dark on body
    → CSS: .dark の変数セットが有効になる / .dark variable set applies
    → var(--bg) 等・translateX(var(--transform-x)) が新しい値で計算される
    → transition により滑らかに描画 / browser interpolates via transition
```

### 学習の核心 / Core Lesson

**状態（State）と遷移（Transition）は別物。**

- **状態** … JS が `dark` クラスの有無で切り替える（Java のフラグ切り替えに近い）
- **遷移** … CSS の `transition` が「どう変わるか」を宣言する
- **見た目** … CSS 変数とセレクタがテーマごとの値を定義する

**State and transition are separate:** JS flips the `dark` class (like toggling a flag); CSS declares *how* properties change via `transition`; theme values live in custom properties.

---

## 実装の要点 / Implementation Highlights

### HTML（`index.html`）

| 要素 / Element | ID | 役割 / Role |
| :-- | :-- | :-- |
| `input[type=checkbox]` | `toggle-switch` | 操作の入口（非表示）/ hidden control; click target via label |
| `label` | `toggle-bar` | トラック兼クリック領域 / track & click area |
| `span` | `toggle-knob` | 左右に動くつまみ / sliding knob |
| `h1`, `p` | — | テーマ切り替えが分かるテキスト / sample content |

`label` の `for` と `checkbox` の `id` を対応させ、ラベル全体をクリック可能にしている。
The `label`'s `for` matches the checkbox `id`, making the whole track clickable.

### CSS 変数（`style.css`）

`:root` にライトテーマのデフォルトを定義し、`body.dark`（セレクタ `.dark`）で上書きする。

| 変数 / Variable | ライト / Light | ダーク / Dark | 用途 / Use |
| :-- | :-- | :-- | :-- |
| `--bg` | `white` | `black` | ページ背景 / page background |
| `--text` | `black` | `white` | 文字色 / text color |
| `--toggle-bar` | `lightblue` | `darkblue` | トラック背景 / track background |
| `--toggle-knob` | `lightcoral` | `darkred` | つまみの色 / knob color |
| `--transform-x` | `5px` | `155px` | つまみの横位置 / knob horizontal offset |
| `--transition-duration` | `0.5s` | `0.5s` | 遷移時間（共通）/ shared transition duration |

> `--transform-x` はトラック幅（200px）・つまみ幅（40px）・余白（5px）から算出: 右端 = 200 − 40 − 5 = **155px**
> `--transform-x` is derived from track (200px), knob (40px), and padding (5px): right = 200 − 40 − 5 = **155px**

参照は常に `var(--名前)`。セレクタは `var()` の中に書かない。
Always reference with `var(--name)`; never put selectors inside `var()`.

### トグルスイッチの見た目 / Toggle Appearance

- 標準の `checkbox` は `display: none` で隠し、見た目は CSS で自作
- トラック: 200×50px、角丸 25px、`position: relative`
- つまみ: 40×40px、円形、`position: absolute`、`transform: translateX(var(--transform-x))`
- テーマとつまみ位置は同じ `.dark` クラスで連動

The native checkbox is hidden; the track and knob are custom-styled. Knob position is tied to the same `.dark` class as the theme.

### transition の適用箇所 / Where `transition` Is Applied

| 要素 / Element | 対象プロパティ / Properties | 備考 / Note |
| :-- | :-- | :-- |
| `body` | `background-color`, `color` | 基準スタイル側に記述（往復で有効）/ on base rule for round-trip |
| `#toggle-knob` | `transform` | 基準スタイル側に記述 / on base rule for round-trip |

時間は `--transition-duration` を `var()` で参照し、一箇所で管理している。
Duration is centralized via `--transition-duration` and referenced with `var()`.

### JavaScript（`script.js`）

```js
// やっていることはこれだけ / all it does:
// checked → body.classList.add('dark')
// unchecked → body.classList.remove('dark')
```

色や位置を JS で直接書き換えない。テーマの本体は CSS 変数と `.dark` に委ねる。
JS does not set colors or positions directly; CSS variables and `.dark` own the theme.

---

## 学ぶ概念 / Concepts Covered

| 概念 / Concept | 日本語 | English |
| :-- | :-- | :-- |
| CSS カスタムプロパティ | `--name: value` で定義、`var(--name)` で参照。`:root` がデフォルト、`.dark` が上書き | Define with `--name: value`, use with `var(--name)`. `:root` = defaults, `.dark` = overrides |
| `transition` | 変化のさせ方（プロパティ・時間・速度曲線）を宣言する | Declares *how* a property changes (which, how long, easing) |
| `transform: translateX` | つまみを左右に移動（レイアウトを崩しにくい） | Moves the knob horizontally without disrupting layout as much |
| `position` | トラック `relative` + つまみ `absolute` で内側配置 | Track `relative`, knob `absolute` for in-track positioning |
| DOM 操作 | `classList.add` / `remove` による状態の切り替え | State toggle via `classList.add` / `remove` |

### スコープ外（発展題）/ Out of Scope (Extensions)

| 項目 / Topic | 備考 / Note |
| :-- | :-- |
| `localStorage` によるテーマ永続化 / theme persistence | リロード後も保持したい場合に追加 / add if you want survive reload |
| 太陽・月アイコン / sun·moon icons | 任意。色とつまみだけで要件は満たせる / optional; colors + knob meet requirements |
| `prefers-reduced-motion` | カリキュラム 1-4 で本格対応 / full support in curriculum step 1-4 |

---

## つまずきやすい点 / Pitfalls & Checks

| つまずき / Pitfall | 確認 / Check |
| :-- | :-- |
| `var(.dark --bg)` のようにセレクタを `var()` に書く / putting selectors inside `var()` | 正しくは `var(--bg)` のみ。クラスはセレクタ側で変数を上書き / use `var(--bg)` only; override variables in selectors |
| `transition` を変化後の状態側だけに書く / `transition` only on the "after" state | 基準スタイル側に書くと往復で効く / put it on the base rule for round-trip |
| `display` など遷移できないプロパティを使う / animating non-animatable props | `background-color`・`color`・`transform`・`opacity` などを選ぶ / use animatable properties |
| 遷移が見えない / no visible transition | `duration` が 0 でないか、対象プロパティ名が一致しているか / check duration ≠ 0 and property names match |
| JS で色を個別に書き換える / setting colors in JS | テーマは CSS 変数 + クラスに集約する / keep theme in CSS variables + class |

---

## 完成条件 / Definition of Done

- [x] クリックでライト⇄ダークが切り替わる / click toggles light⇄dark
- [x] 背景色・文字色が滑らかに遷移する / background and text colors ease smoothly
- [x] トグルのつまみが左右に滑らかに移動する / knob slides left-right smoothly
- [x] 色・位置は CSS 変数で管理されている / colors and knob offset managed via CSS variables
- [x] 「状態を変えるだけで遷移は CSS 任せ」を説明できる / can explain "change state, CSS handles transition"

---

## 技術スタック / Tech Stack

| 区分 / Area | 採用 / Choice |
| :-- | :-- |
| マークアップ / Markup | 素の HTML / plain HTML |
| スタイル / Style | 素の CSS（カスタムプロパティ + `transition` + `transform`）/ plain CSS |
| 挙動 / Behavior | 素の JavaScript（`classList` のみ）/ plain JS (`classList` only) |

フレームワーク・ライブラリ・ビルドツールは使用しない。
No frameworks, libraries, or build tools.

---

## 関連ドキュメント / Related Docs

- **[LEARNING_LOG.md](./LEARNING_LOG.md)** — 実装者による振り返り（自分で書いた部分 / AI に頼った部分 / 学んだこと）
- **[LEARNING_LOG.md](./LEARNING_LOG.md)** — Author's retrospective (self-implemented vs AI-assisted vs lessons learned)

---

## このステップで身につく土台 / Foundation for Later Steps

| 感覚 / Skill | 活きる先 / Pays off in |
| :-- | :-- |
| 状態と遷移の分離 / separating state from transition | 以降のすべての UI アニメーション / all later UI animation work |
| `transform` で動かす感覚 / moving things with `transform` | **1-2 ホバーカードギャラリー** / hover card gallery |
| CSS 変数によるテーマ設計 / theme tokens | ダークモード・デザイントークン全般 / dark mode & design tokens broadly |
| 宣言的な CSS + 最小 JS / declarative CSS, minimal JS | **3 階 Motion** の宣言的アニメーション / Layer 3 declarative motion |

---

*カリキュラム上の位置: **1F-1**（最初の一歩）。次は **1-2「ホバーカードギャラリー」** へ。*  
*Curriculum position: **1F-1** (the first step). Next → **1-2 "Hover card gallery."*
