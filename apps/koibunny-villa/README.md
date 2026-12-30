# 锦鲤兔小窝

## 湖畔手账与场景互动

右上角的「湖畔手账」可直接前往三个挑战。每项首次完成获得一枚印章。也可以从所在区域的底部动作栏进入挑战。用鼠标或触屏点选，按 Esc 或点「退出」结束。全屋导览仍支持步行，勾选「直接到达景点」可快速切换住宅和花园的位置。

- 客厅的「星灯回响」有三轮，每轮依次记住 3、4、5 次亮灯。数字 1 到 4 也可以点灯。选错或要求重看都会记一次失误。
- 营地的「花间寻蝶」需要按提示找出六只蝴蝶。每只都有不同的颜色与图形，找对之后位置会重新排列。
- 小桥的「锦鲤投喂」在游标进入金色区域时点「撒鱼食」、圈中的鱼或按空格。五次中投准三次即可过关，原来的「喂锦鲤」仍可自由使用。
- 三枚印章解锁东岸码头的祈愿灯会。在手账里选择灯会会自动切到黄昏，到达后可以重复放灯。直接打开带有 `time=dusk` 的小窝网址也会从黄昏开始。

`src/journal.ts` 管理关卡、键盘操作和当前浏览器中的成绩。`src/lake-lights.ts` 管理灯串、彩旗、花瓣、萤火和天灯。主站通过同源 localStorage 中的 `koibunny-lakeside-journal-v1` 显示盖章进度，只记录已经完成的挑战及最佳成绩，不同步到服务器。若禁止本地存储，进度仅保留到本次小窝页面关闭。

## 湖畔花园和城市沙盘

在「全屋导览」中选择前院露营、东岸码头、环岛花园或临湖实验楼。可沿栈桥行走。在码头或环岛俯瞰视角选择「上岛散步」即可到达花门前，在岛上选择「返回码头」回到岸边。进入视觉实验室后，点沙盘或「月门江城」可以走到展台旁近看。

以下参数可直接打开对应场景，未指定时仍从客厅开始。已有的 `labFloor` 参数优先。

- `?spot=camp` 和 `?spot=garden` 打开露营区和别墅全景。
- `?spot=lawn` 从前院石板路开始，面朝花径外的草地。点击草地即可穿过花带，锦鲤兔会绕开树干和建筑。
- `?spot=west` 和 `?spot=east` 从小窝两侧的草地起步。可以从花带、树间和楼后湖岸绕行。
- `?spot=pier` 和 `?spot=island` 打开码头和小岛俯瞰视角。`?spot=islet` 从岛上花门前开始。
- `?spot=lab` 和 `?spot=city` 打开实验楼前和视觉实验室沙盘。

花园的 20 种模型在 `public/models/garden/`，布局见 `src/lakeside.ts` 和 `src/island.ts`。前院和小岛共用几何体和贴图。实验楼在附近加载 `lab-*.glb`，沙盘 `moon-gate.glb` 只在进入视觉实验室后请求。桌面与手机竖屏分别取景，参数在 `src/visit.ts`。

使用 Three.js、TypeScript 和 Vite 构建的 3D 小窝与 AI 实验室。主站普通页面不加载应用的 3D 依赖。

## 漫游与主楼

- 大陆草地、岸线和岛屿使用 `src/garden-layout.ts` 的尺寸。岛屿与大陆分开寻路，岸边为角色半径预留空间。种在草地上的绣球花可以穿过，树干、墙体、关闭的门、花箱、栅栏和水面会挡住角色。池塘只能从拱桥横过。
- `src/water.ts` 控制湖水和锦鲤池的波光、岸线及船边涟漪，跟随黄昏和减少动态效果设置。
- `src/villa.ts` 加载主楼外立面，保留原室内、楼梯及屋顶活动区。模型加载失败时仍可使用原木结构。用 Blender 5.2 从本目录重新导出外立面可以运行以下命令。最后一个路径可选，用于保存 Blender 工程。

```sh
blender -b --factory-startup --python-exit-code 1 -P tools/villa.py -- public/models/villa.glb ../../.local/villa.blend
```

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
