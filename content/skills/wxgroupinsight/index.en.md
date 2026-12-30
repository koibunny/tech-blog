+++
title = "wxgroupinsight — Daily chat digest"
date = 2026-09-28
draft = false
weight = 10
description = "Turn messages and images from a WeChat group into a focused daily digest in Feishu."
tags = ["Group Chat","Feishu","Daily Digest"]
availability = "Guide available · Package in preparation"
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

I turn a day’s messages and images from a selected WeChat group into a Feishu document **worth reading closely**. It saves scrolling through the full conversation. I keep practical tips, firsthand experiences, mistakes, breaking news and methods. I leave out profiles, blow-by-blow accounts and arguments.

The data follows a fixed path.

```text
Local WeChat 4.x database
   │  wx-cli commands wx history / wx attachments
   ▼
scripts/extract-images.sh      Handles .dat recovery gaps on macOS
   ▼
Claude                         Three passes — outline → draft → audit
   ▼
{date}.md + images/{date}/     Intermediate files for review
   ▼
lark-cli docs +update / +media-insert / +fetch
   ▼
Feishu docx digest
```

Three problems made it into my troubleshooting guide.

- On macOS, `wx extract` missed local `.dat` files because their names ended in `_M.dat`.
- `lark-cli docs +media-insert` rejects absolute paths. Use `cd` to enter the image folder and pass relative paths.
- Feishu reassigns image tokens after each update. Run `fetch` to get the latest values before reusing them.

{{< callout type="warn" title="Separate the data before publishing" >}}
My working directory contains real group IDs, nicknames, conversations and images. I moved the shareable code into `wxgroupinsight-share/` and added the chat archive `wechat/` to `.gitignore`. Do this before `git init`. Committing the archive would put those conversations in the history and require rewriting commits to remove them.
{{< /callout >}}

## Release status

Adapted from my Agent Toolkit project. The guide covers the purpose and workflow. The standalone source code, package and license are still in preparation. Downloads are currently unavailable.
