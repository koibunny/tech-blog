+++
title = "AI Video Studio"
linkTitle = "AI Video Studio"
description = "脚本、絵コンテ、素材、完成映像を一か所で管理するダークテーマの制作環境。Next.js 15、Prisma、Supabaseで構築しています。"
date = 2026-05-13
weight = 20
[params]
  status = 'wip'
  stack = ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'Supabase', 'Tailwind']
  repo = ''
  demo = ''
+++

AI Video Studioでは、発想から映像完成までを一つの作業環境にまとめたいと考えています。脚本生成、絵コンテ、画像、動画素材、タイムライン、プロジェクト管理、作品共有までを想定しています。

課題は**生成した素材をどこに置き、どう直し、再利用するか**です。チャットで数本の素材を作れても、7回目の修正時に初版を探し出せるでしょうか。

## 技術の選択

| 層 | 使用技術 |
| --- | --- |
| フロントエンド | Next.js 15 App Router / React 19 / TypeScript |
| スタイル | TailwindCSS / shadcn-ui / Framer Motion |
| 状態管理 | Zustand + React Query |
| バックエンド | Next.js Server Actions / Supabase |
| データ | PostgreSQL + Prisma |
| AI | OpenAI / Claude / Replicate SDXL / Runway / Kling |
| デプロイ | Vercel / Supabase / Cloudflare |

素材生成のような長い処理で、フロントと独立したバックエンドの間に何度もインターフェースを定義する手間を省くため、Server Actionsを選びました。

## 作業環境の構成

```
app/(marketing)/     トップ、プライバシー、利用規約
app/(auth)/          ログイン、新規登録
app/(app)/dashboard  プロジェクト一覧、作業画面
app/(community)/     作品一覧、投稿、プロフィール
components/
  editor/            脚本エディター、小説の分析
  storyboard/        絵コンテのキャンバス
  timeline/          タイムライン
  assets/            生成素材とアップロード素材
```

4つのルートグループはルートレイアウトを共有しつつ、読み込み中の表示とエラー処理を個別に持ちます。作業画面で生成に失敗してもトップページには影響しません。

## デモモード

データベースなしで一連の流れを試せます。メモリ上の保存をJSONファイルに変更し、十数個のServer Actionに自動保存を組み込みました。再起動してもデータは残ります。

{{< callout type="info" title="デモモードを用意した理由" >}}
外部のAIサービス5種類とデータベースが必要な環境では、**初回から動かせること**が最大の壁です。まず制作の流れを確認し、それからキーを設定できるようにしました。
{{< /callout >}}

## 現状

- [x] アカウントとミドルウェアによるルート保護
- [x] 全項目の編集、版管理、その場での名称変更に対応した脚本エディター
- [x] 小説のアップロードと世界観、人物、あらすじ、場面の分析
- [x] 絵コンテ生成とキャンバス
- [x] 素材の生成、アップロード、一括ダウンロード
- [x] データベース不要のデモモード
- [ ] タイムラインと完成映像の書き出し
- [ ] 複数テナントとチームの権限管理
- [ ] 実際のAIサービスへ切り替える前の費用見積もり画面
