# ActListen project page

ActListen: Acoustic World Models for 3D LiDAR Sound-Source Segmentation 的英文论文项目主页。

纯 HTML、CSS 和 JavaScript，无构建步骤、运行依赖或外部字体/CDN。研究图像来自提供的论文源文件，视频来自用户上传素材，NTU 标志来自学校官网；交互图中的数值来自有效的实验表格。

## 本地预览

在仓库目录运行：

```bash
python -m http.server 8000
```

浏览器打开 `http://localhost:8000`。请通过 HTTP 预览，浏览器通常会限制直接通过 `file://` 读取图表 JSON。

## 发布到 GitHub Pages

将网站文件提交并推送到预期的 GitHub 仓库后，在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**，使用 `main` 分支和 `/ (root)`。所有站内资源使用相对路径，可部署在 `/ActListen/` 子路径下。

仓库包含 `.nojekyll`。无需安装 npm 包或运行构建，也无需上传原始论文 ZIP。当前工作仅修改本地文件，没有代为推送或开启公开托管。

## 论文与引用

- **arXiv**：`id="arxiv-link"` 已链接至 `https://arxiv.org/abs/2611.38645`。
- **Paper (PDF)**：`id="paper-link"` 直接打开 `https://arxiv.org/pdf/2611.38645`，不在仓库重复存放论文 PDF。
- **BibTeX**：`id="bibtex"` 和可下载的 `assets/actlisten.bib` 使用作者指定的 `@article{chi2026actlisten,...}`，保留 `{ActListen}`、`{3D}` 和 `{LiDAR}` 的大小写保护。更新时保持两处一致；引用无需 JavaScript 即可阅读，启用 JavaScript 后支持一键复制，复制失败时自动选中文本。
- **代码与数据**：`id="code-link"` 目前为禁用的 “Code · Coming soon” 按钮。代码开放后改成真实仓库链接，并更新资源区的数据集状态。目前网页没有未公开仓库的入口。
- **站点地址**：arXiv 记录中的项目页为 `https://empactlab.github.io/ActListen/`，canonical、`og:url` 和绝对 `og:image` URL 使用该公开地址。当前 Git remote 仍为 `SRD-NTU/ActListen`，本次未修改远端或推送，发布时需确认托管工作流。

论文现以 arXiv 预印本形式公开；Code 和数据集仍保留 Coming soon 状态，不标注未确认的会议录用信息。NTU 学校标志位于左侧，EmPACT 与 AutoMan 实验室标志位于右侧，三者同一横排展示，按视觉分量调整尺寸，AutoMan 适当缩小并垂直居中，间距均衡，并随屏幕宽度调整尺寸；完整保留原始颜色、比例和链接。

## 文件与素材

| 路径 | 内容 |
| --- | --- |
| `index.html` | 作者、论文链接、完整 Teaser、五步聆听示例、方法、结果分析、案例图集、AudLiSeg、BibTeX |
| `assets/actlisten.bib` | 与页面引用区一致的可下载 BibTeX |
| `styles.css` | 桌面及移动端样式、减少动态效果设置 |
| `script.js` | 图表与条件切换、示例切换、图像放大、导航、引用复制 |
| `assets/data/results.json` | 原稿中的室内对比数列与统计口径说明 |
| `assets/images/` | 原稿图像导出的 WebP 素材 |
| `assets/images/provenance.json` | 原图文件及裁剪坐标等来源信息 |
| `assets/videos/audliseg-showcase.mp4` | 用户上传的 AudLiSeg 样例视频，保留原始画质与声音 |
| `assets/images/video-poster.webp` | 视频第 1 秒的原始画面作为播放器封面 |
| `.gitignore` | 忽略原始压缩包、编译缓存、依赖、日志、本地配置及编辑器文件 |

`.gitignore` 不会忽略正式网页图片、JSON、SVG 或后续有意添加的公开 PDF。根目录原始 ZIP 继续保留在本地，未改动论文原文件。

上传的 `assets/Video.mp4` 已整理为 `assets/videos/audliseg-showcase.mp4`，内容未转码或修改。视频约 1 分 33 秒（1280×720，H.264 + AAC，约 3.52 MiB），位于 AudLiSeg 介绍之后、室内与室外分支详情之前。首屏 Video 按钮可直达播放器；使用原生播放、音量与全屏控件，支持手机内联播放，不自动播放，并设置 `preload="none"` 以免首屏下载整段视频。四通道波形是视频中的数据展示，播放器音轨为立体声。

本地验证视频进度跳转时，静态服务需支持 HTTP Range 请求；上面的简单 Python 服务可用于排版和顺序播放预览。视频播放与进度跳转已在支持 Range 的本地服务上检查。

## 论文图像的安排

正文采用最终稿实际引用的主图，未加入历史 Teaser、方法或结果图版本。页面顺序为标题、作者及机构标志 → “Find the object you hear.” 深色点云展示 → 完整 Teaser → 研究介绍。点云展示保留原来的视觉效果，Teaser 紧随其后。

