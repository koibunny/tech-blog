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

## 中英日版本

中文沿用根目录，英文和日文首页分别在 `/en/`、`/ja/`。首页从「探索」菜单切换语言，其他页面用右上方的语言菜单打开同一篇内容。原来的中文 Markdown 文件保留不动，同目录放置同名的 `.en.md` 和 `.ja.md`（包括 `_index`、`index`）。标签名不同时，在对应的标签目录中使用相同的 `translationKey`，参见 `content/tags/open-source/`。

- 主站按钮、提示和无障碍文本在 `i18n/`。游戏卡片的译名在 `data/games.json` 的 `translations`。
- 3D 小窝及独立实验室共用同一份运行文件，链接通过 `lang=en`、`lang=ja` 指定语言，默认中文。场景和手账的标识保持不变。界面词条在 `apps/koibunny-villa/src/messages.json`，实验室楼层译文在 `data/labs.json`。
- 改动小窝或实验室楼层译文后运行 `npm run build:cottage`。Hugo 构建后执行 `npm run check:languages` 检查页面互链、导航、语言参数和资源地址。自定义输出目录可使用 `npm run check:languages -- <目录>`。

## 内容维护

- `content/`：文章、项目、SKILL 和栏目页面。
- `themes/nexus/`：网站主题、样式与交互。
- 首页主模板在 `themes/nexus/layouts/home.html`。奶油方格和内容区排版由 `themes/nexus/assets/css/components/cream-home.css` 控制。两侧胡萝卜与星星共用 `static/icons/cream-margin.svg`，在宽度大于 1300 像素时显示。替换图案后同步更新样式中的版本参数，以便浏览器加载新图。
- [首页小游戏](data/games.json)按数组顺序展示。每款游戏填写 `id`、`title` 和 `genre`，在 `static/games/<id>/` 放入横版封面 `cover.webp` 和实机视频 `preview.mp4`（推荐 16∶9、H.264、静音）。桌面悬停预览，触屏点按或键盘回车切换播放。
- `apps/koibunny-villa/`：3D 小窝和实验室源码，详见[应用说明](apps/koibunny-villa/README.md)。
- `data/ai-lab.json`：实验室楼层与实验资料。
- `static/`：网站静态资源及小窝运行快照。
- `hugo.toml`：站点身份、导航与输出配置。

## 字体与素材授权

主站、小窝和实验室采用设备通用字体。生产环境通过 `font-src 'none'` 禁止网页字库加载，`check:release` 会检查发布目录中的字体文件、常见字体加载代码和第三方声明。修改字体方案时，先确认网页嵌入与再分发权限，再同步调整发布检查和内容安全策略。

小窝的[第三方软件声明](apps/koibunny-villa/public/THIRD-PARTY-NOTICES.txt)随构建复制到站点。更换或升级依赖后，对照实际发行包核对作者、版本、许可正文和附带组件，再运行 `npm run build:cottage`。声明只覆盖列出的软件。

新增图片、视频或模型时，在站点目录之外保留原件、创作或采购记录、适用条款和授权范围。另行核对图中标题字、录屏音轨、模型贴图和参考图。分享图从 `assets/` 读取，历史素材可在 `hugo.toml` 的静态目录挂载规则中排除。请勿将订单、合同或账号信息放入公开仓库。

## 本地维护实验室内容

```sh
npm run lab:admin
```

打开 `http://127.0.0.1:5177/`，编辑后应用并保存到工程。本机备份保存在被 Git 忽略的 `.local/lab-backups/`。

## 构建与部署

```sh
npm run build:cottage
hugo --gc --minify --cleanDestinationDir
npm run check:release
npm run check:languages
```

小窝源码和 `static/play/koibunny-villa/` 运行快照须一并提交，以支持 EdgeOne 的 Hugo 构建。`public/` 为本地生成目录，不纳入版本管理。

推送到 `main` 后，GitHub Actions 自动安装依赖、构建小窝、核对快照、构建 Hugo 并发布到 GitHub Pages。工作流按实际 Pages 地址设置 `baseURL`；其他托管环境需使用自己的站点地址。
