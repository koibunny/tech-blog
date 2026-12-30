+++
title = "Codex Skin Manager"
date = 2026-09-28
draft = false
weight = 20
description = "Manage, back up and restore themes for the Windows desktop app."
tags = ["Windows","UI","PowerShell"]
availability = "Guide available · Package in preparation"
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

The Codex desktop app I used had no background image setting. This skill checks compatibility, finds the right ASAR for the installed version, creates a backup and restores the original files.

```powershell
.\scripts\skin.ps1 status
.\scripts\skin.ps1 patch  -Image "C:\path\picture.jpg" -Opacity 0.32 -Blur 0 -Fit cover
.\scripts\skin.ps1 switch -Image "C:\path\another.png" -Opacity 0.25 -Blur 2
.\scripts\skin.ps1 restore
```

`switch` changes the image. `restore` puts the original back. I kept the commands separate because the backup is the only way back.

**Run `status` before `patch`.** A Codex update resets the ASAR, so a patch applied to an old package can appear to work. The skill rules out editing `app.asar` by hand, taking ownership of WindowsApps or disabling package verification. If the system blocks an action, stop and report it.

## Release status

Adapted from my Agent Toolkit project. The guide covers the purpose and workflow. The standalone source code, package and license are still in preparation. Downloads are currently unavailable.
