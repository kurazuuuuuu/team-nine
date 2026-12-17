# 画面の操作確認結果（Issue #48）

`origin/main` の [`e4bfa4e`](https://github.com/kurazuuuuuu/team-nine/commit/e4bfa4e35e7ed52d7b1b4a866728c38b16de816f)（[#68](https://github.com/kurazuuuuuu/team-nine/pull/68) 取り込み後）をローカルで起動し、Chrome で一覧・登録・詳細・ログイン・編集を操作しました。通常表示と `?demo=1` を確認し、写真付きの確認用データはローカルの D1/R2 に登録して削除しました。

| 項目 | 画面 | 今の状態 | 扱い | Issue |
| --- | --- | --- | --- | --- |
| 「ログイン」リンク | 共通ヘッダー | ログイン画面への遷移はできる。リンクからはログイン機能が準備中だと分からない | 隠す・無効にする。認証が使えるまで「ログイン準備中」と表示する | [#71](https://github.com/kurazuuuuuu/team-nine/issues/71) |
| メールアドレス・パスワードと「ログイン」 | ログイン | 入力と必須チェックはできる。有効な形式で送信しても「ログイン機能は現在準備中です。」の表示だけで、通信やログインは発生しない | 隠す・無効にする。入力前に準備中と表示する。APIができたらフォームを接続する | [#45](https://github.com/kurazuuuuuu/team-nine/issues/45)、[#71](https://github.com/kurazuuuuuu/team-nine/issues/71) |
| 職員向けの登録・編集・削除の導線 | 共通ヘッダー・登録・詳細・編集 | 未ログインの状態でも表示され、通常データを登録・編集・削除できる | 実装する。ログイン状態と権限に応じて導線と画面アクセスを制御する | [#45](https://github.com/kurazuuuuuu/team-nine/issues/45)、[#71](https://github.com/kurazuuuuuu/team-nine/issues/71) |
| 「落とし物を登録」と `/register` | 共通ヘッダー・登録 | リンクから遷移できる。直接アクセス・再読み込み・ブラウザの戻る操作でも登録画面を開ける | 対応済み | [#47](https://github.com/kurazuuuuuu/team-nine/issues/47)（[#53](https://github.com/kurazuuuuuu/team-nine/pull/53)） |
| 「新しい順」などの並び替え・拾った期間・絞り込み解除 | 一覧 | 3種類の並び替えで順序が切り替わる。カレンダー、期間指定、件数表示、0件表示、解除が動く | 対応済み | [#50](https://github.com/kurazuuuuuu/team-nine/issues/50) |
| 拾った期間の開始日・終了日が逆 | 一覧 | 開始日を終了日より後にしても入力でき、「条件に合う落とし物はありません」と表示される | 実装する。日付の前後関係を案内し、条件に合うデータが0件のときと区別する | [#72](https://github.com/kurazuuuuuu/team-nine/issues/72) |
| カテゴリ・場所での絞り込み | 一覧 | 日付指定は動く。カテゴリ・場所の絞り込み欄はなく、カテゴリ順は並び替えとして動く | 実装する。カテゴリと場所で絞り込めるようにする | [#22](https://github.com/kurazuuuuuu/team-nine/issues/22) |
| カードの品名・「続きを見る」・「閉じる」 | 一覧・プレビュー | 品名から詳細を開ける。長文の「続きを見る」で全文が表示され、閉じられる | 対応済み | [#61](https://github.com/kurazuuuuuu/team-nine/issues/61)（[#63](https://github.com/kurazuuuuuu/team-nine/pull/63)） |
| カテゴリ表示、写真未登録の枠、日付・場所・預け先 | 一覧・詳細 | 分類や品物の情報として表示される。詳細の情報欄はリンクやボタンになっていない | 表示だけでよい。品名リンクと操作ボタンから独立した表示として扱う | 反映済み |
| 「受け取りに必要なこと」 | 登録・詳細 | 登録時の入力が詳細に反映される。空欄の場合は本人確認を案内する定型文が表示される | 表示だけでよい。窓口での受け取り案内として扱う | 反映済み |
| 受け取り申請の導線 | 詳細 | 受け取り案内はあるが、申請を開始するボタンやリンクはない | 実装する。「これ私のかも」から申請できるようにする | [#8](https://github.com/kurazuuuuuu/team-nine/issues/8) |
| 保管期限 | 登録・詳細 | 日付を入力・表示できる。期限切れの品物も、詳細では日付が表示される | 表示だけでよい。公開詳細では日付の表示として扱う。既定期間・延長・期限が近い品物の強調・廃棄処理は職員向け機能として追跡する | 表示は反映済み。職員向けは [#18](https://github.com/kurazuuuuuu/team-nine/issues/18)、[#19](https://github.com/kurazuuuuuu/team-nine/issues/19)、[#20](https://github.com/kurazuuuuuu/team-nine/issues/20)、[#21](https://github.com/kurazuuuuuu/team-nine/issues/21) |
| 写真の選択・プレビュー・切り抜き | 登録・編集 | PNGの選択とプレビュー、GIFの形式エラーを確認。切り抜き調整の操作はない | 実装する。切り抜き調整は既存 Issue で対応する | [#11](https://github.com/kurazuuuuuu/team-nine/issues/11)、写真の選択は [#46](https://github.com/kurazuuuuuu/team-nine/issues/46)・[#42](https://github.com/kurazuuuuuu/team-nine/issues/42) |
| 登録・一覧・詳細のデータ共有 | 登録・一覧・詳細・編集 | 通常データは API 経由で保存され、別のブラウザコンテキストからも参照できる。写真付きの登録、編集、削除の確認操作と反映を確認した | 対応済み。Issue作成時の localStorage のみの状態は解消済み | [#42](https://github.com/kurazuuuuuu/team-nine/issues/42)（[#68](https://github.com/kurazuuuuuu/team-nine/pull/68)） |
| デモの「編集する」「削除する」 | 詳細・編集 | 編集画面は開けるが保存できず、削除も失敗する。どちらも「対象の落とし物が見つかりませんでした。」と表示される | 隠す・無効にする。モックを閲覧専用として示し、編集URLの直アクセスでも保存操作を提供しない | [#70](https://github.com/kurazuuuuuu/team-nine/issues/70) |
| デモの詳細URL | 一覧・プレビュー・詳細 | 一覧から詳細を開くと `demo=1` がURLから消える。詳細の再読み込みで見つからなくなり、`?demo=1` を付けると再表示できる | 実装する。デモ詳細へのリンクから `demo=1` を引き継ぐ | [#70](https://github.com/kurazuuuuuu/team-nine/issues/70) |

画面変更が必要な項目は、表の対応先 Issue で追跡します。[Issue #48 の調査コメント](https://github.com/kurazuuuuuu/team-nine/issues/48#issuecomment-7791466475)
