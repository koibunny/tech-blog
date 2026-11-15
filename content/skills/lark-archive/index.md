+++
title = "飞书文档归档"
date = 2026-09-28
draft = false
weight = 30
description = "批量拉取文档、去重核对并输出归档JSON。"
tags = ["飞书","归档","Node.js"]
availability = '介绍已公开，安装包整理中'
source_page = '/projects/agent-toolkit/'
repo = ''
package = ''
+++

批量拉取一个飞书空间里的文档，做去重、交叉核对、按类型归类，
输出成可直接入库的 JSON。脚本是 Node.js 写的，按用途拆成独立文件：
拉取、去重、交叉核对、最终检查各有各的入口，出了问题能立刻定位到哪一步。

## 发布状态

本条目依据网站已有的《Agent 工作流工具集》整理。当前公开的是用途与流程说明，独立源码、安装包和许可文件仍在整理，尚无下载入口。
