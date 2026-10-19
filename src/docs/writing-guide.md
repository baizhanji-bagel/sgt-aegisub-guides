---
title: 写作指南
description: 关于如何开始写作
group: 开始
order: 3
draft: true
---

教程正文全部是 Markdown，加一页就是「新建 `.md`、写 Frontmatter、写正文」三步。

## 目录结构

```text
sgt-aegisub-guides/
├─ src/
│  ├─ content.config.ts      # 文档集合的字段定义，loader 指向 src/docs
│  ├─ docs/                  # ★ 教程正文
│  │  ├─ index.md
│  │  ├─ xxx.md
│  │  └─ xxx/
│  │     ├─ xxx.md
│  ├─ site.ts                # 站点常量 + 导航数据
│  ├─ layouts/               # 页面骨架
│  ├─ components/            # 侧边栏、目录、翻页
│  ├─ pages/docs/            # 渲染入口，一般不动
│  └─ styles/global.css      # 全站样式与颜色变量
└─ public/favicon.svg
```

子目录就是 URL 层级，`index.md` 表示目录本身。

## Frontmatter 字段

```yaml
---
title: 标题         # 必填，页面标题，也显示在侧边栏
description: 简介   # 可选，作为导语和 meta description
group: 分组         # 侧边栏分组
order: 3            # 组内排序，数字小的在前
draft: false        # 可选，true 时不生成页面
toc: true           # 可选，false 时隐藏右侧目录
---
```

分组顺序写在 `src/site.ts` 的 `GROUP_ORDER` 里，没列出的分组排最后。

## 正文写法

标准 Markdown，另外有几处约定：

- **有序列表**渲染成带圆形序号的步骤条。
- **行内代码**会自动配色，例如 `group: 参考`。
- **表格**放不下会横向滚动。
- **代码块**右上角悬停出现复制按钮，支持明暗两套配色。

代码块语言建议：整段 ASS 用 `ass`，SRT 用 `srt`，单条标签用 `text`，命令行用 `bash`。

## 提示框

用 GitHub 风格的引用块，支持 `NOTE`、`TIP`、`IMPORTANT`、`WARNING`、`CAUTION`：

```text
> [!TIP]
> 这里是内容，引用块里可以放列表和代码。
```

效果如下：

> [!TIP]
> 这是一条提示，可以放行内代码、列表和链接。

> [!NOTE]
> 没写标记的引用块会退化成普通引用样式，不会变成提示框。

> [!WARNING]
> 这是一条警告，用于需要留意但还没到危险程度的说明。

## 注音

用 `{汉字|reading}` 写注音，会渲染成 HTML 的 `<ruby>`：{分支|fork}、{时轴|タイム軸}。

行内代码和代码块里的花括号不动，所以写 ASS 标签不会误伤。


## 主题

主色 `#00A381` 定义在 `src/styles/global.css` 的 `--accent-500`，并派生出 `--accent-50` 到 `--accent-700` 的色阶；深色模式只覆盖背景、文字、边框等语义变量，品牌色自动换成更亮的 `#2ECFA8`。

右上角的按钮切换明暗，选择会记在 `localStorage`，首次访问跟随系统偏好。

## 新增

1. 在 `src/docs/` 下新建 Markdown 文件，要分层就建子目录。
2. 写 Frontmatter，至少要有 `title`、`group`、`order`。
3. 写正文，保存后如果开着 `pnpm dev` 会自动刷新。

侧边栏、右侧目录、上一篇/下一篇都从文件树推导，没有需要手动登记的菜单文件。
