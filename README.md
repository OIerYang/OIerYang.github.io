# OIerYang's Blog

一个基于 [Astro](https://astro.build) 的个人博客，面向 OI / 算法学习记录。

## 功能

- 首页 + 文章推荐 / 最近更新
- Markdown 文章（`src/content/blog/`）
- 代码高亮（Shiki）+ 代码字体 [Maple Mono](https://github.com/subframe7536/maple-font)
- 数学公式（KaTeX）
- 洛谷风格折叠块 / 提示块（`:::collapse`、`:::tip` 等）
- 深色 / 浅色模式切换
- GitHub Pages 自动部署（Actions）

## 本地开发

```bash
npm install
npm run dev
```

默认会在本地启动开发服务器（`http://localhost:4321/`）。

构建：

```bash
npm run build
npm run preview
```

## 写文章

在 `src/content/blog/` 下新建一个 `.md` 文件，例如：

```md
---
title: "文章标题"
description: "一句话简介"
date: 2026-12-12
tags: ["算法", "笔记"]
pinned: false      # 是否置顶/推荐
recommend: false   # 是否在首页推荐区展示
draft: false       # true 则不会被构建
---

正文内容...
```

### 折叠块（洛谷风格）

```md
:::collapse[点击展开]
这里是被折叠的内容，支持代码、公式等 Markdown。
:::
```

### 提示块

```md
:::tip[提示]
这是一条提示。
:::
```

可用类型：`note`、`tip`、`info`、`warning`、`caution`、`danger`、`success`、`important`、`question`、`example`。

## 部署到 GitHub Pages

仓库里已经准备好了 Pages 工作流模板：`docs/github-pages-deploy.yml`。

> 注意：由于当前推送环境没有 `workflows` 权限，工作流文件没有被直接放到 `.github/workflows/`。你需要手动把它放到正确位置（见下方）。

1. 在 GitHub 仓库里创建文件 `.github/workflows/deploy.yml`，内容复制自 `docs/github-pages-deploy.yml`
2. 打开 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**
3. 将代码合并/推送到 `main` 分支后会自动构建并部署

> 当前配置按用户主页站点 **`https://oieryang.github.io/`**（`REPO_BASE = '/'`）设置。  
> 如果你用的是项目仓库（例如 `OIerYang/my-factory`），请在 `astro.config.mjs` 里把 `REPO_BASE` 改成 `'/my-factory/'`。

## 目录结构

```text
.
├── public/                # 静态资源（favicon、头像等）
├── src/
│   ├── components/        # 组件
│   ├── content/blog/      # 博客文章（Markdown）
│   ├── layouts/           # 页面布局
│   ├── pages/             # 路由页面
│   └── styles/global.css  # 全局样式与主题
├── astro.config.mjs       # Astro 配置（含折叠块/提示块插件）
└── package.json
```
