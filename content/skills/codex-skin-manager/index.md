+++
title = "Codex Skin Manager"
date = 2026-09-28
draft = false
weight = 20
description = "Windows版桌面应用的皮肤管理、备份与还原。"
tags = ["Windows","界面","PowerShell"]
availability = '介绍已公开，安装包整理中'
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

官方 Codex 桌面应用不支持换背景图。这个技能做了四件事：兼容性检查、版本感知的 ASAR 定位、
自动备份、精确还原。命令面很小：

```powershell
.\scripts\skin.ps1 status
.\scripts\skin.ps1 patch  -Image "C:\path\picture.jpg" -Opacity 0.32 -Blur 0 -Fit cover
.\scripts\skin.ps1 switch -Image "C:\path\another.png" -Opacity 0.25 -Blur 2
.\scripts\skin.ps1 restore
```

`switch` 和 `restore` 是分开的命令，不是同一个参数：备份是唯一的退路，
所以「换一张」和「回到原样」必须是两条不可混淆的路径。

顺序上有一条硬规矩：**先 `status` 再 `patch`**。Codex 每次升级都会重置 ASAR，
升级后直接 `patch` 会让你以为补丁生效了，实际打在旧包上。技能里明确写了：
不许手工编辑 `app.asar`，不许接管 WindowsApps 权限，不许关闭包校验——
碰到系统拦截就停下报告，而不是削弱系统保护。

## 发布状态

本条目依据网站已有的《Agent 工作流工具集》整理。当前公开的是用途与流程说明，独立源码、安装包和许可文件仍在整理，尚无下载入口。
