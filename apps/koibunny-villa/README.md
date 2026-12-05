# 锦鲤兔小窝

使用 Three.js、TypeScript 和 Vite 构建的 3D 小窝与 AI 实验室。主站普通页面不加载应用的 3D 依赖。

## 构建

在仓库根目录执行：

```sh
npm ci --prefix apps/koibunny-villa
npm run build:cottage
hugo --gc --minify --cleanDestinationDir
npm run check:release
```

`static/play/koibunny-villa/` 是随源码提交的运行快照，供 EdgeOne 的 Hugo 构建使用。修改应用后，重新运行 `npm run build:cottage` 并一起提交源码与快照。GitHub Pages 工作流会重新构建并核对快照。

## 开发与入口

```sh
npm run dev --prefix apps/koibunny-villa
```

开发服务器为 `http://127.0.0.1:5176/`。生产路径为 `/play/koibunny-villa/`，返回主站及内容链接支持站点部署前缀。无 WebGL 时提供重试和普通网页入口；无 JavaScript 时提供返回主站链接。

小窝使用独立的 `public/cottage-content.json` 内容清单，当前文章、项目、SKILL、相册和视频为空，入口显示“内容待设置”。主站内容独立维护。

## AI 实验室

内容来源为仓库根目录 `data/ai-lab.json`。开发、构建和类型检查前会验证配置并生成公开清单，过滤草稿、归档内容和停用楼层。最多支持 12 个启用楼层。

- 主站入口：`/ai-lab/`。
- 独立阅读页：`/play/koibunny-villa/lab.html`。
- 指定阅读楼层：`lab.html?floor=visual`。
- 分享实验：`lab.html?experiment=<稳定ID>`。
- 进入 3D 楼层：`/play/koibunny-villa/?labFloor=visual`。

在仓库根目录运行 `npm run lab:admin`，打开 `http://127.0.0.1:5177/`，可维护楼层、实验、提示词和资源。编辑后点击“应用编辑”，再“保存到工程”。本机备份保存在被 Git 忽略的 `.local/lab-backups/`；线上更新需重新构建并推送源码与快照。