| 位置 | 图像及阅读目的 |
| --- | --- |
| 首屏点云展示 | `hero-pointcloud.webp`：保留 “Find the object you hear.” 原有深色点云视觉 |
| 紧接首屏的论文总览 | `teaser.webp`：完整 Teaser 串联数据、主动聆听和结果；保留原图并注明统计口径 |
| 主动聆听 | 现有 microwave 交互示例；展开后可看四个补充材料中的逐步恢复样例 |
| 定量结果之后 | `indoor-analysis.webp`：五位置的类别表现及距离、可见性与点云密度 |
| 定性案例图集 | Indoor 下选择主图、全部 16 类、距离、干扰条件；Outdoor 下选择距离或车辆类别；Comparisons 下选择主图、SNAP 或独立的 EchoSegnet RGB–audio 适配实验 |
| 数据集正文 | `dataset-pipeline.webp`：直接显示 Indoor 数据集构建流程 |
| 数据集展开区 | 按下拉选项查看距离分布、声源位置、干扰定义、类别分布或目标点数；均为数据统计，不是模型准确率 |
| Scope 展开区 | `failure-modes.webp`：部分覆盖、错误实例与候选 mask 上限等失败案例 |

新增 13 张完整补充图共约 3.89 MiB，均从原 PDF 页面忠实导出为 WebP。案例图集每次只显示当前选项，折叠区和非首屏图片使用延迟加载；所有图支持放大。`assets/images/provenance.json` 保留来源、尺寸和逐图注意事项。

补充图的 IoU 为所选样例分数，不应解释为类别或距离档平均值。Outdoor 图为 GT/Ours 对照，不是 single-view/multi-view 对比；moving-car 为 SemanticKITTI 标签，不能解释为动态声源实验。两种任务的比较分别说明输入与协议。

## 数据口径

室内多位置 Overall 结果为 Near/Mid/Far 三个距离档的等权宏平均。五位置 ActListen 为 45.46%，Random Pose 为 41.42%，绝对提升 4.04 个百分点、相对提升 9.75%。

单位置消融的 39.49% 为 768 个测试样本的平均值，不能与多位置宏平均直接作差。补充材料给出的同口径单位置宏平均为 38.75%，因此页面使用 **38.75% → 45.46%，+6.71 个百分点**。

五步切换展示原稿中同一微波炉样例的真实图像，无样例级 mIoU，也没有模拟实时推理。首屏点云为输入几何示意；其后的完整 Teaser 紧邻说明单位置与五位置统计口径的差别。空间音频为渲染结果；室外分支使用真实 KITTI/SemanticKITTI 几何，未将其描述为真实麦克风采集实验。

## 设计参考

页面采用论文项目信息、真实视觉示例、方法、可探索结果、数据集、引用的结构，并参考以下研究主页的展示方式，未复制其代码或素材：

- [Driver-WM](https://fisher75.github.io/haozhuangchi.github.io/driver-wm/)
- [RoboFoundry](https://jingsongliang.com/robofoundry/)
- [Paparazzo · CVPR 2026](https://davidea97.github.io/paparazzo-page/)
- [InterRVOS · CVPR 2026](https://cvlab-kaist.github.io/InterRVOS/)
- [Embodied-R1 · ICLR 2026](https://embodied-r1.github.io/)

## 作者和实验室链接

作者的 Google Scholar 链接依据其本人主页、NTU 官方页面的实际出站链接或用户明确确认的信息核对。EmPACT 标志链接至 `https://empactlab.github.io/EmPACT-Lab/`，AutoMan 标志链接至 `https://lvchen.wixsite.com/automan`；NTU 标志保留学校官网链接。所有外部链接在新标签页打开，并保留键盘焦点样式。

| 作者 | 已核实的 Scholar ID | 核对来源 |
| --- | --- | --- |
| Haozhuang Chi | `-leHBjoAAAAJ` | [本人主页](https://fisher75.github.io/haozhuangchi.github.io/) |
| Soumyaratna Debnath | `jxCqchYAAAAJ` | [本人主页源文件](https://github.com/SoumyaratnaDebnath/soumyaratnadebnath.github.io/blob/main/index.html) |
| Haoyu Li | `U0fCevIAAAAJ` | [EmPACT 官方成员页](https://empactlab.github.io/EmPACT-Lab/people.html)，成员记录为 Li Haoyu |
| Taorui Wang | `k1fJCkIAAAAJ` | 用户于2026-11-30确认 |
| Chen Lv | `UKVs2CEAAAAJ` | [AutoMan 论文页](https://lvchen.wixsite.com/automan/publications) |
| Addison Lin Wang | `SReb2csAAAAJ` | [NTU EEE 教师名单](https://www.ntu.edu.sg/eee/eee-people/faculty-staff)，对应 linwang@ntu.edu.sg |
