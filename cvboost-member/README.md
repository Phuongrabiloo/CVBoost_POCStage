# CV Boost 参加者画面（モバイル）

PDF「member_1」の参加者画面を、モバイル（幅390〜430px）向けの静的HTMLにしたモックです。`index.html` から全画面を開けます。
2026/12/09 更新（フェーズ1仕様 11/20版 ＋ 12/09決定事項）。全体の仕様は `../index.html` を参照してください。

| ファイル | 画面 |
|---|---|
| `lp-a.html` | キャンペーンLP テーマA（ネイビー） |
| `lp-b.html` | キャンペーンLP テーマB（ホワイト） |
| `line-consent.html` | LINEログイン・権限の同意（モック） |
| `line-friend.html` | LINE公式アカウントの友だち追加（モック、任意） |
| `shop.html` / `shop-thanks.html` | 購入先ページ・サンクスページ（click_idを引き継ぐモック） |
| `line-chat.html` | LINEトーク・リッチメニュー（参加・注文受付・付与の通知） |
| `wallet.html` | ポイントウォレット（保有ポイント・有効期限・広告主別の獲得内訳・履歴） |
| `exchange.html` | デジコ交換：ポイント数の入力 |
| `exchange-confirm.html` | デジコ交換：内容の確認 |
| `exchange-result.html` | デジコ交換：結果（完了・発行中・エラー） |

## 状態の切り替え（URLパラメータ）

- LP：`?state=guest`（未参加）／`joined`（参加済み・友だち追加済み）／`joined-nofriend`（参加済み・友だち未追加）／`returned`（購入先から戻った）／`other-browser`（別ブラウザで開いた）
- テーマ：`?theme=a`／`b`
- 交換：`?amt=1000`（交換ポイント数）
- 交換結果：`?status=done`／`pending`／`error`

## ポイントのルール（モック）

- **最低交換ポイントはありません**。1ポイントから保有ポイントまで、1ポイント単位・1ポイント＝1円でデジコに交換できます（12/09決定）。
- 有効期限は最後にポイントを獲得した日から180日。新たな獲得で保有ポイント全体の期限が延びます。
- 保有ポイント（1,300）と交換の下限（`MIN = 1`）は `assets/js/member.js` の先頭で変更できます。

文言やスタイルは `assets/css/member.css` と各HTMLを編集してください。
