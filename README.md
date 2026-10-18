# Aegisub 时轴指南

用 Astro 写的 Aegisub / ASS 字幕教程站。主题色 `#00A381`，纯静态，可以直接部署到任意静态托管。

## 快速开始

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 产出 dist/
pnpm preview    # 预览构建结果
```

> 依赖装好后，日常写作只需要开着 `pnpm dev`，改 Markdown 会自动刷新。

## 写一页新内容

正文全部在 `src/docs/`，Markdown 文件即可，**不需要手动登记导航**——侧边栏、右侧目录、
上一篇/下一篇都是从文件树推导出来的。

1. 新建 `src/docs/xxx.md`（要分层就建子目录，例如 `ass-tags/xxx.md`）。
2. 写 Frontmatter：

   ```yaml
   ---
   title: 覆写标签
   description: 写在花括号里的行内标签。
   group: 参考        # 开始 / 基础 / 规范 / 参考
   order: 3           # 组内排序
   ---
   ```

3. 写正文。`index.md` 表示目录本身对应的页面。
4. 刷新浏览器检查效果。

写法说明（目录结构、Frontmatter、提示框、主题变量）整理在 `src/docs/writing-guide.md`，
它带着 `draft: true`，不会发布到站点，只在本地当备忘用。

## 目录结构

```text
src/
├─ content.config.ts        # 文档集合 schema（Frontmatter 字段），loader 指向 src/docs
├─ docs/                    # ★ 教程正文
├─ site.ts                  # 站点常量 + 导航数据（分组、排序、上下篇）
├─ layouts/
│  ├─ BaseLayout.astro      # 顶栏 / 页脚 / 主题切换 / 交互脚本
│  └─ DocsLayout.astro      # 侧边栏 + 正文 + 右目录 + 翻页
├─ components/              # Sidebar / OnThisPage / Pager / Brand
├─ pages/
│  ├─ index.astro           # 首页
│  ├─ 404.astro
│  └─ docs/                 # 文档渲染入口
└─ styles/global.css        # 全站样式与颜色变量
```

## 主题

主色 `#00A381`，定义在 `src/styles/global.css` 的 `--accent-500`，并派生出
`--accent-50` ~ `--accent-700` 一整套色阶。深色模式只覆盖语义变量（背景、文字、边框），
品牌色自动换成更亮的 `#2ECFA8`。

改一个变量就能换肤，不需要动组件。

## 提示框

正文里用 GitHub 风格标记，渲染成带图标的提示块：

```md
> [!TIP]
> 提示内容。
```

支持 `NOTE` / `TIP` / `IMPORTANT` / `WARNING` / `CAUTION`。

正文里它就是一段普通引用（列表、代码、链接都能照常用），页面加载时由
`src/layouts/BaseLayout.astro` 里的脚本转成带图标的卡片。

> Astro 7 默认用 Sätteri 做 Markdown 处理，不再内置 remark 插件；所以这里没有引入额外的
> Markdown 依赖，转换放在客户端脚本里做。

## 环境备注

`astro.config.mjs` 里有一段 `yaml` 的 Vite alias：本地装到的 `yaml` 只有 CommonJS 构建，
而 Astro 的内容集合在 Vite 的模块运行器里按 ESM 求值它，会报 `require is not defined`。
alias 把它指到同一个包里的 ESM 构建（`browser/index.js`）。如果以后重装依赖后这个报错消失了，
那段 alias 可以删掉。

## 内容来源

早期草稿用 Typst 写在 `D:\Projects\~StudioGreenTea~\~others~\typst-note`，正文尚未迁入，
当前仓库只搭建了框架与章节占位。
