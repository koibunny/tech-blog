# Koibunny

锦鲤兔的个人网站，包含文章、项目、SKILL、图集、视频与可交互的 3D 小窝、AI 实验室。

- 网站：https://koibunny.cn/
- GitHub Pages：https://koibunny.github.io/tech-blog/
- 技术：Hugo 0.167.0、自定义主题 `themes/nexus`、Three.js、TypeScript、Vite。
- 构建环境：Node.js 24、npm、Hugo。

## 本地预览

在仓库根目录执行：

```sh
npm ci --prefix apps/koibunny-villa
npm run build:cottage
hugo server -D
```

网站预览地址为 `http://localhost:1313/`。单独开发小窝可运行：

```sh
npm run dev --prefix apps/koibunny-villa
```

小窝开发预览地址为 `http://127.0.0.1:5176/`。

## 内容维护

- `content/`：文章、项目、SKILL 和栏目页面。
- `themes/nexus/`：网站主题、样式与交互。
- `apps/koibunny-villa/`：3D 小窝和实验室源码，详见[应用说明](apps/koibunny-villa/README.md)。
- `data/ai-lab.json`：实验室楼层与实验资料。
- `static/`：网站静态资源及小窝运行快照。
- `hugo.toml`：站点身份、导航与输出配置。

本地维护实验室内容：

```sh
npm run lab:admin
```

打开 `http://127.0.0.1:5177/`，编辑后应用并保存到工程。本机备份保存在被 Git 忽略的 `.local/lab-backups/`。

## 构建与部署

```sh
npm run build:cottage
hugo --gc --minify --cleanDestinationDir
npm run check:release
```

小窝源码和 `static/play/koibunny-villa/` 运行快照须一并提交，以支持 EdgeOne 的 Hugo 构建。`public/` 为本地生成目录，不纳入版本管理。

推送到 `main` 后，GitHub Actions 自动安装依赖、构建小窝、核对快照、构建 Hugo 并发布到 GitHub Pages。工作流按实际 Pages 地址设置 `baseURL`；其他托管环境需使用自己的站点地址。
