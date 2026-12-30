+++
title = "エージェントのツール集"
linkTitle = "エージェントのツール集"
description = "WeChatの日報作成、Windows版Codexの着せ替え、Feishu文書の一括保存、Kling AIのコマンドライン操作を支える4つのスキル。"
date = 2026-09-28
weight = 10
[params]
  status = 'wip'
  stack = ["Agent Skills","PowerShell","Node.js","Feishu API","Kling MCP"]
  repo = ''
  demo = ''
+++

毎日使っている4つのツールを**エージェントスキル**にしました。`SKILL.md` に手順と制約を書き、決まった処理は隣のスクリプトに任せます。

判断はモデルに、反復作業はスクリプトに任せます。一度書けば正しく処理できることを、毎回モデルに考え直させずに済みます。

## wxgroupinsight グループ日報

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

## Codex Skin Manager

使用したCodexデスクトップアプリには背景画像を変更する設定がありませんでした。このスキルは互換性を確認し、バージョンに合うASARを特定して、自動バックアップと復元を行います。

```powershell
.\scripts\skin.ps1 status
.\scripts\skin.ps1 patch  -Image "C:\path\picture.jpg" -Opacity 0.32 -Blur 0 -Fit cover
.\scripts\skin.ps1 switch -Image "C:\path\another.png" -Opacity 0.25 -Blur 2
.\scripts\skin.ps1 restore
```

画像を替える `switch` と元の状態に戻す `restore` は別々のコマンドです。バックアップが唯一の復元手段なので、操作を取り違えないようにしました。

**`status` を実行してから `patch` を使います。** Codexを更新するとASARがリセットされ、古いパッケージにパッチを当てても成功したように見えることがあります。`app.asar` の手動編集、WindowsAppsの所有権取得、パッケージ検証の無効化は行いません。システムに拒否されたら停止して報告します。

## Feishu文書のアーカイブ

Feishuのスペースから文書を一括取得し、重複の除去、相互照合、種類別の分類を経て、データベースに取り込めるJSONを出力します。取得、重複排除、照合、最終確認を独立したNode.jsスクリプトに分け、問題が起きた工程をすぐに特定できるようにしました。

## Kling CLI

MCPを通じてKling AIを呼び出し、テキストや参照画像から画像を、テキストや画像から動画を生成します。中国向けと海外向けでトップページは異なりますが、どちらでも使えます。モデルやパラメーターの仕様は `who_am_i` で動的に取得するため、サーバー側のモデルが変わってもスキルの修正は不要です。

## 現状

- [x] wxgroupinsightの全工程とトラブル対策（wx-cli 0.2.0以上、lark-cliが必要）
- [x] Codex Skin Managerの4つの操作（status / patch / switch / restore）
- [x] Feishu文書の一括保存
- [x] Kling AIのCLI
- [ ] 全スキルにLICENSEを追加
- [ ] 現在3か所に分散しているツールを独立したリポジトリに分割
