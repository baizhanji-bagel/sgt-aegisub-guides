---
title: 下载软件
group: 基础
order: 0
---

> Aegisub 是一款自由、跨平台的开源字幕编辑软件。它能让您轻松且高效地完成时间轴的制作，并利用内置的各种实用工具来调整字幕的样式，还可以进行实时的视频预览。

Aegisub（读音为 /ˈiːdʒisʌb/）[官网](https://aegisub.org/zh-cn/)上的介绍如此。我们使用 Aegisub 是因为它对 ASS 字幕的支持最好，并且有着比较好用的可视化排版工具和丰富的自动化脚本。

## 下载方式及版本的选择

Aegisub 官方最新的版本是 3.5.1，发布于 2026-10-17。同时社区中也有很多私下维护的{分支|fork}版本，以补全一些可能需要但 Aegisub 官方没有实现的功能（比如更好的透视、字体收集器等）。以下列举一些我个人推荐的版本[^1]。

[^1]: 下列各版本在实际使用中可能会遇到因版本差异带来的不同问题，如果你使用的不是官方版，应作好自行解决或回避这些问题的准备。接下来的教程，我将使用官方 Aegisub 3.5.1 演示。

| 版本 | 推荐理由 | 下载地址 |
| --- | --- | --- |
| Aegisub 3.5.1 | 官方最新版，受到长期支持 | https://github.com/TypesettingTools/Aegisub/releases/tag/v3.5.1 |
| Aegisub 9820-cibuilds | arch1t3cht 分支里比较稳定的版本，有不少字幕组长期使用 | https://github.com/arch1t3cht/Aegisub/releases/tag/feature_12 |
| Aegisub Migration06[^2] | arch1t3cht 向官方迁移自己 fork 的功能产生的过渡版本，可以考虑使用 | https://github.com/arch1t3cht/Aegisub/releases/tag/migration06-01 |
| Aegisub nyaa's edition | 一个新兴的 fork，有很多 AI 功能，适合用来制作屏幕字。有倍速播放 | https://github.com/croni1012/Aegisub |
| Aegisub exp | 由 AmusementClub 维护的 fork，有自带追踪、透视和更好用的字体收集器 | https://github.com/ArrowChrono/Aegisub |

[^2]: 在 Aegisub 3.4.0 至 3.5.0 期间 arch1t3cht 一边维护自己的 fork 一边向 TypesettingTools 主仓库合并自己 fork 的功能，这期间我使用过 Migration01 和 Migration03（Migration02 因为有剪贴板 bug 对我来说无法正常使用），基本都是可以满足日常使用的。之后的迁移版由于我个人没有测试过，所以请自行决定是否要使用。

虽然名义上 Aegisub 是跨平台的，但很多情况下并不提供 Linux 平台的安装包，而一些发行版的官方仓库提供的 Aegisub 版本可能不够新[^3]。如果你需要在 Linux 发行版上使用 Aegisub，除了使用各发行版自带的包管理器安装 Aegisub 外，也可以使用 Flatpak 安装：

[^3]: 据我个人查询所知，Arch Linux、Fedora 和 NixOS 等官方仓库中的 Aegisub 都已足够新（3.5.0 及以上），如果没有特殊需求可以直接用；但像 Debian 这样的发行版仓库里的包版本太旧，则相对更建议使用 Flatpak 安装。

```sh
flatpak install flathub org.aegisub.Aegisub
```

关于如何使用 Flatpak，详见[该页面](https://flathub.org/zh-Hans/setup)。

> [!TIP]
> 安装过程中可能会有提示要安装哪些组件。这里推荐将 DependencyControl 选上，对于后续安装一些脚本会比较方便。Flatpak 版也可以使用 `flatpak install flathub org.aegisub.Aegisub.Automations.DependencyControl` 安装。
