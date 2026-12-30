+++
title = "wxgroupinsight グループ日報"
date = 2026-09-28
draft = false
weight = 10
description = "指定したWeChatグループのメッセージと画像から、じっくり読めるFeishuの日報を作ります。"
tags = ["グループチャット","Feishu","日報"]
availability = "紹介記事を公開中・パッケージは準備中"
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

指定したWeChatグループの一日分のメッセージと画像を、**じっくり読める**Feishuの文書にまとめます。すべての投稿をさかのぼる負担を減らすため、コツ、経験談、失敗例、速報、手法に絞り、人物評や逐一の記録、議論の経緯は省きます。

データの流れは決まっています。

```text
WeChat 4.x ローカルデータベース
   │  wx-cli の wx history / wx attachments
   ▼
scripts/extract-images.sh      macOSでの.dat復元漏れに対応
   ▼
Claude                         構成 → 本文 → 監査の3段階
   ▼
{date}.md + images/{date}/     確認用の中間ファイル
   ▼
lark-cli docs +update / +media-insert / +fetch
   ▼
Feishuのdocx日報
```

実際につまずいた3点をトラブルシューティングにまとめました。

- macOSでは、ファイル名が `_M.dat` で終わるため `wx extract` がローカルの `.dat` を見つけられませんでした。
- `lark-cli docs +media-insert` は絶対パスを受け付けません。画像フォルダーに `cd` で移動し、相対パスを使います。
- Feishuは更新のたびに画像トークンを割り当て直します。再利用前に `fetch` で最新の値を取得します。

{{< callout type="warn" title="公開前にデータを分離する" >}}
作業フォルダーには実際のグループID、ニックネーム、会話、画像があります。公開可能なコードだけを `wxgroupinsight-share/` に分け、会話の保存先 `wechat/` を `.gitignore` に追加しました。分離は `git init` より先に行います。一度コミットすると履歴に会話が残り、削除には履歴の書き換えが必要です。
{{< /callout >}}

## 配布状況

「エージェントのツール集」をもとに、用途と手順を紹介しています。単体のソースコード、インストール用パッケージ、ライセンスは準備中で、まだダウンロードできません。
