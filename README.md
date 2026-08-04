# 阿川 Blog — VitePress 个人技术博客模板

基于 **Vue 3 + VitePress** 的个人技术博客，内置亮/暗双主题、渐变 Hero、分类卡片、本地搜索（Ctrl/⌘ + K）、响应式布局。

## 环境要求

- Node.js ≥ 18
- pnpm（推荐）或 npm

## 快速开始

```bash
# 安装依赖
pnpm install        # 或 npm install

# 本地开发（默认 http://localhost:5173）
pnpm docs:dev       # 或 npm run docs:dev

# 构建静态站点（输出到 docs/.vitepress/dist）
pnpm docs:build     # 或 npm run docs:build

# 本地预览构建产物
pnpm docs:preview   # 或 npm run docs:preview
```

构建产物是纯静态文件，可直接部署到 Vercel / Netlify / GitHub Pages / Nginx 等任意静态托管。

## 目录结构

```
docs/
├── .vitepress/
│   ├── config.mts          # 站点配置：站名、SEO、导航、侧边栏、搜索、社交链接
│   └── theme/
│       ├── index.ts        # 主题入口（继承默认主题）
│       └── custom.css      # 自定义样式：品牌色、Hero 光晕、按钮、卡片图标
├── public/
│   └── logo.jpg            # 站点 logo + 首页 Hero 头像（换成你的图即可）
├── index.md                # 首页（Hero 文案、按钮、6 张分类卡片）
├── about.md                # 关于作者页
├── tools.md                # 工具推荐页
├── works/                  # 开源项目板块（index.md 为项目列表页，其余为项目页）
├── ai-agent/               # 分类：AI Agent
├── content-creation/       # 分类：内容创作
├── knowledge-management/   # 分类：知识管理
├── efficiency-tools/       # 分类：效率工具
└── personal-growth/        # 分类：个人成长
```

## 买家换内容指南

### 1. 改站点名称和 SEO

打开 `docs/.vitepress/config.mts`：

- `siteTitle` / `siteDescription`：浏览器标题和 SEO 描述（也用于 og 标签）。
- `title` / `themeConfig.siteTitle`：站内显示的名称。
- `themeConfig.footer`：页脚文案。

首页大标题、副标题、简介在 `docs/index.md` 的 `hero` 区块（`name` / `text` / `tagline`）。

### 2. 换头像 / logo

用你的方形图片替换 `docs/public/logo.jpg` 即可（首页 Hero 会自动圆形裁剪并带彩色光晕，导航栏 logo 也是它）。

### 3. 改 Hero 按钮

`docs/index.md` 的 `hero.actions`：

- `theme: brand` 是渐变填充按钮，`theme: alt` 是描边按钮；
- `link` 支持站内路径（如 `/about`）或外链（如 GitHub 仓库地址）。

### 4. 改分类卡片

`docs/index.md` 的 `features` 列表，每项包含 `icon`（emoji）、`title`、`details`、`link`。卡片图标的彩色圆形底在 `docs/.vitepress/theme/custom.css` 中按第 1/2/3/4 张卡片循环配色，可搜索 `nth-child` 修改。

### 5. 新增一篇文章

1. 在对应分类目录下新建 Markdown 文件，例如 `docs/ai-agent/my-new-post.md`；
2. 文件开头写 frontmatter：

   ```md
   ---
   title: 文章标题
   description: 一句话简介（用于 SEO）
   ---

   # 文章标题

   正文……
   ```

3. 在 `docs/.vitepress/config.mts` 中登记：
   - `themeConfig.nav`：把文章加进对应分类的下拉菜单；
   - `themeConfig.sidebar`：把文章加进对应分类的侧边栏分组。

新增分类时，在 `docs/` 下新建目录，并在 nav / sidebar / 首页 features 中各加一项即可。

文章中的图片：本地图片放 `docs/public/` 后用 `/xxx.png` 引用；也可以直接用 https 外链图床。

### 6. 改主题配色

`docs/.vitepress/theme/custom.css` 顶部的 CSS 变量：

- `--vp-c-brand-1/2/3`：品牌主色；
- `--vp-home-hero-name-background`：Hero 大标题渐变；
- `--vp-home-hero-image-background-image`：头像光晕配色；
- `:root.dark` 下的 `--vp-c-bg` 等：暗色模式背景色。

## 功能清单

- 亮 / 暗双主题（跟随系统，可手动切换）
- 内置本地全文搜索，快捷键 Ctrl+K（macOS 为 ⌘K）
- 文章页左侧分类侧边栏 + 右侧页内目录（On this page）
- 首页渐变 Hero、圆形头像光晕、彩色分类卡片
- 全站响应式，移动端自适应
- SEO title / description / Open Graph 已配置
