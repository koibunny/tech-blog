+++
title = "wxgroupinsight：群聊日报"
date = 2026-09-28
draft = false
weight = 10
description = "将指定微信群的内容与图片提炼为飞书精读日报。"
tags = ["群聊","飞书","日报"]
availability = '介绍已公开，安装包整理中'
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

把指定微信群的当日消息与图片，提炼成一份给人**精读**的飞书文档，目标是减少爬楼焦虑。
只留值得带走的内容：技巧、经验、坑、breaking news、方法论；画像、流水账、争论叙事一律不写。

数据流是一条直线，中间没有模型能自由发挥的空间：

```text
微信 4.x 本地数据库
   │  wx-cli 的 wx history / wx attachments
   ▼
scripts/extract-images.sh      绕开 macOS 上 .dat 还原的盲点
   ▼
Claude                          三轮生成：骨架 → 正文 → 审计
   ▼
{日期}.md + images/{日期}/      中间产物，可复查
   ▼
lark-cli docs +update / +media-insert / +fetch
   ▼
飞书 docx 日报
```

三个踩过的坑，都写进了故障速查表：

- `wx extract` 在 macOS 上抓不到本地 `.dat`，因为文件名带 `_M.dat` 后缀；
- `lark-cli docs +media-insert` 拒绝绝对路径，必须先 `cd` 到图片目录用相对路径；
- 图片 token 在飞书每次更新后会被重新分配，复用前得先 `fetch` 拿最新值。

{{< callout type="warn" title="发布前必须先做数据分离" >}}
工作目录里躺着真实的群 ID、群昵称、聊天记录和图片。
能分享的只有代码那一层，所以我把可发布的部分拆到了独立的 `wxgroupinsight-share/` 子目录，
聊天归档目录 `wechat/` 进 `.gitignore`。
先拆分再 `git init`——反过来的话，聊天记录会直接躺在历史里，之后清理要重写提交。
{{< /callout >}}

## 发布状态

本条目依据网站已有的《Agent 工作流工具集》整理。当前公开的是用途与流程说明，独立源码、安装包和许可文件仍在整理，尚无下载入口。
