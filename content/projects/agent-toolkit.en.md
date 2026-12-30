+++
title = "Agent Workflow Toolkit"
linkTitle = "Agent Toolkit"
description = "Four skills for WeChat digests, Windows Codex themes, Feishu document archiving and the Kling AI command line."
date = 2026-09-28
weight = 10
[params]
  status = 'wip'
  stack = ["Agent Skills","PowerShell","Node.js","Feishu API","Kling MCP"]
  repo = ''
  demo = ''
+++

These are four **agent skills** I use every day. A `SKILL.md` file describes the workflow and its limits. The accompanying scripts handle the predictable steps.

The model makes judgment calls. Scripts handle repetition. If a script can do something reliably, I don’t want a model working it out from scratch on every run.

## wxgroupinsight — Daily chat digest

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

## Codex Skin Manager

The Codex desktop app I used had no background image setting. This skill checks compatibility, finds the right ASAR for the installed version, creates a backup and restores the original files.

```powershell
.\scripts\skin.ps1 status
.\scripts\skin.ps1 patch  -Image "C:\path\picture.jpg" -Opacity 0.32 -Blur 0 -Fit cover
.\scripts\skin.ps1 switch -Image "C:\path\another.png" -Opacity 0.25 -Blur 2
.\scripts\skin.ps1 restore
```

`switch` changes the image. `restore` puts the original back. I kept the commands separate because the backup is the only way back.

**Run `status` before `patch`.** A Codex update resets the ASAR, so a patch applied to an old package can appear to work. The skill rules out editing `app.asar` by hand, taking ownership of WindowsApps or disabling package verification. If the system blocks an action, stop and report it.

## Feishu Document Archive

I fetch documents from a Feishu workspace, remove duplicates, cross-check them and group them by type. The resulting JSON is ready to import into a database. Separate Node.js scripts handle retrieval, deduplication, cross-checks and final validation, making it easy to pinpoint failures.

## Kling CLI

This command-line tool calls Kling AI via MCP to make images from text or a reference image, and videos from text or an image. It works across regions despite different homepages. The `who_am_i` call reports the available models and parameters at runtime, so model changes on the server don’t require rewriting the skill.

## Status

- [x] Complete wxgroupinsight workflow and troubleshooting guide (requires wx-cli ≥ 0.2.0 and lark-cli)
- [x] All four Codex Skin Manager commands (status / patch / switch / restore)
- [x] Batch archiving for Feishu documents
- [x] Kling AI CLI
- [ ] Add a LICENSE to each skill
- [ ] Split the tools across dedicated repositories. They currently live in three working directories.
