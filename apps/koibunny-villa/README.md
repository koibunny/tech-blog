# 锦鲤兔小窝 · 网站接入版

基于本地已审看的 0.17.0（入口与亭廊细化版），于 2026-11-12 纳入网站源码。原开发工程与历史交付保留，不随此目录修改。

## 构建

在网站根目录安装此应用依赖后构建：

```powershell
npm ci --prefix apps/koibunny-villa
npm run build:cottage
hugo --gc --minify
npm run check:release
```

运行依赖仍为 Three.js，开发依赖由本目录 lockfile 固定。网站普通首页不加载这些依赖。GitHub Actions 已按此顺序接入，构建失败不发布。

`static/play/koibunny-villa/` 同时作为发布快照随仓库提交，供当前 EdgeOne/Hugo 构建直接发布。修改小窝后，先在网站根目录运行 `npm run build:cottage`，再一起提交源码与更新后的快照。GitHub Pages 流水线仍会从源码重新构建并检查空内容清单。

## 内容与路径

- 生产路径：`/play/koibunny-villa/`；支持配置的站点前缀。
- 小窝内容尚未由用户指定，使用独立的 `public/cottage-content.json` 空清单。文章、项目、相册、视频、SKILL 均为空，入口显示“内容待设置”。
- 小窝不再自动读取主站 Hugo 的 `index.json`；后续仅在用户指定内容后填入小窝清单。主站内容保持独立。
- 站点地址从页面相对路径推导，返回网站、正文和媒体链接保留部署前缀。
- 未发布图集和视频时显示空态；工具只有公开介绍时不显示下载入口。
- 无 WebGL 或上下文失败时提供重试和五个普通栏目入口；无 JavaScript 时提供返回网站链接。

本目录只打包实际运行需要的角色模型和四项图像/图标资源。角色审图页、开发截图、隔离验收作品和其他候选模型不进入正式产物。

## 本地开发

`npm run dev` 使用 5176 端口。小窝的空清单由应用自身提供，不依赖本机 Hugo 内容服务。

本机 Hugo 如遇磁盘输出拒绝访问，可用 `hugo server --renderToMemory` 配合网站根目录的 `scripts/export-memory-site.mjs` 导出真实 Hugo 渲染结果，再用 `scripts/preview-site.mjs` 预览。导出工具不手写或重新解析文章。
