---
title: 相关工具
group: 基础
order: 1
---

除了 Aegisub，制作字幕过程中经常需要用到其他工具，在此列举一些。其中部分是个人推荐，酌情挑选个人喜欢的即可。

## 文本/代码编辑器

ASS 字幕作为纯文本文件，可以被各种编辑器直接打开、编辑。这样做的好处是可以删除 Aegisub 保存文件时产生的工程信息、方便查找替换、检查符号和语法错误等。下方是我推荐的一些编辑器：

- [VSCode](https://code.visualstudio.com/)：微软开源的代码编辑器，优点是扩展生态好，语法高亮支持全。
- [Zed](https://zed.dev/)：使用 Rust + GPUI 开发的代码编辑器，相比 VSCode 轻量一些。
- [Neovim](https://neovim.io/)：Vim 的现代化重构分支，在终端内使用的模态化编辑器，生态好。
- [Helix](https://helix-editor.com/)：同样是终端中的模态化编辑器，不需要复杂配置即可使用。

## 表格

通常我们会用 Microsoft Excel 或 WPS 打开和编辑 .xlsx 格式的翻译稿，但如果你不想用这两个其中之一，可以试试以下软件：

- [LibreOffice](https://www.libreoffice.org/) / [OnlyOffice](https://www.onlyoffice.com/)：都是开源的 Office 套件。

另外如果使用 .csv 格式的翻译稿，我推荐：

- [RainbowCSV](https://marketplace.visualstudio.com/items?itemName=mechatroner.rainbow-csv)：VSCode 扩展，提供了很多处理 CSV 表格的功能。
- [SmoothCSV](https://smoothcsv.com/)：开源、轻量的 CSV 编辑器。

## BT / 磁力下载器

下载片源需要用到 BT 下载器：

- [qBittorrent Enhanced Edition](https://github.com/c0re100/qBittorrent-Enhanced-Edition)：qBittorrent 的增强版，稳定好用。
- [Transmission](https://transmissionbt.com/)：相比 qBittorrent 更轻量。

## 字体相关

以下是制作字幕时一些字体相关的整合包或工具：

- [超级字体整合包 XZ](https://share.dmhy.org/topics/view/516705_XZ.html)：由 VCB-Studio 收集的字体整合包，包括很多制作字幕时需要用的字体。但注意整合包的体积较大（53.76 GiB），也可以在网上搜索超级字体整合包的精简版或使用[字幕论坛的在线字体整合包](https://pan.acgrip.com/)。
- [FontExpert](https://proximasoftware.com/fontexpert/)：功能丰富的字体预览、管理工具（商业软件，需付费）。
- [FontLoader](https://github.com/Cola-Ace/FontLoader)：临时字体加载器。超级字体整合包有一个 Fontloader.exe，但功能较少。
- [ListAssFonts](https://bbs.acgrip.com/forum.php?mod=viewthread&tid=1894)：用于列出 ASS 字幕中使用的字体，可以用来检查缺字。超级字体整合包中同样有附带。

## 视频播放器

需要用到支持渲染 ASS 字幕的播放器才能观看内封或外挂字幕的成品视频，对于审片是必需的。

- [mpv](https://mpv.io/)：轻量极简的播放器，使用 libass 后端渲染字幕。
- [VLC](https://www.videolan.org/vlc/)：功能丰富的播放器，但在 ASS 渲染上比 mpv 差。
- [PotPlayer](https://potplayer.tv/)：可以渲染 ASS 字幕，但最好自己动手将字幕滤镜换成 XySubFilter。
- [MPC-BE](https://github.com/Aleksoid1978/MPC-BE)：可选 libass 滤镜。

为了确保看到的字幕和字幕组制作的成品字幕效果一致，最优选还是 mpv；如果不习惯 mpv 的极简界面，可以使用类似 [mpv.net](https://github.com/mpvnet-player/mpv.net) 这样的第三方定制版。

## 视频相关工具

还可能会用到一些视频相关的工具：

- get_kf[^1]：用于生成视频画面转场的关键帧文件。也可以使用[别的关键帧脚本](https://bbs.acgrip.com/thread-13457-1-1.html)作为替代。
- [FFmpeg](https://ffmpeg.org/)：非常强大的音视频处理工具，可以用于压制视频、烧录字幕、提取视频轨道等。
- [MKVToolNix](https://mkvtoolnix.com/)：对 MKV 视频专用的工具，可以提取 MKV 中的字幕、字体附件等。

[^1]: get_kf 脚本目前疑似只在各字幕组内部流传，我未能发现作者发布的原帖或网站，因此无法提供链接。