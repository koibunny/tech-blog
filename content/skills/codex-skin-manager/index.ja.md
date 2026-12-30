+++
title = "Codex Skin Manager"
date = 2026-09-28
draft = false
weight = 20
description = "Windows版デスクトップアプリの外観を変更し、バックアップと復元を行います。"
tags = ["Windows","UI","PowerShell"]
availability = "紹介記事を公開中・パッケージは準備中"
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

使用したCodexデスクトップアプリには背景画像を変更する設定がありませんでした。このスキルは互換性を確認し、バージョンに合うASARを特定して、自動バックアップと復元を行います。

```powershell
.\scripts\skin.ps1 status
.\scripts\skin.ps1 patch  -Image "C:\path\picture.jpg" -Opacity 0.32 -Blur 0 -Fit cover
.\scripts\skin.ps1 switch -Image "C:\path\another.png" -Opacity 0.25 -Blur 2
.\scripts\skin.ps1 restore
```

画像を替える `switch` と元の状態に戻す `restore` は別々のコマンドです。バックアップが唯一の復元手段なので、操作を取り違えないようにしました。

**`status` を実行してから `patch` を使います。** Codexを更新するとASARがリセットされ、古いパッケージにパッチを当てても成功したように見えることがあります。`app.asar` の手動編集、WindowsAppsの所有権取得、パッケージ検証の無効化は行いません。システムに拒否されたら停止して報告します。

## 配布状況

「エージェントのツール集」をもとに、用途と手順を紹介しています。単体のソースコード、インストール用パッケージ、ライセンスは準備中で、まだダウンロードできません。
